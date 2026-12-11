const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/LevelEditor-B_q-iZU6.js","assets/vendor-react-DAys6GXr.js","assets/vendor-r3f-DFTxn60H.js","assets/vendor-three-CGeIyURm.js","assets/LevelEditor-CANVfDI6.css","assets/GamePhysicsScene-DraKzMVT.js","assets/vendor-rapier-BkQyvuVC.js","assets/GameHUD-CWBztCar.js","assets/GameHUD-7yYxMXfF.css"])))=>i.map(i=>d[i]);
import{a as bt,b as In,j as o,r as i,R as Re,d as Fn}from"./vendor-react-DAys6GXr.js";import{b as Dn,a as be,u as Ze,C as Nn,c as On,d as sn,e as Bn,E as Wn,L as Ge,f as Gn,w as Yn,X as Xn,_ as St,h as Zn}from"./vendor-r3f-DFTxn60H.js";import{g as $,e as De,aC as Vn,h as we,aD as Hn,aE as cn,aF as Un,aG as zt,as as $n,u as Kn,aH as qn,$ as je,aI as Mt,av as ln,n as ot,D as Jn,H as Te,aJ as Qn,aK as eo,p as to,P as no,aL as un}from"./vendor-three-CGeIyURm.js";(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))a(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const c of s.addedNodes)c.tagName==="LINK"&&c.rel==="modulepreload"&&a(c)}).observe(document,{childList:!0,subtree:!0});function n(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function a(r){if(r.ep)return;r.ep=!0;const s=n(r);fetch(r.href,s)}})();const Ct={id:"green",label:"森林绿",color:"#004225",flake:"#199861",perl:"#01632a"},oo=[{id:"black",label:"曜石黑",color:"#202020",flake:"#6b6b6b",perl:"#4c4c4c"},Ct,{id:"rose",label:"玫瑰红",color:"#86004E",flake:"#FF6BD7",perl:"#86004E"},{id:"purple",label:"星云紫",color:"#6C0086",flake:"#edcfff",perl:"#6C0086"},{id:"white",label:"珍珠白",color:"#ffffff",flake:"#eeffff",perl:"#eeffff"},{id:"teal",label:"深海青",color:"#116767",flake:"#29BDBD",perl:"#013455"},{id:"blue",label:"湖水蓝",color:"#0298A6",flake:"#39D4F7",perl:"#00B9C9"}],ao=[{id:"red",label:"熔岩红",color:"#9F2024",flake:"#F58F6F",perl:"#5B101E"},Ct,{id:"yellow",label:"竞速黄",color:"#e7cc1d",flake:"#fffda3",perl:"#b99008"},{id:"black",label:"曜石黑",color:"#151719",flake:"#656B74",perl:"#303640"},{id:"silver",label:"钛银",color:"#899298",flake:"#EBF1F5",perl:"#606D79"},{id:"white",label:"冰川白",color:"#E7EEF2",flake:"#FFFFFF",perl:"#AFCBD8"}],ro=[Ct,{id:"blue",label:"深海蓝",color:"#203B64",flake:"#8DAFDC",perl:"#112440"},{id:"orange",label:"赤霞橙",color:"#c76718",flake:"#ffd793",perl:"#86351A"},{id:"purple",label:"雾光紫",color:"#786B88",flake:"#D7CDE8",perl:"#4A405B"},{id:"white",label:"云母白",color:"#EAE7DE",flake:"#FFF8E8",perl:"#BEC4BC"},{id:"gray",label:"熔金灰",color:"#706C61",flake:"#C7BFA4",perl:"#454840"}],Qe=[{id:"xiaomi su7-action3",label:"小米 SU7",selectorClass:"modelselect_su7",paints:oo,modelPath:"./models/xiaomi su7-action3.glb",hullPath:"./models/su7 pengzhuangtibaobian.glb",wheelRadius:.175,wheelbase:1.5,footprint:{centerX:.15,halfLength:1.17,halfWidth:.5},flow:{path:"./models/xiaomi su7_xiantiao.glb",color:[.2,.5,1],scale:.5,position:[.1,-.68,0]},transitionVideo:"./image/流光彩虹.mp4"},{id:"su7U2",label:"小米 SU7 Ultra",selectorClass:"modelselect_su7U",paints:ao,modelPath:"./models/su7U2.glb",hullPath:"./models/su7U pengzhuangtibaobian.glb",wheelRadius:.175,wheelbase:1.5,footprint:{centerX:.15,halfLength:1.17,halfWidth:.5},flow:{path:"./models/xiaomi su7utrl_xiantiao.glb",color:[1,.83,.34],scale:.5,position:[.1,-.68,0]},transitionVideo:"./image/su7 转场动画 4k.mp4"},{id:"xiaomi-yu7",label:"小米 YU7",selectorClass:"modelselect_yu7",paints:ro,modelPath:"./models/xiaomi-yu7.glb",hullPath:"./models/xiaomi-yu7-collision.glb",wheelRadius:.1835873529,wheelbase:1.4371087316,footprint:{centerX:.15,halfLength:1.2,halfWidth:.48},flow:{path:"./models/xiaomi-yu7-flow.glb",intensity:.4,glowWidth:.1,doubleSided:!1,color:[.34,.66,.48],scale:1,position:[0,0,0]},transitionVideo:"./image/流光彩虹.mp4"}];function ke(e){return Qe.find(t=>t.id===e)??Qe[0]}function dn(e,t){const{paints:n}=ke(e);return n.find(a=>a.id===t)??n[0]}const so=3.4;function zr(e){const t=e.spotWidth,n=e.spotDepth??so,a=[];for(const r of e.parkingLayout){if(r.kind==="yige"){a.push({id:r.id,position:r.position,rotation:r.rotation,spotWidth:r.spotWidth,spotDepth:r.spotDepth??n});continue}const s=r.spotWidth??t,c=r.spotDepth??n,m=r.count,h=r.rotationY,d=Math.cos(h),f=Math.sin(h),u=r.along??"x";for(let l=0;l<m;l++){let p=0,g=0;u==="x"?p=(l-(m-1)/2)*s:g=(l-(m-1)/2)*c;const w=r.anchor[0],S=r.anchor[1],b=r.anchor[2],M=w+p*d-g*f,z=b+p*f+g*d;a.push({id:`${r.idPrefix}-${l+1}`,position:[M,S,z],rotation:[0,h,0],spotWidth:r.spotWidth,spotDepth:c})}}return a}const me=[{id:1,label:"简单 (EASY)",difficultyStars:1,winText:"AUV 我就知道你可以的",loseText:"你会玩个刁",winSubText:"这还是国内吗，哪还有这么宽的车位啊",loseSubText:"这种不是闭着眼睛停吗",timeLimitSec:60,bgm:"/BGM/TokyoDrift.mp3",wallet:5e3,penaltyPerHit:1e3,initialPos:[0,0,10],initialRotY:Math.PI,spotWidth:1.8,targetSpots:["A-2","B-3"],emptySpotsCount:2,boundary:{size:40},carports:[{position:[0,0,-3.7],width:7.2,depth:3.4,height:2.25}],walls:[{position:[0,.5,-6],args:[8,1,.2]},{position:[0,.5,6],args:[8,1,.2]}],parkingLayout:[{kind:"yipai",idPrefix:"A",anchor:[0,0,-3.7],count:4,rotationY:0},{kind:"yipai",idPrefix:"B",anchor:[0,0,3.7],count:4,rotationY:Math.PI}],propObstacles:[{kind:"dianpingche",position:[-2.2,0,0],rotation:[0,.4,0]}]},{id:2,label:"中等 (MEDIUM)",difficultyStars:2,winText:"就这样吧，算你过了",loseText:"不是，这都倒不进去吗",winSubText:"TM 第一次出险就给了侧方停车",loseSubText:"小胡，明年保费给他涨个5000",timeLimitSec:100,bgm:"/BGM/huantaipingyang.mp3",wallet:3e3,penaltyPerHit:1e3,initialPos:[0,0,8],initialRotY:2*Math.PI,spotWidth:1.3,spotDepth:3.2,targetSpots:["A-3"],emptySpotsCount:1,boundary:{size:40},walls:[{position:[0,0,-1],args:[13,1,.4]}],parkingLayout:[{kind:"yipai",idPrefix:"A",anchor:[0,0,0],count:4,rotationY:-Math.PI/2,along:"z"}],propObstacles:[{kind:"xuegaotong",position:[3,0,2]},{kind:"xuegaotong",position:[-4,0,2]}]},{id:3,label:"困难 (HARD)",difficultyStars:3,winText:"还行吧",loseText:"玩的明白吗你",winSubText:"有点东西啊",loseSubText:"理他做什么，想停哪停哪",timeLimitSec:90,bgm:"/BGM/lixiang.mp3",wallet:3e3,penaltyPerHit:1e3,initialPos:[0,0,8],initialRotY:2*Math.PI,spotWidth:1.3,spotDepth:3,targetSpots:["A-6"],silentEmptySpots:["B-6","B-5"],emptySpotsCount:1,boundary:{size:40},walls:[{position:[0,.5,-4.4],args:[8,.8,.8]},{position:[4.32,.5,0],args:[.8,.8,8.5]}],parkingLayout:[{kind:"yipai",idPrefix:"A",anchor:[0,0,-2.2],count:6,rotationY:0},{kind:"yipai",idPrefix:"B",anchor:[0,0,2.2],count:6,rotationY:Math.PI}],propObstacles:[{kind:"lixiangbaimo",position:[-2.65,0,2.6],rotation:[0,-.2,0]}]},{id:4,label:"炼狱 (HELL)",difficultyStars:4,winText:"算你厉害",loseText:"没用的东西",winSubText:"这种车位我一般也不停",loseSubText:"你先打方向，然后再踩油门啊",timeLimitSec:100,bgm:"/BGM/AE86.mp3",wallet:3e3,penaltyPerHit:2e3,initialPos:[-9,0,0],initialRotY:0,spotWidth:1.3,spotDepth:3,targetSpots:["R-1"],emptySpotsCount:1,boundary:{size:40},walls:[{position:[0,.5,-4.2],args:[9,1,.5]},{position:[0,.5,4.2],args:[9,1,.5]},{position:[4,.5,0],args:[.5,1,8]}],parkingLayout:[{kind:"yipai",idPrefix:"TL",anchor:[-3.2,0,-2.2],count:3,rotationY:0},{kind:"yipai",idPrefix:"BL",anchor:[-3.2,0,2.2],count:3,rotationY:Math.PI},{kind:"yipai",idPrefix:"R",anchor:[1.9,0,0],count:6,rotationY:-Math.PI/2,along:"x"}],propObstacles:[{kind:"xuegaotong",position:[3.2,0,3.5]},{kind:"dianpingche",position:[0,0,-3],rotation:[0,-1,0]}]},{id:5,label:"炼狱 (HELL)",difficultyStars:4,winText:"愣头青，这种车位都停",loseText:"别挪了 再挪也进不去了",winSubText:"小胡，明年保费给他涨个5000",loseSubText:"小胡，明年保费给他涨个2000",timeLimitSec:100,bgm:"/BGM/TokyoDrift.mp3",wallet:3e3,penaltyPerHit:2e3,initialPos:[-10,0,0],initialRotY:0,spotWidth:1.2,targetSpots:["B-4"],silentEmptySpots:["B-3"],emptySpotsCount:1,boundary:{size:40},walls:[{position:[0,0,-2.8],args:[13.5,.2,1]},{position:[0,0,2.8],args:[13.5,.2,1]},{position:[7,.5,0],args:[.5,1,5.5]}],parkingLayout:[{kind:"yipai",idPrefix:"A",anchor:[0,0,1.6],count:4,rotationY:-Math.PI/2,along:"z"},{kind:"yipai",idPrefix:"B",anchor:[0,0,-1.6],count:4,rotationY:-Math.PI/2,along:"z"}],propObstacles:[{kind:"dianpingche",position:[6,.5,0],rotation:[0,-3.14,0]},{kind:"lixiangbaimo",position:[1.4,0,-1.1],rotation:[0,.15,0]}]},{id:6,label:"炼狱 (HELL)",difficultyStars:4,winText:"通关成功",loseText:"龙卷风摧毁停车场",winSubText:"有点东西啊",loseSubText:"你故意找茬是吧",timeLimitSec:90,bgm:"/BGM/F1.mp3",wallet:3e3,penaltyPerHit:3e3,initialPos:[0,0,8],initialRotY:2*Math.PI,spotWidth:1.3,spotDepth:3,enableSpaceJump:!0,targetSpots:["A-6","A-5","A-4"],silentEmptySpots:["B-1","B-2"],emptySpotsCount:3,boundary:{size:40},walls:[{position:[0,.5,-4.1],args:[7.5,.3,.3]},{position:[4.2,.5,0],args:[.3,.3,8.5]},{position:[-4.2,.5,0],args:[.3,.3,8.5]}],parkingLayout:[{kind:"yipai",idPrefix:"A",anchor:[0,0,-2.2],count:6,rotationY:0},{kind:"yipai",idPrefix:"B",anchor:[-.6,0,2.2],count:5,rotationY:Math.PI}],propObstacles:[{kind:"lixiangbaimo",position:[1.8,0,2.5],rotation:[0,.3,0]}]}],vt=[{name:"Side",offset:new $(0,.8,4)},{name:"Closeup",offset:new $(-1.5,1,-2)},{name:"Left",offset:new $(0,.8,-4)},{name:"Front",offset:new $(3,.5,0)},{name:"Top",offset:new $(0,3.5,0)}],io=vt.map(e=>e.name),Lt={w:!1,a:!1,s:!1,d:!1,space:!1},ee=bt(e=>({keys:{...Lt},setKey:(t,n)=>e(a=>a.keys[t]===n?a:{keys:{...a.keys,[t]:n}}),resetKeys:()=>e({keys:{...Lt}})})),re={wheelSpeed:0,chetoufangxiang:new $(1,0,0)},At=bt(e=>({remainingTime:me[0].timeLimitSec,setRemainingTime:t=>e(n=>({remainingTime:typeof t=="function"?t(n.remainingTime):t}))})),ve=bt(e=>({paintByVehicle:{},setVehiclePaint:(t,n)=>{const a=ke(t);a.paints.some(r=>r.id===n)&&e(r=>({paintByVehicle:{...r.paintByVehicle,[a.id]:n}}))},currentCamera:0,setCurrentCamera:t=>e({currentCamera:t}),tip:{visible:!1,type:"",position:{x:0,y:0}},setTip:t=>e(n=>({tip:{...n.tip,...t}}))})),ut=new De("red"),dt=new De("red"),ft=new De("silver");let qe=null;function co(){if(qe)return qe;const e=new cn(new Un(512,512));return e.wrapS=zt,e.wrapT=zt,e.repeat.set(28,28),e.anisotropy=8,e.generateMipmaps=!0,e.minFilter=$n,e.magFilter=Kn,e.needsUpdate=!0,qe=e,e}const lo=`
  varying vec3 v_cpWorldNormal;
  varying vec3 v_cpViewDir;

  void main() {
    vec3 cp_worldPos = (modelMatrix * vec4(position, 1.0)).xyz;
    v_cpWorldNormal = normalize((modelMatrix * vec4(normal, 0.0)).xyz);
    v_cpViewDir = normalize(cameraPosition - cp_worldPos);
  }
`,uo=`
  varying vec3 v_cpWorldNormal;
  varying vec3 v_cpViewDir;

  uniform vec3 uColorPerl;
  uniform vec3 uColorPerlPrev;
  uniform vec3 uColorFlakes;
  uniform vec3 uColorFlakesPrev;
  uniform vec3 uColor;
  uniform vec3 uColorPrevious;
  uniform float uColorTransitionProgress;

  void main() {
    vec3 cp_n = normalize(v_cpWorldNormal);
    vec3 cp_v = normalize(v_cpViewDir);
    float cp_ndotv = clamp(dot(cp_n, cp_v), 0.0, 1.0);

    // 基础车漆色平滑过渡
    vec3 cp_baseColor = mix(uColorPrevious, uColor, uColorTransitionProgress);
    vec3 cp_perlTint = mix(uColorPerlPrev, uColorPerl, uColorTransitionProgress);
    vec3 cp_flakeTint = mix(uColorFlakesPrev, uColorFlakes, uColorTransitionProgress);

    // 柔和双层菲涅尔：正面保留饱满主色，中角度微带金属高光倾向，掠射角过渡到珠光色
    float cp_rim = 1.0 - cp_ndotv;
    float cp_midFlop = smoothstep(0.15, 0.65, cp_rim) * 0.14;
    float cp_perlFactor = smoothstep(0.28, 0.88, pow(cp_rim, 1.6)) * 0.38;

    vec3 cp_paintColor = mix(cp_baseColor, cp_flakeTint, cp_midFlop);
    cp_paintColor = mix(cp_paintColor, cp_perlTint, cp_perlFactor);

    csm_DiffuseColor.rgb = cp_paintColor;
  }
`;class fo extends Vn{constructor(t,n={}){const a=n.enableMicroDetail??!0,r=t,s=r?.normalMap??(a?co():null);super({baseMaterial:Hn,vertexShader:lo,fragmentShader:uo,uniforms:{uColor:{value:ut.clone()},uColorPrevious:{value:ut.clone()},uColorPerl:{value:dt.clone()},uColorPerlPrev:{value:dt.clone()},uColorFlakes:{value:ft.clone()},uColorFlakesPrev:{value:ft.clone()},uColorTransitionProgress:{value:0}},metalness:.82,roughness:.28,clearcoat:1,clearcoatRoughness:.04,reflectivity:.9,toneMapped:!0,aoMap:r?.aoMap??null,aoMapIntensity:1.5,normalMap:s,normalScale:new we(.055,.055)})}_animation=null;setColors(t,n="red",a="silver"){this.uniforms.uColorPrevious.value.copy(this.uniforms.uColor.value),this.uniforms.uColorPerlPrev.value.copy(this.uniforms.uColorPerl.value),this.uniforms.uColorFlakesPrev.value.copy(this.uniforms.uColorFlakes.value),ut.copy(this.uniforms.uColor.value),dt.copy(this.uniforms.uColorPerl.value),ft.copy(this.uniforms.uColorFlakes.value),this.uniforms.uColor.value.set(t),this.uniforms.uColorPerl.value.set(n),this.uniforms.uColorFlakes.value.set(a),this.uniforms.uColorTransitionProgress.value=0,this._animation&&this._animation.complete(),this._animation=In(0,1,{onUpdate:r=>{this.uniforms.uColorTransitionProgress.value=r},duration:1})}dispose(){this._animation?.stop(),this._animation=null,this.normalMap===qe&&(this.normalMap=null),super.dispose()}}function mo({width:e=8,height:t=8,opacity:n=.8}){const a=Dn("./image/car-shadow.png");return o.jsxs("mesh",{rotation:[-Math.PI/2,0,0],position:[0,.01,0],children:[o.jsx("planeGeometry",{args:[e,t]}),o.jsx("meshBasicMaterial",{map:a,transparent:!0,opacity:n,depthWrite:!1,blending:qn,premultipliedAlpha:!0})]})}const ho=`
  uniform float uRadius;
  uniform float uWaveWidth;
  uniform float uSize;
  uniform float uPointSize;

  varying float vStrength;

  void main() {
    float dist = length(position.xz);
    float distFromWave = abs(dist - uRadius);
    float alpha = 0.0;
    if (distFromWave < uWaveWidth) {
      alpha = clamp(1.0 - distFromWave / uWaveWidth, 0.0, 1.0);
    }
    float radialFade = max(0.0, 1.0 - dist / uSize);
    vStrength = alpha * radialFade;

    gl_PointSize = uPointSize;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,po=`
  uniform vec3 uColor;
  uniform sampler2D uMap;

  varying float vStrength;

  void main() {
    if (vStrength <= 0.005) discard;
    vec4 tex = texture2D(uMap, gl_PointCoord);
    float alpha = tex.a * vStrength;
    if (alpha < 0.1) discard;
    gl_FragColor = vec4(uColor * vStrength * tex.rgb, alpha);
  }
