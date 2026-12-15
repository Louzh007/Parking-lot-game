import StreetFront from "./StreetFront";
import { useLayoutEffect, useMemo, useRef } from "react";
import { useGLTF } from "@react-three/drei";
import * as THREE from "three";
import { getLighting, useDrivingEnvironment } from "../../config/drivingEnvironment";

// All buildings and rooftop details share a single instanced draw, including the windows.
const facadeVertex = /* glsl */ `
  varying vec3 world, face;
  varying float seed;
  void main() {
    world = (instanceMatrix * vec4(position,1.)).xyz;
    face = normal;
    seed = fract(float(gl_InstanceID) * .618034);
    gl_Position = projectionMatrix * viewMatrix * vec4(world,1.);
  }
`;
const facadeFragment = /* glsl */ `
  varying vec3 world, face;
  varying float seed;
  uniform vec3 haze, sun, sunlight;
  uniform float lights, visibility;
  void main() {
    float shade = .12 + .18*seed + .14*face.y;
    vec3 concrete = haze * shade + max(dot(face,sun),0.) * sunlight * (.04+.09*seed);
    vec2 grid = vec2(world.x+world.z+seed*3.,world.y) * vec2(1.45+.65*seed, .85);
    vec2 cell = floor(grid);
    vec2 edge = abs(fract(grid)-.5);
    vec2 aa = clamp(fwidth(grid),vec2(.002),vec2(.18));
    vec2 mask = 1.-smoothstep(vec2(.33,.26)-aa, vec2(.33,.26)+aa,edge);
    float pane = mask.x*mask.y*(1.-abs(face.y))*step(.9,world.y);
    float random = fract(sin(dot(cell,vec2(12.9898,78.233))+seed)*4375.5453);
    float lit = step(1.-lights*.39,random);
    vec3 lamp = mix(vec3(.41,.73,1.),vec3(1.,.62,.31),step(.28,seed));
    vec3 glass = concrete*.49 + haze*.09 + lit*lamp*(.42+random*.52);
    vec3 wall = mix(concrete,glass,pane);
    float distanceFade = smoothstep(9., visibility*1.48,length(world-cameraPosition));
    gl_FragColor = vec4(mix(wall,haze,min(.93,distanceFade)),1.);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`;

function blocks(radius: number) {
  let seed = 211;
  const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const matrices: THREE.Matrix4[] = [];
  for (let side = 0; side < 4; side++) {
    const turn = new THREE.Matrix4().makeRotationY(side * Math.PI / 2);
    for (let row = 0; row < 2; row++) {
      const limit = radius + row*9;
      let cursor = -limit;
      while (cursor < limit) {
        const width = 3 + random()*4;
        const depth = 3 + random()*2;
        const height = row === 0 ? 2.2+random()*4 : 4+random()**2*17;
        const x = cursor + width/2;
        const z = limit + 5 + random()*2;
        function box(w: number, h: number, d: number, y: number) {
          const center = new THREE.Vector3(x, y+h/2, z).applyMatrix4(turn);
          const size = side % 2 ? [d,h,w] as const : [w,h,d] as const;
          matrices.push(new THREE.Matrix4().makeScale(...size).setPosition(center));
        }
        box(width,height,depth,0);
        box(width+.12,.14,depth+.12,height);
        box(width*.55,.72,depth*.56,height+.14);
        if (height > 13) box(.066,2.5,.066,height+.86);
        cursor += width + .6 + random()*3;
      }
    }
  }
  return matrices;
}

function Instances({ matrices, children, geometry, material }: {
  matrices: THREE.Matrix4[];
  children?: React.ReactNode;
  geometry?: THREE.BufferGeometry;
  material?: THREE.Material;
}) {
  const ref = useRef<THREE.InstancedMesh>(null);
  useLayoutEffect(() => {
    const mesh = ref.current!;
    matrices.forEach((matrix, i) => mesh.setMatrixAt(i, matrix));
    mesh.instanceMatrix.needsUpdate = true;
    mesh.computeBoundingSphere();
  }, [matrices]);
  return (
    <instancedMesh ref={ref} args={[geometry, material, matrices.length]}>
      {children}
    </instancedMesh>
  );
}

