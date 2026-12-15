import { siteStripZ } from "../../config/roofLayout";
import * as THREE from "three";
import { roofMask } from "./rainShelter";

/** 按项目半比例车辆尺度（车长约 2.4 单位）标定：中灰干燥风化沥青 + 细网状龟裂 + 轮胎印 + 柔和油渍微反光。 */
export const PARKING_ASPHALT = {
  detailWorldSize: 3.1,
  weatherWorldSize: 24,
  detailResolution: 512,
  weatherResolution: 1024,
  dampStrength: 0.36,
} as const;

let sharedMaterial: THREE.MeshStandardMaterial | null = null;
let roofMaterial: THREE.MeshStandardMaterial | null = null;
let desertMaterial: THREE.MeshStandardMaterial | null = null;
let sharedWeatherTexture: THREE.DataTexture | null = null;
const sharedPaintMaterials = new Map<string, THREE.MeshStandardMaterial>();
// 地面、道路和白线用同一帧的雨量和时间。切换天气只改 uniform，不重建贴图或编译着色器。
const parkingRain = new THREE.Uniform(new THREE.Vector2());

export function updateParkingRain(rain: boolean, elapsedSeconds: number) {
  parkingRain.value.set(rain ? 1 : 0, elapsedSeconds);
}

/** 轻量世界空间 2D 噪声函数（无 pow，兼容 Metal/WebGL，用于有机水洼边界与标线斑驳掉漆） */
const PARKING_WORLD_NOISE_GLSL = /* glsl */ `
uniform vec2 uParkingRain;
uniform sampler2D uRoofMask;

float parkingRainAt(vec2 xz) {
  if (uParkingRain.x <= 0.0) return 0.0;
  float roofHeight = texture2D(uRoofMask, xz / 64.0 + 0.5).r;
  return 1.0 - smoothstep(0.0, 0.08, roofHeight);
}

float parkingHash21(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}

float parkingNoise2(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  float a = parkingHash21(i);
  float b = parkingHash21(i + vec2(1.0, 0.0));
  float c = parkingHash21(i + vec2(0.0, 1.0));
  float d = parkingHash21(i + vec2(1.0, 1.0));
  return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
}

// 沥青和标线上的水膜跨网格连续，沿原有低洼处蓄水。
void parkingWaterFilm(float rain, float basin, inout float damp, inout float soak, inout float puddle) {
  damp = mix(damp, 1.0, rain);
  soak = mix(soak, 0.38 + 0.62 * smoothstep(0.02, 0.40, basin), rain);
  puddle = mix(puddle, smoothstep(0.38, 0.58, basin), rain);
}

// 每格一次水滴冲击。圆心和时间相位错开，波纹在抵达格子边缘前消散。
vec2 parkingRipple(vec2 xz) {
  vec2 uv = xz * 3.6;
  vec2 cell = floor(uv);
  float cycle = uParkingRain.y * 1.6 + parkingHash21(cell);
  float age = fract(cycle);
  vec2 seed = cell + floor(cycle) * vec2(9.0, 17.0);
  vec2 center = 0.36 + 0.28 * vec2(parkingHash21(seed), parkingHash21(seed + 7.5));
  vec2 delta = fract(uv) - center;
  float radius = length(delta);
  float d = (radius - 0.30 * age) * 15.0;
  float wave = d * max(0.0, 1.0 - d * d);
  float amplitude = smoothstep(0.0, 0.09, age) * (1.0 - smoothstep(0.2, 0.96, age));
  return (delta / max(0.012, radius)) * wave * amplitude;
}

vec3 parkingRainNormal(vec3 surface, vec2 xz, float puddle, float distanceToCamera) {
  float water = puddle * (1.0 - smoothstep(4.0, 10.0, distanceToCamera));
  if (water <= 0.001) return surface;
  vec2 slope = parkingRipple(xz) * water * 0.29;
  return normalize(surface + mat3(viewMatrix) * vec3(slope.x, 0.0, slope.y));
}
`;

