import { useFrame } from "@react-three/fiber";
import { flightEvent } from "../../../config/drivingChallenges";
import { useEffect, useMemo } from "react";
import * as THREE from "three";
import { useDrivingEnvironment } from "../../../config/drivingEnvironment";
import { crossingLights, deckStops, towers, perimeter } from "../../../config/carrierLayout";
import Aircraft from "./Aircraft";
import Deck from "./Deck";
import Ocean from "./Ocean";
import Island from "./Island";
import Service from "./Service";

const steel=0x666c73, rail=0x96999d, shadow=0x353b43, gold=0xe8ac39;
const height=5.05;
function fittings(){
  const cube=new THREE.BoxGeometry(), p=new THREE.Vector3(), n=new THREE.Vector3();
  const tint=new THREE.Color(), q=new THREE.Quaternion();
  const points:number[]=[], normals:number[]=[], colors:number[]=[], indices:number[]=[];
  const lamps:number[]=[], glow:number[]=[], litIndices:number[]=[];
  function box(x:number,y:number,z:number,w:number,h:number,d:number,c:number,yaw=0,pitch=0,lit=false) {
    const xyz=lit ? lamps : points, rgb=lit ? glow : colors, index=lit ? litIndices : indices;
    const start=xyz.length/3;
    q.setFromEuler(new THREE.Euler(pitch,yaw,0,"YXZ"));
    tint.setHex(c);
    for(let i=0;i<cube.attributes.position.count;i++){
      p.fromBufferAttribute(cube.attributes.position,i);
      p.set(p.x*w,p.y*h,p.z*d).applyQuaternion(q);
      xyz.push(x+p.x,y+p.y,z+p.z);
      rgb.push(tint.r,tint.g,tint.b);
      if(!lit){
        n.fromBufferAttribute(cube.attributes.normal,i).applyQuaternion(q);
        normals.push(n.x,n.y,n.z);
      }
    }
    for(const i of cube.index!.array) index.push(start+i);
  }
  // Recessed service decks, steel fascia, kick rails and stanchions.
  box(-.35,-4.05,-10,12.75,7.4,129,shadow);
  for(let i=0;i<perimeter.length;i++){
    const [x,z]=perimeter[i], [X,Z]=perimeter[(i+1)%perimeter.length];
    const len=Math.hypot(X-x,Z-z), yaw=Math.atan2(X-x,Z-z);
    const a=(X-x)/len,b=(Z-z)/len;
    const beam=(offset:number,y:number,w:number,h:number,color:number)=>
      box((x+X)/2+b*offset,y,(z+Z)/2-a*offset,w,h,len,color,yaw);
    beam(0,-.26,.16,.51,steel);
    beam(.38,-.58,1.13,.09,shadow);
    beam(.94,-.12,.036,.036,rail);
    beam(.94,-.32,.021,.021,steel);
    beam(-.046,.012,.08,.025,rail);
    for(let t=.27;t<len;t+=1.1){
      const u=x+t*a, v=z+t*b;
      box(u+.94*b,-.36,v-.94*a,.04,.5,.04,rail,yaw);
      box(u+.42*b,-.65,v-.42*a,1.11,.13,.07,steel,yaw);
    }
  }
  // Exposed outboard grate along the outer edge.
  for(let i=0;i<11;i++) box(6.86+i*.078,-.145,8.5,.014,.016,26.95,steel);
  for(let z=-4.9;z<22;z+=.13) box(7.28,-.147,z,.91,.018,.012,steel);
  for(const [x1,x2,z1,z2] of deckStops){
    const vertical=z2-z1>x2-x1, count=Math.ceil(Math.max(z2-z1,x2-x1)/1.8);
    for(let i=0;i<count;i++){
      const dx=(x2-x1)/(vertical?1:count),dz=(z2-z1)/(vertical?count:1);
      const x=x1+dx*(vertical?.5:i+.5),z=z1+dz*(vertical?i+.5:.5);
      box(x,.043,z,dx,.086,dz,i%2?steel:shadow);
      box(x,.093,z,.079,.024,.079,i%5===0?0xff5727:0x75b8d2,0,0,true);
    }
  }
  // Broken turn guide leads from the side apron into the narrow port aisle.
  for(let i=0;i<7;i++) {
    const a=(i+.5)*Math.PI/14;
    box(-.53-2.62*Math.sin(a),.005,-13.07+2.62*Math.cos(a),.33,.008,.085,gold,-a);
  }
  for(const x of [-3.15,3.15]) {
    const z=x<0?-13.85:-16.4;
    for(const sign of [-1,1]) box(x+sign*.22,.006,z,.115,.01,.72,gold,sign*.73);
  }
  for(const z of crossingLights){
    box(6.61,.41,z,.145,.82,.145,shadow);
    box(6.61,.89,z,.28,.32,.28,steel);
  }
  for(const [x,z] of towers){
    box(x,.077,z,.62,.154,.62,shadow);
    const yaw=x>0?-.67:.72;
    box(x,height-.35,z,.86,.055,.55,shadow);
    for(const s of [-1,1]) {
      for(const t of [-1,1]) box(x+s*.164,height/2,z+t*.164,.045,height,.045,steel);
      for(let i=0;i<9;i++){
        box(x+s*.164,.27+i*.54,z,.027,.028,.62,rail,0,i%2?1.04:-1.04);
        box(x,.27+i*.54,z+s*.164,.027,.028,.62,rail,Math.PI/2,i%2?1.04:-1.04);
      }
      for(let k=-1;k<=1;k++){
        const dx=k*.285;
        const u=x+Math.cos(yaw)*dx,v=z-Math.sin(yaw)*dx;
        box(u,height+s*.15,v,.258,.236,.18,shadow,yaw,.34);
        box(u+.092*Math.sin(yaw),height+s*.15-.034,v+.092*Math.cos(yaw),.222,.201,.016,0xffe3b5,yaw,.34,true);
      }
    }
  }
  cube.dispose();
  const metal=new THREE.BufferGeometry(), glass=new THREE.BufferGeometry();
  metal.setAttribute("position",new THREE.Float32BufferAttribute(points,3));
  metal.setAttribute("normal",new THREE.Float32BufferAttribute(normals,3));
  metal.setAttribute("color",new THREE.Float32BufferAttribute(colors,3));
  metal.setIndex(indices);
  glass.setAttribute("position",new THREE.Float32BufferAttribute(lamps,3));
  glass.setAttribute("color",new THREE.Float32BufferAttribute(glow,3));
  glass.setIndex(litIndices);
  const data=new Uint8Array(64*64*4);
  for(let i=0;i<4096;i++){
    const r=Math.hypot(i%64-31.5,Math.floor(i/64)-31.5)/32;
    data.set([255,255,255,Math.round(255*Math.max(0,1-r)**3)],i*4);
  }
  const halo=new THREE.DataTexture(data,64,64);
  halo.magFilter=THREE.LinearFilter;
  halo.needsUpdate=true;
  return {metal,glass,halo};
}

