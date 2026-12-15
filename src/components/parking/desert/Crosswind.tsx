import { useEffect, useMemo, useRef, type RefObject } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { sandGust } from "../../../config/drivingChallenges";
import { DETAIL_LAYER } from "../sceneLayers";

// A single line batch of curved, branching stems. No physics body for dry brush.
function brush() {
  const segments: number[] = [];
  const tip = new THREE.Vector3(), root = new THREE.Vector3();
  for (let i=0; i<122; i++) {
    tip.setFromSphericalCoords(.21 + Math.random()*.11, Math.acos(2*Math.random()-1), i*2.4);
    root.copy(tip).multiplyScalar(.64).applyAxisAngle(new THREE.Vector3(0,1,0), .62);
    segments.push(0,0,0, ...root, ...root, ...tip);
    tip.y *= .55;
    segments.push(...root, ...tip);
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.Float32BufferAttribute(segments, 3));
  return geometry;
}

export function Crosswind({clock, night}: {clock: RefObject<number>; night: boolean}) {
  const twigs = useMemo(brush, []);
  const brushRef = useRef<THREE.LineSegments>(null);
  const clouds = useRef<THREE.Points>(null);
  const uniforms = useMemo(() => ({time: {value:0}, density: {value:0}}), []);
  const seeds = useMemo(() => Float32Array.from({ length: 3*360 }, () => Math.random()), []);
  useEffect(() => () => twigs.dispose(), [twigs]);
  useFrame(() => {
    const t = clock.current % 19;
    const gust = sandGust(t);
    uniforms.time.value = t;
    uniforms.density.value = gust * (night ? .45 : 1);
    if (clouds.current) clouds.current.visible = gust > .001;
    if (brushRef.current) {
      const x = (t-5.6)*4.45;
      brushRef.current.visible = Math.abs(x) < 11.15;
      brushRef.current.position.set(x, .28 + .18*Math.abs(Math.sin(x*2.7)), 3.4 + .29*Math.sin(x));
      brushRef.current.rotation.set(x*.53, x*.24, -x/.29);
    }
  });
  return <>
    <lineSegments ref={brushRef} geometry={twigs} layers-mask={1 << DETAIL_LAYER}>
      <lineBasicMaterial color={night ? "#705038" : "#74431c"} />
    </lineSegments>
    <points ref={clouds} frustumCulled={false} layers-mask={1 << DETAIL_LAYER} renderOrder={6}>
      <bufferGeometry><bufferAttribute attach="attributes-position" args={[seeds,3]} /></bufferGeometry>
      <shaderMaterial transparent depthWrite={false} uniforms={uniforms} vertexShader={`
        uniform float time, density;
        varying float strength;
        void main() {
          vec3 p = position;
          p.x = mod(p.x*36. + time*(6.+p.y*3.),36.) - 18.;
          p.z = 30.*(p.z-.5) + .4*sin(time+p.x);
          p.y = .08 + p.y*p.y*3.2;
          vec4 mv = modelViewMatrix*vec4(p,1.);
          gl_Position=projectionMatrix*mv;
          gl_PointSize=clamp(2100./max(1.,-mv.z),1.,340.);
          strength=density*.26*smoothstep(.3,2.,-mv.z);
        }`} fragmentShader={`
          varying float strength;
          void main() {
            float a = 1.-smoothstep(.08,.5,length(gl_PointCoord-.5));
            gl_FragColor = vec4(.86,.52,.25,strength*a*a);
          }`} />
    </points>
  </>;
}