const clamp = THREE.MathUtils.clamp;
const smooth = (a: number, b: number, v: number) => {
  const t = clamp((v - a) / (b - a), 0, 1);
  return t * t * (3 - 2 * t);
};

function randomGenerator(seed: number) {
  let state = seed >>> 0;
  return () => {
    state = (Math.imul(state, 1664525) + 1013904223) >>> 0;
    return state / 4294967296;
  };
}

/** 周期插值噪声；首尾连续，不依赖图片、Canvas 或逐帧噪声计算。 */
function noiseGrid(cells: number, random: () => number) {
  const data = Float32Array.from({ length: cells * cells }, random);
  return (u: number, v: number) => {
    const px = u * cells;
    const py = v * cells;
    const ix = Math.floor(px);
    const iy = Math.floor(py);
    const fx = smooth(0, 1, px - ix);
    const fy = smooth(0, 1, py - iy);
    const at = (x: number, y: number) => data[((y + cells) % cells) * cells + (x + cells) % cells];
    return THREE.MathUtils.lerp(
      THREE.MathUtils.lerp(at(ix, iy), at(ix + 1, iy), fx),
      THREE.MathUtils.lerp(at(ix, iy + 1), at(ix + 1, iy + 1), fx), fy,
    );
  };
}

function texture(data: Uint8Array, size: number, name: string, color = false) {
  const result = new THREE.DataTexture(data, size, size, THREE.RGBAFormat);
  result.name = name;
  result.wrapS = result.wrapT = THREE.RepeatWrapping;
  result.magFilter = THREE.LinearFilter;
  result.minFilter = THREE.LinearMipmapLinearFilter;
  result.generateMipmaps = true;
  result.anisotropy = 8;
  result.colorSpace = color ? THREE.SRGBColorSpace : THREE.NoColorSpace;
  result.needsUpdate = true;
  return result;
}

function createAggregate() {
  const size = PARKING_ASPHALT.detailResolution;
  const random = randomGenerator(0x61737068);
  const low = noiseGrid(48, random);
  const mid = noiseGrid(190, random);
  const height = new Float32Array(size * size);
  const color = new Uint8Array(size * size * 4);
  const roughness = new Uint8Array(size * size * 4);
  const normal = new Uint8Array(size * size * 4);

  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const i = y * size + x;
      const n = mid(x / size, y / size);
      const grain = random();
      // 小块石英、玄武岩骨料和暗色胶结料。留出亮度跨度，让俯视降采样后仍能读出颗粒。
      const stone = smooth(0.62, 0.84, n * 0.53 + grain * 0.47);
      const value = 48 + low(x / size, y / size) * 13 + grain * 17 + n * 9 + stone * 16;
      height[i] = n * 0.55 + grain * 0.26 + stone * 0.13;
      color.set([value, value, value * 0.99, 255], i * 4);
      const r = 221 + grain * 23 - stone * 17;
      roughness.set([r, r, r, 255], i * 4);
    }
  }
  const at = (x: number, y: number) => height[((y + size) % size) * size + (x + size) % size];
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const dx = (at(x - 1, y) - at(x + 1, y)) * 1.25;
      const dy = (at(x, y - 1) - at(x, y + 1)) * 1.25;
      const length = Math.hypot(dx, dy, 1);
      normal.set([(dx / length * 0.5 + 0.5) * 255,
        (dy / length * 0.5 + 0.5) * 255, (1 / length * 0.5 + 0.5) * 255, 255], (y * size + x) * 4);
    }
  }
  return {
    map: texture(color, size, "parking-asphalt-aggregate", true),
    normalMap: texture(normal, size, "parking-asphalt-normal"),
    roughnessMap: texture(roughness, size, "parking-asphalt-roughness"),
  };
}

