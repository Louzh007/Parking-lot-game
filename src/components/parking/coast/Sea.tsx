import { useFrame } from "@react-three/fiber";
import { useEffect, useLayoutEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { getLighting, useDrivingEnvironment } from "../../../config/drivingEnvironment";
import Whale from "./Whale";

// A periodic slope field, shared by three differently scaled moving wave bands.
// The mip chain filters distant ripples instead of letting them sparkle on every frame.
function waveField() {
  const side = 256;
  const bytes = new Uint8Array(side * side * 4);
  let seed = 893;
  const rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const waves = Array.from({length: 22}, () => ({
    x: Math.round(rand()*16-8), z: Math.round(rand()*18+1), phase: rand()*6.28,
  }));
  for (let i=0; i<side*side; i++) {
    const x=(i%side)*2*Math.PI/side, z=Math.floor(i/side)*2*Math.PI/side;
    let u=0,v=0,h=0;
    for (const w of waves) {
      const phase=x*w.x+z*w.z+w.phase;
      const slope=Math.cos(phase)/Math.hypot(w.x,w.z);
      u+=w.x*slope; v+=w.z*slope; h+=Math.sin(phase);
    }
    bytes.set([u*24,v*16,h*15].map(n=>THREE.MathUtils.clamp(128+n,0,255)),i*4);
    bytes[i*4+3]=255;
  }
  const map=new THREE.DataTexture(bytes,side,side);
  map.wrapS=map.wrapT=THREE.RepeatWrapping;
  map.generateMipmaps=true;
  map.minFilter=THREE.LinearMipmapLinearFilter;
  map.magFilter=THREE.LinearFilter;
  map.needsUpdate=true;
  return map;
}

const vertex = /* glsl */ `
  varying vec3 point;
  uniform float t;
  void main(){
    point=(modelMatrix*vec4(position,1.)).xyz;
    point.y += .079*sin(point.z*1.32 - t*1.24 + sin(point.x*.52))
             + .044*sin(point.x*.7 + point.z*2.33 - t*1.67);
    gl_Position=projectionMatrix*viewMatrix*vec4(point,1.);
  }`;

const fragment = /* glsl */ `
  varying vec3 point;
  uniform float t, sunPower, reach, brightness, breach;
  uniform vec3 haze, sky, horizon, sun, key;
  uniform sampler2D ripples;
  void main(){
    vec3 V=normalize(cameraPosition-point);
    vec2 p=point.xz;
    float coast=max(0.,-p.y-14.7);
    vec3 a=texture2D(ripples,p*vec2(.057,.089)-vec2(.013,.025)*t).rgb-.5;
    vec3 b=texture2D(ripples,p.yx*vec2(.26,.14)+vec2(-.045,.012)*t).rgb-.5;
    vec3 c=texture2D(ripples,p*vec2(.46,.79)+vec2(.021,-.071)*t).rgb-.5;
    float crest=1.32*p.y - 1.24*t + sin(.52*p.x) + a.z;
    vec2 slope=vec2(.0,.09*cos(crest))+.34*a.xy+.16*b.yx+.075*c.xy;
    vec3 n=normalize(vec3(-slope.x,1.,-slope.y));
    vec3 R=reflect(-V,n);
    float facing=clamp(dot(n,V),0.,1.);
    float fresnel=.085+.67*pow(1.-facing,4.);
    vec3 reflection=mix(horizon, sky, smoothstep(.0,.7,abs(R.y)));
    vec3 sea=mix(vec3(.047,.33,.32),vec3(.026,.125,.212),smoothstep(1.,14.,coast));
    vec3 color=mix(sea*brightness*(.96+a.z*.55), reflection,fresnel);
    float shine=max(0.,dot(R,sun));
    color+=key*sunPower*(pow(shine,35.)*.31+pow(shine,360.)*3.4);
    float edge=1.-smoothstep(.1,1.0,coast+.63*a.z+.35*b.z);
    float breaker=smoothstep(.82,1.19,sin(crest)+.6*a.z+.49*b.z+.36*c.z);
    float foam=max(edge,breaker*(1.-smoothstep(1.,8.,coast)));
    if(breach>0. && breach<4.5 && abs(p.y+24.)<7.) {
      float age=breach<2.4 ? breach-.96 : breach-2.4;
      float radius=length(p-vec2(breach<2.4 ? -2.42 : 2.36,-24.))+.6*b.z+.34*c.y;
      float wash=1.-smoothstep(.04,.85,abs(radius-age*2.4));
      float churn=1.-smoothstep(.1,1.3,radius-age);
      float fade=smoothstep(.0,.15,age)*(1.-smoothstep(.73,2.1,age));
      foam=max(foam,clamp((wash*.82+churn*.63)*(1.+c.z),0.,1.)*fade);
    }
    color=mix(color,vec3(.9,.98,1.)*brightness,foam*.85);
    float mist=smoothstep(10.,reach*1.55,distance(cameraPosition,point));
    gl_FragColor=vec4(mix(color,haze,mist*.85),1.);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }`;

// A distant two-sail cutter, one indexed mesh. Disappear in the horizon haze before wrapping.
function Sailboat() {
  const boat=useRef<THREE.Mesh>(null);
  const geometry=useMemo(()=>{
    const g=new THREE.BufferGeometry();
    g.setAttribute("position",new THREE.Float32BufferAttribute([
      -1.3,.15,0, 1.3,.15,0, .95,-.16,0, -.9,-.16,0,
      -.12,.25,0, -.12,2.67,0, -1.13,.25,0,
      -.055,.25,0, -.055,2.35,0, 1.07,.25,0,
    ],3));
    g.setIndex([0,1,2,2,3,0,4,5,6,7,8,9]);
    const colors=[...Array(4).fill([.035,.077,.135]),...Array(3).fill([1,.88,.7]),...Array(3).fill([.89,.43,.27])];
    g.setAttribute("color",new THREE.Float32BufferAttribute(colors.flat(),3));
    g.computeVertexNormals();
    return g;
  },[]);
  useEffect(()=>()=>geometry.dispose(),[geometry]);
  useFrame(({clock})=>{
    if(!boat.current) return;
    const t=clock.elapsedTime;
    const x=(t*.32+54)%170-84;
    boat.current.position.set(x,-.79+.053*Math.sin(t*1.13), -49-Math.max(0,Math.abs(x)-35)**1.48);
    boat.current.rotation.z=.04*Math.sin(t*.85);
  });
  return <mesh ref={boat} geometry={geometry}><meshLambertMaterial side={THREE.DoubleSide} vertexColors /></mesh>;
}

export default function Sea({ celebrating }: { celebrating: boolean }) {
  const weather=useDrivingEnvironment();
  const uniforms=useMemo(()=>({
    t:{value:0},breach:{value:0},ripples:{value:waveField()},sunPower:{value:1},brightness:{value:1},reach:{value:96},
    sky:{value:new THREE.Color()},horizon:{value:new THREE.Color()},haze:{value:new THREE.Color()},
    sun:{value:new THREE.Vector3()},key:{value:new THREE.Color()},
  }),[]);
  useEffect(()=>()=>uniforms.ripples.value.dispose(),[uniforms]);
  useLayoutEffect(()=>{
    const light=getLighting(weather,"coast");
    for(const k of ["sky","haze","horizon","key"] as const) uniforms[k].value.set(light[k]);
    uniforms.sun.value.set(...light.sun).normalize();
    uniforms.sunPower.value=weather.rain ? .04 : light.power*.62;
    uniforms.brightness.value=weather.period==="night" ? .13 : weather.rain ? .52 : .95;
    uniforms.reach.value=light.distance;
  },[uniforms,weather]);
  useFrame(({clock})=>{uniforms.t.value=clock.elapsedTime;});
  return <>
    <mesh position={[0,-.82,-164.55]} rotation-x={-Math.PI/2}>
      <planeGeometry args={[600,300,96,180]} />
      <shaderMaterial uniforms={uniforms} vertexShader={vertex} fragmentShader={fragment} />
    </mesh>
    <Sailboat />
    <Whale celebrating={celebrating} elapsed={uniforms.breach} />
  </>;
}