`;function Tt(e,t){Array.isArray(e)?t.setRGB(e[0]??1,e[1]??1,e[2]??1):t.set(e)}function go({size:e=5,particleSpacing:t=.3,waveSpeed:n=.25,waveKuandu:a=.5,color:r=[.3,.8,1]}){const s=i.useRef(0),c=i.useMemo(()=>{const l=document.createElement("canvas");l.width=64,l.height=64;const p=l.getContext("2d");if(!p)return null;p.fillStyle="rgba(255, 255, 255, 1)",p.beginPath(),p.arc(32,32,30,0,Math.PI*2),p.fill();const g=new cn(l);return g.needsUpdate=!0,g},[]),{positions:m,particleCount:h}=i.useMemo(()=>{const l=Math.floor(e*2/t)+1,p=Math.floor(e*2/t)+1,g=l*p,w=new Float32Array(g*3);let S=0;for(let b=0;b<p;b++)for(let M=0;M<l;M++)w[S*3]=-e+M*t,w[S*3+1]=0,w[S*3+2]=-e+b*t,S++;return{positions:w,particleCount:g}},[e,t]),d=i.useMemo(()=>{const l=new De;return Tt(r,l),new je({uniforms:{uRadius:{value:0},uWaveWidth:{value:a},uSize:{value:e},uPointSize:{value:3},uColor:{value:l},uMap:{value:c}},vertexShader:ho,fragmentShader:po,transparent:!0,depthWrite:!1,blending:Mt})},[c]);i.useEffect(()=>{Tt(r,d.uniforms.uColor.value)},[r,d]),i.useEffect(()=>{d.uniforms.uWaveWidth.value=a,d.uniforms.uSize.value=e},[d,a,e]),i.useEffect(()=>()=>{d.dispose()},[d]),i.useEffect(()=>()=>{c?.dispose()},[c]);const u=e*Math.SQRT2*2+a*2;return be((l,p)=>{s.current+=p,d.uniforms.uRadius.value=s.current*n*10%u}),o.jsxs("points",{children:[o.jsx("bufferGeometry",{children:o.jsx("bufferAttribute",{attach:"attributes-position",count:h,array:m,itemSize:3,args:[m,3,!1]})}),o.jsx("primitive",{object:d,attach:"material"})]})}const Pt=140,xo=-.02,Ue=10,mt=.15,It=1e-4,Ft=1e-4,vo=.006,yo=.05,Dt=.5,wo=1.35,bo=.2,So=.6,Mo=.9,Co=.04,Ro=[.64,.82,.9],jo=.22,Nt=.07,ko=[.01,.01,.01],Eo=[.03,.03,.04],_o=[.008,.008,.008],zo=[.45,.72,1],Lo=[2.4,3.6,5.4];function ze(e){return`vec3(${e.join(", ")})`}const Ao=`
  varying vec3 vWorldPosition;

  void main() {
    vec4 worldPosition = modelMatrix * vec4(position, 1.0);
    vWorldPosition = worldPosition.xyz;
    gl_Position = projectionMatrix * viewMatrix * worldPosition;
  }
`,To=`
  varying vec3 vWorldPosition;

  uniform vec2 uCameraXZ;
  uniform float uTime;

  float gridAxisLine(float coord, float aaCoord, float cellSize, float lineWidth) {
    float distanceToLine = abs(fract(coord / cellSize - 0.5) - 0.5) * cellSize;
    float aa = max(aaCoord * 1.4, 0.0005);
    return 1.0 - smoothstep(lineWidth, lineWidth + aa, distanceToLine);
  }

  float hash11(float p) {
    return fract(sin(p * 127.1) * 43758.5453123);
  }

  float hash21(vec2 p) {
    p = fract(p * vec2(123.34, 456.21));
    p += dot(p, p + 45.32);
    return fract(p.x * p.y);
  }

  float valueNoise(vec2 p) {
    vec2 cell = floor(p);
    vec2 local = fract(p);
    local = local * local * (3.0 - 2.0 * local);

    float bottom = mix(hash21(cell), hash21(cell + vec2(1.0, 0.0)), local.x);
    float top = mix(hash21(cell + vec2(0.0, 1.0)), hash21(cell + vec2(1.0, 1.0)), local.x);
    return mix(bottom, top, local.y);
  }

  // 精简为 3 层噪声，视觉斑驳过渡自然且片元算力极低
  float distressedGroundMask(vec2 worldXZ) {
    float n1 = valueNoise(worldXZ * ${Dt} + vec2(12.4, 5.7));
    float n2 = valueNoise(worldXZ * ${(Dt*2.15).toFixed(3)} + vec2(41.2, 19.6));
    float n3 = valueNoise(worldXZ * ${wo} + vec2(3.3, 71.8));
    float wear = n1 * 0.56 + n2 * 0.28 + n3 * 0.16;
    float mask = smoothstep(${bo}, ${So}, wear);
    return mix(${Co}, 1.0, mix(1.0, mask, ${Mo}));
  }

  // 分段随机缓慢呼吸高亮主线（仅在压到主网格线的 ~3% 像素中执行）
  float breathingSegmentPulse(
    float lineId,
    float segId,
    float seed,
    float chance,
    float period,
    float phaseOffset,
    float time
  ) {
    float randPhase = hash21(vec2(lineId + seed, segId * 1.37 + seed)) + phaseOffset;
    float cycleTime = time / period + randPhase;
    float cycleId = floor(cycleTime);
    float localT = fract(cycleTime);

    float pick = hash21(vec2(lineId * 1.13 + cycleId * 7.19 + seed, segId * 2.31 + cycleId * 3.73));
    float isActive = step(1.0 - chance, pick);

    float wave = sin(localT * 3.14159265);
    return isActive * (wave * wave);
  }

  float breathingHighlightLine(
    float lineId,
    float alongCoord,
    float segLen,
    float seed,
    float chance,
    float period,
    float time
  ) {
    float lineShift = hash11(lineId * 1.73 + seed) * segLen;
    float s = (alongCoord + lineShift) / segLen;
    float segId = floor(s);
    float segU = fract(s);

    float segFade = smoothstep(0.0, 0.22, segU) * (1.0 - smoothstep(0.78, 1.0, segU));
    float p1 = breathingSegmentPulse(lineId, segId, seed, chance, period, 0.0, time);
    float p2 = breathingSegmentPulse(lineId, segId, seed + 41.3, chance * 0.85, period * 1.27, 0.5, time);
    return max(p1, p2) * segFade;
  }

  void main() {
    vec2 worldXZ = vWorldPosition.xz;
    vec2 pixelSize = fwidth(worldXZ);
    float distanceToCamera = distance(worldXZ, uCameraXZ);
    if (distanceToCamera >= 16.0) discard;

    float majorGridSize = ${mt*6};

    float fineLineX = gridAxisLine(worldXZ.x, pixelSize.x, ${mt}, ${It});
    float fineLineZ = gridAxisLine(worldXZ.y, pixelSize.y, ${mt}, ${It});
    float fineGrid = max(fineLineX, fineLineZ);

    float majorLineX = gridAxisLine(worldXZ.x, pixelSize.x, majorGridSize, ${Ft});
    float majorLineZ = gridAxisLine(worldXZ.y, pixelSize.y, majorGridSize, ${Ft});
    float majorGrid = max(majorLineX, majorLineZ);

    // 97% 不在主网格线上的像素直接跳过呼吸线计算
    float brightMajorGrid = 0.0;
    if (majorLineX > 0.001) {
      float majorLineIdX = floor(worldXZ.x / majorGridSize + 0.5);
      brightMajorGrid = majorLineX * breathingHighlightLine(
        majorLineIdX, worldXZ.y, majorGridSize * 3.6, 17.0, ${Nt}, 7.2, uTime
      );
    }
    if (majorLineZ > 0.001) {
      float majorLineIdZ = floor(worldXZ.y / majorGridSize + 0.5);
      float brightZ = majorLineZ * breathingHighlightLine(
        majorLineIdZ, worldXZ.x, majorGridSize * 3.6, 53.0, ${Nt}, 8.0, uTime
      );
      brightMajorGrid = max(brightMajorGrid, brightZ);
    }

    // 99% 远离主网格交点的像素直接跳过闪点计算
    vec2 nodeId = floor(worldXZ / majorGridSize + 0.5);
    vec2 nodeLocal = worldXZ - nodeId * majorGridSize;

    float dotEnergy = 0.0;
    float randomFlash = 0.0;
    float dotCore = 0.0;

    if (abs(nodeLocal.x) < 0.045 && abs(nodeLocal.y) < 0.045) {
      float nodeRandA = hash21(nodeId + vec2(83.1, 11.9));
      float nodeRandB = hash21(nodeId + vec2(5.7, 97.3));

      // 随机偶发微闪点（纯粹小圆点 + 柔光晕，平时严格为 0，快速闪现一次后消失并下周期换位）
      float dotPeriod = mix(5.2, 9.4, nodeRandB);
      float dotCycleTime = uTime / dotPeriod + nodeRandA;
      float dotCycleId = floor(dotCycleTime);
      float dotLocalT = fract(dotCycleTime);

      if (dotLocalT > 0.375 && dotLocalT < 0.625) {
        float dotPick = hash21(vec2(nodeId.x * 1.37 + dotCycleId * 13.71 + 29.3, nodeId.y * 1.91 + dotCycleId * 7.43 + 61.7));
        if (dotPick >= 1.0 - ${yo}) {
          float pulseWave = sin((dotLocalT - 0.375) * 4.0 * 3.14159265);
          float p2 = pulseWave * pulseWave;
          randomFlash = p2 * p2;

          float pixelScale = max(max(pixelSize.x, pixelSize.y), 0.0012);
          float dotDist = length(nodeLocal);
          float coreRadius = ${vo} * (0.8 + 0.35 * nodeRandA) * (0.55 + 0.45 * randomFlash);
          dotCore = 1.0 - smoothstep(coreRadius * 0.4, coreRadius + pixelScale * 0.95, dotDist);
          float haloRadius = coreRadius * (1.7 + randomFlash * 1.8);
          float haloRatio = dotDist / max(haloRadius, 0.0015);
          float dotHalo = exp(-(haloRatio * haloRatio) * 3.2) * 0.9;

          dotEnergy = randomFlash * (dotCore * 1.9 + dotHalo * 0.9);
        }
      }
    }

    vec3 baseColor = ${ze(ko)};
    vec3 fineColor = ${ze(Eo)} * fineGrid;
    vec3 majorColor = ${ze(_o)} * majorGrid * 1.6;
    vec3 brightMajorColor =
      ${ze(Ro)} *
      brightMajorGrid *
      ${jo};
    vec3 dotTint = mix(${ze(zo)}, ${ze(Lo)}, clamp(randomFlash * 1.25 + dotCore * 0.35, 0.0, 1.0));
    vec3 dotColor = dotTint * dotEnergy;

    float centerGlow = (1.0 - smoothstep(0.0, 4.0, distanceToCamera)) * 0.14;
    vec3 color = baseColor + fineColor + majorColor + brightMajorColor + dotColor + vec3(centerGlow * 0.12, centerGlow * 0.22, centerGlow * 0.3);

    float fade = 1.0 - smoothstep(4.0, 16.0, distanceToCamera);
    float alpha = clamp(
      (fineGrid * 0.22) +
      (majorGrid * 0.45) +
      (brightMajorGrid * 0.62) +
      (dotEnergy * 0.85) +
      0.08,
      0.0,
      1.0
    );
    float distressMask = distressedGroundMask(worldXZ);
    float finalMask = mix(distressMask, 1.0, clamp(randomFlash * 0.95, 0.0, 1.0));
    alpha *= finalMask;
    alpha *= fade;
    color *= 0.45 + finalMask * 0.55;

    gl_FragColor = vec4(color, alpha);
  }