function createWeather() {
  const size = PARKING_ASPHALT.weatherResolution;
  const random = randomGenerator(0x726f6164);
  const broad = noiseGrid(9, random);
  const medium = noiseGrid(31, random);
  const fine = noiseGrid(79, random);
  const damp = noiseGrid(23, random);
  const patches = new Float32Array(size * size);
  const cracks = new Float32Array(size * size);
  const data = new Uint8Array(size * size * 4);
  const pixelsPerUnit = size / PARKING_ASPHALT.weatherWorldSize;

  // 老旧修补块：按半比例车位尺度缩放，避免单块补丁比几台车还大。
  for (let p = 0; p < 32; p++) {
    const cx = random() * size;
    const cy = random() * size;
    const halfW = (0.23 + random() * 0.41) * pixelsPerUnit;
    const halfH = (0.4 + random() * 0.90) * pixelsPerUnit;
    const angle = (p % 2) * Math.PI / 2 + (random() - 0.5) * 0.12;
    const c = Math.cos(angle);
    const s = Math.sin(angle);
    const radius = Math.ceil(Math.hypot(halfW, halfH) + 2);
    for (let y = Math.max(0, Math.floor(cy - radius)); y <= Math.min(size - 1, cy + radius); y++) {
      for (let x = Math.max(0, Math.floor(cx - radius)); x <= Math.min(size - 1, cx + radius); x++) {
        const dx = x - cx;
        const dy = y - cy;
        const edge = Math.max(Math.abs(dx * c + dy * s) / halfW, Math.abs(-dx * s + dy * c) / halfH);
        const mask = 0.53 * (1 - smooth(0.92, 1.04, edge + (fine(x / size, y / size) - 0.5) * 0.18));
        patches[y * size + x] = Math.max(patches[y * size + x], mask);
      }
    }
  }

  // 油迹以大小不一的点簇分布，部分老油迹会留下边缘更深的晕圈。
  for (let stain = 0; stain < 160; stain++) {
    const x0 = random() * size;
    const y0 = random() * size;
    const scale = (0.055 + random() * 0.20) * pixelsPerUnit;
    const strength = 0.38 + random() * 0.60;
    for (let spot = 0; spot < 12; spot++) {
      const spread = 0.7 + spot * 0.25;
      const cx = x0 + (random() - 0.5) * scale * spread;
      const cy = y0 + (random() - 0.5) * scale * spread;
      const radius = (random() * 0.52 + 0.55) * scale / spread;
      const aspect = 1 + random() * 0.8;
      for (let y = Math.floor(cy - radius); y <= cy + radius; y++) {
        for (let x = Math.floor(cx - radius); x <= cx + radius; x++) {
          const d = Math.hypot(x - cx, (y - cy) * aspect) / radius;
          const mask = (1 - smooth(0.72, 1.04, d)) * (0.7 + d * 0.3);
          const i = ((y + size) % size) * size + (x + size) % size;
          patches[i] = Math.max(patches[i], mask * strength);
        }
      }
    }
  }

  const segment = (ax: number, ay: number, bx: number, by: number, width: number, strength: number) => {
    const vx = bx - ax;
    const vy = by - ay;
    const length2 = vx * vx + vy * vy;
    const radius = width + 0.65;
    for (let y = Math.max(0, Math.floor(Math.min(ay, by) - radius)); y <= Math.min(size - 1, Math.ceil(Math.max(ay, by) + radius)); y++) {
      for (let x = Math.max(0, Math.floor(Math.min(ax, bx) - radius)); x <= Math.min(size - 1, Math.ceil(Math.max(ax, bx) + radius)); x++) {
        const t = clamp(((x - ax) * vx + (y - ay) * vy) / Math.max(length2, 0.001), 0, 1);
        const distance = Math.hypot(x - ax - vx * t, y - ay - vy * t);
        const mask = (1 - smooth(width * 0.25, radius, distance)) * strength;
        cracks[y * size + x] = Math.max(cracks[y * size + x], mask);
      }
    }
  };

  // 断续分叉，末梢逐渐减细。主裂缝两侧叠加松动骨料的暗边。
  function fracture(x: number, y: number, heading: number, steps: number, main: boolean) {
    let bearing = heading;
    for (let i = 0; i < steps; i++) {
      bearing += (random() - 0.5) * 0.56;
      const angle = bearing + (random() - 0.5) * 1.65;
      const length = (0.04 + random() * 0.105) * pixelsPerUnit;
      const nx = x + Math.cos(angle) * length;
      const ny = y + Math.sin(angle) * length;
      const strength = (0.64 + random() * 0.35) * (1 - smooth(0.6, 1, i / steps));
      if (main) segment(x, y, nx, ny, 1.9, strength * 0.28);
      segment(x, y, nx, ny, main ? 0.28 : 0.14, strength * (main ? 1 : 0.80));
      if (main && random() < 0.15) {
        fracture(x, y, bearing + (random() < 0.5 ? -1 : 1) * 1.24, 4 + random() * 13, false);
      }
      x = nx;
      y = ny;
    }
  }
  for (let p = 0; p < 131; p++) {
    fracture(random() * size, random() * size, random() * Math.PI * 2, 12 + random() * 41, true);
  }

  // 弧形双轨轮胎摩擦印（与裂缝共用遮罩，沿弧逐渐淡出）
  for (let t = 0; t < 25; t++) {
    const cx = random() * size;
    const cy = random() * size;
    const turnRadius = (2.2 + random() * 4.5) * pixelsPerUnit;
    const startAngle = random() * Math.PI * 2;
    const sweep = (0.45 + random() * 0.95) * (random() < 0.5 ? 1 : -1);
    const wheelTrack = 0.72 * pixelsPerUnit;
    const segCount = 30;
    const strength = 0.34 + random() * 0.29;
    for (const offset of [-wheelTrack * 0.5, wheelTrack * 0.5]) {
      const r = turnRadius + offset;
      for (let s = 0; s < segCount; s++) {
        const a0 = startAngle + (sweep * s) / segCount;
        const a1 = startAngle + (sweep * (s + 1)) / segCount;
        const fade = Math.sin(((s + 0.5) / segCount) * Math.PI);
        segment(
          cx + Math.cos(a0) * r,
          cy + Math.sin(a0) * r,
          cx + Math.cos(a1) * r,
          cy + Math.sin(a1) * r,
          2.85,
          strength * fade,
        );
      }
    }
  }

  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const u = x / size;
      const v = y / size;
      const i = y * size + x;
      const m = medium(u, v);
      const f = fine(u, v);
      const weather = broad(u, v) * 0.42 + m * 0.29 + f * 0.29;
      // 柔和油渍/微潮暗斑场（不再形成大片蓝黑深水潭，而是自然的局部油污与微湿反光斑）
      const basin = damp(u, v) * 0.62 + m * 0.26 + f * 0.12;
      const wet = smooth(0.42, 0.86, basin);
      // R 风化明暗，G 局部油渍与微潮暗斑，B 修补块与油渍，A 细龟裂+轮胎擦痕，四种遮罩共用一次采样。
      data.set([weather * 255, wet * 255, patches[i] * 255, cracks[i] * 255], i * 4);
    }
  }
  return texture(data, size, "parking-asphalt-weather");
}

