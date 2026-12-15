import { runwayX } from "../../../config/drivingChallenges";
import { perimeter } from "../../../config/carrierLayout";
import { useEffect, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { useDrivingEnvironment } from "../../../config/drivingEnvironment";
import { applyParkingAsphaltUVs, getParkingAsphaltMaterial, updateParkingRain } from "../parkingAsphalt";

function deckSkin() {
  const base = getParkingAsphaltMaterial();
  const mat = base.clone();
  mat.name="carrier-nonskid";
  mat.metalness=.15;
  mat.roughness=.79;
  mat.onBeforeCompile=(shader,renderer)=>{
    base.onBeforeCompile(shader,renderer);
    shader.fragmentShader=shader.fragmentShader.replace("#include <color_fragment>", `
      #include <color_fragment>
      vec2 p = vParkingWorldXZ;
      vec2 halfPixel = max(fwidth(p)*.65, vec2(.002));
      vec2 grid = abs(fract(p/vec2(2.6,4.8)+.5)-.5)*vec2(2.6,4.8);
      vec2 seam = 1.-smoothstep(vec2(.0),halfPixel+.009,grid);
      float scuff = parkingShoreNoise*.42 + parkingWeather.r*.58;
      vec3 steel = mix(vec3(.067,.072,.084), vec3(.168,.165,.151), scuff);
      steel *= .48+.93*clamp(diffuseColor.g*5.,0.,1.);
      steel *= 1.0-.27*max(seam.x,seam.y);
      float skid = abs(abs(p.x-1.34-.18*sin(p.y*.78))-.41);
      steel *= 1.-.4*(1.-smoothstep(.038,.114,skid))*smoothstep(.3,.56,scuff);
      float ax=abs(p.x-${runwayX});
      float crossing=step(abs(p.y+10.45),1.85);
      float route=step(-3.2,p.x)*step(p.x,10.05)*crossing;
      float white = 1.-smoothstep(.092,.106+halfPixel.x,abs(ax-3.1));
      float shortBar=step(3.09,ax)*step(ax,4.14)*step(mod(p.y+4.,7.5),.51);
      white=max(white, shortBar * (1.-step(4.,p.y)*step(p.y,15.)));
      white=max(white,step(abs(ax-4.12),.04)*step(p.y,-31.));
      float yellow = 1.-smoothstep(.075,.093+halfPixel.x,ax);
      float border = step(abs(abs(p.x)-6.04),.043)*(1.-crossing);
      white*=step(p.x,6.48)*(1.-route);
      yellow*=1.-route;
      float edge=abs(abs(p.y+10.45)-1.78);
      white=max(white,step(edge,.055)*route*step(.5,fract(p.x)));
      yellow=max(yellow,step(abs(p.x-6.61),.085)*crossing);
      float dash = step(.5,fract(p.y/.87));
      vec2 pad = p.x > 0. ? p-vec2(12.8,-12.72) : p-vec2(-13.05,14.61);
      float ring = step(0.,p.x)*(1.-smoothstep(.046,.059+halfPixel.y,abs(length(pad)-3.7)));
      float apron = step(abs(p.x+8.05),.051)*step(-2.6,p.y)*step(p.y,16.9);
      float bay = step(abs(abs(p.y-7.15)-9.75),.052)*step(-17.9,p.x)*step(p.x,-8.05);
      float apronInk=max(apron,bay);
      white=max(white,ring);
      yellow=max(yellow,apronInk);
      float paint=max(max(white,yellow),border);
      vec3 ink=mix(vec3(.84,.81,.72),vec3(.84,.48,.073),yellow);
      ink=mix(ink,mix(vec3(.67,.073,.04),vec3(.9,.83,.65),dash),border);
      steel=mix(steel,ink,paint*clamp(.23+.95*scuff-.42*parkingWeather.a,0.,.94));
      // Recessed tie-downs with recessed crossbars. Fade below one pixel.
      vec2 stud=(fract((p+.17)/1.44)-.5)*1.44;
      float r=length(stud);
      float aa=max(halfPixel.x,halfPixel.y);
      float fade=1.-smoothstep(.015,.064,aa);
      float rim=(1.-smoothstep(.004,.009+aa,abs(r-.052)))*fade;
      float pit=1.-smoothstep(.033,.046+aa,r);
      float crossbar=step(min(abs(stud.x),abs(stud.y)),.005);
      steel=mix(steel,vec3(.38),.62*rim);
      steel=mix(steel,vec3(.012+.14*crossbar),pit*fade);
      steel *= (.8+.32*scuff) * (1.-.26*parkingWeather.a);
      diffuseColor.rgb=steel*(1.-.35*rain);
    `);
  };
  mat.customProgramCacheKey=()=>"carrier-steel-v1";
  return mat;
}

export default function Deck(){
  const surface=useMemo(()=>{
    const rim=new THREE.Shape(perimeter.map(([x,z])=>new THREE.Vector2(x,-z)));
    const geometry=applyParkingAsphaltUVs(new THREE.ShapeGeometry(rim).rotateX(-Math.PI/2));
    return {geometry,material:deckSkin()};
  },[]);
  const rain=useDrivingEnvironment(s=>s.rain);
  useFrame(({clock})=>updateParkingRain(rain,clock.elapsedTime),-1);
  useEffect(()=>()=>{surface.geometry.dispose();surface.material.dispose();},[surface]);
  return <mesh {...surface} receiveShadow />;
}
