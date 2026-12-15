import { useEffect, useLayoutEffect, useMemo, useRef, type RefObject } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { SAND_PERIOD, sandGust } from "../../../config/drivingChallenges";
import { getLighting, useDrivingEnvironment } from "../../../config/drivingEnvironment";
import { DETAIL_LAYER } from "../sceneLayers";

// A single line batch of curved, branching stems. No physics body for dry brush.
function brush() {
  const segments: number[] = [];
  const tip = new THREE.Vector3(), root = new THREE.Vector3();
  const axis = new THREE.Vector3(0,1,0);
  for (let i=0; i<172; i++) {
    tip.setFromSphericalCoords(.21 + Math.random()*.11, Math.acos(2*Math.random()-1), i*2.4);
    root.copy(tip).multiplyScalar(.64).applyAxisAngle(axis, .62);
    segments.push(0,0,0, ...root, ...root, ...tip);
    tip.y *= .55;
    segments.push(...root, ...tip);
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.Float32BufferAttribute(segments, 3));
  return geometry;
}

// Bake tileable turbulence once. Three texture reads per pixel replace a
// multi-octave noise loop on the main view, both mirrors and surround camera.
function turbulence() {
  const size = 256;
  const cells = Float32Array.from({length:size*size}, () => Math.random()-.5);
  const data = new Uint8Array(cells.length);
  function sample(x:number, y:number, n:number) {
    const i = Math.floor(x), j = Math.floor(y);
    const u = THREE.MathUtils.smoothstep(x-i,0,1), v = THREE.MathUtils.smoothstep(y-j,0,1);
    const k = (i+1)%n, a = j*size, b = (j+1)%n*size;
    return (1-v)*((1-u)*cells[a+i]+u*cells[a+k]) + v*((1-u)*cells[b+i]+u*cells[b+k]);
  }
  for (let y=0; y<size; y++) for (let x=0; x<size; x++) {
    let amp=.64, sum=.5;
    for (let n=4; n<=size; n*=2) {
      sum += amp*sample(x*n/size,y*n/size,n);
      amp *= .59;
    }
    data[y*size+x] = Math.min(255, Math.max(0, sum*255));
  }
  const texture = new THREE.DataTexture(data,size,size,THREE.RedFormat);
  texture.wrapS = texture.wrapT = THREE.RepeatWrapping;
  texture.magFilter = THREE.LinearFilter;
  texture.minFilter = THREE.LinearMipmapLinearFilter;
  texture.generateMipmaps = true;
  texture.needsUpdate = true;
  return texture;
}

// The near layer is depth tested beyond the dashboard and the wheel. Opaque
// geometry closer than this (including the instruments) stays visible.
const wallVertex = /* glsl */ `
  uniform vec3 car;
  varying vec3 ray, samplePoint;
  void main(){
    // Keep the sampling plane at the car's depth as the camera orbits. Using
    // unit-length rays here wraps the wind streaks around a sphere.
    vec2 slope = position.xy / vec2(projectionMatrix[0][0], projectionMatrix[1][1]);
    float depth = max(3.,distance(cameraPosition,car));
    vec2 offset = isOrthographic ? slope : slope*depth;
    samplePoint = cameraPosition + vec3(offset,-depth)*mat3(viewMatrix);
    ray = vec3(isOrthographic ? vec2(0.) : slope, -1.) * mat3(viewMatrix);
    vec4 clip = projectionMatrix * vec4(0.,0.,-.86,1.);
    gl_Position = vec4(position.xy*clip.w, clip.zw);
  }
`;

const wallFragment = /* glsl */ `
  varying vec3 ray, samplePoint;
  uniform float time, density;
  uniform sampler2D field;
  uniform vec3 sand, sun;
  void main(){
    vec3 dir = normalize(ray);
    // Both edges travel along +X through the lot. All cameras, including the
    // orthographic reversing camera, sample the same front at the same time.
    float leading = (time-4.25)*12.;
    float trailing = (time-9.5)*10.;
    float inside = min(leading-samplePoint.x, samplePoint.x-trailing);
    vec2 uv = vec2(samplePoint.x-.48*samplePoint.z,samplePoint.y+.35*samplePoint.z);
    vec2 wind = vec2(time*12.,0.);
    float billows = texture2D(field,(uv-wind)*vec2(.022,.035)).r-.5;
    float wisps = texture2D(field,(uv-wind*1.21)*vec2(.054,.13)+billows*.19).r-.5;
    float streaks = texture2D(field,(uv-wind*1.47)*vec2(.068,.68)).r-.5;
    float eddy = billows + wisps*.44 + streaks*.17;
    float front = smoothstep(-2.3,2.3,inside+eddy*.92);
    float veil = mix(density*.24,1.,front);
    float opacity = mix(veil,1.,smoothstep(.83,.99,density));
    float sunward = pow(max(dot(dir,sun),0.),4.);
    vec3 color = sand * max(.20,.96+.46*dir.y+sunward*.57+eddy*.98);
    color += sand * vec3(.30,.44,.53)*max(0.,wisps+.35*streaks);
    gl_FragColor=vec4(color,opacity*smoothstep(.0,.18,density));
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`;