function getSharedWeatherTexture() {
  if (!sharedWeatherTexture) {
    sharedWeatherTexture = createWeather();
  }
  return sharedWeatherTexture;
}

/** 供平面和旋转道路共用的世界投影 UV；避免道路的纹理尺度随编辑器控制点改变。 */
export function applyParkingAsphaltUVs(
  geometry: THREE.BufferGeometry,
  position: readonly number[] = [0, 0, 0],
  rotationY = 0,
) {
  const vertices = geometry.getAttribute("position");
  const uv = new Float32Array(vertices.count * 2);
  const c = Math.cos(rotationY);
  const s = Math.sin(rotationY);
  for (let i = 0; i < vertices.count; i++) {
    const x = vertices.getX(i);
    const z = vertices.getZ(i);
    uv[i * 2] = (x * c + z * s + position[0]) / PARKING_ASPHALT.detailWorldSize;
    uv[i * 2 + 1] = (-x * s + z * c + position[2]) / PARKING_ASPHALT.detailWorldSize;
  }
  geometry.setAttribute("uv", new THREE.BufferAttribute(uv, 2));
  return geometry;
}

/** 首次进入游戏时生成一次，全场共享；由 app 生命周期持有，网格卸载时不销毁。 */
export function getParkingAsphaltMaterial(desert = false, roof = false): THREE.MeshStandardMaterial {
  if (roof) {
    if (roofMaterial) return roofMaterial;
    const asphalt = getParkingAsphaltMaterial();
    roofMaterial = asphalt.clone();
    roofMaterial.name = "roof-concrete";
    roofMaterial.onBeforeCompile = (shader, renderer) => {
      asphalt.onBeforeCompile(shader, renderer);
      shader.fragmentShader = shader.fragmentShader.replace("#include <color_fragment>", `
        #include <color_fragment>
        vec2 p = vParkingWorldXZ;
        float stripZ = p.y - (${siteStripZ});
        if (abs(p.x-.05)<1.54 && abs(stripZ+1.14)<.98) discard;
        // Concrete slab joints, mottled cement and darker tyre scuffs.
        vec2 joint = abs(fract((p+.015*chip)/3.8+.5)-.5)*3.8;
        float seam = 1.-smoothstep(.0,.013,min(joint.x,joint.y));
        float curve = length((p-vec2(-1.,-1.2))*vec2(1.,1.15));
        float marks = 1.-smoothstep(.043,.097,abs(abs(curve-5.1)-.41));
        float wear = marks * smoothstep(.32,.65,parkingWeather.r);
        float contact = 1.-smoothstep(.11,.48,max(abs(stripZ),abs(p.x)-5.86));
        float rim = smoothstep(10.95,11.49,max(abs(p.x),abs(p.y)));
        diffuseColor.rgb *= vec3(1.64,1.45,1.23) * (1.-.18*seam-.46*wear) * (1.-.52*contact-.43*rim);
      `).replace("#include <opaque_fragment>", `
        // Local spill from the cabin doorway, without a fourth dynamic light.
        vec2 door = (vParkingWorldXZ-vec2(-5.05,-9.07))*vec2(.64,.42);
        outgoingLight += diffuseColor.rgb * vec3(1.55,.74,.25) * (1.-smoothstep(.05,1.,dot(door,door)));
        #include <opaque_fragment>
      `);
    };
    roofMaterial.customProgramCacheKey = () => "roof-concrete-v2";
    return roofMaterial;
  }
  if (desert && desertMaterial) return desertMaterial;
  if (!desert && sharedMaterial) return sharedMaterial;
  const aggregate = desert ? getParkingAsphaltMaterial() : createAggregate();
  const weather = getSharedWeatherTexture();
  const material = new THREE.MeshStandardMaterial({
    map: aggregate.map, normalMap: aggregate.normalMap, roughnessMap: aggregate.roughnessMap,
    color: "#e5ebf1",
    metalness: 0,
    roughness: 0.99,
    normalScale: new THREE.Vector2(0.24, 0.24),
    // 干沥青保持克制的低环境反光，潮湿区与积水洼在着色器中按菲涅尔与水膜动态提亮。
    envMapIntensity: 0.26,
    side: THREE.DoubleSide,
  });
  material.name = "parking-weathered-asphalt";
  material.onBeforeCompile = (shader) => {
    shader.uniforms.uParkingWeather = { value: weather };
    shader.uniforms.uParkingRain = parkingRain;
    shader.uniforms.uRoofMask = roofMask;
    shader.vertexShader = shader.vertexShader
      .replace("#include <common>", "#include <common>\nvarying vec2 vParkingWorldXZ;")
      .replace(
        "#include <begin_vertex>",
        "#include <begin_vertex>\nvParkingWorldXZ = (modelMatrix * vec4(position, 1.0)).xz;",
      );
    shader.fragmentShader = shader.fragmentShader
      .replace(
        "#include <common>",
        `#include <common>
        varying vec2 vParkingWorldXZ;
        uniform sampler2D uParkingWeather;
        ${PARKING_WORLD_NOISE_GLSL}`,
      )
      .replace(
        "#include <map_fragment>",
        `#include <map_fragment>
        // 低频扭曲沿断口延伸，细碎石料随机打散纹理边缘。偏移仅约半个遮罩像素。
        vec2 chip = vec2(parkingNoise2(vParkingWorldXZ * 19.0), parkingNoise2(vParkingWorldXZ * 41.0)) - 0.5;
        vec2 weatherUV = (vParkingWorldXZ + 0.028 * chip) / ${PARKING_ASPHALT.weatherWorldSize.toFixed(1)} + 0.5;
        vec4 parkingWeather = texture2D(uParkingWeather, weatherUV);
        // 世界空间次米/厘米级有机噪声 + 骨料微起伏，让水洼沿沥青颗粒缝隙自然蔓延，消除低频遮罩锯齿
        float parkingShoreNoise = parkingNoise2(vParkingWorldXZ * 4.5) * 0.65 + parkingNoise2(vParkingWorldXZ * 14.0) * 0.35;
        float parkingMicroBed = clamp(diffuseColor.g * 3.8, 0.0, 1.0);
        float parkingWetField = parkingWeather.g
          + (parkingShoreNoise - 0.5) * 0.15
          - (parkingMicroBed - 0.5) * 0.08
          - parkingWeather.b * 0.05;

        // 柔和过渡：干燥风化沥青 -> 局部油渍/微潮暗斑 -> 极少量细微湿润光泽（去掉生硬蓝黑水坑）
        float parkingDamp = smoothstep(0.28, 0.70, parkingWetField) * ${PARKING_ASPHALT.dampStrength.toFixed(2)};
        float parkingSoak = smoothstep(0.78, 0.95, parkingWetField) * 0.53;
        float parkingPuddle = 0.0;
        float rain = parkingRainAt(vParkingWorldXZ);
        parkingWaterFilm(rain, parkingWetField, parkingDamp, parkingSoak, parkingPuddle);

        diffuseColor.rgb *= mix(0.69, 1.27, smoothstep(0.20, 0.80, parkingWeather.r));
        diffuseColor.rgb *= 1.0 - parkingWeather.b * 0.74;
        diffuseColor.rgb *= 1.0 - parkingWeather.a * 0.84;
        // 局部油渍/潮斑柔和压暗，保持暖褐暗调而非突兀深蓝切块
        diffuseColor.rgb *= 1.0 - parkingDamp * 0.33 - parkingSoak * 0.19;
        diffuseColor.rgb *= mix(vec3(1.0), vec3(0.62, 0.75, 0.91), parkingSoak * (1.0 - rain));
        diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * vec3(0.76, 0.74, 0.72), parkingPuddle * 0.42);
      `,
      )
      .replace(
        "#include <roughnessmap_fragment>",
        `#include <roughnessmap_fragment>
        roughnessFactor = mix(roughnessFactor, 0.62, parkingDamp);
        roughnessFactor = mix(roughnessFactor, 0.35, parkingSoak);
        roughnessFactor = mix(roughnessFactor, 0.23, parkingPuddle);
        roughnessFactor = mix(roughnessFactor, 0.82, parkingWeather.b * 0.32 * (1.0 - parkingPuddle));
      `,
      )
      .replace(
        "#include <normal_fragment_maps>",
        `#include <normal_fragment_maps>
        // 微湿油渍处轻度柔化骨料颗粒，保留路面真实微纹理
        vec3 parkingBlendN = mix(normal, nonPerturbedNormal, clamp(parkingPuddle * 0.55 + parkingSoak * 0.22, 0.0, 0.72));
        normal = parkingBlendN / max(length(parkingBlendN), 0.0001);
        normal = parkingRainNormal(normal, vParkingWorldXZ, rain * parkingPuddle, length(vViewPosition));
      `,
      )
      .replace(
        "#include <lights_fragment_maps>",
        `#include <lights_fragment_maps>
        float parkingNdotV = clamp(dot(geometryNormal, geometryViewDir), 0.0, 1.0);
        float parkingFres1 = 1.0 - parkingNdotV;
        float parkingFres2 = parkingFres1 * parkingFres1;
        float parkingEnvBoost = 1.0
          + parkingDamp * (0.45 + parkingFres2 * 0.45)
          + parkingSoak * (0.95 + parkingFres2 * 0.65)
          + parkingPuddle * (1.55 + parkingFres2 * 0.95);
        radiance = clamp(radiance, vec3(0.0), vec3(16.0)) * parkingEnvBoost * mix(0.52, 0.83, rain);
        radiance = radiance / (vec3(1.0) + radiance * 0.35);
        #ifdef USE_FOG
          // 雨天雾色就是天空的地平线色，补足静态环境贴图缺少的阴天反射。
          radiance += fogColor * rain * (0.12 + parkingPuddle * 0.48);
        #endif
      `,
      );
  };
  if (desert) {
    const applyWeather = material.onBeforeCompile;
    material.onBeforeCompile = (shader, renderer) => {
      applyWeather.call(material, shader, renderer);
      shader.fragmentShader = shader.fragmentShader.replace("#include <color_fragment>", `
        #include <color_fragment>
        vec2 edge = abs(vParkingWorldXZ);
        float sandNoise = parkingWeather.r * .46 + parkingShoreNoise * .38 + parkingMicroBed * .16;
        float bank = smoothstep(8.6, 11.7, max(edge.x,edge.y) + 2.8 * (sandNoise - .46));
        float drift = smoothstep(.48,.75,sandNoise) * .36;
        vec3 dustColor = vec3(.46,.216,.094) * (.62 + parkingMicroBed) * (1. - .54 * rain);
        diffuseColor.rgb = mix(diffuseColor.rgb * vec3(1.38,1.12,.98), dustColor,
          clamp(bank + drift, .0, 1.) * (1. - .62 * parkingWeather.a));
      `);
    };
  }
  material.customProgramCacheKey = () => desert ? "desert-asphalt-v1" : "parking-asphalt-world-weather-v9";
  material.userData.procedural = true;
  if (desert) desertMaterial = material;
  else sharedMaterial = material;
  return material;
}

