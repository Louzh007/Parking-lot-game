import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { DRACOLoader } from 'three/examples/jsm/loaders/DRACOLoader.js';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { VEHICLE_INTERACTIONS, getVehicleInteraction, playVehicleInteraction } from '../src/components/vehicleDoors.js';

const checks=[];
const report=(model,name,pass,detail)=>{
 checks.push({model,name,pass,detail});
 document.querySelector('#results').textContent=JSON.stringify(checks,null,2);
};
const draco=new DRACOLoader().setDecoderPath('https://www.gstatic.com/draco/versioned/decoders/1.5.5/');
const loader=new GLTFLoader().setDRACOLoader(draco);
const scene=new THREE.Scene(); scene.background=new THREE.Color('#343f46');
const view=document.querySelector('#view');
const renderer=new THREE.WebGLRenderer({antialias:true}); renderer.setPixelRatio(Math.min(devicePixelRatio,2));
renderer.setSize(view.clientWidth,520);view.append(renderer.domElement);
const camera=new THREE.PerspectiveCamera(36,view.clientWidth/520,.01,100);camera.position.set(3.2,1.8,3.8);
const controls=new OrbitControls(camera,renderer.domElement);controls.target.set(.1,.4,0);controls.update();
scene.add(new THREE.HemisphereLight(0xffffff,0x657178,3));
for (const p of [[3,5,2],[-3,3,-3]]) {const l=new THREE.DirectionalLight(0xffffff,3);l.position.set(...p);scene.add(l);}
scene.add(new THREE.GridHelper(8,32,0x7d9188,0x4b5f58));
const assets=[];let active,mixer;
function show(asset){
 if(active)scene.remove(active.scene);
 mixer?.stopAllAction();active=asset;scene.add(asset.scene);mixer=new THREE.AnimationMixer(asset.scene);
}
function rear(open){for(const name of ['zuohoumen','youhoumen']){
 const action=mixer.clipAction(active.animations.find(c=>c.name===name+'动作'));
 action.setLoop(THREE.LoopOnce,1);action.clampWhenFinished=true;playVehicleInteraction(action,open);
}}
document.querySelector('#open').onclick=()=>rear(true);
document.querySelector('#close').onclick=()=>rear(false);
document.querySelector('#flip').onclick=()=>{camera.position.z*=-1;controls.update();};
let previous=performance.now();renderer.setAnimationLoop(()=>{const now=performance.now();mixer?.update(Math.min((now-previous)/1000,.05));previous=now;renderer.render(scene,camera);});
function signature(root){const mats=new Set();let triangles=0;root.traverse(n=>{if(n.isMesh){triangles+=(n.geometry.index?.count??n.geometry.attributes.position.count)/3;for(const m of Array.isArray(n.material)?n.material:[n.material])mats.add(m.name);}});return {triangles,materials:[...mats].sort()};}
try {
 for(const [file,label] of [['xiaomi su7-action3.glb','SU7'],['su7U2.glb','SU7 Ultra'],['xiaomi-yu7.glb','YU7']]){
  const asset=await loader.loadAsync('/artifacts/rear-doors/'+encodeURIComponent(file));
  const original=await loader.loadAsync('/artifacts/rear-doors/backups/'+encodeURIComponent(file));
  asset.scene.updateMatrixWorld(true);original.scene.updateMatrixWorld(true);
  const a=new THREE.Box3().setFromObject(asset.scene),b=new THREE.Box3().setFromObject(original.scene);
  report(label,'关闭状态尺寸保持一致',a.min.distanceTo(b.min)<.001&&a.max.distanceTo(b.max)<.001,{delta:a.min.distanceTo(b.min)+a.max.distanceTo(b.max)});
  const sa=signature(asset.scene),sb=signature(original.scene);
  report(label,'三角面数量和材质接口保持一致',JSON.stringify(sa)===JSON.stringify(sb),{before:sb.triangles,after:sa.triangles});
  const animationMixer=new THREE.AnimationMixer(asset.scene);
  const wheel=asset.scene.getObjectByName('zuohoulun'); const wheelBefore=wheel.matrixWorld.clone();
  for(const part of VEHICLE_INTERACTIONS.filter(p=>p.key!=='cheweiyi')){
   const clip=asset.animations.find(c=>c.name===part.node+'动作');
   if(!clip){report(label,part.node+'动画',false,'missing clip');continue;}
   const door=asset.scene.getObjectByName(part.node);
   const initial=new THREE.Box3().setFromObject(door).getCenter(new THREE.Vector3());
   let hit;door.traverse(n=>{if(n.isMesh)hit=n;});
   report(label,part.node+'点击部件识别',getVehicleInteraction(hit)?.key===part.key);
   const action=animationMixer.clipAction(clip);action.setLoop(THREE.LoopOnce,1);action.clampWhenFinished=true;
   playVehicleInteraction(action,true);animationMixer.update(clip.duration+.01);asset.scene.updateMatrixWorld(true);
   const opened=new THREE.Box3().setFromObject(door).getCenter(new THREE.Vector3());
   report(label,part.node+'开门向外移动',opened.distanceTo(initial)>.06&&Math.abs(opened.z)>Math.abs(initial.z)+.02,{moved:opened.distanceTo(initial)});
   playVehicleInteraction(action,false);animationMixer.update(clip.duration+.01);asset.scene.updateMatrixWorld(true);
   const closed=new THREE.Box3().setFromObject(door).getCenter(new THREE.Vector3());
   report(label,part.node+'关闭后归位',closed.distanceTo(initial)<.0001,{error:closed.distanceTo(initial)});
   playVehicleInteraction(action,true);animationMixer.update(clip.duration*.35);
   playVehicleInteraction(action,false);animationMixer.update(clip.duration*.08);
   const middle=action.time;
   playVehicleInteraction(action,true);animationMixer.update(clip.duration*.1);
   report(label,part.node+'动画中途反向切换',action.time>middle);
   animationMixer.stopAllAction();
  }
  asset.scene.updateMatrixWorld(true);
  report(label,'后轮位置不受开门影响',wheel.matrixWorld.equals(wheelBefore));
  if(label==='YU7')report(label,'保留四个 Ultra 轮胎', ['zuoqianlun','youqianlun','zuohoulun','youhoulun'].every(n=>asset.scene.getObjectByName(n+'_ultra_tire')));
  assets.push(asset);
  const button=document.createElement('button');button.textContent=label;button.onclick=()=>show(asset);document.querySelector('#models').append(button);
  // Original comparison models are never rendered or retained.
  original.scene.traverse(n=>{if(n.isMesh){n.geometry.dispose();for(const m of Array.isArray(n.material)?n.material:[n.material]){for(const v of Object.values(m))if(v?.isTexture)v.dispose();m.dispose();}}});
 }
 show(assets.at(-1));rear(true);
 document.querySelector('#status').textContent=checks.every(c=>c.pass)?`ALL CHECKS PASSED · ${checks.length} 项`:`CHECK FAILED · ${checks.filter(c=>!c.pass).length} 项失败`;
} catch(error){document.querySelector('#status').textContent='ERROR: '+error.message;throw error;}
