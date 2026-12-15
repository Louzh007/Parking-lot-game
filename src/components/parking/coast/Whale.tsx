import { useFrame } from "@react-three/fiber";
import { useEffect, useLayoutEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { useDrivingEnvironment } from "../../../config/drivingEnvironment";

// Loft the body, paired flukes and long pectorals into a single indexed mesh.
// A single morph target lets the tail lag the arc of the body during the breach.
function humpback() {
  const xyz: number[] = [], colors: number[] = [], indices: number[] = [];
  const tint = new THREE.Color();
  function loft(rings: number[][], steps: number, axis: "x" | "y" | "z", side = 1) {
    const base = xyz.length / 3;
    rings.forEach(([x,y,z,a,b], i) => {
      for (let j = 0; j < steps; j++) {
        const angle = Math.PI * 2 * j / steps;
        const u = Math.cos(angle), v = Math.sin(angle);
        if (axis === "x") {
          xyz.push(x, y+a*u, z+b*v);
          const bib = u < -.44 + .09*Math.cos(6*x) && x > -.8;
          tint.setHex(bib ? j%2 ? 0xb6cad0 : 0xe2edeb : u > .32 ? 0x1a3040 : 0x2c495b);
        } else if (axis === "z") {
          xyz.push(x+a*u, y+b*v, z*side);
          tint.setHex(x > -2 && (u > .38 || v < -.35 || z > 1.45) ? 0xe3eeee : 0x233b50);
        } else {
          xyz.push(x+b*v, y, z+a*u);
          tint.setHex(0x1c3546);
        }
        colors.push(tint.r,tint.g,tint.b);
        if (!i) continue;
        const p = base + (i-1)*steps + j, q = base + (i-1)*steps + (j+1)%steps;
        if (side > 0) indices.push(p,q,p+steps, q,q+steps,p+steps);
        else indices.push(p,p+steps,q, q,p+steps,q+steps);
      }
    });
  }
  loft([
    [-3.1,-.24,0,.01,.01],[-2.87,-.19,0,.115,.19],[-2.4,-.06,0,.205,.15],
    [-1.78,.07,0,.31,.245],[-1.22,.14,0,.43,.36],[-.62,.105,0,.582,.5],
    [.05,.02,0,.715,.635],[.7,-.026,0,.75,.66],[1.26,.005,0,.68,.645],
    [1.84,.013,0,.56,.585],[2.49,-.012,0,.42,.49],[2.86,-.03,0,.295,.34],
    [3.09,-.04,0,.16,.16],[3.17,-.03,0,.01,.01],
  ], 28, "x");
  loft([[-1.16,.4,0,.13,.55],[-1.2,.62,0,.082,.27],[-1.36,.806,0,.039,.114],
    [-1.52,.885,0,.007,.007]], 12, "y");
  for (const s of [-1,1]) {
    loft([[-2.93,-.19,0,.19,.08],[-3.02,-.17,.46,.441,.096],[-3.15,-.13,.83,.37,.073],
      [-3.32,-.07,1.14,.24,.05],[-3.62,.02,1.41,.01,.005]], 12, "z", s);
    loft([[.86,-.12,.43,.26,.11],[.66,-.24,.83,.31,.116],[.38,-.46,1.28,.33,.087],
      [-.09,-.72,1.77,.27,.079],[-.39,-.88,2.04,.15,.057],[-.64,-.96,2.19,.01,.01]], 12, "z", s);
    const eye = new THREE.SphereGeometry(.056, 8, 5).translate(1.43,-.072,s*.613);
    const offset = xyz.length / 3;
    xyz.push(...eye.attributes.position.array);
    for (let i=0; i<eye.attributes.position.count; i++) {
      const rim = eye.attributes.position.getY(i) > -.041;
      colors.push(...(rim ? [.45,.52,.57] : [.001,.003,.006]));
    }
    for (const index of eye.index!.array) indices.push(offset+index);
    eye.dispose();
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(xyz, 3));
  g.setAttribute("color", new THREE.Float32BufferAttribute(colors, 3));
  g.setIndex(indices);
  g.computeVertexNormals();
  const flex = xyz.slice();
  for (let i = 0; i < flex.length; i+=3) {
    flex[i+1] += .9 * THREE.MathUtils.smoothstep(-xyz[i],.6,4.1);
  }
  g.morphAttributes.position = [new THREE.Float32BufferAttribute(flex, 3)];
  return g;
}

// Ballistic droplets and mist share one draw, including the initial blow.
function spray() {
  let seed = 769;
  const rand = () => (seed = seed*16807%2147483647) / 2147483647;
  const particles: number[] = [], launches: number[] = [];
  function burst(x: number, start: number, count: number, spread: number, height: number) {
    for (let i=0; i<count; i++) {
      const angle = rand()*Math.PI*2, speed = spread*Math.sqrt(rand());
      particles.push(Math.cos(angle)*speed, height*(.32+.68*rand()), Math.sin(angle)*speed);
      launches.push(x, start + rand()*.38, rand()**3);
    }
  }
  burst(-2.42, .08, 230, 1.1, 7.4);
  burst(-2.42, .96, 280, 2.2, 5.6);
  burst(2.36, 2.41, 560, 3.35, 6.9);
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.Float32BufferAttribute(particles,3));
  geometry.setAttribute("launch", new THREE.Float32BufferAttribute(launches,3));
  return geometry;
}