function PerimeterLamps({ radius, brightness, district }: { radius: number; brightness: number; district?: boolean }) {
  const uniforms = useMemo(() => ({ strength: { value: 0 } }), []);
  useLayoutEffect(() => { uniforms.strength.value = brightness; }, [uniforms, brightness]);
  const { scene } = useGLTF(`${import.meta.env.BASE_URL}models/parking-streetlamp.glb`);
  const { parts, pools } = useMemo(() => {
    const posts: THREE.Matrix4[] = [];
    const pools: THREE.Matrix4[] = [];
    for (let side = 0; side < 4; side++) {
      for (const ratio of [-.66, 0, .66]) {
        const post = new THREE.Matrix4().makeRotationY(side * Math.PI/2)
          .multiply(new THREE.Matrix4().makeTranslation(radius*ratio, 0, radius+.46));
        posts.push(post);
        pools.push(post.clone().multiply(new THREE.Matrix4().makeTranslation(0,.008,-.6))
          .multiply(new THREE.Matrix4().makeRotationX(-Math.PI/2)));
      }
    }
    if (district) {
      for (const x of [-5.36, 2.49]) posts.push(new THREE.Matrix4().makeTranslation(x, .106, 0));
    }
    const parts: { mesh: THREE.Mesh<THREE.BufferGeometry,THREE.Material>; transforms: THREE.Matrix4[] }[] = [];
    scene.updateMatrixWorld(true);
    scene.traverse(mesh => {
      if (mesh instanceof THREE.Mesh) parts.push({
        mesh, transforms: posts.map(m => m.clone().multiply(mesh.matrixWorld)),
      });
    });
    return { parts, pools };
  }, [radius, scene, district]);
  return (
    <>
      {parts.map(({ mesh, transforms }) => mesh.material.name === "Warm opal lens"
        ? <Instances matrices={transforms} key={mesh.uuid} geometry={mesh.geometry}>
            <meshStandardMaterial color="#e6d3b0" emissive="#ffd8a2" emissiveIntensity={brightness*18} />
          </Instances>
        : <Instances matrices={transforms} key={mesh.uuid} geometry={mesh.geometry} material={mesh.material} />
      )}
      {brightness > 0 && <Instances matrices={pools}>
        <planeGeometry args={[11,8]} />
        <shaderMaterial transparent depthWrite={false} blending={THREE.AdditiveBlending}
          uniforms={uniforms}
          vertexShader={`
            varying vec2 v;
            void main() {
              v = uv-.5;
              gl_Position = projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);
            }
          `}
          fragmentShader={`
            uniform float strength;
            varying vec2 v;
            void main() {
              float r = length(v);
              gl_FragColor = vec4(1.,.64,.28,strength*.21*pow(max(0.,1.-r*2.),2.));
            }
          `} />
      </Instances>}
    </>
  );
}

export default function ParkingDistrict({ radius, district }: { radius: number; district?: boolean }) {
  const weather = useDrivingEnvironment();
  const light = useMemo(() => getLighting(weather), [weather]);
  const uniforms = useMemo(() => ({
    sun: { value: new THREE.Vector3() }, sunlight: { value: new THREE.Color() },
    haze: { value: new THREE.Color() }, lights: { value: 0 }, visibility: { value: 0 },
  }), []);
  useLayoutEffect(() => {
    uniforms.sun.value.set(...light.sun).normalize();
    uniforms.sunlight.value.set(light.key).multiplyScalar(light.power);
    uniforms.haze.value.set(light.haze);
    uniforms.lights.value = light.windows;
    uniforms.visibility.value = light.distance;
  }, [light, uniforms]);
  const matrices = useMemo(() => blocks(radius + 10), [radius]);
  return (
    <>
      <Instances matrices={matrices}>
        <boxGeometry />
        <shaderMaterial vertexShader={facadeVertex} fragmentShader={facadeFragment}
          uniforms={uniforms} />
      </Instances>
      <StreetFront radius={radius} />
      <PerimeterLamps radius={radius} district={district} brightness={light.windows} />
    </>
  );
}