// World-space streaks use the same +X gust direction as the brush. Fading
// distant grains keeps the spray concentrated around the viewer at peak wind.
const grainVertex = /* glsl */ `
  uniform float time, density;
  varying float strength;
  varying float shade;
  void main() {
    float tail = float(gl_VertexID % 2);
    float speed = 10.+position.y*12.;
    vec3 p = position;
    p.x = mod(position.x*40.+time*speed,40.)-20. - speed*.008*tail;
    p.y = .06 + 10.*p.y*p.y;
    p.z = 40.*(p.z-.5);
    vec4 mv = modelViewMatrix * vec4(p,1.);
    gl_Position = projectionMatrix * mv;
    strength = smoothstep(.0,.33,density) * (.78-.53*tail)
      * smoothstep(.86,1.45,-mv.z) * (1.-smoothstep(4.,14.,-mv.z));
    shade = mix(.13,2.42,step(.36,fract(position.x*83.)));
  }
`;

export function Crosswind({clock, carRef}: {
  clock: RefObject<number>;
  carRef: RefObject<THREE.Group | null>;
}) {
  const scene = useThree(state => state.scene);
  const {period,rain} = useDrivingEnvironment();
  const {sun, haze, distance} = useMemo(() => getLighting({period,rain},"desert"),[period,rain]);
  const clearColor = useMemo(() => new THREE.Color(haze),[haze]);
  const clearNear = rain ? 8 : 14;
  const twigs = useMemo(brush, []);
  const brushRef = useRef<THREE.LineSegments>(null);
  const storm = useRef<THREE.Group>(null);
  const uniforms = useMemo(() => ({
    time: {value:0}, density: {value:0}, car: {value:new THREE.Vector3()},
    sand: {value:new THREE.Color()}, sun:{value:new THREE.Vector3()},
    field: {value:turbulence()},
  }), []);
  const seeds = useMemo(() => {
    const points = new Float32Array(6*7800);
    for (let i=0; i<points.length; i+=6) {
      for (let j=0;j<3;j++) points[i+j]=points[i+j+3]=Math.random();
    }
    return points;
  }, []);
  useEffect(() => () => {
    twigs.dispose();
    uniforms.field.value.dispose();
  }, [twigs,uniforms]);
  useLayoutEffect(() => {
    uniforms.sun.value.set(...sun).normalize();
    uniforms.sand.value.set({dawn:"#da9665",day:"#e6ae77",dusk:"#c9804c",night:"#59423a"}[period])
      .multiplyScalar(rain ? .64 : 1);
    return () => {
      if (scene.fog instanceof THREE.Fog) {
        scene.fog.color.copy(clearColor);
        scene.fog.near = clearNear;
        scene.fog.far = distance;
      }
    };
  }, [scene,sun,period,rain,uniforms,clearColor,clearNear,distance]);
  useFrame(() => {
    const t = clock.current % SAND_PERIOD;
    const gust = sandGust(t);
    if (gust > .001) carRef.current?.getWorldPosition(uniforms.car.value);
    uniforms.time.value = t;
    uniforms.density.value = gust;
    if (storm.current) storm.current.visible = gust > .001;
    if (scene.fog instanceof THREE.Fog) {
      const fog = scene.fog;
      const visibility = (1-gust)**1.7;
      fog.near = THREE.MathUtils.lerp(.82, clearNear, visibility);
      fog.far = THREE.MathUtils.lerp(1.72, distance, visibility);
      fog.color.copy(clearColor).lerp(uniforms.sand.value,Math.min(1, gust*2.5));
    }
    if (brushRef.current) {
      // The first brush rolls through before the sand wall envelops the car.
      const x = t < 7 ? (t-3.84)*5.6 : (t-10.45)*4.85;
      brushRef.current.visible = Math.abs(x) < 11.15;
      brushRef.current.position.set(x, .28 + .22*Math.abs(Math.sin(x*2.7)), (t<7?4.28:5.64) + .27*Math.sin(x));
      brushRef.current.rotation.set(x*.53, x*.24, -x/.29);
    }
  });
  return <>
    <lineSegments ref={brushRef} geometry={twigs} layers-mask={1 << DETAIL_LAYER}>
      <lineBasicMaterial color={period === "night" ? "#705038" : "#74431c"} />
    </lineSegments>
    <group ref={storm}>
      <mesh frustumCulled={false} renderOrder={101}>
        <planeGeometry args={[2,2]} />
        <shaderMaterial transparent depthWrite={false} uniforms={uniforms}
          vertexShader={wallVertex} fragmentShader={wallFragment} />
      </mesh>
      <lineSegments frustumCulled={false} layers-mask={1 << DETAIL_LAYER} renderOrder={102}>
        <bufferGeometry><bufferAttribute attach="attributes-position" args={[seeds,3]} /></bufferGeometry>
        <shaderMaterial transparent depthWrite={false} uniforms={uniforms} vertexShader={grainVertex}
          fragmentShader={`
            uniform vec3 sand;
            varying float strength;
            varying float shade;
            void main() {
              gl_FragColor = vec4(sand*shade,strength);
              #include <tonemapping_fragment>
              #include <colorspace_fragment>
            }`} />
      </lineSegments>
    </group>
  </>;
}
