import * as THREE from "three";

/** 按项目半比例车辆尺度（车长约 2.4 单位）标定：暖灰干燥风化沥青 + 细网状龟裂 + 轮胎印 + 柔和油渍微反光。 */
export const PARKING_ASPHALT = {
  detailWorldSize: 1.35,
  weatherWorldSize: 32,
  detailResolution: 512,
  weatherResolution: 1024,
  dampStrength: 0.72,
  puddleStrength: 0.38,
} as const;

let sharedMaterial: THREE.MeshStandardMaterial | null = null;
let sharedWeatherTexture: THREE.DataTexture | null = null;
const sharedPaintMaterials = new Map<string, THREE.MeshStandardMaterial>();

/** 轻量世界空间 2D 噪声函数（无 pow，兼容 Metal/WebGL，用于有机水洼边界与标线斑驳掉漆） */
const PARKING_WORLD_NOISE_GLSL = /* glsl */ `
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
  const low = noiseGrid(25, random);
  const mid = noiseGrid(143, random);
  const height = new Float32Array(size * size);
  const color = new Uint8Array(size * size * 4);
  const roughness = new Uint8Array(size * size * 4);
  const normal = new Uint8Array(size * size * 4);

  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const i = y * size + x;
      const n = mid(x / size, y / size);
      const grain = random();
      const stone = smooth(0.57, 0.81, n * 0.62 + grain * 0.38);
      // 暖灰干沥青颗粒基调，在黄昏暖光下自然呈现写实室外沥青质感
      const value = 48 + low(x / size, y / size) * 8 + grain * 5 + stone * 10;
      height[i] = n * 0.55 + grain * 0.26 + stone * 0.13;
      color.set([value * 1.03, value * 1.01, value * 0.96, 255], i * 4);
      const r = 231 + grain * 15 - stone * 7;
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
  for (let p = 0; p < 72; p++) {
    const cx = random() * size;
    const cy = random() * size;
    const halfW = (0.28 + random() * 0.72) * pixelsPerUnit;
    const halfH = (0.42 + random() * 1.1) * pixelsPerUnit;
    const angle = random() * Math.PI;
    const c = Math.cos(angle);
    const s = Math.sin(angle);
    const radius = Math.ceil(Math.hypot(halfW, halfH) + 2);
    for (let y = Math.max(0, Math.floor(cy - radius)); y <= Math.min(size - 1, cy + radius); y++) {
      for (let x = Math.max(0, Math.floor(cx - radius)); x <= Math.min(size - 1, cx + radius); x++) {
        const dx = x - cx;
        const dy = y - cy;
        const edge = Math.max(Math.abs(dx * c + dy * s) / halfW, Math.abs(-dx * s + dy * c) / halfH);
        const mask = 1 - smooth(0.88, 1.08, edge + (fine(x / size, y / size) - 0.5) * 0.15);
        patches[y * size + x] = Math.max(patches[y * size + x], mask);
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

  // 密集细锐分叉沥青龟裂纹（网状分支，贴近真实老旧停车场路面）。
  for (let p = 0; p < 240; p++) {
    let x = 8 + random() * (size - 16);
    let y = 8 + random() * (size - 16);
    let angle = random() * Math.PI * 2;
    const steps = 6 + Math.floor(random() * 10);
    for (let step = 0; step < steps; step++) {
      angle += (random() - 0.5) * 1.1;
      const length = (0.12 + random() * 0.30) * pixelsPerUnit;
      const nx = x + Math.cos(angle) * length;
      const ny = y + Math.sin(angle) * length;
      segment(x, y, nx, ny, 0.18 + random() * 0.24, 0.55 + random() * 0.32);
      if (step % 2 === 1 && random() < 0.72) {
        const branchAngle = angle + (random() < 0.5 ? -1 : 1) * (0.48 + random() * 0.65);
        const bx = nx + Math.cos(branchAngle) * length * 1.15;
        const by = ny + Math.sin(branchAngle) * length * 1.15;
        segment(nx, ny, bx, by, 0.15, 0.48);
        if (random() < 0.45) {
          const subAngle = branchAngle + (random() < 0.5 ? -1 : 1) * 0.6;
          segment(bx, by, bx + Math.cos(subAngle) * length * 0.85,
            by + Math.sin(subAngle) * length * 0.85, 0.12, 0.38);
        }
      }
      x = nx;
      y = ny;
    }
  }

  // 弧形双轨轮胎摩擦印（弯道转向留下的柔和橡胶暗痕，写入 patches 通道与补丁叠加）
  for (let t = 0; t < 26; t++) {
    const cx = random() * size;
    const cy = random() * size;
    const turnRadius = (2.2 + random() * 4.5) * pixelsPerUnit;
    const startAngle = random() * Math.PI * 2;
    const sweep = (0.45 + random() * 0.95) * (random() < 0.5 ? 1 : -1);
    const wheelTrack = 0.72 * pixelsPerUnit;
    const segCount = 14;
    const strength = 0.24 + random() * 0.22;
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
          0.95,
          strength * fade * 0.62,
        );
      }
    }
  }

  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const u = x / size;
      const v = y / size;
      const i = y * size + x;
      const weather = broad(u, v) * 0.46 + medium(u, v) * 0.38 + fine(u, v) * 0.16;
      // 柔和油渍/微潮暗斑场（不再形成大片蓝黑深水潭，而是自然的局部油污与微湿反光斑）
      const basin = damp(u, v) * 0.62 + medium(u, v) * 0.26 + fine(u, v) * 0.12;
      const wet = smooth(0.42, 0.86, basin);
      // R 风化明暗，G 局部油渍与微潮暗斑，B 修补块，A 细龟裂+轮胎擦痕，四种遮罩共用一次采样。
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
export function getParkingAsphaltMaterial() {
  if (sharedMaterial) return sharedMaterial;
  const aggregate = createAggregate();
  const weather = getSharedWeatherTexture();
  const material = new THREE.MeshStandardMaterial({
    ...aggregate,
    color: "#c6c9c8",
    metalness: 0,
    roughness: 0.99,
    normalScale: new THREE.Vector2(0.15, 0.15),
    // 干沥青保持克制的低环境反光，潮湿区与积水洼在着色器中按菲涅尔与水膜动态提亮。
    envMapIntensity: 0.26,
    side: THREE.DoubleSide,
  });
  material.name = "parking-weathered-asphalt";
  material.onBeforeCompile = (shader) => {
    shader.uniforms.uParkingWeather = { value: weather };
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
        vec4 parkingWeather = texture2D(uParkingWeather, vParkingWorldXZ / ${PARKING_ASPHALT.weatherWorldSize.toFixed(1)} + 0.5);
        // 世界空间次米/厘米级有机噪声 + 骨料微起伏，让水洼沿沥青颗粒缝隙自然蔓延，消除低频遮罩锯齿
        float parkingShoreNoise = parkingNoise2(vParkingWorldXZ * 4.5) * 0.65 + parkingNoise2(vParkingWorldXZ * 14.0) * 0.35;
        float parkingMicroBed = clamp(diffuseColor.g * 3.8, 0.0, 1.0);
        float parkingWetField = parkingWeather.g
          + (parkingShoreNoise - 0.5) * 0.15
          - (parkingMicroBed - 0.5) * 0.08
          - parkingWeather.b * 0.05;

        // 柔和过渡：干燥风化沥青 -> 局部油渍/微潮暗斑 -> 极少量细微湿润光泽（去掉生硬蓝黑水坑）
        float parkingDamp = smoothstep(0.28, 0.70, parkingWetField) * ${PARKING_ASPHALT.dampStrength.toFixed(2)};
        float parkingSoak = smoothstep(0.64, 0.88, parkingWetField) * ${PARKING_ASPHALT.dampStrength.toFixed(2)};
        float parkingPuddle = smoothstep(0.80, 0.94, parkingWetField) * ${PARKING_ASPHALT.puddleStrength.toFixed(2)};

        diffuseColor.rgb *= mix(0.70, 1.22, smoothstep(0.20, 0.80, parkingWeather.r));
        diffuseColor.rgb *= 1.0 - parkingWeather.b * 0.34;
        diffuseColor.rgb *= 1.0 - parkingWeather.a * 0.62;
        // 局部油渍/潮斑柔和压暗，保持暖褐暗调而非突兀深蓝切块
        diffuseColor.rgb *= 1.0 - parkingDamp * 0.22 - parkingSoak * 0.18;
        diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * vec3(0.76, 0.74, 0.72), parkingPuddle * 0.42);
      `,
      )
      .replace(
        "#include <roughnessmap_fragment>",
        `#include <roughnessmap_fragment>
        roughnessFactor = mix(roughnessFactor, 0.56, parkingDamp);
        roughnessFactor = mix(roughnessFactor, 0.30, parkingSoak);
        roughnessFactor = mix(roughnessFactor, 0.14, parkingPuddle);
        roughnessFactor = mix(roughnessFactor, 0.82, parkingWeather.b * 0.32 * (1.0 - parkingPuddle));
      `,
      )
      .replace(
        "#include <normal_fragment_maps>",
        `#include <normal_fragment_maps>
        // 微湿油渍处轻度柔化骨料颗粒，保留路面真实微纹理
        vec3 parkingBlendN = mix(normal, nonPerturbedNormal, clamp(parkingPuddle * 0.55 + parkingSoak * 0.22, 0.0, 0.72));
        normal = parkingBlendN / max(length(parkingBlendN), 0.0001);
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
        radiance = clamp(radiance, vec3(0.0), vec3(16.0)) * parkingEnvBoost;
        radiance = radiance / (vec3(1.0) + radiance * 0.35);
      `,
      );
  };
  material.customProgramCacheKey = () => "parking-asphalt-world-weather-v7";
  material.userData.procedural = true;
  sharedMaterial = material;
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
        float paintPuddle = smoothstep(0.76, 0.85, paintWetField) * ${PARKING_ASPHALT.puddleStrength.toFixed(2)};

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
      `,
      );
  };
  material.customProgramCacheKey = () => `parking-paint-world-weather-v4-${variant}`;
  material.userData.procedural = true;
  sharedPaintMaterials.set(variant, material);
  return material;
}