`;function Po(){const e=i.useRef(null),{camera:t}=Ze(),n=i.useMemo(()=>new je({uniforms:{uCameraXZ:{value:new we},uTime:{value:0}},vertexShader:Ao,fragmentShader:To,transparent:!0,depthWrite:!1,side:ln}),[]);return i.useEffect(()=>()=>{n.dispose()},[n]),be(a=>{if(!e.current)return;const r=Math.round(a.camera.position.x/Ue)*Ue,s=Math.round(a.camera.position.z/Ue)*Ue;e.current.position.set(r,xo,s),n.uniforms.uCameraXZ.value.set(t.position.x,t.position.z),n.uniforms.uTime.value=a.clock.elapsedTime}),o.jsxs("mesh",{ref:e,rotation:[-Math.PI/2,0,0],renderOrder:-2,children:[o.jsx("planeGeometry",{args:[Pt,Pt,1,1]}),o.jsx("primitive",{object:n,attach:"material"})]})}class Ot extends je{constructor(){super({transparent:!0,depthWrite:!1,vertexShader:`
        varying vec2 vUv;
        varying float vWorldY;
        varying float vCameraFacing;

        void main() {
          vUv = uv;
          vec4 worldPos = modelMatrix * instanceMatrix * vec4(position, 1.0);
          vWorldY = worldPos.y;
          gl_Position = projectionMatrix * viewMatrix * worldPos;

          // 基于车身当前的局部 +Z 朝向与相对相机方向判断可见性，
          // 即使车辆移动或掉头，烟雾也始终只在正侧面背后出现，绝不挡在镜头前
          vec3 carWorldPos = (modelMatrix * vec4(0.0, 0.0, 0.0, 1.0)).xyz;
          vec3 carSideNormal = normalize((modelMatrix * vec4(0.0, 0.0, 1.0, 0.0)).xyz);
          vec3 toCamera = normalize(cameraPosition - carWorldPos);
          vCameraFacing = smoothstep(0.12, 0.55, dot(toCamera, carSideNormal));
        }
      `,fragmentShader:`
        varying vec2 vUv;
        varying float vWorldY;
        varying float vCameraFacing;

        uniform sampler2D uMap;
        uniform float uOpacity;

        void main() {
          vec4 mapColor = texture2D(uMap, vUv);
          float heightMask = smoothstep(0.1, 1.0, clamp(vWorldY / 3.0, 0.0, 1.0));
          gl_FragColor = vec4(
            mapColor.rgb,
            mapColor.a * heightMask * uOpacity * vCameraFacing
          );
        }
      `,uniforms:{uMap:{value:null},uOpacity:{value:0}}})}set map(t){this.uniforms.uMap.value=t}set cloudOpacity(t){this.uniforms?.uOpacity&&(this.uniforms.uOpacity.value=t)}}const Io=.1,Fo=.8,Do=2.4,No=.01,Oo=5e-4;function Bo({speedRef:e}){const t=i.useRef(null),n=i.useRef(null),a=i.useRef(0);return be((r,s)=>{const c=t.current;if(!c||!n.current&&(c.traverse(p=>{!n.current&&p instanceof ot&&p.material instanceof Ot&&(n.current=p.material)}),!n.current))return;const m=Math.abs(e.current??0)<No,h=m?Io:0,d=a.current;if(Math.abs(d-h)<=Oo){d!==h&&(a.current=h,n.current.cloudOpacity=h,c.visible=h>.005);return}const f=Math.min(s,.1),u=m?Fo:Do,l=d+(h-d)*(1-Math.exp(-u*f));a.current=l,n.current.cloudOpacity=l,c.visible=l>.005}),o.jsx("group",{ref:t,visible:!1,children:o.jsx(Nn,{material:Ot,texture:"./image/cloud.png",children:o.jsx(On,{seed:42,position:[0,0,-7],speed:.1,segments:20,volume:6,bounds:[20,.5,1]})})})}function Wo({modelPath:e,speedRef:t,color:n,scale:a=.5,position:r=[.1,-.68,0],intensity:s=.4,glowWidth:c=.2,doubleSided:m=!0}){const{scene:h}=sn(e),d=i.useMemo(()=>{const g=h.clone(!0);return g.visible=!1,g},[h]),f=i.useRef([]),u=i.useRef(0),l=i.useRef(0),p=i.useRef(new De);return Array.isArray(n)?p.current.setRGB(...n):p.current.copy(n),i.useEffect(()=>{const g=[];return u.current=0,l.current=0,d.visible=!1,d.traverse(w=>{if(!(w instanceof ot))return;const S=new je({uniforms:{uTime:{value:0},uTravel:{value:0},uVisibility:{value:0},uOffset:{value:g.length*.61803398875%1},uIntensity:{value:s},uGlowWidth:{value:c},uColor:{value:p.current.clone()}},vertexShader:`
          varying vec2 vUv;
          void main() {
            vUv = uv;
            gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
          }
        `,fragmentShader:`
          uniform float uTime;
          uniform float uTravel;
          uniform float uVisibility;
          uniform float uOffset;
          uniform float uIntensity;
          uniform float uGlowWidth;
          uniform vec3 uColor;
          varying vec2 vUv;
          void main() {
            float progress = fract(uOffset - uTravel);
            float alpha = 1.0 - smoothstep(0.0, uGlowWidth, abs(vUv.x - progress));
            alpha *= sin(clamp(vUv.x, 0.0, 1.0) * 3.14159265);
            float sparkle = 1.0 + sin(uTime * 0.2 + uOffset * 10.0) * 0.5;
            gl_FragColor = vec4(uColor * alpha * uIntensity * sparkle, alpha * uVisibility);
          }
        `,transparent:!0,blending:Mt,side:m?Jn:ln,depthWrite:!1});w.material=S,g.push(S)}),f.current=g,()=>{g.forEach(w=>w.dispose()),f.current=[]}},[d,s,c,m]),be((g,w)=>{const S=t.current,b=Te.smoothstep(Math.abs(S),.04,.16);if(l.current=Te.damp(l.current,b,8,w),d.visible=l.current>.001,Math.abs(S)>.04&&(u.current+=w*.9*Math.sign(S)),!!d.visible)for(const M of f.current)M.uniforms.uTime.value=g.clock.elapsedTime,M.uniforms.uTravel.value=u.current,M.uniforms.uVisibility.value=l.current,M.uniforms.uColor.value.copy(p.current)}),o.jsx("primitive",{object:d,scale:a,position:r})}function Go(e){const t=e.clone(!0),n=new Map,a=r=>{let s=n.get(r);return s||(s=r.clone(),n.set(r,s)),s};return t.traverse(r=>{r instanceof ot&&(r.material=Array.isArray(r.material)?r.material.map(a):a(r.material))}),t}function Yo(e){const t=new Set,n=a=>{if(a)for(const r of Array.isArray(a)?a:[a])t.add(r)};e.traverse(a=>{a instanceof ot&&(n(a.material),n(a.userData.yuanshiMaterial))}),t.forEach(a=>a.dispose())}const yt=[{node:"zuoqianmen",key:"left"},{node:"youqianmen",key:"right"},{node:"zuohoumen",key:"rearLeft"},{node:"youhoumen",key:"rearRight"},{node:"cheweiyi",key:"cheweiyi"}];function Xo(e){for(let t=e;t;t=t.parent){const n=yt.find(a=>t.name.startsWith(a.node));if(n)return n}return null}function Zo(e,t){e&&(t&&e.time===0&&e.reset(),e.enabled=!0,e.paused=!1,e.setEffectiveTimeScale(t?1:-2),e.play())}const Vo=({currentModel:e="xiaomi su7-action3",keyPressed:t,setIsLoading:n,setLoadingProgress:a,setWheelSpeed:r,setChetoufangxiang:s})=>{const c=i.useRef(0);i.useRef(null);const m=i.useRef(new $),h=i.useRef(new $(0,1,0)),d=i.useRef(new $),f=i.useRef(new $),u=i.useRef(new $),l=()=>t??ee.getState().keys,p=y=>{y!==c.current&&(c.current=y,re.wheelSpeed=y,r?.(y))};i.useEffect(()=>(re.wheelSpeed=0,re.chetoufangxiang.set(1,0,0),()=>{re.wheelSpeed=0}),[e]);const{raycaster:g,camera:w}=Ze(),[S,b]=i.useState(!0),M=ke(e),z=M.modelPath,{scene:F,animations:E}=sn(z),C=i.useMemo(()=>Go(F),[F]);i.useEffect(()=>()=>Yo(C),[C]);const v=ve(y=>dn(M.id,y.paintByVehicle[M.id])),k=i.useRef(v);k.current=v;const N=i.useCallback(y=>{Me.current.length===0||!y||requestAnimationFrame(()=>{Me.current.forEach(x=>{x.setColors(y.color,y.perl,y.flake)})})},[]),A=M.flow,G=i.useMemo(()=>{const y=v;if(!y)return A.color;const x=new De(y.flake);return[x.r,x.g,x.b]},[v,A.color]),se=.008,B=.79,le=.95,J=.01,Q=M.wheelRadius,he=M.wheelbase,ne=.52,R=i.useRef(0),L=i.useRef(0),_=.0045,T=.039,V=-.03,W=.0015,ue=.04,te=i.useRef(null),H=i.useRef(null),Y=i.useRef(null),pe=i.useRef(null),Ve=i.useRef(null),oe=i.useRef(null),X=i.useRef(null),[st,ye]=i.useState({}),ge=i.useRef({}),He=st.cheweiyi??!1,{setTip:ie}=ve();i.useEffect(()=>()=>ie({visible:!1}),[ie]);const Ee=i.useRef(null),Se=i.useRef({}),Ne={zuoqianlun:i.useRef(null),youqianlun:i.useRef(null),zuohoulun:i.useRef(null),youhoulun:i.useRef(null)},Me=i.useRef([]),it=i.useRef(null),de=i.useRef(null),Oe=i.useRef(null);i.useRef(null),i.useEffect(()=>{const y=new Qn(C);Ee.current=y,Se.current={},ge.current={},ye({}),ie({visible:!1});for(const x of yt){const j=E.find(ce=>ce.name===`${x.node}动作`);if(!j)continue;const I=y.clipAction(j);I.setLoop(eo,1),I.clampWhenFinished=!0,Se.current[x.key]=I}return()=>{y.stopAllAction(),y.uncacheRoot(C),Se.current={},Ee.current=null}},[C,E,ie]),i.useEffect(()=>{if(!te.current)return;Me.current=[];const y=new Map;te.current&&te.current.traverse(x=>{x.userData.yuanshiMaterial&&(x.material=x.userData.yuanshiMaterial,delete x.userData.yuanshiMaterial)}),te.current.traverse(x=>{x.isMesh&&(x.castShadow=!0),x.name in Ne&&(Ne[x.name].current=x),x.name==="zuoqianlunParent"&&(oe.current=x),x.name==="youqianlunParent"&&(X.current=x),x.name==="carbodyParent"&&(Y.current=x),x.name==="car_center_point"&&(pe.current=x),x.name==="cheyuandian"&&(Ve.current=x);let j;Array.isArray(x.material)?j=x.material.map((I,ce)=>({material:I,materialIndex:ce})).filter(({material:I})=>I!=null):j=x.material?[{material:x.material,materialIndex:0}]:[],j.forEach(({material:I,materialIndex:ce})=>{if(I.name==="Car_body"){x.userData.yuanshiMaterial||(x.userData.yuanshiMaterial=Array.isArray(x.material)?[...x.material]:x.material.clone());const Be=`${I.aoMap?.uuid??""}_${I.normalMap?.uuid??""}`;let fe=y.get(Be);fe||(fe=new fo(I,{enableMicroDetail:!0}),y.set(Be,fe),Me.current.push(fe)),Array.isArray(x.material)?x.material[ce]=fe:x.material=fe}I.name==="Car_window"&&(it.current=I),I.name==="Car_backlight"&&(de.current=I),I.name==="dadeng"&&(Oe.current=I)})}),N(k.current)},[N,e]);const[_e,P]=i.useState(!1);i.useEffect(()=>{_e||(P(!0),n(!0),a(0));let y,x=0;const j=()=>{x+=Math.random()*15,x>=100?(x=100,a(100),setTimeout(()=>{n(!1)},500),clearInterval(y)):a(Math.round(x))};if(C)y=setInterval(j,50);else{const I=setInterval(()=>{C&&(clearInterval(I),y=setInterval(j,100))},100)}return()=>{y&&clearInterval(y)}},[z,C,n,a,_e]),i.useEffect(()=>{N(v)},[N,v]);const D=i.useCallback((y,x)=>{de.current&&(y?(de.current.color.set(1,0,0),de.current.emissive.set(1,0,0),de.current.emissiveIntensity=50):(de.current.color.set(1,1,1),de.current.emissive.set(1,1,1),de.current.emissiveIntensity=0)),Oe.current&&(Oe.current.emissiveIntensity=x?100:0)},[]);i.useEffect(()=>{if(t){D(t.s,t.w);return}const{s:y,w:x}=ee.getState().keys;return D(y,x),ee.subscribe((j,I)=>{(j.keys.s!==I.keys.s||j.keys.w!==I.keys.w)&&D(j.keys.s,j.keys.w)})},[D,t]);const q=i.useCallback((y,x)=>{const j=Se.current[y];j&&(Zo(j,x),ge.current={...ge.current,[y]:x},ye(ge.current),ie({visible:!1}))},[ie]),Ce=i.useCallback(y=>{if(!S||!te.current||!w)return null;const x=y.currentTarget.getBoundingClientRect(),j=new we((y.clientX-x.left)/x.width*2-1,-((y.clientY-x.top)/x.height)*2+1);g.setFromCamera(j,w);const I=g.intersectObject(te.current,!0)[0],ce=I?Xo(I.object):null;return ce&&Se.current[ce.key]?ce:null},[S,w,g]),ct=i.useCallback(y=>{const x=Ce(y);x&&q(x.key,!ge.current[x.key])},[Ce,q]),lt=i.useCallback(y=>{const x=Ce(y);if(!x){ie({visible:!1});return}const j=ge.current[x.key],I=x.key==="cheweiyi"?"weiyi":"door";ie({visible:!0,type:`${I}${j?"Close":"Open"}`,position:{x:y.clientX+15,y:y.clientY+15}})},[Ce,ie]);i.useEffect(()=>{const y=document.querySelector("canvas");if(!y)return;const x=()=>ie({visible:!1});return y.addEventListener("click",ct),y.addEventListener("mousemove",lt),y.addEventListener("mouseleave",x),()=>{y.removeEventListener("click",ct),y.removeEventListener("mousemove",lt),y.removeEventListener("mouseleave",x)}},[ct,lt,ie]);function zn(y){const x=c.current;if(Math.abs(x)>.01)for(const j of yt)j.key!=="cheweiyi"&&ge.current[j.key]&&q(j.key,!1);x>.35&&!He&&q("cheweiyi",!0),x<.35&&He&&!y.w&&q("cheweiyi",!1)}function Ln(y){if(!Y.current)return;let x=R.current;const j=Math.abs(c.current)>=B-.01;y.w&&!j?x=Math.min(x+_,T):y.s&&!j?x=Math.max(x-_,V):x>0?(x*=.98,x<.001&&(x=0)):x<0&&(x*=.98,x>-.001&&(x=0)),R.current=x,Y.current.rotation.z=x}function An(y){if(!Y.current||Math.abs(c.current)<.015)return;let x=L.current;y.a?x=Math.min(x+W,ue):y.d?x=Math.max(x-W,-ue):Math.abs(x)>0&&(x*=.98,Math.abs(x)<.001&&(x=0)),L.current=x,Y.current.rotation.x=x}const Tn=y=>m.current.set(Math.cos(y),0,-Math.sin(y)).normalize();return be((y,x)=>{if(!te.current||!H.current||!oe.current||!X.current||!Y.current)return;Ee.current&&Ee.current.update(x/2);const j=l();if(j.w&&!j.s){const U=Math.min(c.current+se,B);p(U)}else if(j.s&&!j.w){const U=Math.max(c.current-se,-B);p(U)}else if(j.s&&j.w){const U=c.current*.9,We=Math.abs(U)<.01?0:U;p(We)}else if(c.current!==0){const U=c.current*le,We=Math.abs(U)<.01?0:U;p(We)}if(c.current!==0&&Object.values(Ne).forEach(U=>{U.current&&(U.current.rotation.z-=c.current)}),j.a&&(oe.current.rotation.y+=J,oe.current.rotation.y=Math.min(oe.current.rotation.y,ne),X.current.rotation.y+=J,X.current.rotation.y=Math.min(X.current.rotation.y,ne)),j.d&&(oe.current.rotation.y-=J,oe.current.rotation.y=Math.max(oe.current.rotation.y,-ne),X.current.rotation.y-=J,X.current.rotation.y=Math.max(X.current.rotation.y,-ne)),!j.a&&!j.d||j.a&&j.d){oe.current.rotation.y*=.9,X.current.rotation.y*=.9;const U=L.current*.95;L.current=Math.abs(U)<.002?0:U,Y.current.rotation.x=L.current}if(Math.abs(oe.current.rotation.y)<.001&&(oe.current.rotation.y=0,X.current.rotation.y=0),Math.abs(c.current)<.01)return;let I;const ce=oe.current.rotation.y,Be=Math.sign(ce),fe=Tn(H.current.rotation.y);if(re.chetoufangxiang.copy(fe),s&&s(fe.clone()),Math.abs(ce)<.01){const U=c.current*Q;H.current.position.addScaledVector(fe,U)}else{const We=Be*c.current*Q;I=he/Math.tan(Math.abs(ce));const kt=We/I,Pn=d.current.copy(fe).cross(h.current).multiplyScalar(Be||1).normalize(),Et=f.current.copy(H.current.position).addScaledVector(Pn,I),_t=u.current.copy(H.current.position).sub(Et);_t.applyAxisAngle(h.current,-kt),H.current.position.copy(Et).add(_t),H.current.rotation.y+=kt}zn(j),Ln(j),An(j)}),o.jsxs(o.Fragment,{children:[o.jsx(Po,{}),o.jsxs("group",{ref:H,children:[o.jsx(mo,{width:3.1,height:3.6,opacity:.8}),o.jsx(go,{color:G}),o.jsx(Wo,{modelPath:A.path,scale:A.scale,position:A.position,intensity:A.intensity,glowWidth:A.glowWidth,doubleSided:A.doubleSided,speedRef:c,color:G}),o.jsx(Bo,{speedRef:c}),o.jsx("primitive",{object:C,ref:te})]})]})},Ho=.79,Uo=1.2,Bt=.12;function $o({wheelSpeed:e,wheelSpeedRef:t,currentModel:n,chetoufangxiang:a}){const r=Ze(C=>C.controls),s=Ze(C=>C.scene),c=Ze(C=>C.camera),m=i.useRef(null),h=i.useRef(new $),d=i.useRef(new $),f=i.useRef(!0),u=i.useRef(!1),l=i.useRef(!1),p=i.useRef(!1),g=i.useRef(new $),w=i.useRef(new $),S=i.useRef(new $),b=i.useRef(new $),M=i.useRef(new $),z=i.useRef(new to);i.useEffect(()=>{if(!r||!s)return;const C=s.getObjectByName("car_center_point");if(!C)return;m.current=C;const v=vt[0].offset,k=C.getWorldPosition(g.current);r.setLookAt(v.x,v.y,v.z,k.x,k.y,k.z,!0),h.current.copy(v),d.current.copy(v),p.current=!0},[s,r]);const F=ve(C=>C.currentCamera),E=(C,v)=>{const k=Math.atan2(-v.z,v.x);return z.current.makeRotationY(k),C.clone().applyMatrix4(z.current)};return i.useEffect(()=>{const C=a??re.chetoufangxiang;if(!r||!C)return;const v=s.getObjectByName("xiangjimubiao")??s.getObjectByName("car_center_point");if(!v)return;m.current=v;const k=vt[F];if(!k)return;const N=E(k.offset,C),A=v.getWorldPosition(g.current),G=M.current.copy(A).add(N);r.setLookAt(G.x,G.y,G.z,A.x,A.y,A.z,!1),h.current.copy(N),d.current.copy(N)},[r,n,F,a,s]),i.useEffect(()=>{if(m.current=s.getObjectByName("car_center_point"),p.current=!1,m.current&&r&&!p.current){const C=m.current.getWorldPosition(g.current),v=M.current.copy(C).add(h.current);r.setLookAt(v.x,v.y,v.z,C.x,C.y,C.z,!0),p.current=!0}},[r,s,n]),i.useEffect(()=>{c instanceof no&&c.fov!==35&&(c.fov=35,c.updateProjectionMatrix())},[c]),be(C=>{if(!m.current||!r||!c)return;const v=m.current.getWorldPosition(g.current),k=e??t?.current??re.wheelSpeed,N=f.current,A=Math.abs(k)===0;if(f.current=A,A&&!N){const Q=c.getWorldPosition(w.current);d.current.copy(Q).sub(v),u.current=!1,l.current=!0,r.enabled=!1;return}if(A){if(l.current){d.current.lerp(h.current,Bt);const he=M.current.copy(v).add(d.current);r.setLookAt(he.x,he.y,he.z,v.x,v.y,v.z,!0),d.current.distanceTo(h.current)<.01&&(d.current.copy(h.current),l.current=!1,r.enabled=!0);return}const Q=c.getWorldPosition(w.current);h.current.copy(Q).sub(v),d.current.copy(h.current);return}l.current=!1,u.current||(r.enabled=!1,u.current=!0);const G=Te.clamp(Math.abs(k)/Ho,0,1),se=Te.lerp(1,Uo,G),B=S.current.copy(h.current).multiplyScalar(se);d.current.lerp(B,Bt);const le=b.current.set(0,0,0),J=M.current.copy(v).add(d.current).add(le);r.setLookAt(J.x,J.y,J.z,v.x,v.y,v.z,!0)}),o.jsx(Bn,{makeDefault:!0,minPolarAngle:Te.degToRad(1),maxPolarAngle:Te.degToRad(90),maxDistance:13,minDistance:.5,smoothTime:0})}function Ko(){return o.jsxs(o.Fragment,{children:[o.jsx(Wn,{files:"./image/zwartkops_straight_afternoon_1k.hdr",background:!1,backgroundIntensity:0,environmentIntensity:.25,resolution:512,frames:1,children:o.jsxs("group",{children:[o.jsx(Ge,{form:"rect",color:"white",intensity:20,onUpdate:e=>e.lookAt(0,0,0),position:[0,10,0],scale:[20,5,1]}),o.jsx(Ge,{form:"rect",color:"white",intensity:40,onUpdate:e=>e.lookAt(0,0,0),position:[0,0,-2],scale:[4,2,1]}),o.jsx(Ge,{form:"rect",color:"white",intensity:20,onUpdate:e=>e.lookAt(0,0,0),position:[0,-10,0],scale:[20,7,1]}),o.jsx(Ge,{form:"ring",color:"white",intensity:20,onUpdate:e=>e.lookAt(0,0,0),position:[-10,2,5],scale:[10,10,1]}),o.jsx(Ge,{form:"ring",color:"white",intensity:20,onUpdate:e=>e.lookAt(0,0,0),position:[10,2,5],scale:[-5,5,1]})]})}),o.jsx("ambientLight",{intensity:.1}),o.jsx("directionalLight",{castShadow:!0,position:[0,10,0],intensity:4,"shadow-radius":1,"shadow-mapSize-width":2048,"shadow-mapSize-height":2048,"shadow-camera-near":.5,"shadow-camera-far":80,"shadow-camera-left":-30,"shadow-camera-right":30,"shadow-camera-top":30,"shadow-camera-bottom":-30,"shadow-bias":-2e-4})]})}const qo="linear-gradient(180deg, #EE4034 0%, #F59D3C 12.5%, #FFE2A4 25%, #F59D3C 37.5%, #EE4034 50%, #F59D3C 62.5%, #FFE2A4 75%, #F59D3C 87.5%, #EE4034 100%)",xe=16,Ye=28,Jo=10,Qo=1e3/30;function ht(e){const n=document.createElement("canvas");n.width=32,n.height=32;const a=n.getContext("2d");if(!a)return n;const r=32/2,s=a.createRadialGradient(r,r,0,r,r,r);for(const[c,m]of e)s.addColorStop(c,m);return a.fillStyle=s,a.fillRect(0,0,32,32),n}function ea(e){const t=e.reduce((a,r)=>a+r.weight,0);let n=Math.random()*t;for(const a of e)if(n-=a.weight,n<=0)return a;return e[e.length-1]}function Wt(e,t){const n=ea(e),a=Math.max(4,n.xMax-n.xMin);return{x:n.xMin+Math.random()*a,y:n.yBase-Math.random()*n.ySpread,vx:(Math.random()-.5)*(t?.55:.3),vy:-(t?.78+Math.random()*.85:.52+Math.random()*.68),radius:t?1.4+Math.random()*1.4:7.5+Math.random()*7.5,life:0,maxLife:t?24+Math.random()*20:19+Math.random()*16,ember:t,seed:Math.random()*Math.PI*2}}function ta({containerRef:e,badgeRef:t,titleRef:n}){const a=i.useRef(null);return i.useEffect(()=>{if(window.matchMedia?.("(prefers-reduced-motion: reduce)").matches)return;const r=a.current,s=e.current;if(!r||!s)return;const c=r.getContext("2d");if(!c)return;const m=ht([[0,"rgba(255, 240, 155, 0.95)"],[.45,"rgba(255, 134, 30, 0.65)"],[1,"rgba(220, 40, 10, 0)"]]),h=ht([[0,"rgba(255, 118, 24, 0.88)"],[.55,"rgba(205, 34, 12, 0.52)"],[1,"rgba(120, 10, 5, 0)"]]),d=ht([[0,"rgba(255, 244, 185, 1)"],[.45,"rgba(255, 160, 45, 0.85)"],[1,"rgba(255, 80, 15, 0)"]]);let f=260,u=78,l=[{xMin:xe,xMax:xe+36,yBase:Ye+32,ySpread:18,weight:1},{xMin:xe+56,xMax:f-xe,yBase:Ye+32,ySpread:16,weight:3}];const p=()=>{const E=s.getBoundingClientRect();if(E.width<10||E.height<10)return;f=Math.ceil(E.width+xe*2),u=Math.ceil(E.height+Ye+Jo),(r.width!==f||r.height!==u)&&(r.width=f,r.height=u,r.style.width=`${f}px`,r.style.height=`${u}px`);const C=[],v=t.current?.getBoundingClientRect();v&&v.width>0&&C.push({xMin:v.left-E.left+xe+3,xMax:v.right-E.left+xe-3,yBase:v.bottom-E.top+Ye-4,ySpread:Math.max(10,v.height*.55),weight:1.1});const k=n.current?.getBoundingClientRect();k&&k.width>0&&C.push({xMin:k.left-E.left+xe+4,xMax:k.right-E.left+xe-4,yBase:k.bottom-E.top+Ye-3,ySpread:Math.max(10,k.height*.5),weight:3.2}),C.length>0&&(l=C)};p();const g=new ResizeObserver(p);g.observe(s),t.current&&g.observe(t.current),n.current&&g.observe(n.current);const w=52,S=38,b=[];for(let E=0;E<w;E++){const C=Wt(l,E>=S);C.life=Math.random()*C.maxLife,b.push(C)}let M=0,z=0;const F=E=>{if(M=window.requestAnimationFrame(F),!(document.hidden||E-z<Qo)){z=E,c.clearRect(0,0,f,u),c.globalCompositeOperation="lighter";for(let C=0;C<b.length;C++){const v=b[C];if(v.life+=1,v.life>=v.maxLife){b[C]=Wt(l,v.ember);continue}const k=v.life/v.maxLife;v.x+=v.vx+Math.sin(k*6.2+v.seed)*.18,v.y+=v.vy;const N=Math.sin(k*Math.PI);if(v.ember){const A=v.radius*(1-k*.45);c.globalAlpha=N*.92,c.drawImage(d,v.x-A,v.y-A,A*2,A*2)}else{const A=v.radius*(1-k*.48);c.globalAlpha=N*.58;const G=k<.4?m:h;c.drawImage(G,v.x-A,v.y-A,A*2,A*2)}}c.globalAlpha=1}};return M=window.requestAnimationFrame(F),()=>{window.cancelAnimationFrame(M),g.disconnect()}},[t,e,n]),o.jsx("canvas",{ref:a,className:"app-logo-fire-canvas","aria-hidden":"true"})}function na({style:e,isGameMode:t=!1}){const n=i.useRef(null),a=i.useRef(null),r=i.useRef(null);return o.jsxs("div",{ref:n,className:`app-logo${t?" app-logo--burning":""}`,style:{position:"fixed",left:36,top:26,zIndex:999,display:"flex",alignItems:"center",gap:24,pointerEvents:"none",...e},children:[t&&o.jsx(ta,{containerRef:n,badgeRef:a,titleRef:r}),o.jsx("img",{ref:a,src:t?"./image/diyutingchechanglogo.png":"./image/xiaomi 1.png",alt:t?"炼狱停车场 logo":"小米汽车 logo",style:{width:32,height:32,objectFit:"contain",display:"block",flexShrink:0}}),o.jsx("span",{ref:r,style:{fontSize:20,fontWeight:600,lineHeight:1,letterSpacing:"0.04em",whiteSpace:"nowrap",...t?{display:"inline-block",backgroundImage:qo,WebkitBackgroundClip:"text",backgroundClip:"text",WebkitTextFillColor:"transparent",color:"transparent",filter:"drop-shadow(0 1px 2px rgba(0, 0, 0, 0.55))"}:{color:"#ffffff",textShadow:"0 1px 2px rgba(0,0,0,0.15)"}},children:t?"炼狱停车场":"小米汽车"})]})}function oa({keyPressed:e,onKeyChange:t,style:n}){const a=ee(f=>f.keys),r=ee(f=>f.setKey),s=ee(f=>f.resetKeys),c=e??a,m=t??r;i.useEffect(()=>{const f=p=>{if(p.repeat)return;const g=p.key.toLowerCase();(g==="w"||g==="a"||g==="s"||g==="d")&&m(g,!0)},u=p=>{const g=p.key.toLowerCase();(g==="w"||g==="a"||g==="s"||g==="d")&&m(g,!1)},l=()=>{t||s()};return window.addEventListener("keydown",f),window.addEventListener("keyup",u),window.addEventListener("blur",l),()=>{window.removeEventListener("keydown",f),window.removeEventListener("keyup",u),window.removeEventListener("blur",l)}},[m,t,s]);const h=f=>m(f,!0),d=f=>m(f,!1);return o.jsxs("ul",{id:"Control_f",style:n,children:[o.jsx("li",{className:"Control_s",children:o.jsx("button",{className:`Direction_Control ${c.w?"button-active":""}`,id:"W_Control",onMouseDown:()=>h("w"),onMouseUp:()=>d("w"),onMouseLeave:()=>d("w"),children:"W"})}),o.jsxs("li",{className:"Control_s",children:[o.jsx("button",{className:`Direction_Control ${c.a?"button-active":""}`,id:"A_Control",onMouseDown:()=>h("a"),onMouseUp:()=>d("a"),onMouseLeave:()=>d("a"),children:"A"}),o.jsx("button",{className:`Direction_Control ${c.s?"button-active":""}`,id:"S_Control",onMouseDown:()=>h("s"),onMouseUp:()=>d("s"),onMouseLeave:()=>d("s"),children:"S"}),o.jsx("button",{className:`Direction_Control ${c.d?"button-active":""}`,id:"D_Control",onMouseDown:()=>h("d"),onMouseUp:()=>d("d"),onMouseLeave:()=>d("d"),children:"D"})]})]})}function aa({keyPressed:e,onKeyChange:t,enableSpaceJump:n=!1,style:a}){const r=ee(l=>l.keys),s=ee(l=>l.setKey),c=ee(l=>l.resetKeys),m=e??r,h=t??s;i.useEffect(()=>{const l=w=>{if(w.repeat)return;const S=w.key.toLowerCase(),b=S===" "?"space":S;(b==="w"||b==="a"||b==="s"||b==="d")&&h(b,!0),n&&b==="space"&&h("space",!0)},p=w=>{const S=w.key.toLowerCase(),b=S===" "?"space":S;(b==="w"||b==="a"||b==="s"||b==="d")&&h(b,!1),n&&b==="space"&&h("space",!1)},g=()=>{t||c()};return window.addEventListener("keydown",l),window.addEventListener("keyup",p),window.addEventListener("blur",g),()=>{window.removeEventListener("keydown",l),window.removeEventListener("keyup",p),window.removeEventListener("blur",g)}},[h,t,c,n]);const d=l=>h(l,!0),f=l=>h(l,!1),u=(l,p={})=>{const g=m[l];return o.jsxs("div",{className:`game-key-wrapper ${g?"active":""}`,onMouseDown:()=>d(l),onMouseUp:()=>f(l),onMouseLeave:()=>f(l),style:p,children:[o.jsx("div",{className:"layer-glow"}),o.jsx("div",{className:"layer-border"}),o.jsx("div",{className:"layer-inner-shadow"}),o.jsx("div",{className:"layer-body",children:o.jsx("span",{className:"key-text",children:l.toUpperCase()})})]})};return o.jsx("ul",{id:"Control_f_game",style:a,children:o.jsxs("li",{className:"Control_s_game controls-row",children:[o.jsxs("div",{className:"wasd-stack",children:[o.jsx("div",{className:"wasd-row w-row",children:u("w")}),o.jsxs("div",{className:"wasd-row asd-row",children:[u("a"),u("s"),u("d")]})]}),n&&o.jsxs("div",{className:`game-key-wrapper game-key-wrapper--space ${m.space?"active":""}`,onMouseDown:()=>d("space"),onMouseUp:()=>f("space"),onMouseLeave:()=>f("space"),children:[o.jsx("div",{className:"layer-glow"}),o.jsx("div",{className:"layer-border"}),o.jsx("div",{className:"layer-inner-shadow"}),o.jsx("div",{className:"layer-body",children:o.jsx("span",{className:"key-text",children:"SPACE"})})]})]})})}const Je={"xiaomi su7-action3":{image:"/image/su7_select_normal.png",hoverImage:"/image/su7_select_hover.png",subtitle:"优雅与驾趣"},su7U2:{image:"/image/su7U_select_normal.png",hoverImage:"/image/su7U_select_hover.png",subtitle:"极致性能"},"xiaomi-yu7":{image:"/image/yu7_select.png",subtitle:"从容探索"}},ra="./image/MI.svg";function sa({currentModel:e,setCurrentModel:t}){const[n,a]=i.useState(!1),r=i.useRef(null),s=i.useRef(null),c=i.useId(),h=ke(e).label.replace(/^小米\s*/,""),d=Qe.filter(u=>u.id!==e);i.useEffect(()=>{if(!n)return;const u=p=>{r.current?.contains(p.target)||a(!1)},l=p=>{p.key==="Escape"&&(a(!1),s.current?.focus())};return document.addEventListener("pointerdown",u),document.addEventListener("keydown",l),()=>{document.removeEventListener("pointerdown",u),document.removeEventListener("keydown",l)}},[n]);const f=u=>{[" ","w","a","s","d"].includes(u.key.toLowerCase())&&u.stopPropagation()};return o.jsxs("div",{ref:r,className:`model-selector${n?" is-open":""}`,onKeyDown:f,onBlur:u=>{u.currentTarget.contains(u.relatedTarget)||a(!1)},children:[o.jsxs("button",{ref:s,type:"button",className:"model-selector__trigger","aria-expanded":n,"aria-controls":c,onClick:()=>a(u=>!u),children:[o.jsx("img",{className:"model-selector__mi",src:ra,width:"15",height:"15",alt:"","aria-hidden":"true"}),o.jsx("span",{children:"其他车型"}),o.jsx("svg",{className:"model-selector__chevron",width:"13",height:"13",viewBox:"0 0 16 16",fill:"none",stroke:"currentColor",strokeWidth:"1.6","aria-hidden":"true",children:o.jsx("path",{d:"m4 6 4 4 4-4",strokeLinecap:"round",strokeLinejoin:"round"})})]}),n&&o.jsxs("section",{id:c,className:"model-selector__panel","aria-label":"选择其他车型",children:[o.jsxs("header",{className:"model-selector__heading",children:[o.jsx("h2",{children:"选择其他车型"}),o.jsxs("span",{className:"model-selector__current",children:["当前 · ",h]})]}),o.jsx("ul",{className:"model-selector__list",children:d.map(u=>{const l=Je[u.id],p=u.label.replace(/^小米\s*/,"");return o.jsx("li",{children:o.jsxs("button",{type:"button",className:"model-selector__card","data-model":u.id,"aria-label":`切换到${u.label}`,onClick:()=>{a(!1),s.current?.focus(),t?.(u.id)},children:[o.jsx("img",{className:"model-selector__image",src:l.image,alt:u.label}),l.hoverImage?o.jsx("img",{className:"model-selector__hover",src:l.hoverImage,alt:"","aria-hidden":"true"}):o.jsxs("span",{className:"model-selector__hover model-selector__hover--text","aria-hidden":"true",children:[o.jsxs("strong",{children:["XIAOMI ",p]}),o.jsx("span",{children:"立即体验"})]})]})},u.id)})})]})]})}function ia({progress:e,style:t}){const[n,a]=i.useState([]),[r,s]=i.useState(0),c=i.useRef(null),m=i.useRef(null),h=i.useRef(null);return i.useEffect(()=>((async()=>{try{const u=await(await fetch("./textures/sprite2.json")).json();a(Object.values(u.frames)),h.current=Date.now()}catch(f){console.error("加载雪碧图帧数据失败：",f)}})(),()=>{m.current&&cancelAnimationFrame(m.current)}),[]),i.useEffect(()=>{if(n.length===0)return;const d=()=>{const u=Date.now()-h.current,l=30,p=n.length,g=Math.floor(u/l)%p;s(g),m.current=requestAnimationFrame(d)};return m.current=requestAnimationFrame(d),()=>{m.current&&cancelAnimationFrame(m.current)}},[n]),i.useEffect(()=>{if(!c.current||n.length===0)return;const d=n[r].frame,f=n[r].spriteSourceSize,u=c.current;u.style.backgroundPosition=`-${d.x}px -${d.y}px`,u.style.width=`${d.w}px`,u.style.height=`${d.h}px`,u.style.left=`${f.x}px`,u.style.top=`${f.y}px`},[r,n]),o.jsxs("div",{id:"loading_bg",style:t,children:[o.jsx("div",{id:"loading_f",children:o.jsx("div",{id:"loading_png",ref:c,style:{width:680,height:250,backgroundImage:"url(./image/sprite2.png)",backgroundRepeat:"no-repeat",position:"relative"}})}),o.jsx("div",{id:"loading_progress",children:o.jsx("div",{className:"progress_bar",style:{width:`${Math.min(e||0,98)}%`}})})]})}const ca=({wheelSpeed:e,wheelSpeedRef:t,maxWheelSpeed:n=.79,maxDisplaySpeed:a=120,style:r})=>{const s=i.useRef([]),c=i.useRef([]),m=i.useRef(!1),h=i.useRef(!1),d=i.useRef(0),f=i.useRef(-1),u=i.useRef(0),l=i.useRef(e);l.current=e;const p=i.useRef(null),g=i.useRef(null);return i.useEffect(()=>{let w=!1;return(async()=>{try{const[b,M]=await Promise.all([fetch("textures/speedanimation1.json"),fetch("textures/speedanimation2.json")]),z=await b.json(),F=await M.json();if(w)return;s.current=Object.values(z.frames),c.current=Object.values(F.frames),m.current=!0}catch(b){console.error("加载雪碧图数据失败:",b)}})(),()=>{w=!0}},[]),i.useEffect(()=>{const w=(M,z)=>{if(!M||!z)return;const{frame:F,spriteSourceSize:E}=z;M.style.backgroundPosition=`-${F.x}px -${F.y}px`,M.style.width=`${F.w}px`,M.style.height=`${F.h}px`,M.style.left=`${E.x}px`,M.style.top=`${E.y}px`};let S=0;const b=M=>{if(m.current){const z=s.current,F=c.current;if(z.length>0&&F.length>0){const E=l.current??t?.current??re.wheelSpeed,C=Math.min(Math.abs(E)/n*a,a);if(C>=a&&!h.current?(h.current=!0,p.current&&(p.current.style.display="none"),g.current&&(g.current.style.display="block"),f.current=-1):C<a&&h.current&&(h.current=!1,p.current&&(p.current.style.display="block"),g.current&&(g.current.style.display="none")),h.current){if(M-u.current>=16.7){u.current=M;const v=(d.current+1)%F.length;d.current=v,w(g.current,F[v])}}else{const v=Math.min(Math.floor(C/a*z.length),z.length-1);v!==f.current&&(f.current=v,w(p.current,z[v]))}}}S=window.requestAnimationFrame(b)};return S=window.requestAnimationFrame(b),()=>window.cancelAnimationFrame(S)},[a,n,t]),o.jsxs("div",{id:"speedanimation",style:{position:"fixed",right:"8%",bottom:"-10px",width:"200px",height:"200px",zIndex:1003,...r},children:[o.jsx("div",{ref:p,id:"speedanimation1",style:{position:"absolute",background:"url(./image/speedanimation1.png) no-repeat",backgroundSize:"auto",display:"block"}}),o.jsx("div",{ref:g,id:"speedanimation2",style:{position:"absolute",background:"url(./image/speedanimation2.png) no-repeat",backgroundSize:"auto",display:"none"}})]})},et=20,la=Array.from({length:et},(e,t)=>{const n=t/(et-1),a=Math.round(46+n*54),r=Math.round(42-n*37),s=Math.round(70-n*10),c=Math.round(54-n*8);return{heightPct:a,barTop:`hsl(${r} 98% ${s}%)`,barBot:`hsl(${Math.max(2,r-4)} 94% ${c}%)`,barGlow:`hsla(${r} 98% 56% / 0.72)`}}),Gt=[0,1,2,3,4,5,6];function ua({wheelSpeedRef:e,maxWheelSpeed:t=.79,maxDisplaySpeed:n=120,style:a}){const r=i.useRef(null),s=i.useRef(null),c=i.useRef(null),m=i.useRef([]);i.useEffect(()=>{let d=0,f=-1,u="",l=-1;const p=()=>{const g=e?.current??re.wheelSpeed,w=Math.abs(g),S=ee.getState().keys;let b="P";g<-.006||w<=.006&&S.s&&!S.w?b="R":(g>.006||w<=.006&&S.w&&!S.s)&&(b="D");const M=Math.min(w/t*n,n),z=w<.006?0:Math.max(1,Math.round(M)),F=Math.min(1,M/n),E=w<.006?0:Math.max(1,Math.ceil(F*et));z!==f&&c.current&&(f=z,c.current.textContent=String(z));const C=b!==u;if(C&&(u=b,r.current&&(r.current.dataset.gear=b),s.current&&(s.current.textContent=b)),E!==l||C){l=E;for(let v=0;v<et;v++){const k=m.current[v];if(!k)continue;const N=v<E,A=N&&v===E-1,G=N?"1":"0",se=A?"1":"0";k.dataset.lit!==G&&(k.dataset.lit=G),k.dataset.peak!==se&&(k.dataset.peak=se)}}d=window.requestAnimationFrame(p)};return d=window.requestAnimationFrame(p),()=>window.cancelAnimationFrame(d)},[n,t,e]);const h=Math.round(n/2);return o.jsxs("div",{ref:r,className:"game-speed-meter","data-gear":"P",style:a,"aria-label":"车速表",children:[o.jsx("div",{className:"game-speed-glass-bg","aria-hidden":"true"}),o.jsxs("svg",{className:"game-speed-frame-svg",viewBox:"0 0 248 124",fill:"none","aria-hidden":"true",children:[o.jsxs("defs",{children:[o.jsxs("filter",{id:"gsm-neon-blur",x:"-40%",y:"-40%",width:"180%",height:"180%",children:[o.jsx("feGaussianBlur",{stdDeviation:"3.2",result:"blur"}),o.jsxs("feMerge",{children:[o.jsx("feMergeNode",{in:"blur"}),o.jsx("feMergeNode",{in:"SourceGraphic"})]})]}),o.jsxs("linearGradient",{id:"gsm-metal-stroke",x1:"0%",y1:"0%",x2:"100%",y2:"100%",children:[o.jsx("stop",{offset:"0%",stopColor:"rgba(255,255,255,0.52)"}),o.jsx("stop",{offset:"35%",stopColor:"rgba(255,255,255,0.22)"}),o.jsx("stop",{offset:"70%",stopColor:"rgba(255,255,255,0.18)"}),o.jsx("stop",{offset:"100%",stopColor:"rgba(255,255,255,0.44)"})]}),o.jsxs("linearGradient",{id:"gsm-side-led",x1:"0%",y1:"0%",x2:"0%",y2:"100%",children:[o.jsx("stop",{offset:"0%",stopColor:"#ffba66"}),o.jsx("stop",{offset:"50%",stopColor:"#ff6a24"}),o.jsx("stop",{offset:"100%",stopColor:"#ff3b2f"})]}),o.jsxs("linearGradient",{id:"gsm-bottom-laser",x1:"0%",y1:"0%",x2:"100%",y2:"0%",children:[o.jsx("stop",{offset:"0%",stopColor:"rgba(255,80,40,0)"}),o.jsx("stop",{offset:"28%",stopColor:"#ff4636"}),o.jsx("stop",{offset:"68%",stopColor:"#ff7434"}),o.jsx("stop",{offset:"100%",stopColor:"rgba(255,120,50,0)"})]}),o.jsxs("linearGradient",{id:"gsm-top-laser",x1:"0%",y1:"0%",x2:"100%",y2:"0%",children:[o.jsx("stop",{offset:"0%",stopColor:"rgba(255,140,60,0)"}),o.jsx("stop",{offset:"50%",stopColor:"rgba(255,148,70,0.9)"}),o.jsx("stop",{offset:"100%",stopColor:"rgba(255,140,60,0)"})]})]}),o.jsx("path",{d:"M 17 5.5 L 88 5.5 L 95 10.5 L 153 10.5 L 160 5.5 L 231 5.5 L 240.5 15 L 240.5 38.5 L 244.5 43.5 L 244.5 80.5 L 240.5 85.5 L 240.5 109 L 231 118.5 L 180 118.5 L 173 113.5 L 75 113.5 L 68 118.5 L 17 118.5 L 7.5 109 L 7.5 85.5 L 3.5 80.5 L 3.5 43.5 L 7.5 38.5 L 7.5 15 Z",stroke:"url(#gsm-metal-stroke)",strokeWidth:"1.35",strokeLinejoin:"miter"}),o.jsx("path",{d:"M 20 9.5 L 86 9.5 L 93 14.5 L 155 14.5 L 162 9.5 L 228 9.5 L 236.5 18 L 236.5 106 L 228 114.5 L 182 114.5 L 175 109.5 L 73 109.5 L 66 114.5 L 20 114.5 L 11.5 106 L 11.5 18 Z",stroke:"rgba(255,255,255,0.08)",strokeWidth:"0.8"}),o.jsx("path",{className:"game-speed-edge-glow",d:"M 26 5.5 L 86 5.5",stroke:"url(#gsm-top-laser)",strokeWidth:"2",strokeLinecap:"round",filter:"url(#gsm-neon-blur)"}),o.jsx("path",{className:"game-speed-edge-glow",d:"M 96 113.5 L 173 113.5 L 180 118.5 L 218 118.5",stroke:"url(#gsm-bottom-laser)",strokeWidth:"2.2",strokeLinecap:"round",filter:"url(#gsm-neon-blur)"}),o.jsx("rect",{className:"game-speed-edge-glow",x:"2.2",y:"45.5",width:"3.2",height:"33",rx:"1.6",fill:"url(#gsm-side-led)",filter:"url(#gsm-neon-blur)"}),o.jsx("rect",{className:"game-speed-edge-glow",x:"242.6",y:"45.5",width:"3.2",height:"33",rx:"1.6",fill:"url(#gsm-side-led)",filter:"url(#gsm-neon-blur)"}),o.jsx("path",{d:"M 12.5 28.5 L 12.5 18.5 L 20 11 L 31.5 11",stroke:"#ff9e4a",strokeWidth:"1.5",strokeLinecap:"round",strokeLinejoin:"round",opacity:"0.92"}),o.jsx("path",{d:"M 217.5 112.5 L 228 112.5 L 235.5 105 L 235.5 94.5",stroke:"#ff9e4a",strokeWidth:"1.5",strokeLinecap:"round",strokeLinejoin:"round",opacity:"0.92"})]}),o.jsxs("div",{className:"game-speed-content",children:[o.jsxs("div",{className:"game-speed-top",children:[o.jsxs("div",{className:"game-speed-gear-col",children:[o.jsx("span",{className:"game-speed-gear-title",children:"GEAR"}),o.jsx("div",{className:"game-speed-gear-box-wrap",children:o.jsx("div",{className:"game-speed-gear-box",children:o.jsx("span",{ref:s,className:"game-speed-gear-letter",children:"P"})})}),o.jsxs("div",{className:"game-speed-gear-strip","aria-hidden":"true",children:[o.jsx("span",{"data-g":"P",children:"P"}),o.jsx("i",{children:"·"}),o.jsx("span",{"data-g":"R",children:"R"}),o.jsx("i",{children:"·"}),o.jsx("span",{"data-g":"N",children:"N"}),o.jsx("i",{children:"·"}),o.jsx("span",{"data-g":"D",children:"D"})]})]}),o.jsxs("div",{className:"game-speed-readout",children:[o.jsx("span",{ref:c,className:"game-speed-value",children:"0"}),o.jsx("span",{className:"game-speed-unit",children:"KM/H"})]})]}),o.jsxs("div",{className:"game-speed-bottom",children:[o.jsx("div",{className:"game-speed-bars","aria-hidden":"true",children:la.map((d,f)=>o.jsx("div",{ref:u=>{m.current[f]=u},className:"game-speed-bar","data-lit":"0","data-peak":"0",style:{height:`${d.heightPct}%`,"--bar-top":d.barTop,"--bar-bot":d.barBot,"--bar-glow":d.barGlow}},f))}),o.jsxs("div",{className:"game-speed-scale","aria-hidden":"true",children:[o.jsx("span",{children:"0"}),o.jsx("div",{className:"game-speed-scale-dots",children:Gt.map(d=>o.jsx("i",{},`l-${d}`))}),o.jsx("span",{children:h}),o.jsx("div",{className:"game-speed-scale-dots",children:Gt.map(d=>o.jsx("i",{},`r-${d}`))}),o.jsx("span",{children:n})]})]})]})]})}const da=({currentModel:e})=>{const[t,n]=i.useState(!1),a=i.useRef(e),r=i.useRef(null),s=ke(e).transitionVideo;return i.useEffect(()=>{if(e===a.current)return;a.current=e;const c=r.current;if(!c)return;n(!0),c.currentTime=0;let m=!1;return c.play().catch(()=>{m||n(!1)}),()=>{m=!0,c.pause()}},[e]),o.jsx("div",{id:"guochang-video",className:"guochang-video",style:{display:t?"flex":"none"},children:o.jsx("video",{ref:r,className:"fullscreen-video",src:s,preload:"metadata",playsInline:!0,onEnded:()=>n(!1),onError:()=>n(!1)},s)})};var fn={color:void 0,size:void 0,className:void 0,style:void 0,attr:void 0},Yt=Re.createContext&&Re.createContext(fn),fa=["attr","size","title"];function ma(e,t){if(e==null)return{};var n=ha(e,t),a,r;if(Object.getOwnPropertySymbols){var s=Object.getOwnPropertySymbols(e);for(r=0;r<s.length;r++)a=s[r],!(t.indexOf(a)>=0)&&Object.prototype.propertyIsEnumerable.call(e,a)&&(n[a]=e[a])}return n}function ha(e,t){if(e==null)return{};var n={};for(var a in e)if(Object.prototype.hasOwnProperty.call(e,a)){if(t.indexOf(a)>=0)continue;n[a]=e[a]}return n}function tt(){return tt=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var a in n)Object.prototype.hasOwnProperty.call(n,a)&&(e[a]=n[a])}return e},tt.apply(this,arguments)}function Xt(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var a=Object.getOwnPropertySymbols(e);t&&(a=a.filter(function(r){return Object.getOwnPropertyDescriptor(e,r).enumerable})),n.push.apply(n,a)}return n}function nt(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?Xt(Object(n),!0).forEach(function(a){pa(e,a,n[a])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):Xt(Object(n)).forEach(function(a){Object.defineProperty(e,a,Object.getOwnPropertyDescriptor(n,a))})}return e}function pa(e,t,n){return t=ga(t),t in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function ga(e){var t=xa(e,"string");return typeof t=="symbol"?t:t+""}function xa(e,t){if(typeof e!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var a=n.call(e,t);if(typeof a!="object")return a;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}function mn(e){return e&&e.map((t,n)=>Re.createElement(t.tag,nt({key:n},t.attr),mn(t.child)))}function K(e){return t=>Re.createElement(va,tt({attr:nt({},e.attr)},t),mn(e.child))}function va(e){var t=n=>{var{attr:a,size:r,title:s}=e,c=ma(e,fa),m=r||n.size||"1em",h;return n.className&&(h=n.className),e.className&&(h=(h?h+" ":"")+e.className),Re.createElement("svg",tt({stroke:"currentColor",fill:"currentColor",strokeWidth:"0"},n.attr,a,c,{className:h,style:nt(nt({color:e.color||n.color},n.style),e.style),height:m,width:m,xmlns:"http://www.w3.org/2000/svg"}),s&&Re.createElement("title",null,s),e.children)};return Yt!==void 0?Re.createElement(Yt.Consumer,null,n=>t(n)):t(fn)}function Lr(e){return K({attr:{viewBox:"0 0 448 512"},child:[{tag:"path",attr:{d:"M9.4 233.4c-12.5 12.5-12.5 32.8 0 45.3l160 160c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L109.2 288 416 288c17.7 0 32-14.3 32-32s-14.3-32-32-32l-306.7 0L214.6 118.6c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0l-160 160z"},child:[]}]})(e)}function Ar(e){return K({attr:{viewBox:"0 0 320 512"},child:[{tag:"path",attr:{d:"M182.6 9.4c-12.5-12.5-32.8-12.5-45.3 0l-96 96c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0L128 109.3l0 293.5L86.6 361.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3l96 96c12.5 12.5 32.8 12.5 45.3 0l96-96c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0L192 402.7l0-293.5 41.4 41.4c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3l-96-96z"},child:[]}]})(e)}function Tr(e){return K({attr:{viewBox:"0 0 640 512"},child:[{tag:"path",attr:{d:"M296 136l0-48 48 0 0 48-48 0zM288 32c-26.5 0-48 21.5-48 48l0 4L121.6 84C111.2 62.7 89.3 48 64 48C28.7 48 0 76.7 0 112s28.7 64 64 64c25.3 0 47.2-14.7 57.6-36l66.9 0c-58.9 39.6-98.9 105-104 180L80 320c-26.5 0-48 21.5-48 48l0 64c0 26.5 21.5 48 48 48l64 0c26.5 0 48-21.5 48-48l0-64c0-26.5-21.5-48-48-48l-3.3 0c5.9-67 48.5-123.4 107.5-149.1c8.6 12.7 23.2 21.1 39.8 21.1l64 0c16.6 0 31.1-8.4 39.8-21.1c59 25.7 101.6 82.1 107.5 149.1l-3.3 0c-26.5 0-48 21.5-48 48l0 64c0 26.5 21.5 48 48 48l64 0c26.5 0 48-21.5 48-48l0-64c0-26.5-21.5-48-48-48l-4.5 0c-5-75-45.1-140.4-104-180l66.9 0c10.4 21.3 32.3 36 57.6 36c35.3 0 64-28.7 64-64s-28.7-64-64-64c-25.3 0-47.2 14.7-57.6 36L400 84l0-4c0-26.5-21.5-48-48-48l-64 0zM88 376l48 0 0 48-48 0 0-48zm416 48l0-48 48 0 0 48-48 0z"},child:[]}]})(e)}function Pr(e){return K({attr:{viewBox:"0 0 448 512"},child:[{tag:"path",attr:{d:"M208 0L332.1 0c12.7 0 24.9 5.1 33.9 14.1l67.9 67.9c9 9 14.1 21.2 14.1 33.9L448 336c0 26.5-21.5 48-48 48l-192 0c-26.5 0-48-21.5-48-48l0-288c0-26.5 21.5-48 48-48zM48 128l80 0 0 64-64 0 0 256 192 0 0-32 64 0 0 48c0 26.5-21.5 48-48 48L48 512c-26.5 0-48-21.5-48-48L0 176c0-26.5 21.5-48 48-48z"},child:[]}]})(e)}function Ir(e){return K({attr:{viewBox:"0 0 448 512"},child:[{tag:"path",attr:{d:"M32 32C14.3 32 0 46.3 0 64l0 96c0 17.7 14.3 32 32 32s32-14.3 32-32l0-64 64 0c17.7 0 32-14.3 32-32s-14.3-32-32-32L32 32zM64 352c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 96c0 17.7 14.3 32 32 32l96 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-64 0 0-64zM320 32c-17.7 0-32 14.3-32 32s14.3 32 32 32l64 0 0 64c0 17.7 14.3 32 32 32s32-14.3 32-32l0-96c0-17.7-14.3-32-32-32l-96 0zM448 352c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 64-64 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l96 0c17.7 0 32-14.3 32-32l0-96z"},child:[]}]})(e)}function Fr(e){return K({attr:{viewBox:"0 0 448 512"},child:[{tag:"path",attr:{d:"M64 32C28.7 32 0 60.7 0 96L0 416c0 35.3 28.7 64 64 64l320 0c35.3 0 64-28.7 64-64l0-242.7c0-17-6.7-33.3-18.7-45.3L352 50.7C340 38.7 323.7 32 306.7 32L64 32zm0 96c0-17.7 14.3-32 32-32l192 0c17.7 0 32 14.3 32 32l0 64c0 17.7-14.3 32-32 32L96 224c-17.7 0-32-14.3-32-32l0-64zM224 288a64 64 0 1 1 0 128 64 64 0 1 1 0-128z"},child:[]}]})(e)}function Dr(e){return K({attr:{viewBox:"0 0 448 512"},child:[{tag:"path",attr:{d:"M32 288c-17.7 0-32 14.3-32 32s14.3 32 32 32l384 0c17.7 0 32-14.3 32-32s-14.3-32-32-32L32 288zm0-128c-17.7 0-32 14.3-32 32s14.3 32 32 32l384 0c17.7 0 32-14.3 32-32s-14.3-32-32-32L32 160z"},child:[]}]})(e)}function Nr(e){return K({attr:{viewBox:"0 0 512 512"},child:[{tag:"path",attr:{d:"M416 208c0 45.9-14.9 88.3-40 122.7L502.6 457.4c12.5 12.5 12.5 32.8 0 45.3s-32.8 12.5-45.3 0L330.7 376c-34.4 25.2-76.8 40-122.7 40C93.1 416 0 322.9 0 208S93.1 0 208 0S416 93.1 416 208zM136 184c-13.3 0-24 10.7-24 24s10.7 24 24 24l144 0c13.3 0 24-10.7 24-24s-10.7-24-24-24l-144 0z"},child:[]}]})(e)}function Or(e){return K({attr:{viewBox:"0 0 512 512"},child:[{tag:"path",attr:{d:"M416 208c0 45.9-14.9 88.3-40 122.7L502.6 457.4c12.5 12.5 12.5 32.8 0 45.3s-32.8 12.5-45.3 0L330.7 376c-34.4 25.2-76.8 40-122.7 40C93.1 416 0 322.9 0 208S93.1 0 208 0S416 93.1 416 208zM184 296c0 13.3 10.7 24 24 24s24-10.7 24-24l0-64 64 0c13.3 0 24-10.7 24-24s-10.7-24-24-24l-64 0 0-64c0-13.3-10.7-24-24-24s-24 10.7-24 24l0 64-64 0c-13.3 0-24 10.7-24 24s10.7 24 24 24l64 0 0 64z"},child:[]}]})(e)}function Br(e){return K({attr:{viewBox:"0 0 384 512"},child:[{tag:"path",attr:{d:"M73 39c-14.8-9.1-33.4-9.4-48.5-.9S0 62.6 0 80L0 432c0 17.4 9.4 33.4 24.5 41.9s33.7 8.1 48.5-.9L361 297c14.3-8.7 23-24.2 23-41s-8.7-32.2-23-41L73 39z"},child:[]}]})(e)}function Wr(e){return K({attr:{viewBox:"0 0 448 512"},child:[{tag:"path",attr:{d:"M256 80c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 144L48 224c-17.7 0-32 14.3-32 32s14.3 32 32 32l144 0 0 144c0 17.7 14.3 32 32 32s32-14.3 32-32l0-144 144 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-144 0 0-144z"},child:[]}]})(e)}function Gr(e){return K({attr:{viewBox:"0 0 512 512"},child:[{tag:"path",attr:{d:"M48.5 224L40 224c-13.3 0-24-10.7-24-24L16 72c0-9.7 5.8-18.5 14.8-22.2s19.3-1.7 26.2 5.2L98.6 96.6c87.6-86.5 228.7-86.2 315.8 1c87.5 87.5 87.5 229.3 0 316.8s-229.3 87.5-316.8 0c-12.5-12.5-12.5-32.8 0-45.3s32.8-12.5 45.3 0c62.5 62.5 163.8 62.5 226.3 0s62.5-163.8 0-226.3c-62.2-62.2-162.7-62.5-225.3-1L185 183c6.9 6.9 8.9 17.2 5.2 26.2s-12.5 14.8-22.2 14.8L48.5 224z"},child:[]}]})(e)}function Yr(e){return K({attr:{viewBox:"0 0 512 512"},child:[{tag:"path",attr:{d:"M463.5 224l8.5 0c13.3 0 24-10.7 24-24l0-128c0-9.7-5.8-18.5-14.8-22.2s-19.3-1.7-26.2 5.2L413.4 96.6c-87.6-86.5-228.7-86.2-315.8 1c-87.5 87.5-87.5 229.3 0 316.8s229.3 87.5 316.8 0c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0c-62.5 62.5-163.8 62.5-226.3 0s-62.5-163.8 0-226.3c62.2-62.2 162.7-62.5 225.3-1L327 183c-6.9 6.9-8.9 17.2-5.2 26.2s12.5 14.8 22.2 14.8l119.5 0z"},child:[]}]})(e)}function Xr(e){return K({attr:{viewBox:"0 0 448 512"},child:[{tag:"path",attr:{d:"M64 32C28.7 32 0 60.7 0 96L0 416c0 35.3 28.7 64 64 64l320 0c35.3 0 64-28.7 64-64l0-320c0-35.3-28.7-64-64-64L64 32zM192 256l48 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-48 0 0 64zm48 64l-48 0 0 32c0 17.7-14.3 32-32 32s-32-14.3-32-32l0-64 0-120c0-22.1 17.9-40 40-40l72 0c53 0 96 43 96 96s-43 96-96 96z"},child:[]}]})(e)}function Zr(e){return K({attr:{viewBox:"0 0 448 512"},child:[{tag:"path",attr:{d:"M135.2 17.7C140.6 6.8 151.7 0 163.8 0L284.2 0c12.1 0 23.2 6.8 28.6 17.7L320 32l96 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 96C14.3 96 0 81.7 0 64S14.3 32 32 32l96 0 7.2-14.3zM32 128l384 0 0 320c0 35.3-28.7 64-64 64L96 512c-35.3 0-64-28.7-64-64l0-320zm96 64c-8.8 0-16 7.2-16 16l0 224c0 8.8 7.2 16 16 16s16-7.2 16-16l0-224c0-8.8-7.2-16-16-16zm96 0c-8.8 0-16 7.2-16 16l0 224c0 8.8 7.2 16 16 16s16-7.2 16-16l0-224c0-8.8-7.2-16-16-16zm96 0c-8.8 0-16 7.2-16 16l0 224c0 8.8 7.2 16 16 16s16-7.2 16-16l0-224c0-8.8-7.2-16-16-16z"},child:[]}]})(e)}function Vr(e){return K({attr:{viewBox:"0 0 512 512"},child:[{tag:"path",attr:{d:"M256 32c14.2 0 27.3 7.5 34.5 19.8l216 368c7.3 12.4 7.3 27.7 .2 40.1S486.3 480 472 480L40 480c-14.3 0-27.6-7.7-34.7-20.1s-7-27.8 .2-40.1l216-368C228.7 39.5 241.8 32 256 32zm0 128c-13.3 0-24 10.7-24 24l0 112c0 13.3 10.7 24 24 24s24-10.7 24-24l0-112c0-13.3-10.7-24-24-24zm32 224a32 32 0 1 0 -64 0 32 32 0 1 0 64 0z"},child:[]}]})(e)}function ya(e){return K({attr:{viewBox:"0 0 640 512"},child:[{tag:"path",attr:{d:"M533.6 32.5C598.5 85.2 640 165.8 640 256s-41.5 170.7-106.4 223.5c-10.3 8.4-25.4 6.8-33.8-3.5s-6.8-25.4 3.5-33.8C557.5 398.2 592 331.2 592 256s-34.5-142.2-88.7-186.3c-10.3-8.4-11.8-23.5-3.5-33.8s23.5-11.8 33.8-3.5zM473.1 107c43.2 35.2 70.9 88.9 70.9 149s-27.7 113.8-70.9 149c-10.3 8.4-25.4 6.8-33.8-3.5s-6.8-25.4 3.5-33.8C475.3 341.3 496 301.1 496 256s-20.7-85.3-53.2-111.8c-10.3-8.4-11.8-23.5-3.5-33.8s23.5-11.8 33.8-3.5zm-60.5 74.5C434.1 199.1 448 225.9 448 256s-13.9 56.9-35.4 74.5c-10.3 8.4-25.4 6.8-33.8-3.5s-6.8-25.4 3.5-33.8C393.1 284.4 400 271 400 256s-6.9-28.4-17.7-37.3c-10.3-8.4-11.8-23.5-3.5-33.8s23.5-11.8 33.8-3.5zM301.1 34.8C312.6 40 320 51.4 320 64l0 384c0 12.6-7.4 24-18.9 29.2s-25 3.1-34.4-5.3L131.8 352 64 352c-35.3 0-64-28.7-64-64l0-64c0-35.3 28.7-64 64-64l67.8 0L266.7 40.1c9.4-8.4 22.9-10.4 34.4-5.3z"},child:[]}]})(e)}function wa(e){return K({attr:{viewBox:"0 0 576 512"},child:[{tag:"path",attr:{d:"M301.1 34.8C312.6 40 320 51.4 320 64l0 384c0 12.6-7.4 24-18.9 29.2s-25 3.1-34.4-5.3L131.8 352 64 352c-35.3 0-64-28.7-64-64l0-64c0-35.3 28.7-64 64-64l67.8 0L266.7 40.1c9.4-8.4 22.9-10.4 34.4-5.3zM425 167l55 55 55-55c9.4-9.4 24.6-9.4 33.9 0s9.4 24.6 0 33.9l-55 55 55 55c9.4 9.4 9.4 24.6 0 33.9s-24.6 9.4-33.9 0l-55-55-55 55c-9.4 9.4-24.6 9.4-33.9 0s-9.4-24.6 0-33.9l55-55-55-55c-9.4-9.4-9.4-24.6 0-33.9s24.6-9.4 33.9 0z"},child:[]}]})(e)}function hn({currentModel:e,compact:t=!1}){const n=ke(e),a=ve(s=>dn(n.id,s.paintByVehicle[n.id])),r=ve(s=>s.setVehiclePaint);return o.jsxs("div",{className:`vehicle-paint-picker${t?" vehicle-paint-picker--compact":""}`,role:"group","aria-label":`${n.label}车漆`,children:[o.jsx("div",{className:"vehicle-paint-options",children:n.paints.map(s=>o.jsx("button",{type:"button",className:"vehicle-paint-option","aria-label":s.label,"aria-pressed":a.id===s.id,title:s.label,onClick:()=>r(n.id,s.id),children:o.jsx("span",{"aria-hidden":"true",style:{background:`radial-gradient(circle at 28% 20%, ${s.flake}, ${s.color} 48%, ${s.perl})`}})},s.id))}),o.jsxs("span",{className:"vehicle-paint-label","aria-live":"polite",children:[n.label," · ",a.label]})]})}function ba({currentModel:e="xiaomi su7-action3",showCameraControls:t=!0,musicMuted:n=!1,onToggleMusicMuted:a,isGameMode:r=!1}){const s=ve(f=>f.currentCamera),[c,m]=i.useState(!0),{tip:h}=ve(),d=f=>{switch(f){case"doorOpen":return"打开车门";case"doorClose":return"关闭车门";case"weiyiOpen":return"打开尾翼";case"weiyiClose":return"关闭尾翼";default:return""}};return o.jsxs(o.Fragment,{children:[t&&o.jsx("div",{style:{position:"absolute",top:0,left:"50%",transform:"translateX(-50%)",width:"100%",zIndex:1e3,padding:"1rem 2rem",boxSizing:"border-box",maxWidth:"700px",pointerEvents:"none",display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",opacity:c?1:0,transition:"opacity 0.3s ease-in-out"},children:o.jsx("div",{style:{display:"flex",justifyContent:"center",gap:"0.6rem",marginTop:"1rem"},children:io.map((f,u)=>{const l=s===u;return o.jsx("button",{style:{padding:"0.5rem 0.5rem",minWidth:"4.5rem",cursor:"pointer",pointerEvents:"all",borderRadius:"10px",border:l?"3px solid #FFF":"3px solid transparent",background:l?"linear-gradient(180deg, #E8E8E8 0%, #FEFEFE 100%)":"#555",color:l?"#000":"#fff",boxShadow:l?"0 2.698px 2.923px -1.349px rgba(0, 0, 0, 0.25)":"none",transition:"background 0.3s, color 0.3s, box-shadow 0.3s, border-color 0.3s"},onClick:()=>ve.setState(p=>({currentCamera:u})),children:f},u)})})}),o.jsx("div",{children:o.jsx("div",{className:"door-tip",style:{display:h.visible?"block":"none",left:`${h.position.x}px`,top:`${h.position.y}px`},children:d(h.type)})}),!r&&o.jsx("footer",{style:{position:"absolute",bottom:"3.2rem",left:"50%",transform:"translateX(-50%)",width:"100%",display:"flex",flexDirection:"row",maxWidth:"700px",alignItems:"center",justifyContent:"center",gap:"2rem",padding:"1rem 1rem",boxSizing:"border-box",color:"#fff",zIndex:1e3,pointerEvents:"none"},children:o.jsxs("div",{style:{display:"flex",alignItems:"center",justifyContent:"flex-start",gap:"0.8rem",opacity:c?1:0,transition:"opacity 0.3s ease-in-out"},children:[o.jsx(hn,{currentModel:e}),o.jsx("button",{type:"button","aria-label":n?"开启音乐":"静音音乐",title:n?"开启音乐":"静音音乐",style:{width:"2rem",height:"2rem",display:"inline-flex",alignItems:"center",justifyContent:"center",borderRadius:"50%",border:n?"1px solid rgba(255, 255, 255, 0.35)":"1px solid rgba(255, 255, 255, 0.75)",background:n?"rgba(24, 24, 24, 0.68)":"linear-gradient(180deg, rgba(255,255,255,0.22), rgba(255,255,255,0.08))",color:"#fff",cursor:"pointer",pointerEvents:"all",boxShadow:n?"none":"0 0 12px rgba(90, 210, 255, 0.28)",transition:"background 0.2s ease, border-color 0.2s ease, box-shadow 0.2s ease, transform 0.2s ease"},onClick:a,children:n?o.jsx(wa,{size:"1rem"}):o.jsx(ya,{size:"1rem"})})]})})]})}function Sa(){return o.jsxs(Gn,{multisampling:4,children:[o.jsx(Yn,{intensity:.75,mipmapBlur:!0,luminanceThreshold:7}),o.jsx(Xn,{})]})}const pt=32,Le=64,Rt=10,jt=40,Ma=`
  attribute vec4 aSeed; // x: speedScale, y: sizeScale, z: phase, w: shade

  uniform float uTime;
  uniform float uScale;
  uniform vec2 uCameraXZ;
  uniform float uBoxXZ;
  uniform float uYMin;
  uniform float uYMax;

  varying float vAlpha;
  varying float vRot;
  varying float vTumble;
  varying float vShade;
  varying float vShapeSeed;
  varying float vGlint;

  void main() {
    // 展厅棚拍级极缓微风 + 失重漂浮
    vec2 gentleWind = normalize(vec2(1.0, 0.22));
    float speed = mix(0.20, 0.48, aSeed.x);
    float phase = aSeed.z * 6.2831853;

    vec3 drift;
    drift.x = gentleWind.x * speed * uTime + sin(uTime * 0.42 + phase) * 0.48;
    drift.z = gentleWind.y * speed * uTime + cos(uTime * 0.38 + phase * 1.2) * 0.42;
    drift.y = mix(-0.03, 0.07, aSeed.w) * uTime + sin(uTime * 0.52 + phase * 0.8) * 0.26;

    vec3 pos = position + drift;

    float halfBox = uBoxXZ * 0.5;
    pos.x = mod(pos.x - uCameraXZ.x + halfBox, uBoxXZ) - halfBox + uCameraXZ.x;
    pos.z = mod(pos.z - uCameraXZ.y + halfBox, uBoxXZ) - halfBox + uCameraXZ.y;

    float ySpan = max(uYMax - uYMin, 0.001);
    pos.y = mod(pos.y - uYMin, ySpan) + uYMin;

    vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
    float dist = -mvPosition.z;

    float tumble = phase * 2.1 + uTime * mix(0.75, 1.55, aSeed.y);
    // 窄峰值高光曲线（用连乘避免 pow(0.0, n) 在 Metal/WebGL 产生 NaN）
    float g1 = max(0.0, sin(tumble));
    float g2 = g1 * g1;
    float g4 = g2 * g2;
    float g8 = g4 * g4;
    float glint = g8 * g8 * g2;

    float worldSize = mix(0.075, 0.20, aSeed.y * aSeed.y) * (1.0 + glint * 0.38);
    gl_PointSize = clamp(worldSize * (uScale / max(dist, 0.2)), 2.0, 26.0);
    gl_Position = projectionMatrix * mvPosition;

    float depth = length(mvPosition.xyz);
    float farFade = 1.0 - smoothstep(10.0, 22.0, depth);
    float nearFade = smoothstep(0.9, 2.2, depth);
    float topFade = 1.0 - smoothstep(uYMax - 0.7, uYMax, pos.y);
    float bottomFade = smoothstep(uYMin, uYMin + 0.35, pos.y);

    vAlpha = farFade * nearFade * topFade * bottomFade * mix(0.38, 0.72, aSeed.w);
    vRot = phase + uTime * mix(-0.75, 0.75, aSeed.x);
    vTumble = tumble;
    vShade = aSeed.w;
    vShapeSeed = phase;
    vGlint = glint;
  }