export default function Carrier({clock}: {clock: React.RefObject<number>}){
  const lamp = useMemo(()=>new THREE.MeshBasicMaterial({toneMapped:false}),[]);
  useEffect(()=>()=>lamp.dispose(),[lamp]);
  useFrame(()=>{
    const {closed}=flightEvent(clock.current);
    if (closed) lamp.color.setRGB(5,.045,.014);
    else lamp.color.setRGB(.025,3.5,.64);
  });
  const period=useDrivingEnvironment(s=>s.period);
  const gain={dusk:1,day:.04,night:1.12,dawn:.5}[period];
  const {metal,glass,halo}=useMemo(fittings,[]);
  useEffect(()=>()=>{metal.dispose();glass.dispose();halo.dispose();},[metal,glass,halo]);
  return <group name="open-sea">
    <Ocean timer={clock} />
    <Deck />
    <group position={[6.61,1.07,0]}>
      {crossingLights.map(z=><mesh key={z} position-z={z} material={lamp}><sphereGeometry args={[.13,10,7]} /></mesh>)}
    </group>
    <group scale={1.52}><Island /><Aircraft clock={clock} /></group>
    <Service />
    <mesh geometry={metal} receiveShadow castShadow><meshLambertMaterial vertexColors /></mesh>
    <mesh geometry={glass}><meshBasicMaterial vertexColors toneMapped={false} color={[gain*4.5,gain*4.5,gain*4.5]} /></mesh>
    {towers.map(([x,z])=><sprite key={z} position={[x,height,z]} scale={[3.2,3.2,1]}>
      <spriteMaterial map={halo} opacity={gain*.63} color="#ffdcad" blending={THREE.AdditiveBlending} transparent depthWrite={false} />
    </sprite>)}
    <pointLight position={[5.5,4.55,5.9]} distance={13} color="#ffdaa2" intensity={gain*142} />
    <pointLight position={[-7.65,4.25,.58]} distance={14} color="#ffda9a" intensity={gain*143} />
    <pointLight position={[-6,4,-11]} distance={15} color="#ffd69b" intensity={gain*106} />
    <pointLight position={[10.2,3.85,-9.7]} distance={8.6} color="#ffe1af" intensity={gain*59} />
  </group>;
}