export type ParkingPaintVariant = "spot" | "road-edge" | "road-center";

const PAINT_VARIANT_COLORS: Record<ParkingPaintVariant, string> = {
  spot: "#e3e0d6",
  "road-edge": "#e5e0d0",
  "road-center": "#eae8e1",
};

/**
 * 车位标线与道路标线共享的斑驳掉漆 + 干湿水膜联动材质。
 * 复用同一张 uParkingWeather 遮罩，标线穿过潮湿区/水洼时同步变暗反光，并用世界空间噪声做轻微磨损掉漆。
 */
export function getParkingPaintMaterial(variant: ParkingPaintVariant = "spot") {
  const cached = sharedPaintMaterials.get(variant);
  if (cached) return cached;

  const weather = getSharedWeatherTexture();
  const material = new THREE.MeshStandardMaterial({
    color: PAINT_VARIANT_COLORS[variant],
    metalness: 0,
    roughness: 0.86,
    envMapIntensity: 0.28,
    transparent: true,
    depthWrite: false,
    polygonOffset: true,
    polygonOffsetFactor: -1,
    polygonOffsetUnits: -1,
    side: THREE.DoubleSide,
  });
  material.name = `parking-weathered-paint-${variant}`;
  material.onBeforeCompile = (shader) => {
    shader.uniforms.uParkingWeather = { value: weather };
    shader.uniforms.uParkingRain = parkingRain;
    shader.uniforms.uRoofMask = roofMask;
    shader.vertexShader = shader.vertexShader
      .replace("#include <common>", "#include <common>\nvarying vec2 vParkingWorldXZ;")
      .replace(
        "#include <begin_vertex>",
        "#include <begin_vertex>\nvParkingWorldXZ = (modelMatrix * vec4(position, 1.0)).xz;",
      );
    shader.fragmentShader = shader.fragmentShader
      .replace(
        "#include <common>",
        `#include <common>
        varying vec2 vParkingWorldXZ;
        uniform sampler2D uParkingWeather;
        ${PARKING_WORLD_NOISE_GLSL}`,
      )
      .replace(
        "#include <map_fragment>",
        `#include <map_fragment>
        vec4 paintWeather = texture2D(uParkingWeather, vParkingWorldXZ / ${PARKING_ASPHALT.weatherWorldSize.toFixed(1)} + 0.5);
        float paintMacro = parkingNoise2(vParkingWorldXZ * 3.2 + vec2(4.7, 9.2));
        float paintChipMid = parkingNoise2(vParkingWorldXZ * 16.0 + vec2(13.1, 2.4));
        float paintChipFine = parkingNoise2(vParkingWorldXZ * 42.0 + vec2(7.3, 19.6));

        // 轻微斑驳掉漆：裂缝与补丁处掉漆稍重，整体仍保持车位边界清晰可辨
        float paintWear = paintMacro * 0.40 + paintChipMid * 0.38 + paintChipFine * 0.22;
        float paintThreshold = 0.28 + paintWeather.a * 0.26 + paintWeather.b * 0.08;
        float paintCoverage = smoothstep(paintThreshold - 0.08, paintThreshold + 0.13, paintWear);
        // 保留细微残漆颗粒，避免大段完全断开影响停车对齐判读
        diffuseColor.a *= mix(0.14, 0.92, paintCoverage);

        // 胎痕脏污与老化明暗起伏
        diffuseColor.rgb *= mix(0.76, 1.02, paintMacro);
        diffuseColor.rgb *= 1.0 - paintWeather.a * 0.45;

        // 与沥青共享同一干湿/积水场，白线浸在水膜下方时同步压暗并反光
        float paintShoreNoise = parkingNoise2(vParkingWorldXZ * 4.5) * 0.65 + parkingNoise2(vParkingWorldXZ * 14.0) * 0.35;
        float paintWetField = paintWeather.g + (paintShoreNoise - 0.5) * 0.15 - paintWeather.b * 0.05;
        float paintDamp = smoothstep(0.26, 0.62, paintWetField) * ${PARKING_ASPHALT.dampStrength.toFixed(2)};
        float paintSoak = smoothstep(0.62, 0.78, paintWetField) * ${PARKING_ASPHALT.dampStrength.toFixed(2)};
        float paintPuddle = 0.0;
        float rain = parkingRainAt(vParkingWorldXZ);
        parkingWaterFilm(rain, paintWetField, paintDamp, paintSoak, paintPuddle);

        diffuseColor.rgb *= 1.0 - paintDamp * 0.18 - paintSoak * 0.16;
        diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * vec3(0.68, 0.74, 0.80), paintPuddle * 0.5);
      `,
      )
      .replace(
        "#include <roughnessmap_fragment>",
        `#include <roughnessmap_fragment>
        roughnessFactor = mix(roughnessFactor, 0.42, paintDamp);
        roughnessFactor = mix(roughnessFactor, 0.17, paintSoak);
        roughnessFactor = mix(roughnessFactor, 0.055, paintPuddle);
      `,
      )
      .replace(
        "#include <normal_fragment_maps>",
        `#include <normal_fragment_maps>
        normal = parkingRainNormal(normal, vParkingWorldXZ, rain * paintPuddle, length(vViewPosition));`,
      )
      .replace(
        "#include <lights_fragment_maps>",
        `#include <lights_fragment_maps>
        float paintNdotV = clamp(dot(geometryNormal, geometryViewDir), 0.0, 1.0);
        float paintFres1 = 1.0 - paintNdotV;
        float paintFres2 = paintFres1 * paintFres1;
        float paintFres4 = paintFres2 * paintFres2;
        float paintEnvBoost = 1.0
          + paintDamp * (0.65 + paintFres2 * 0.55)
          + paintSoak * (1.2 + paintFres2 * 0.75)
          + paintPuddle * (2.0 + paintFres4 * 1.0);
        radiance = clamp(radiance, vec3(0.0), vec3(16.0)) * paintEnvBoost;
        radiance = radiance / (vec3(1.0) + radiance * 0.36);
        #ifdef USE_FOG
          radiance += fogColor * rain * (0.12 + paintPuddle * 0.48);
        #endif
      `,
      );
  };
  material.customProgramCacheKey = () => `parking-paint-world-weather-v6-${variant}`;
  material.userData.procedural = true;
  sharedPaintMaterials.set(variant, material);
  return material;
}