`,Ca=`
  varying float vAlpha;
  varying float vRot;
  varying float vTumble;
  varying float vShade;
  varying float vShapeSeed;
  varying float vGlint;

  void main() {
    if (vAlpha <= 0.01) discard;

    vec2 uv = gl_PointCoord - 0.5;
    float c = cos(vRot);
    float s = sin(vRot);
    vec2 p = vec2(c * uv.x - s * uv.y, s * uv.x + c * uv.y);

    // 3D 翻滚压扁模拟金属薄片在空中自转翻面
    float flip = mix(0.28, 1.0, abs(sin(vTumble)));
    vec2 pFlake = vec2(p.x, p.y / flip);

    // 不规则多边形薄片轮廓
    float angle = atan(pFlake.y, pFlake.x);
    float edgeRadius = 0.26
      + 0.06 * cos(angle * 3.0 + vShapeSeed)
      + 0.042 * sin(angle * 5.0 - vShapeSeed * 1.6)
      + 0.022 * cos(angle * 2.0 + vShapeSeed * 0.4);

    float dFlake = length(pFlake);
    float flakeMask = 1.0 - smoothstep(edgeRadius - 0.06, edgeRadius + 0.03, dFlake);

    // 迎光一闪的柔和外光晕 + 细微菱形星芒
    float dRaw = length(uv);
    float halo = exp(-dRaw * dRaw * 26.0) * vGlint;
    float star = exp(-abs(p.x) * 28.0 - abs(p.y) * 6.0) * 0.45
               + exp(-abs(p.y) * 28.0 - abs(p.x) * 6.0) * 0.45;
    float glintGlow = (halo + star * vGlint * 0.65) * vGlint;

    float alpha = clamp(flakeMask * (vAlpha + vGlint * 0.55) + glintGlow * vAlpha * 0.9, 0.0, 1.0);
    if (alpha < 0.03) discard;

    // 关键：在 Three.js Linear + ToneMapping 管线下，暗钛灰必须在 0.05~0.16 才能真正沉稳暗哑，
    // 而迎光峰值推到 HDR 8.0~10.5 才能冲破 Bloom 阈值(7.0)，呈现真正的“银光一闪而过”！
    vec3 darkTitanium = vec3(0.055, 0.062, 0.072);
    vec3 coolSilver = vec3(0.14, 0.155, 0.18);
    vec3 hdrSilverFlash = vec3(8.2, 9.4, 11.2);
    vec3 haloSilver = vec3(1.8, 2.1, 2.6);

    vec3 baseCol = mix(darkTitanium, coolSilver, vShade);
    vec3 flakeCol = mix(baseCol, hdrSilverFlash, vGlint);
    vec3 col = mix(haloSilver, flakeCol, clamp(flakeMask * 1.15, 0.0, 1.0));

    gl_FragColor = vec4(col, alpha);
  }
