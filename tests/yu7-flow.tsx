import { Suspense, useMemo, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, useGLTF } from '@react-three/drei';
import * as THREE from 'three';
import FlowLines from '../src/components/FlowLines';
import { getVehicleConfig } from '../src/config/vehicles';
import { BloomEffect } from '../src/components/BloomEffect';

const config=getVehicleConfig('xiaomi-yu7');
function Preview({speed,color,report}:{speed:number;color:[number,number,number];report:(value:unknown)=>void}){
 const source=useGLTF(config.modelPath);
 const scene=useMemo(()=>source.scene.clone(true),[source.scene]);
 const speedRef=useRef(speed);speedRef.current=speed;
 const flowRef=useRef<THREE.Group>(null);
 const nextReport=useRef(0);
 useFrame((state)=>{
  if(!flowRef.current || state.clock.elapsedTime<nextReport.current)return;
  nextReport.current=state.clock.elapsedTime+.25;
  const meshes:THREE.Mesh[]=[];flowRef.current.traverse(n=>{if(n instanceof THREE.Mesh)meshes.push(n);});
  const first=meshes[0]?.material as THREE.ShaderMaterial|undefined;
  if(!first?.uniforms)return;
  const bounds=new THREE.Box3().setFromObject(flowRef.current);
  const uvChecks=meshes.map(m=>{
   const uv=m.geometry.attributes.uv,pos=m.geometry.attributes.position;
   let left=Infinity,right=-Infinity,leftU=0,rightU=0;
   for(let i=0;i<pos.count;i++){
    const x=pos.getX(i);if(x<left){left=x;leftU=uv.getX(i);}if(x>right){right=x;rightU=uv.getX(i);}
   }
   return leftU<.001&&rightU>.999;
  });
  report({meshes:meshes.length,sevenStreams:meshes.length===7,
   longitudinalUVs:uvChecks.every(Boolean),extendsBeyondBody:bounds.min.x < -3 && bounds.max.x > 3,
   speed,visible:flowRef.current.children[0]?.visible,opacity:first.uniforms.uVisibility.value,
   signedTravel:first.uniforms.uTravel.value,intensity:first.uniforms.uIntensity.value,
   glowWidth:first.uniforms.uGlowWidth.value,singleSurface:first.side===THREE.FrontSide,
   color:first.uniforms.uColor.value.toArray(),noDepthWrite:meshes.every(m=>!(m.material as THREE.ShaderMaterial).depthWrite)});
 });
 return <><primitive object={scene}/><group ref={flowRef}><FlowLines modelPath={config.flow.path}
  speedRef={speedRef} color={color} scale={config.flow.scale} position={config.flow.position} intensity={config.flow.intensity}
  glowWidth={config.flow.glowWidth} doubleSided={config.flow.doubleSided}/></group></>;
}
function App(){
 const [speed,setSpeed]=useState(.35);
 const [color,setColor]=useState<[number,number,number]>([.01,.313,.12]);
 const [report,setReport]=useState<unknown>({loading:true});
 return <main><h1>YU7 流光检查</h1><div><button onClick={()=>setSpeed(.35)}>前进</button><button onClick={()=>setSpeed(-.35)}>倒车</button><button onClick={()=>setSpeed(0)}>停止</button><button onClick={()=>setColor([.12,.42,1])}>蓝色流光</button><button onClick={()=>setColor([.01,.313,.12])}>绿色流光</button></div>
 <div id="canvas"><Canvas camera={{position:[.4,1.6,4.6],fov:43}}>
 <color attach="background" args={['#30393f']}/><ambientLight intensity={2}/><directionalLight position={[2,4,3]} intensity={4}/>
 <Suspense fallback={null}><Preview speed={speed} color={color} report={setReport}/></Suspense><gridHelper args={[12,48]}/><OrbitControls target={[.1,.4,0]}/><BloomEffect/>
 </Canvas></div><pre id="report">{JSON.stringify(report,null,2)}</pre></main>;
}
const root=createRoot(document.getElementById('root')!);root.render(<App/>);
if(import.meta.hot)import.meta.hot.dispose(()=>root.unmount());