export default function Whale({ celebrating, elapsed }: {
  celebrating: boolean;
  elapsed: { value: number };
}) {
  const body = useRef<THREE.Mesh>(null);
  const mist = useRef<THREE.Points>(null);
  const night = useDrivingEnvironment(s => s.period === "night");
  const whale = useMemo(humpback, []);
  const droplets = useMemo(spray, []);
  const uniforms = useMemo(() => ({ elapsed, gain: {value: night ? .3 : 1} }), [elapsed,night]);
  useEffect(() => () => { whale.dispose(); droplets.dispose(); }, [whale,droplets]);
  const start = useRef<number | null>(null);
  useLayoutEffect(() => { start.current = null; }, [celebrating]);
  useFrame(({clock}) => {
    if (!body.current || !mist.current) return;
    start.current ??= clock.elapsedTime;
    const age = clock.elapsedTime - start.current;
    const t = celebrating ? age : (age+15)%18-2;
    elapsed.value = t;
    mist.current.visible = t > 0 && t < 4.3;
    const offset = t - 1.89;
    body.current.visible = Math.abs(offset) < 1.14;
    if (!body.current.visible) return;
    body.current.position.set(-.32+2.64*offset, 2.95-5.8*offset*offset, 0);
    body.current.rotation.set(-.14-.65*Math.cos(3*offset+1.35), -.13, -.94*offset+.08, "YZX");
    body.current.morphTargetInfluences![0] = .46+.5*Math.sin(4*offset-.77);
  });
  return <group position={[0,-.82,-24]}>
    <mesh ref={body} args={[whale]}>
      <meshStandardMaterial vertexColors roughness={.38} />
    </mesh>
    <points ref={mist} geometry={droplets} frustumCulled={false}>
      <shaderMaterial transparent depthWrite={false} uniforms={uniforms}
        vertexShader={`
          attribute vec3 launch;
          uniform float elapsed;
          varying float alpha;
          void main() {
            float age = elapsed-launch.y;
            vec3 p = vec3(launch.x,-5.4*age*age,0.) + position*age;
            vec4 view = modelViewMatrix*vec4(p,1.);
            gl_Position = projectionMatrix*view;
            gl_PointSize = (52.+460.*launch.z)/max(1.,-view.z);
            alpha = smoothstep(.0,.075,p.y)*(1.-smoothstep(.42,1.32,age))*(.84-.6*launch.z);
          }
        `}
        fragmentShader={`
          uniform float gain;
          varying float alpha;
          void main() {
            float mask = 1.-smoothstep(.08,.5,length(gl_PointCoord-.5));
            gl_FragColor = vec4(vec3(.89,.95,1.)*gain,mask*alpha);
            #include <colorspace_fragment>
          }
        `} />
    </points>
  </group>;
}