`,Ra=`
  attribute vec4 aSeed; // x: speedScale, y: sizeScale, z: phase, w: shade

  uniform float uTime;
  uniform float uScale;
  uniform vec2 uCameraXZ;
  uniform float uBoxXZ;
  uniform float uYMin;
  uniform float uYMax;

  varying float vAlpha;
  varying float vRot;
  varying float vTumble;
  varying float vShade;
  varying float vShapeSeed;

  void main() {
    // 统一宏观斜向强侧风（+X 主风 + +Z 侧风），彻底告别无序乱撞
    vec2 windDir = normalize(vec2(1.0, 0.36));
    float speed = mix(2.2, 4.1, aSeed.x);
    float phase = aSeed.z * 6.2831853;

    // 顺风横掠 + 轻微沉降 + 柔和风中摇曳
    vec3 drift;
    drift.x = windDir.x * speed * uTime + sin(uTime * 0.9 + phase) * 0.42;
    drift.z = windDir.y * speed * uTime + cos(uTime * 0.8 + phase * 1.3) * 0.36;
    drift.y = -mix(0.16, 0.38, aSeed.x) * uTime + sin(uTime * 1.25 + phase * 0.7) * 0.24;

    vec3 pos = position + drift;

    float halfBox = uBoxXZ * 0.5;
    pos.x = mod(pos.x - uCameraXZ.x + halfBox, uBoxXZ) - halfBox + uCameraXZ.x;
    pos.z = mod(pos.z - uCameraXZ.y + halfBox, uBoxXZ) - halfBox + uCameraXZ.y;

    float ySpan = max(uYMax - uYMin, 0.001);
    pos.y = mod(pos.y - uYMin, ySpan) + uYMin;

    vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
    float dist = -mvPosition.z;

    // 拉开大小层次：少量较大灰片营造景深
    float worldSize = mix(0.085, 0.24, aSeed.y * aSeed.y);
    gl_PointSize = clamp(worldSize * (uScale / max(dist, 0.2)), 1.5, 22.0);
    gl_Position = projectionMatrix * mvPosition;

    float depth = length(mvPosition.xyz);
    float farFade = 1.0 - smoothstep(${Rt.toFixed(1)}, ${(jt-4).toFixed(1)}, depth);
    float nearFade = smoothstep(1.4, 3.6, depth);
    float topFade = 1.0 - smoothstep(uYMax - 1.2, uYMax, pos.y);
    float bottomFade = smoothstep(uYMin, uYMin + 0.6, pos.y);

    vAlpha = farFade * nearFade * topFade * bottomFade * mix(0.28, 0.62, aSeed.w);
    vRot = phase + uTime * mix(-1.8, 1.8, aSeed.x);
    vTumble = phase * 1.7 + uTime * mix(1.6, 3.6, aSeed.y);
    vShade = aSeed.w;
    vShapeSeed = phase;
  }
