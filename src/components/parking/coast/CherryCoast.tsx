import { Suspense, useLayoutEffect, useRef, useMemo, useEffect } from "react";
import * as THREE from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { getParkingPaintMaterial } from "../parkingAsphalt";
import Petals from "./Petals";
import { SCENERY_LAYER, DETAIL_LAYER } from "../sceneLayers";
import Cape from "./Cape";
import CoastalBackdrop from "./CoastalBackdrop";
import Sakura from "./Sakura";
import Sea from "./Sea";
import Promenade from "./Promenade";
import { SEA_TARGET } from "../../../config/coastChallenge";

export default function CherryCoast({ celebrating = false }: { celebrating?: boolean }) {
  const scenery=useRef<THREE.Group>(null);
  const detail=useRef<THREE.Group>(null);
  useLayoutEffect(()=>{
    scenery.current?.traverse(o=>o.layers.set(SCENERY_LAYER));
    detail.current?.traverse(o=>o.layers.set(DETAIL_LAYER));
  },[]);
  return <group name="cherry-coast">
    <mesh rotation-x={-Math.PI/2} position={[0,-.04,55.3]} receiveShadow renderOrder={2}>
      <planeGeometry args={[250,140]} />
      <meshLambertMaterial color="#62694b" />
    </mesh>
    <Markings />
    <group ref={scenery}>
      <Sea celebrating={celebrating} />
      <Suspense fallback={null}><CoastalBackdrop /></Suspense>
      <group scale={[1,.69,1]}><Cape /></group>
      <Promenade />
    </group>
    <group ref={detail}>
      <Suspense fallback={null}><Sakura /></Suspense>
      <Petals />
    </group>
  </group>;
}

function Markings() {
  const { paint, lines, arrow }=useMemo(()=>{
    const source=getParkingPaintMaterial("road-center");
    const paint=source.clone();
    paint.onBeforeCompile=source.onBeforeCompile;
    paint.customProgramCacheKey=source.customProgramCacheKey;
    paint.color.set("#ebbf5b");
    const pieces: THREE.BufferGeometry[]=[];
    function stripe(x:number,z:number,w:number,d:number,yaw=0) {
      pieces.push(new THREE.PlaneGeometry(w,d).rotateX(-Math.PI/2).rotateY(yaw).translate(x,.002,z));
    }
    for(const z of [-4.85,5.41]) for(let i=-3;i<=3;i++) stripe(i*2,z,.93,.055);
    // Local -Z points to the wheel stop. Rotate with the target bay.
    const arrow = new THREE.Shape();
    arrow.moveTo(0,.69);
    arrow.lineTo(.395,.12);
    arrow.lineTo(.112,.12);
    arrow.lineTo(.112,-.56);
    arrow.lineTo(-.112,-.56);
    arrow.lineTo(-.112,.12);
    arrow.lineTo(-.395,.12);
    arrow.closePath();
    const lines=mergeGeometries(pieces)!;
    pieces.forEach(p=>p.dispose());
    return {paint,lines,arrow};
  },[]);
  useEffect(()=>()=>{paint.dispose();lines.dispose();},[paint,lines]);
  return <>
    <mesh geometry={lines} material={paint} receiveShadow />
    <group position={SEA_TARGET.position} rotation={SEA_TARGET.rotation}>
      <mesh position-y={.009} rotation-x={-Math.PI / 2}>
        <shapeGeometry args={[arrow]} />
        <meshBasicMaterial color="#cbff60" toneMapped={false} />
      </mesh>
    </group>
  </>;
}