`,ja=`
  varying float vAlpha;
  varying float vRot;
  varying float vTumble;
  varying float vShade;
  varying float vShapeSeed;

  void main() {
    if (vAlpha <= 0.01) discard;

    vec2 uv = gl_PointCoord - 0.5;
    float c = cos(vRot);
    float s = sin(vRot);
    vec2 p = vec2(c * uv.x - s * uv.y, s * uv.x + c * uv.y);

    // 模拟灰烬薄片在风中的 3D 翻面压扁效果
    float flip = mix(0.36, 1.0, abs(cos(vTumble)));
    p.y /= flip;

    // 程序化生成不规则焦炭薄片多边形轮廓（每颗形状各不相同）
    float angle = atan(p.y, p.x);
    float edgeRadius = 0.34
      + 0.08 * cos(angle * 3.0 + vShapeSeed)
      + 0.055 * sin(angle * 5.0 - vShapeSeed * 1.7)
      + 0.03 * cos(angle * 2.0 + vShapeSeed * 0.5);

    float d = length(p);
    float mask = 1.0 - smoothstep(edgeRadius - 0.09, edgeRadius + 0.04, d);
    if (mask < 0.05) discard;

    // 焦灰与炭黑之间过渡，翻面角度微调受光感，彻底杜绝发白刺眼
    float lightBoost = 0.85 + 0.25 * abs(cos(vTumble));
    vec3 darkChar = vec3(0.26, 0.23, 0.22);
    vec3 warmAsh = vec3(0.56, 0.52, 0.49);
    vec3 col = mix(darkChar, warmAsh, vShade) * lightBoost;

    gl_FragColor = vec4(col, mask * vAlpha);
  }
`,ka=`
  attribute vec4 aSeed; // x: speedScale, y: sizeScale, z: phase, w: heat

  uniform float uTime;
  uniform float uScale;
  uniform vec2 uCameraXZ;
  uniform float uBoxXZ;
  uniform float uYMin;
  uniform float uYMax;

  varying float vAlpha;
  varying float vHeat;
  varying float vPulse;
  varying vec2 vScreenDir;

  void main() {
    // 与灰烬共享同一宏观风向，但火丝更轻更快、略带热气流斜升
    vec2 windDir = normalize(vec2(1.0, 0.36));
    float speed = mix(4.0, 6.8, aSeed.x);
    float phase = aSeed.z * 6.2831853;
    float rise = mix(0.14, 0.46, aSeed.w);

    vec3 drift;
    drift.x = windDir.x * speed * uTime + sin(uTime * 1.4 + phase) * 0.28;
    drift.z = windDir.y * speed * uTime + cos(uTime * 1.2 + phase * 1.1) * 0.24;
    drift.y = rise * uTime + sin(uTime * 1.7 + phase) * 0.22;

    vec3 pos = position + drift;

    float halfBox = uBoxXZ * 0.5;
    pos.x = mod(pos.x - uCameraXZ.x + halfBox, uBoxXZ) - halfBox + uCameraXZ.x;
    pos.z = mod(pos.z - uCameraXZ.y + halfBox, uBoxXZ) - halfBox + uCameraXZ.y;

    float ySpan = max(uYMax - uYMin, 0.001);
    pos.y = mod(pos.y - uYMin, ySpan) + uYMin;

    // 把世界速度方向投影到屏幕空间，确保任意镜头角度下火丝都精准沿运动方向拉长
    vec3 worldVel = vec3(windDir.x * speed, rise, windDir.y * speed);
    vec4 mvPos = modelViewMatrix * vec4(pos, 1.0);
    vec4 clipPos = projectionMatrix * mvPos;
    vec4 clipNext = projectionMatrix * (modelViewMatrix * vec4(pos + worldVel * 0.16, 1.0));

    vec2 ndcPos = clipPos.xy / max(abs(clipPos.w), 0.001);
    vec2 ndcNext = clipNext.xy / max(abs(clipNext.w), 0.001);
    vec2 dir = ndcNext - ndcPos;
    float dirLen = length(dir);
    vScreenDir = dirLen > 0.0005 ? (dir / dirLen) : vec2(1.0, 0.0);

    float dist = -mvPos.z;
    float worldSize = mix(0.24, 0.48, aSeed.y);
    gl_PointSize = clamp(worldSize * (uScale / max(dist, 0.25)), 3.0, 28.0);
    gl_Position = clipPos;

    float depth = length(mvPos.xyz);
    float farFade = 1.0 - smoothstep(${Rt.toFixed(1)}, ${(jt-2).toFixed(1)}, depth);
    float nearFade = smoothstep(1.5, 3.8, depth);
    float topFade = 1.0 - smoothstep(uYMax - 1.5, uYMax, pos.y);
    float bottomFade = smoothstep(uYMin, uYMin + 0.5, pos.y);

    vPulse = 0.45 + 0.55 * sin(uTime * mix(3.2, 6.2, aSeed.x) + phase);
    vHeat = aSeed.w;
    vAlpha = farFade * nearFade * topFade * bottomFade * (0.45 + 0.55 * vPulse);
  }
`,Ea=`
  varying float vAlpha;
  varying float vHeat;
  varying float vPulse;
  varying vec2 vScreenDir;

  void main() {
    if (vAlpha <= 0.01) discard;

    // 注意 gl_PointCoord 的 Y 轴朝下，而 NDC Y 轴朝上，翻转 Y 对齐屏幕运动方向
    vec2 uv = vec2(gl_PointCoord.x - 0.5, 0.5 - gl_PointCoord.y);
    vec2 fwd = vScreenDir;
    vec2 side = vec2(-fwd.y, fwd.x);

    float along = dot(uv, fwd);
    float across = dot(uv, side);

    // 拉长成流线型火星丝（头亮圆、尾细长）
    float stretchX = along * 2.15;
    float stretchY = across * 9.5;
    float r = length(vec2(stretchX, stretchY));
    float core = exp(-r * r * 3.4);

    // 前端偏炽亮、后端柔和拖尾衰减
    float tailBias = smoothstep(-0.48, 0.22, along);
    float intensity = core * mix(0.55, 1.0, tailBias);
    if (intensity < 0.03) discard;

    vec3 deepEmber = vec3(0.95, 0.22, 0.05);
    vec3 brightSpark = vec3(1.55, 0.85, 0.26);
    vec3 col = mix(deepEmber, brightSpark, clamp(core * 0.85 + vHeat * 0.35 * vPulse, 0.0, 1.0));

    gl_FragColor = vec4(col * intensity, intensity * vAlpha);
  }
`;function _a(){const a=i.useMemo(()=>new we,[]),{positions:r,seeds:s}=i.useMemo(()=>{const m=new Float32Array(1650),h=new Float32Array(550*4);for(let d=0;d<550;d++){const f=d*3,u=d*4;m[f]=(Math.random()-.5)*pt,m[f+1]=.05+Math.random()*(4.2-.05),m[f+2]=(Math.random()-.5)*pt,h[u]=Math.random(),h[u+1]=Math.random(),h[u+2]=Math.random(),h[u+3]=Math.random()}return{positions:m,seeds:h}},[]),c=i.useMemo(()=>new je({uniforms:{uTime:{value:0},uScale:{value:400},uCameraXZ:{value:new we},uBoxXZ:{value:pt},uYMin:{value:.05},uYMax:{value:4.2}},vertexShader:Ma,fragmentShader:Ca,transparent:!0,depthWrite:!1,blending:un}),[]);return i.useEffect(()=>()=>{c.dispose()},[c]),be(m=>{m.gl.getDrawingBufferSize(a),c.uniforms.uTime.value=m.clock.elapsedTime,c.uniforms.uScale.value=a.y*.5,c.uniforms.uCameraXZ.value.set(m.camera.position.x,m.camera.position.z)}),o.jsxs("points",{name:"ambient-particles",frustumCulled:!1,children:[o.jsxs("bufferGeometry",{children:[o.jsx("bufferAttribute",{attach:"attributes-position",count:550,array:r,itemSize:3,args:[r,3,!1]}),o.jsx("bufferAttribute",{attach:"attributes-aSeed",count:550,array:s,itemSize:4,args:[s,4,!1]})]}),o.jsx("primitive",{object:c,attach:"material"})]})}function za(){const r=i.useMemo(()=>new we,[]),s=i.useMemo(()=>{const d=new Float32Array(1500),f=new Float32Array(500*4);for(let u=0;u<500;u++){const l=u*3,p=u*4;d[l]=(Math.random()-.5)*Le,d[l+1]=.15+Math.random()*(10.5-.15),d[l+2]=(Math.random()-.5)*Le,f[p]=Math.random(),f[p+1]=Math.random(),f[p+2]=Math.random(),f[p+3]=Math.random()}return{positions:d,seeds:f}},[]),c=i.useMemo(()=>{const d=new Float32Array(600),f=new Float32Array(800);for(let u=0;u<200;u++){const l=u*3,p=u*4;d[l]=(Math.random()-.5)*Le,d[l+1]=.15+Math.random()*(10.5-.15),d[l+2]=(Math.random()-.5)*Le,f[p]=Math.random(),f[p+1]=Math.random(),f[p+2]=Math.random(),f[p+3]=Math.random()}return{positions:d,seeds:f}},[]),m=i.useMemo(()=>new je({uniforms:{uTime:{value:0},uScale:{value:400},uCameraXZ:{value:new we},uBoxXZ:{value:Le},uYMin:{value:.15},uYMax:{value:10.5}},vertexShader:Ra,fragmentShader:ja,transparent:!0,depthWrite:!1,blending:un}),[]),h=i.useMemo(()=>new je({uniforms:{uTime:{value:0},uScale:{value:400},uCameraXZ:{value:new we},uBoxXZ:{value:Le},uYMin:{value:.15},uYMax:{value:10.5}},vertexShader:ka,fragmentShader:Ea,transparent:!0,depthWrite:!1,blending:Mt}),[]);return i.useEffect(()=>()=>{m.dispose(),h.dispose()},[m,h]),be(d=>{d.gl.getDrawingBufferSize(r);const f=d.clock.elapsedTime,u=r.y*.5,l=d.camera.position.x,p=d.camera.position.z;m.uniforms.uTime.value=f,m.uniforms.uScale.value=u,m.uniforms.uCameraXZ.value.set(l,p),h.uniforms.uTime.value=f,h.uniforms.uScale.value=u,h.uniforms.uCameraXZ.value.set(l,p)}),o.jsxs("group",{name:"ambient-particles",children:[o.jsxs("points",{frustumCulled:!1,children:[o.jsxs("bufferGeometry",{children:[o.jsx("bufferAttribute",{attach:"attributes-position",count:500,array:s.positions,itemSize:3,args:[s.positions,3,!1]}),o.jsx("bufferAttribute",{attach:"attributes-aSeed",count:500,array:s.seeds,itemSize:4,args:[s.seeds,4,!1]})]}),o.jsx("primitive",{object:m,attach:"material"})]}),o.jsxs("points",{frustumCulled:!1,children:[o.jsxs("bufferGeometry",{children:[o.jsx("bufferAttribute",{attach:"attributes-position",count:200,array:c.positions,itemSize:3,args:[c.positions,3,!1]}),o.jsx("bufferAttribute",{attach:"attributes-aSeed",count:200,array:c.seeds,itemSize:4,args:[c.seeds,4,!1]})]}),o.jsx("primitive",{object:h,attach:"material"})]})]})}function La({mode:e}){const t=e==="game"?"#201e1c":"#323438";return o.jsx("fog",{attach:"fog",args:[t,Rt,jt]})}function Aa({isGameMode:e=!1}){const t=e?"game":"showroom";return o.jsxs(o.Fragment,{children:[o.jsx(La,{mode:t}),e?o.jsx(za,{}):o.jsx(_a,{})]})}const Ta=160,pn=380,gn=40,Zt=pn+gn,Pa=920,Ia=280,Fa=180,Vt=320,Da="cubic-bezier(0.16, 1, 0.3, 1)",Na="cubic-bezier(0.55, 0, 1, 0.45)",xn=encodeURI("./image/Start animation - Left.png"),vn=encodeURI("./image/Start animation - Right.png"),Oa={position:"fixed",inset:0,zIndex:8e3,pointerEvents:"auto",contain:"strict"},Ba={position:"absolute",inset:0,background:"rgba(20, 11, 5, 0.88)",willChange:"opacity"},Wa={position:"absolute",inset:0,overflow:"hidden",pointerEvents:"none"},Ht={position:"absolute",inset:0,width:"100%",height:"100%",objectFit:"cover",objectPosition:"center center",pointerEvents:"none",userSelect:"none",willChange:"transform, opacity",backfaceVisibility:"hidden"};let Ut=!1;function $t(){if(!(Ut||typeof window>"u")){Ut=!0;for(const e of[xn,vn]){const t=new Image;t.decoding="async",t.src=e,typeof t.decode=="function"&&t.decode().catch(()=>{})}}}function Ga({active:e,onCovered:t,onComplete:n}){const[a,r]=i.useState("idle"),s=i.useRef(t),c=i.useRef(n);if(s.current=t,c.current=n,i.useEffect(()=>{const S=window.setTimeout($t,1500);return()=>window.clearTimeout(S)},[]),i.useEffect(()=>{if(!e){r("idle");return}$t(),r("entering");let S=0,b=0;const M=[];return S=window.requestAnimationFrame(()=>{b=window.requestAnimationFrame(()=>{r("shown"),M.push(window.setTimeout(()=>{s.current?.()},Zt));const z=Zt+Pa;M.push(window.setTimeout(()=>{r("exiting")},z));const F=z+Fa;M.push(window.setTimeout(()=>{r("fading")},F)),M.push(window.setTimeout(()=>{c.current()},F+Vt+30))})}),()=>{window.cancelAnimationFrame(S),window.cancelAnimationFrame(b),M.forEach(z=>window.clearTimeout(z))}},[e]),!e||a==="idle")return null;const m=a==="shown",h=a==="exiting"||a==="fading",d=a==="shown"||a==="exiting",f=h?Ia:pn,l=a==="entering"?"none":`transform ${f}ms ${h?Na:Da}, opacity ${Math.round(f*.85)}ms ease`,p={...Ba,opacity:d?1:0,transition:a==="entering"?"none":`opacity ${a==="fading"?Vt:Ta}ms ease-out`},g={...Ht,transform:m?"translate3d(0, 0, 0) scale(1)":"translate3d(-105vw, 24vh, 0) scale(0.92)",opacity:m?1:0,transition:l},w={...Ht,transform:m?"translate3d(0, 0, 0) scale(1)":"translate3d(105vw, -24vh, 0) scale(0.92)",opacity:m?1:0,transition:l,transitionDelay:a==="entering"?"0ms":`${gn}ms`};return o.jsxs("div",{style:Oa,"aria-hidden":!0,children:[o.jsx("div",{style:p}),o.jsxs("div",{style:Wa,children:[o.jsx("img",{src:xn,alt:"",draggable:!1,decoding:"async",style:g}),o.jsx("img",{src:vn,alt:"",draggable:!1,decoding:"async",style:w})]})]})}const yn={showroomIdle:"/BGM/dipingxian6.mp3",showroomDriveBeauty:"/BGM/beauty%20and%20a%20beat.mp3",showroomDriveF1:"/BGM/F1.mp3",showroomDriveAE86:"/BGM/AE86.mp3",gameDrive:"/BGM/TokyoDrift.mp3"},Ya="/BGM/engine.mp3",Kt=yn.gameDrive,Xa={begin:"/BGM/Begin.mp3",crash:"/BGM/Crash.mp3",failure:"/BGM/Failure.mp3",success:"/BGM/Success.mp3"},wt=["showroomDriveBeauty","showroomDriveF1","showroomDriveAE86"],qt=.55,Za=1200,Va=.015,Ha=3e3,Ua=15e3,Jt=.5,Qt=.02,$a=.1,en=.75,Ka=250,tn="parkingGame:lastShowroomDriveTrack",qa=e=>{const t=wt.filter(r=>r!==e),n=t.length>0?t:wt,a=Math.floor(Math.random()*n.length);return n[a]},gt=e=>!!(e&&wt.includes(e));function Ja({isGameMode:e,wheelSpeedRef:t,gameResult:n,isLoading:a,gameSessionKey:r,isMuted:s,collisionCount:c,gameIntroActive:m,gameBgmSrc:h=Kt}){const d=i.useRef({}),f=i.useRef({}),u=i.useRef(null),l=i.useRef(null),p=i.useRef(null),g=i.useRef(!1),w=i.useRef(r),S=i.useRef(null),b=i.useRef(null),M=i.useRef(null),z=i.useRef(!1),F=i.useRef(null),E=i.useRef(c),C=i.useRef(0),[v,k]=i.useState(null),[N,A]=i.useState(0),G=h||Kt,se=i.useCallback(()=>{const R=window.localStorage.getItem(tn);return gt(R)?R:null},[]),B=i.useCallback(()=>{const R=p.current??se(),L=qa(R);return window.localStorage.setItem(tn,L),L},[se]),le=i.useCallback(()=>t?.current??re.wheelSpeed,[t]),J=i.useCallback(()=>{const R=ee.getState().keys;return R.w||R.s||Math.abs(le())>Va},[le]),[Q,he]=i.useState(()=>J());i.useEffect(()=>{const R=()=>{const T=J();he(V=>V===T?V:T)};R();const L=ee.subscribe(R),_=window.setInterval(R,100);return()=>{L(),window.clearInterval(_)}},[J]),i.useEffect(()=>{const R=()=>{b.current&&(window.clearTimeout(b.current),b.current=null)};if(a){R(),k(null);return}if(w.current!==r&&(w.current=r,g.current=!1),e){if(R(),M.current=null,n){g.current=!1,k(null);return}Q&&(g.current=!0),k(g.current?"gameDrive":null);return}if(g.current=!1,Q){R();const L=performance.now(),_=M.current;if(!(!!p.current&&_!==null&&L-_<=Ua)){if(p.current){const V=d.current[p.current];V&&(V.currentTime=0)}p.current=B()}M.current=null,p.current||(p.current=B()),k(p.current);return}return M.current||(M.current=performance.now()),b.current||(b.current=window.setTimeout(()=>{b.current=null,k("showroomIdle")},Ha)),p.current||k("showroomIdle"),R},[n,r,Q,e,a,B]);const ne=i.useCallback(R=>{const L=f.current[R];L&&(L.pause(),L.currentTime=0,L.volume=en,L.muted=s,L.play().catch(()=>{}))},[s]);i.useEffect(()=>{const R=d.current,L=f.current;Object.entries(yn).forEach(([T,V])=>{const W=new Audio(V);W.loop=!0,W.preload=T==="showroomIdle"?"metadata":"none",W.volume=0,R[T]=W}),Object.entries(Xa).forEach(([T,V])=>{const W=new Audio(V);W.loop=!1,W.preload="none",W.volume=en,L[T]=W});const _=new Audio(Ya);return _.loop=!0,_.preload="none",_.volume=0,u.current=_,()=>{S.current&&window.cancelAnimationFrame(S.current),Object.values(R).forEach(T=>{T.pause(),T.src=""}),Object.values(L).forEach(T=>{T.pause(),T.src=""}),_.pause(),_.src="",u.current=null}},[]),i.useEffect(()=>{Object.values(d.current).forEach(R=>{R.muted=s}),Object.values(f.current).forEach(R=>{R.muted=s}),u.current&&(u.current.muted=s)},[s]),i.useEffect(()=>{const R=d.current.gameDrive;if(!R)return;const L=new URL(G,window.location.href).href;R.src!==L&&(l.current==="gameDrive"&&(R.pause(),R.volume=0,l.current=null,k(null)),R.src=G,R.currentTime=0,R.load())},[G]),i.useEffect(()=>{m&&!z.current&&ne("begin"),z.current=m},[m,ne]),i.useEffect(()=>{e&&n&&n!==F.current&&ne(n==="win"?"success":"failure"),F.current=n},[n,e,ne]),i.useEffect(()=>{if(c>E.current&&e){const R=performance.now();R-C.current>=Ka&&(C.current=R,ne("crash"))}E.current=c},[c,e,ne]),i.useEffect(()=>{const R=()=>{const T=u.current;if(!T)return;const V=ee.getState().keys;if(e||a||!Q||V.s){T.paused||(T.pause(),T.currentTime=0),T.volume=0;return}const W=Math.min(Math.abs(le())/$a,1),ue=V.w||W>=1?Jt:Qt+(Jt-Qt)*W;Math.abs(T.volume-ue)>.005&&(T.volume=ue),T.paused&&T.play().catch(()=>{})};R();const L=ee.subscribe(R),_=!e&&!a&&Q?window.setInterval(R,80):null;return()=>{L(),_!==null&&window.clearInterval(_)}},[Q,e,a,le]),i.useEffect(()=>{const R=()=>{A(_=>_+1)},L={once:!0};return window.addEventListener("pointerdown",R,L),window.addEventListener("keydown",R,L),()=>{window.removeEventListener("pointerdown",R),window.removeEventListener("keydown",R)}},[]),i.useEffect(()=>{if(v===l.current)return;S.current&&window.cancelAnimationFrame(S.current);const R=l.current,L=R?d.current[R]:null,_=v?d.current[v]:null,T=performance.now(),V=L?.volume??0;l.current=v,_&&((!gt(v)||_.currentTime<=0)&&(_.currentTime=0),_.volume=0,_.play().catch(()=>{l.current=R}));const W=ue=>{const te=Math.min(Math.max((ue-T)/Za,0),1);if(L&&(L.volume=V*(1-te)),_&&(_.volume=qt*te),te<1){S.current=window.requestAnimationFrame(W);return}L&&(L.pause(),gt(R)&&v==="showroomIdle"||(L.currentTime=0),L.volume=0),_&&(_.volume=qt),S.current=null};S.current=window.requestAnimationFrame(W)},[N,v])}const Xe=.5,Ae={defaultWidth:3.6*Xe,minWidth:3.2*Xe,boothWidth:1.6*Xe,boothDepth:1.6*Xe,boothHeight:2.4*Xe,boothSideMargin:1.3,oppositeSideMargin:.2};function wn(e,t=!1){const n=Math.max(Ae.minWidth,e),a=t?-1:1,r=[-n/2-.1,n/2+.1].flatMap(s=>[-1.35,.25].map(c=>({x:s,z:c*a})));return{width:n,zSign:a,booth:{x:-n/2-.62,z:-.75*a,width:Ae.boothWidth,depth:Ae.boothDepth,height:Ae.boothHeight},hinge:{x:-n/2-.12,z:-.2*a},bollards:r,bounds:{minX:-n/2-Ae.boothSideMargin,maxX:n/2+Ae.oppositeSideMargin,minZ:t?-.35:-1.45,maxZ:t?1.45:.35}}}const Qa=3,er=.18,tr=.38,Hr=.018,nr=1.1,or=.25,ar=.5,rr=2*nr+2*or+ar,Ur=.06,nn=.8,sr=.6,ir=.12,ae=1e-7,Pe=(e,t)=>Math.hypot(e.x-t.x,e.z-t.z),Ie=e=>!!(e&&Number.isFinite(e.x)&&Number.isFinite(e.z));function cr(e){return e.map((t,n)=>{const a=e[Math.max(0,n-1)],r=e[Math.min(e.length-1,n+1)],s=n===0||n===e.length-1?1/3:1/6,c=(r.x-a.x)*s,m=(r.z-a.z)*s;return{...t,in:{x:t.x-c,z:t.z-m},out:{x:t.x+c,z:t.z+m}}})}function at(e){if(!Array.isArray(e.nodes)||e.nodes.length<2||!Number.isFinite(e.width)||e.nodes.some(a=>!Ie(a)||!Ie(a.in)||!Ie(a.out)))return[];const t=[];let n=0;for(let a=1;a<e.nodes.length;a++){const r=e.nodes[a-1],s=e.nodes[a],c=Pe(r,r.out)+Pe(r.out,s.in)+Pe(s.in,s),m=Math.max(12,Math.min(256,Math.ceil(c/ir)));for(let h=a===1?0:1;h<=m;h++){const d=h/m,f=1-d,u={x:f**3*r.x+3*f*f*d*r.out.x+3*f*d*d*s.in.x+d**3*s.x,z:f**3*r.z+3*f*f*d*r.out.z+3*f*d*d*s.in.z+d**3*s.z};let l=3*f*f*(r.out.x-r.x)+6*f*d*(s.in.x-r.out.x)+3*d*d*(s.x-s.in.x),p=3*f*f*(r.out.z-r.z)+6*f*d*(s.in.z-r.out.z)+3*d*d*(s.z-s.in.z),g=Math.hypot(l,p);if(g<ae&&(l=s.x-r.x,p=s.z-r.z,g=Math.hypot(l,p)),g<ae)continue;const w={x:l/g,z:p/g},S=t.at(-1);if(S){const z=Pe(S.center,u);if(z<ae)continue;n+=z}const b=-w.z*e.width/2,M=w.x*e.width/2;t.push({center:u,tangent:w,left:{x:u.x+b,z:u.z+M},right:{x:u.x-b,z:u.z-M},distance:n})}}return t}function lr(e){return Number.isFinite(e)&&e>=rr}function $r(e,t){if(!lr(e.width))return[];const n=t??at(e);if(n.length<2)return[];const a=n.at(-1).distance,r=nn+sr,s=[];let c=0;const m=(h,d)=>{const f=n[d],u=n[Math.min(d+1,n.length-1)];if(Math.abs(f.distance-h)<ae)return f;if(Math.abs(u.distance-h)<ae)return u;const l=(h-f.distance)/(u.distance-f.distance),p={x:f.center.x+(u.center.x-f.center.x)*l,z:f.center.z+(u.center.z-f.center.z)*l},g=f.tangent.x+(u.tangent.x-f.tangent.x)*l,w=f.tangent.z+(u.tangent.z-f.tangent.z)*l,S=Math.hypot(g,w),b=S>ae?{x:g/S,z:w/S}:f.tangent,M=-b.z*e.width/2,z=b.x*e.width/2;return{center:p,tangent:b,left:{x:p.x+M,z:p.z+z},right:{x:p.x-M,z:p.z-z},distance:h}};for(let h=0;h<a-ae;h+=r){const d=Math.min(h+nn,a);for(;c<n.length-2&&n[c+1].distance<=h;)c++;const f=[m(h,c)];for(;c<n.length-2&&n[c+1].distance<d-ae;)c++,n[c].distance>h+ae&&f.push(n[c]);f.push(m(d,c)),s.push(f)}return s}function bn(e){const t=at(e);return[...t.map(n=>({x:n.left.x-n.tangent.z*e.curbWidth,z:n.left.z+n.tangent.x*e.curbWidth})),...t.map(n=>({x:n.right.x+n.tangent.z*e.curbWidth,z:n.right.z-n.tangent.x*e.curbWidth})).reverse()]}function ur(e){const t=at(e),n=[];for(const a of[1,-1]){const r=t.map(s=>({x:s.center.x-s.tangent.z*a*(e.width+e.curbWidth)/2,z:s.center.z+s.tangent.x*a*(e.width+e.curbWidth)/2}));for(let s=1;s<r.length;s++){const c=r[s-1],m=r[s],h=Pe(c,m);h<ae||n.push({position:[(c.x+m.x)/2,e.curbHeight/2,(c.z+m.z)/2],halfExtents:[h/2+.025,e.curbHeight/2,e.curbWidth/2],rotationY:Math.atan2(-(m.z-c.z),m.x-c.x)})}}return n}function $e(e,t,n){return(t.x-e.x)*(n.z-e.z)-(t.z-e.z)*(n.x-e.x)}function dr(e,t,n,a){if(Math.max(e.x,t.x)+ae<Math.min(n.x,a.x)||Math.max(n.x,a.x)+ae<Math.min(e.x,t.x)||Math.max(e.z,t.z)+ae<Math.min(n.z,a.z)||Math.max(n.z,a.z)+ae<Math.min(e.z,t.z))return!1;const r=$e(e,t,n),s=$e(e,t,a),c=$e(n,a,e),m=$e(n,a,t);return r*s<=0&&c*m<=0}function on(e){if(!e||!Array.isArray(e.nodes)||e.nodes.length<2||e.nodes.length>32||e.nodes.some(r=>!Ie(r)||!Ie(r.in)||!Ie(r.out)))return["道路需要 2–32 个有效节点和控制柄"];if(!Number.isFinite(e.width)||e.width<1.6||e.width>8||!Number.isFinite(e.curbWidth)||e.curbWidth<.1||e.curbWidth>.6||!Number.isFinite(e.curbHeight)||e.curbHeight<.25||e.curbHeight>1.2)return["道路净宽须为 1.6–8，路沿宽须为 0.1–0.6、高须为 0.25–1.2"];if(e.nodes.some((r,s)=>s>0&&Pe(r,e.nodes[s-1])<.4))return["道路相邻节点距离过近，请拉开至少 0.4"];const t=at(e);if(t.length<2||t.at(-1).distance<.8)return["道路太短，请拉开起点和终点"];const n=e.width/2+e.curbWidth+.08;for(let r=1;r<t.length;r++){const s=t[r-1],c=t[r],m=s.tangent.x*c.tangent.x+s.tangent.z*c.tangent.z,h=Math.acos(Math.max(-1,Math.min(1,m)));if(h>.001&&(c.distance-s.distance)/h<n)return["道路转弯过急或控制柄反向，请放缓弯道或减小道路宽度"]}const a=bn(e);for(let r=0;r<a.length;r++)for(let s=r+2;s<a.length;s++)if(!(r===0&&s===a.length-1)&&dr(a[r],a[(r+1)%a.length],a[s],a[(s+1)%a.length]))return["道路或两侧路沿发生交叉，请调整节点与控制柄"];return[]}const Sn="parking-game.custom-maps.v1",Mn=1,fr=5e3,an={width:24,depth:16},Fe=1.8,rt=3.4;function O(e){const t=typeof crypto<"u"&&"randomUUID"in crypto?crypto.randomUUID():`${Date.now()}-${Math.random().toString(16).slice(2)}`;return`${e}-${t}`}function Kr(e){return O(e)}function qr(e=0,t=0){return{id:O("road"),x:e,z:t,rotationY:0,width:Qa,curbWidth:er,curbHeight:tr,nodes:cr([{x:-3,z:0},{x:0,z:-1},{x:3,z:0}])}}function Jr(e,t=0,n=0){const a={entrance:{width:1.8},fence:{width:4,height:1.65},carport:{width:5.4,depth:3.4,height:1.5}}[e];return{id:O("facility"),kind:e,x:t,z:n,rotationY:0,...a}}function Cn(e,t){return Array.from({length:e},(n,a)=>(a-(e-1)/2)*t)}function Qr(e=3,t=0,n=0){return{id:O("row"),x:t,z:n,rotationY:0,spotWidth:Fe,spotDepth:rt,spots:Cn(e,Fe).map(a=>({id:O("row-spot"),offsetX:a,offsetZ:0,state:"occupied"}))}}function es(e,t){const n=Math.max(1,Math.min(12,Math.round(t))),a=e.spots.slice(0,n);for(;a.length<n;)a.push({id:O("row-spot"),offsetX:0,offsetZ:0,state:"occupied"});const r=Cn(n,e.spotWidth??Fe);return{...e,spots:a.map((s,c)=>({...s,offsetX:r[c],offsetZ:0}))}}function Rn(e){const t=e.parkingSpots.map(a=>({...a})),n=e.parkingRows.flatMap(a=>{const r=Math.cos(a.rotationY),s=Math.sin(a.rotationY);return a.spots.map(c=>({id:c.id,rowId:a.id,x:a.x+c.offsetX*r-c.offsetZ*s,z:a.z+c.offsetX*s+c.offsetZ*r,rotationY:a.rotationY+(c.rotationOffset??0),state:c.state,spotWidth:a.spotWidth??Fe,spotDepth:a.spotDepth??rt}))});return[...t,...n]}function Ke(e="我的停车场"){const t=Date.now();return{version:Mn,id:O("map"),name:e,updatedAt:t,settings:{timeLimitSec:90,penaltyPerHit:1e3},spawn:{x:-8,z:0,rotationY:0},parkingSpots:[{id:O("spot"),x:2.2,z:-3,rotationY:0,state:"occupied"},{id:O("spot"),x:4,z:-3,rotationY:0,state:"target"},{id:O("spot"),x:5.8,z:-3,rotationY:0,state:"occupied"},{id:O("spot"),x:2.2,z:3,rotationY:Math.PI,state:"occupied"},{id:O("spot"),x:4,z:3,rotationY:Math.PI,state:"occupied"},{id:O("spot"),x:5.8,z:3,rotationY:Math.PI,state:"occupied"}],parkingRows:[],walls:[{id:O("wall"),x:4,z:-5.2,length:8,rotationY:0},{id:O("wall"),x:8.2,z:0,length:10.8,rotationY:Math.PI/2},{id:O("wall"),x:4,z:5.2,length:8,rotationY:0}],obstacles:[],facilities:[],roads:[]}}function ts(e,t){return{...structuredClone(e),id:O("map"),name:`${e.name} 副本`,updatedAt:Date.now(),parkingSpots:e.parkingSpots.map(n=>({...n,id:O("spot")})),parkingRows:e.parkingRows.map(n=>({...n,id:O("row"),spots:n.spots.map(a=>({...a,id:O("row-spot")}))})),walls:e.walls.map(n=>({...n,id:O("wall")})),obstacles:e.obstacles.map(n=>({...n,id:O("obstacle")})),facilities:e.facilities.map(n=>({...n,id:O("facility")})),roads:e.roads.map(n=>({...structuredClone(n),id:O("road")}))}}function Z(e){return typeof e=="number"&&Number.isFinite(e)}function jn(e){if(!e||typeof e!="object")return!1;const t=e,n=a=>{if(!a||typeof a!="object")return!1;const r=a;return Z(r.x)&&Math.abs(r.x)<=1e3&&Z(r.z)&&Math.abs(r.z)<=1e3};return typeof t.id=="string"&&Z(t.x)&&Math.abs(t.x)<=1e3&&Z(t.z)&&Math.abs(t.z)<=1e3&&Z(t.rotationY)&&Z(t.width)&&t.width>=1.6&&t.width<=8&&Z(t.curbWidth)&&t.curbWidth>=.1&&t.curbWidth<=.6&&Z(t.curbHeight)&&t.curbHeight>=.25&&t.curbHeight<=1.2&&Array.isArray(t.nodes)&&t.nodes.length>=2&&t.nodes.length<=32&&t.nodes.every(a=>n(a)&&n(a.in)&&n(a.out))}function kn(e){if(!e||typeof e!="object")return!1;const t=e;return typeof t.id=="string"&&["entrance","fence","carport"].includes(t.kind??"")&&Z(t.x)&&Z(t.z)&&Z(t.rotationY)&&(t.flipZ===void 0||typeof t.flipZ=="boolean")&&Z(t.width)&&t.width>0&&(t.depth===void 0||Z(t.depth)&&t.depth>0)&&(t.height===void 0||Z(t.height)&&t.height>0)}function mr(e){if(!e||typeof e!="object")return!1;const t=e;return t.version===Mn&&typeof t.id=="string"&&typeof t.name=="string"&&!!t.settings&&Z(t.settings?.timeLimitSec)&&Z(t.settings?.penaltyPerHit)&&!!t.spawn&&Z(t.spawn?.x)&&Z(t.spawn?.z)&&Z(t.spawn?.rotationY)&&Array.isArray(t.parkingSpots)&&Array.isArray(t.walls)&&Array.isArray(t.obstacles)&&(t.facilities===void 0||Array.isArray(t.facilities)&&t.facilities.every(kn))&&(t.roads===void 0||Array.isArray(t.roads)&&t.roads.every(jn))}function ns(){try{const e=window.localStorage.getItem(Sn);if(!e)return[Ke()];const t=JSON.parse(e);if(!Array.isArray(t))return[Ke()];const n=t.filter(mr).map(a=>({...a,parkingRows:Array.isArray(a.parkingRows)?a.parkingRows:[],facilities:Array.isArray(a.facilities)?a.facilities:[],roads:Array.isArray(a.roads)?a.roads:[]}));return n.length>0?n:[Ke()]}catch{return[Ke()]}}function os(e){window.localStorage.setItem(Sn,JSON.stringify(e))}function hr(e){const t=Rn(e),n=t.find(s=>s.state==="target"),a=new Map(t.map((s,c)=>[s.id,`P-${c+1}`])),r=t.filter(s=>s.state==="empty").map(s=>a.get(s.id)).filter(Boolean);return{id:-1,label:e.name,difficultyStars:2,winText:"停车完成",loseText:"本次挑战失败",winSubText:"这张停车场是你亲手设计的",loseSubText:"调整地图或再试一次",timeLimitSec:e.settings.timeLimitSec,wallet:fr,penaltyPerHit:e.settings.penaltyPerHit,initialPos:[e.spawn.x,0,e.spawn.z],initialRotY:e.spawn.rotationY,spotWidth:1.8,spotDepth:3.4,targetSpots:n?[a.get(n.id)]:[],emptySpotsCount:n?1:0,silentEmptySpots:r,boundary:{size:40},roads:e.roads.map(s=>({position:[s.x,0,s.z],rotationY:-s.rotationY,width:s.width,curbWidth:s.curbWidth,curbHeight:s.curbHeight,nodes:structuredClone(s.nodes)})),facilities:e.facilities.map(s=>({kind:s.kind,position:[s.x,0,s.z],rotationY:-s.rotationY,flipZ:s.flipZ,width:s.width,depth:s.depth,height:s.height})),walls:e.walls.map(s=>({position:[s.x,.5,s.z],args:[s.length,1,.35],rotation:[0,s.rotationY,0]})),parkingLayout:t.map(s=>({kind:"yige",id:a.get(s.id),position:[s.x,0,s.z],rotation:[0,s.rotationY,0],spotWidth:s.spotWidth??Fe,spotDepth:s.spotDepth??rt})),propObstacles:e.obstacles.map(s=>({kind:s.kind,position:[s.x,0,s.z],rotation:[0,s.rotationY,0]}))}}function pr(e,t,n,a,r){const s=e-n,c=t-a,m=Math.cos(-r),h=Math.sin(-r);return{x:s*m-c*h,z:s*h+c*m}}function gr(e){const t=Math.cos(e.rotationY),n=Math.sin(e.rotationY),a=bn(e).map(r=>({x:e.x+r.x*t-r.z*n,z:e.z+r.x*n+r.z*t}));return a.length===0?{minX:e.x,maxX:e.x,minZ:e.z,maxZ:e.z}:{minX:Math.min(...a.map(r=>r.x)),maxX:Math.max(...a.map(r=>r.x)),minZ:Math.min(...a.map(r=>r.z)),maxZ:Math.max(...a.map(r=>r.z))}}function xr(e){if(e.kind==="entrance")return wn(e.width,e.flipZ).bounds;if(e.kind==="fence"){const a=Math.max(.5,e.width)/2;return{minX:-a-.11,maxX:a+.11,minZ:-.11,maxZ:.11}}const t=Math.max(.8,e.width)/2,n=Math.max(1,e.depth??3.4)/2;return{minX:-t-.46,maxX:t+.46,minZ:-n-.38,maxZ:n+.49}}function vr(e){const t=xr(e),n=Math.cos(e.rotationY),a=Math.sin(e.rotationY),r=[t.minX,t.maxX].flatMap(s=>[t.minZ,t.maxZ].map(c=>({x:e.x+s*n-c*a,z:e.z+s*a+c*n})));return{minX:Math.min(...r.map(s=>s.x)),maxX:Math.max(...r.map(s=>s.x)),minZ:Math.min(...r.map(s=>s.z)),maxZ:Math.max(...r.map(s=>s.z))}}function rn(e,t){const n=[{x:Math.cos(e.rotationY),z:Math.sin(e.rotationY)},{x:-Math.sin(e.rotationY),z:Math.cos(e.rotationY)}],a=[{x:Math.cos(t.rotationY),z:Math.sin(t.rotationY)},{x:-Math.sin(t.rotationY),z:Math.cos(t.rotationY)}],r=(c,m)=>c.x*m.x+c.z*m.z,s={x:t.x-e.x,z:t.z-e.z};return[...n,...a].every(c=>{const m=e.halfX*Math.abs(r(n[0],c))+e.halfZ*Math.abs(r(n[1],c)),h=t.halfX*Math.abs(r(a[0],c))+t.halfZ*Math.abs(r(a[1],c));return Math.abs(r(s,c))<m+h-1e-8})}function yr(e){const t=[];if(e.kind==="fence")t.push({x:0,z:0,halfX:Math.max(.5,e.width)/2+.11,halfZ:.11});else if(e.kind==="entrance"){const{booth:r,hinge:s,bollards:c}=wn(e.width,e.flipZ);t.push({x:r.x,z:r.z,halfX:r.width/2,halfZ:r.depth/2},{x:s.x,z:s.z,halfX:.095,halfZ:.105});for(const{x:m,z:h}of c)t.push({x:m,z:h,halfX:.075,halfZ:.075})}else{const r=Math.max(.8,e.width)/2+.22,s=Math.max(1,e.depth??3.4)/2+.14;for(const c of[-r,r])for(const m of[-s,s])t.push({x:c,z:m,halfX:.16,halfZ:.16})}const n=Math.cos(e.rotationY),a=Math.sin(e.rotationY);return t.map(r=>({...r,x:e.x+r.x*n-r.z*a,z:e.z+r.x*a+r.z*n,rotationY:e.rotationY}))}function as(e){const t=[],n=Rn(e),a=n.filter(u=>u.state==="target");n.length===0&&t.push("至少放置一个停车位"),a.length!==1&&t.push("必须设置且只能设置一个目标车位");const r=an.width/2,s=an.depth/2,c=(u,l,p=0)=>Math.abs(u)+p>r||Math.abs(l)+p>s;c(e.spawn.x,e.spawn.z,.8)&&t.push("起始车超出了可编辑区域"),n.some(u=>c(u.x,u.z,Math.max(u.spotWidth??Fe,u.spotDepth??rt)/2))&&t.push("有停车位超出了可编辑区域"),e.walls.some(u=>c(u.x,u.z,.25))&&t.push("有墙体中心超出了可编辑区域"),e.obstacles.some(u=>c(u.x,u.z,.4))&&t.push("有障碍物超出了可编辑区域");const m=e.facilities.filter(kn);m.length!==e.facilities.length&&t.push("停车场设施的位置或尺寸无效"),m.some(u=>{const l=vr(u);return l.minX<-r||l.maxX>r||l.minZ<-s||l.maxZ>s})&&t.push("有停车场设施超出了可编辑区域");const h=e.roads.filter(jn);h.length!==e.roads.length&&t.push("道路的位置、控制点或尺寸无效");for(const[u,l]of h.entries()){const p=on(l);if(t.push(...p.map(w=>`道路 ${u+1}：${w}`)),p.length>0)continue;const g=gr(l);(g.minX<-r||g.maxX>r||g.minZ<-s||g.maxZ>s)&&t.push(`道路 ${u+1}：路面或路沿超出了可编辑区域`)}e.walls.some(u=>{const l=pr(e.spawn.x,e.spawn.z,u.x,u.z,u.rotationY);return Math.abs(l.x)<u.length/2+1.2&&Math.abs(l.z)<1})&&t.push("起始车与墙体距离过近");const f={x:e.spawn.x,z:e.spawn.z,halfX:1.2,halfZ:.55,rotationY:-e.spawn.rotationY};return m.some(u=>yr(u).some(l=>rn(f,l)))&&t.push("起始车与停车场设施重叠，请避开岗亭、围栏和立柱"),h.some(u=>{if(on(u).length>0)return!1;const l=Math.cos(u.rotationY),p=Math.sin(u.rotationY);return ur(u).some(g=>{const[w,,S]=g.position;return rn(f,{x:u.x+w*l-S*p,z:u.z+w*p+S*l,halfX:g.halfExtents[0],halfZ:g.halfExtents[2],rotationY:u.rotationY-g.rotationY})})})&&t.push("起始车与道路路沿重叠，请将车放在车道内或道路端口外"),t}function wr({currentModel:e,onSelectModel:t,onExit:n,exitLabel:a,onOpenEditor:r,cameraMode:s="orbit",onToggleCamera:c}){const[m,h]=i.useState(!1),d=i.useRef(null),f=i.useRef(null),u=i.useId();return i.useEffect(()=>{if(!m)return;const l=g=>{d.current?.contains(g.target)||h(!1)},p=g=>{g.key==="Escape"&&(h(!1),f.current?.focus())};return document.addEventListener("pointerdown",l),document.addEventListener("keydown",p),()=>{document.removeEventListener("pointerdown",l),document.removeEventListener("keydown",p)}},[m]),o.jsxs("nav",{className:"game-toolbar","aria-label":"游戏操作",onKeyDown:l=>{[" ","w","a","s","d"].includes(l.key.toLowerCase())&&l.stopPropagation()},children:[o.jsxs("button",{type:"button",className:"game-toolbar-button",onClick:n,"aria-label":a,title:a,children:[o.jsx("img",{src:"/image/arrow-left-s-line.svg",alt:""}),o.jsx("span",{children:"返回"})]}),o.jsx("span",{className:"game-toolbar-divider","aria-hidden":"true"}),r&&o.jsxs(o.Fragment,{children:[o.jsxs("button",{type:"button",className:"game-toolbar-button game-toolbar-button--custom",onClick:r,"aria-label":"自定义地图",children:[o.jsx("img",{src:"/image/parking-box-line.svg",alt:""}),o.jsx("span",{children:"自定义"})]}),o.jsx("span",{className:"game-toolbar-divider","aria-hidden":"true"})]}),c&&o.jsxs(o.Fragment,{children:[o.jsxs("button",{type:"button",className:"game-toolbar-button game-toolbar-button--camera",onClick:l=>{c(),l.detail>0&&l.currentTarget.blur()},"aria-label":s==="cockpit"?"切换到车外视角（V）":"切换到车内视角（V）",title:s==="cockpit"?"切换到车外视角（V）":"切换到车内视角（V）","aria-pressed":s==="cockpit",children:[o.jsxs("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.7",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:[o.jsx("circle",{cx:"12",cy:"12",r:"9"}),o.jsx("circle",{cx:"12",cy:"12",r:"2.5"}),o.jsx("path",{d:"m3.5 9.5 6.1 1.7m10.9-1.7-6.1 1.7M12 14.5V21"})]}),o.jsx("span",{children:s==="cockpit"?"车内视角":"车外视角"}),o.jsx("kbd",{"aria-hidden":"true",children:"V"})]}),o.jsx("span",{className:"game-toolbar-divider","aria-hidden":"true"})]}),o.jsxs("div",{className:"game-toolbar-settings",ref:d,onBlur:l=>{l.currentTarget.contains(l.relatedTarget)||h(!1)},children:[o.jsxs("button",{ref:f,type:"button",className:"game-toolbar-button",onClick:()=>h(l=>!l),"aria-expanded":m,"aria-controls":u,children:[o.jsx("img",{src:"/image/settings-line.svg",alt:""}),o.jsx("span",{children:"设置"})]}),m&&o.jsxs("section",{id:u,className:"game-settings-panel","aria-label":"车辆设置",children:[o.jsxs("div",{className:"game-settings-section",children:[o.jsxs("h2",{children:[o.jsx("img",{src:"/image/paint-brush-fill.svg",alt:""}),"车漆选择"]}),o.jsx(hn,{currentModel:e,compact:!0})]}),o.jsxs("div",{className:"game-settings-section",children:[o.jsxs("h2",{children:[o.jsx("img",{src:"/image/MI.svg",alt:""}),"车型选择"]}),o.jsx("ul",{className:"game-settings-models",children:Qe.filter(l=>l.id!==e).reverse().map(l=>o.jsx("li",{children:o.jsxs("button",{type:"button","aria-label":`选择${l.label}`,onClick:()=>{f.current?.focus(),t(l.id)},children:[o.jsx("img",{src:Je[l.id].image,alt:l.label}),Je[l.id].hoverImage?o.jsx("img",{className:"game-settings-model-hover",src:Je[l.id].hoverImage,alt:"","aria-hidden":"true"}):o.jsxs("span",{className:"game-settings-model-hover game-settings-model-hover--text","aria-hidden":"true",children:[o.jsxs("strong",{children:["xiaomi ",l.label.replace("小米 ","")]}),o.jsx("span",{children:"立即体验"})]})]})},l.id))})]})]})]})]})}function br({viewports:e}){return o.jsxs("div",{className:"cockpit-mirrors",children:[o.jsxs("div",{className:"cockpit-mirror cockpit-mirror--left",children:[o.jsx("div",{ref:e[0],className:"cockpit-mirror__view",role:"img","aria-label":"左后视镜实时画面"}),o.jsx("span",{className:"cockpit-mirror__label","aria-hidden":"true",children:"左后视镜"})]}),o.jsxs("div",{className:"cockpit-mirror cockpit-mirror--right",children:[o.jsx("div",{ref:e[1],className:"cockpit-mirror__view",role:"img","aria-label":"右后视镜实时画面"}),o.jsx("span",{className:"cockpit-mirror__label","aria-hidden":"true",children:"右后视镜"})]})]})}const Sr=()=>St(()=>import("./LevelEditor-B_q-iZU6.js"),__vite__mapDeps([0,1,2,3,4])),En=()=>St(()=>import("./GamePhysicsScene-DraKzMVT.js"),__vite__mapDeps([5,1,2,3,6])),_n=()=>St(()=>import("./GameHUD-CWBztCar.js"),__vite__mapDeps([7,1,2,3,8])).then(e=>({default:e.GameHUD})),Mr=i.lazy(Sr),Cr=i.lazy(En),Rr=i.lazy(_n),xt=()=>{En(),_n()};function jr(){const[e,t]=i.useState("xiaomi su7-action3"),[n,a]=i.useState(!1),[r,s]=i.useState("orbit"),[c,m]=i.useState(!1),[h,d]=i.useState(!1),[f,u]=i.useState(!1),[l,p]=i.useState("showroom"),[g,w]=i.useState(null),S=i.useRef(null),b=i.useRef(null),M=i.useRef(null),z=i.useRef(null),F=i.useMemo(()=>[M,z],[]),[E,C]=i.useState(!0),[v,k]=i.useState(0),N=i.useRef(0),A=i.useCallback(P=>{N.current=P,re.wheelSpeed=P},[]),[G,se]=i.useState(100),[B,le]=i.useState(0),[J,Q]=i.useState(me.length-1),[he,ne]=i.useState(me[0].wallet),[R,L]=i.useState(0),[_,T]=i.useState(null),[V,W]=i.useState(""),[ue,te]=i.useState(0),H=i.useRef(!1),Y=g??me[B],pe=g!==null,Ve=n&&r==="cockpit"&&!c&&!E&&!_,oe=ke(e),X=i.useCallback((P=B)=>{const D=g??me[P];ne(D.wallet),L(0),T(null),At.getState().setRemainingTime(D.timeLimitSec),ee.getState().resetKeys(),N.current=0,re.wheelSpeed=0,H.current=!1,se(100),te(q=>q+1)},[g,B]);i.useEffect(()=>{if(!n||c||_||H.current)return;const P=window.setInterval(()=>{At.getState().setRemainingTime(D=>D<=1?(window.clearInterval(P),H.current||(H.current=!0,T("lose")),0):D-1)},1e3);return()=>window.clearInterval(P)},[n,c,_,ue]);const st=()=>{if(g){X(B);return}if(B<me.length-1){const P=B+1;Q(D=>Math.max(D,P)),le(P),X(P)}else le(0),X(0)},ye=i.useRef(!1),ge=i.useCallback(()=>{ye.current&&(ye.current=!1,a(!0))},[]),He=i.useCallback(()=>{c||(xt(),w(null),ye.current=!0,m(!0))},[c]);i.useEffect(()=>{n?X():(ve.getState().setCurrentCamera(0),ee.getState().resetKeys(),re.chetoufangxiang.set(1,0,0),re.wheelSpeed=0,N.current=0,te(P=>P+1))},[n,X]);const ie=i.useRef(null),Ee=P=>{if(!(H.current||_)&&(se(D=>Math.max(0,D-P)),n)){L(q=>q+1);const D=Y.penaltyPerHit;ne(q=>{const Ce=Math.max(0,q-D);return Ce<=0&&!H.current&&(H.current=!0,T("lose")),Ce})}},Se=i.useCallback(P=>{if(!(P!==B||H.current||_)){if(H.current=!0,!g){const D=Math.min(P+1,me.length-1);Q(q=>Math.max(q,D))}T("win")}},[g,B,_]),Ne=i.useCallback(P=>{const D=Math.max(0,Math.min(P,J,me.length-1));w(null),le(D),X(D)},[J,X]),Me=!!Y.enableSpaceJump,it=i.useCallback(P=>{xt(),w(hr(P)),p("showroom"),u(!1),ye.current=!1,a(!0),m(!0)},[]),de=i.useCallback(()=>{ye.current=!1,m(!1),a(!1),g&&(p("showroom"),u(!0))},[g]),Oe=i.useCallback(()=>{u(!1),l==="official-game"&&(w(null),a(!0))},[l]),_e=i.useCallback(()=>{s(P=>P==="orbit"?"cockpit":"orbit")},[]);return i.useEffect(()=>{if(!n||f||_||c||E)return;const P=D=>{const q=D.target;D.repeat||D.altKey||D.ctrlKey||D.metaKey||D.shiftKey||q instanceof HTMLElement&&(q.isContentEditable||q.closest("input, textarea, select"))||D.code==="KeyV"&&(D.preventDefault(),_e())};return window.addEventListener("keydown",P),()=>window.removeEventListener("keydown",P)},[n,f,_,c,E,_e]),Ja({isGameMode:n,wheelSpeedRef:N,gameResult:_,isLoading:E,gameSessionKey:ue,isMuted:h,collisionCount:R,gameIntroActive:c,gameBgmSrc:Y.bgm}),f?o.jsx(i.Suspense,{fallback:o.jsx("div",{style:{width:"100vw",height:"100vh",display:"flex",alignItems:"center",justifyContent:"center",background:"#16191d",color:"#d8dee6",fontSize:15},children:"正在加载关卡编辑器…"}),children:o.jsx(Mr,{onBack:Oe,onPlay:it,backLabel:l==="official-game"?"返回游戏":"返回展厅"})}):o.jsxs("div",{className:n?"game-mode":"showroom-mode",style:{width:"100vw",height:"100vh",position:"relative",overflow:"hidden"},children:[o.jsxs(Zn,{dpr:[1,1.5],shadows:!0,performance:{min:.5},children:[o.jsx("color",{attach:"background",args:[n?"#1D1919":"#323438"]}),n?o.jsx(i.Suspense,{fallback:null,children:o.jsx(Cr,{currentModel:e,currentVehicle:oe,drivingCameraMode:r,isSpaceJumpEnabled:Me,health:G,resetKey:ue,levelIndex:B,currentLevelConfig:Y,customLevelConfig:g,isCustomGame:pe,showCockpitFeeds:Ve,gameCarRBRef:S,gameCarVisualRef:b,wheelSpeedRef:N,mirrorViewports:F,onCollision:Ee,onSyncWheelSpeed:A,onExitGame:de,onParked:Se,onInitTarget:P=>W(P)})}):o.jsxs(o.Fragment,{children:[o.jsx(Vo,{currentModel:e,setIsLoading:C,setLoadingProgress:k,setWheelSpeed:A},e),o.jsx($o,{wheelSpeedRef:N,currentModel:e})]}),o.jsx("group",{ref:ie}),o.jsx(Ko,{}),o.jsx(Sa,{}),o.jsx(Aa,{isGameMode:n})]}),Ve&&o.jsx(br,{viewports:F}),n&&o.jsx(i.Suspense,{fallback:null,children:o.jsx(Rr,{wallet:he,maxWallet:Y.wallet,collisionCount:R,difficultyStars:Y.difficultyStars,winText:Y.winText,loseText:Y.loseText,winSubText:Y.winSubText,loseSubText:Y.loseSubText,timeLimitSec:Y.timeLimitSec,targetSpotId:V,currentLevelIndex:B,maxUnlockedLevelIndex:J,currentLevel:pe?1:B+1,totalLevels:pe?1:me.length,gameResult:_,onRetry:()=>X(),onNextLevel:st,onExit:de,onSelectLevel:Ne,isLastLevel:pe||B===me.length-1,isCustomLevel:pe})}),o.jsx(na,{style:{zIndex:999},isGameMode:n}),n?o.jsx(aa,{enableSpaceJump:Me,style:{zIndex:1e3}}):o.jsx(oa,{style:{zIndex:1e3}}),!n&&o.jsx(sa,{currentModel:e,setCurrentModel:t}),n&&!_&&o.jsx(wr,{currentModel:e,onSelectModel:t,cameraMode:r,onToggleCamera:_e,onExit:de,exitLabel:pe?"返回编辑器":"返回展厅",onOpenEditor:pe?void 0:()=>{p("official-game"),a(!1),u(!0)}},ue),o.jsx(da,{currentModel:e}),n?o.jsx(ua,{wheelSpeedRef:N,maxWheelSpeed:.79,maxDisplaySpeed:120,style:{zIndex:1003}}):o.jsx(ca,{wheelSpeedRef:N,maxWheelSpeed:.79,maxDisplaySpeed:120,style:{zIndex:1003}}),o.jsx(ba,{currentModel:e,showCameraControls:!n,musicMuted:h,onToggleMusicMuted:()=>d(P=>!P),isGameMode:n}),!n&&o.jsx("div",{className:"parking-button-wrapper",onMouseEnter:xt,onClick:He,children:o.jsx("div",{className:"parking-button-bg",children:o.jsx("button",{className:"parking-button-inner",children:"炼狱停车场"})})}),E&&o.jsx(ia,{progress:v,style:{zIndex:9999}}),o.jsx(Ga,{active:c,onCovered:ge,onComplete:()=>m(!1)})]})}Fn.createRoot(document.getElementById("root")).render(o.jsx(i.StrictMode,{children:o.jsx(jr,{})}));export{ur as $,Qa as A,es as B,an as C,Fe as D,rr as E,Lr as F,lr as G,Ar as H,Xr as I,Vr as J,Ke as K,ts as L,as as M,Dr as N,wn as O,gr as P,ke as Q,Ur as R,Go as S,Yo as T,ve as U,dn as V,ee as W,fo as X,re as Y,Qe as Z,Ae as _,qr as a,Hr as a0,zr as a1,me as a2,so as a3,At as a4,$r as b,cr as c,os as d,Qr as e,Rn as f,Jr as g,Wr as h,Gr as i,Yr as j,Fr as k,ns as l,Kr as m,Br as n,Pr as o,Zr as p,Tr as q,Or as r,at as s,Nr as t,Ir as u,on as v,vr as w,rt as x,tr as y,er as z};
