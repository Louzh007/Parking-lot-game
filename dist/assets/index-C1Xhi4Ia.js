const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/LevelEditor-DbkO49CI.js","assets/vendor-react-D4rkOcxy.js","assets/vendor-r3f-DhC2gp3z.js","assets/vendor-three-Ngu200w7.js","assets/LevelEditor-CANVfDI6.css","assets/GamePhysicsScene-CEYopgzP.js","assets/vendor-rapier-B3RhokJ5.js","assets/GameHUD-D7xeU2y9.js","assets/GameHUD-_19IHvVA.css"])))=>i.map(i=>d[i]);
import{a as vt,b as wn,j as i,r as s,R as Ee,d as bn}from"./vendor-react-D4rkOcxy.js";import{b as Sn,a as Pe,u as Ge,c as Vt,C as Mn,d as Cn,e as Rn,E as En,L as We,f as kn,w as zn,X as _n,_ as yt,h as Tn}from"./vendor-r3f-DhC2gp3z.js";import{g as $,e as Ie,aC as Ln,aD as jn,aE as An,aF as Kt,$ as Ue,aG as wt,D as qt,h as Je,n as bt,av as Pn,H as be,aH as In,aI as Dn,p as On,P as Fn}from"./vendor-three-Ngu200w7.js";(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))o(r);new MutationObserver(r=>{for(const a of r)if(a.type==="childList")for(const c of a.addedNodes)c.tagName==="LINK"&&c.rel==="modulepreload"&&o(c)}).observe(document,{childList:!0,subtree:!0});function n(r){const a={};return r.integrity&&(a.integrity=r.integrity),r.referrerPolicy&&(a.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?a.credentials="include":r.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function o(r){if(r.ep)return;r.ep=!0;const a=n(r);fetch(r.href,a)}})();const St={id:"green",label:"森林绿",color:"#004225",flake:"#199861",perl:"#01632a"},Nn=[{id:"black",label:"曜石黑",color:"#202020",flake:"#6b6b6b",perl:"#4c4c4c"},St,{id:"rose",label:"玫瑰红",color:"#86004E",flake:"#FF6BD7",perl:"#86004E"},{id:"purple",label:"星云紫",color:"#6C0086",flake:"#edcfff",perl:"#6C0086"},{id:"white",label:"珍珠白",color:"#ffffff",flake:"#eeffff",perl:"#eeffff"},{id:"teal",label:"深海青",color:"#116767",flake:"#29BDBD",perl:"#013455"},{id:"blue",label:"湖水蓝",color:"#0298A6",flake:"#39D4F7",perl:"#00B9C9"}],Wn=[{id:"red",label:"熔岩红",color:"#9F2024",flake:"#F58F6F",perl:"#5B101E"},St,{id:"yellow",label:"竞速黄",color:"#e7cc1d",flake:"#fffda3",perl:"#b99008"},{id:"black",label:"曜石黑",color:"#151719",flake:"#656B74",perl:"#303640"},{id:"silver",label:"钛银",color:"#899298",flake:"#EBF1F5",perl:"#606D79"},{id:"white",label:"冰川白",color:"#E7EEF2",flake:"#FFFFFF",perl:"#AFCBD8"}],Bn=[St,{id:"blue",label:"深海蓝",color:"#203B64",flake:"#8DAFDC",perl:"#112440"},{id:"orange",label:"赤霞橙",color:"#c76718",flake:"#ffd793",perl:"#86351A"},{id:"purple",label:"雾光紫",color:"#786B88",flake:"#D7CDE8",perl:"#4A405B"},{id:"white",label:"云母白",color:"#EAE7DE",flake:"#FFF8E8",perl:"#BEC4BC"},{id:"gray",label:"熔金灰",color:"#706C61",flake:"#C7BFA4",perl:"#454840"}],Qe=[{id:"xiaomi su7-action3",label:"小米 SU7",selectorClass:"modelselect_su7",paints:Nn,modelPath:"./models/xiaomi su7-action3.glb",hullPath:"./models/su7 pengzhuangtibaobian.glb",wheelRadius:.175,wheelbase:1.5,footprint:{centerX:.15,halfLength:1.17,halfWidth:.5},flow:{path:"./models/xiaomi su7_xiantiao.glb",color:[.2,.5,1],scale:.5,position:[.1,-.68,0]},transitionVideo:"./image/流光彩虹.mp4"},{id:"su7U2",label:"小米 SU7 Ultra",selectorClass:"modelselect_su7U",paints:Wn,modelPath:"./models/su7U2.glb",hullPath:"./models/su7U pengzhuangtibaobian.glb",wheelRadius:.175,wheelbase:1.5,footprint:{centerX:.15,halfLength:1.17,halfWidth:.5},flow:{path:"./models/xiaomi su7utrl_xiantiao.glb",color:[1,.83,.34],scale:.5,position:[.1,-.68,0]},transitionVideo:"./image/su7 转场动画 4k.mp4"},{id:"xiaomi-yu7",label:"小米 YU7",selectorClass:"modelselect_yu7",paints:Bn,modelPath:"./models/xiaomi-yu7.glb",hullPath:"./models/xiaomi-yu7-collision.glb",wheelRadius:.1835873529,wheelbase:1.4371087316,footprint:{centerX:.15,halfLength:1.2,halfWidth:.48},flow:{path:"./models/xiaomi-yu7-flow.glb",intensity:.4,glowWidth:.1,doubleSided:!1,color:[.34,.66,.48],scale:1,position:[0,0,0]},transitionVideo:"./image/流光彩虹.mp4"}];function De(e){return Qe.find(t=>t.id===e)??Qe[0]}function Jt(e,t){const{paints:n}=De(e);return n.find(o=>o.id===t)??n[0]}const Gn=3.4;function Qr(e){const t=e.spotWidth,n=e.spotDepth??Gn,o=[];for(const r of e.parkingLayout){if(r.kind==="yige"){o.push({id:r.id,position:r.position,rotation:r.rotation,spotWidth:r.spotWidth,spotDepth:r.spotDepth??n});continue}const a=r.spotWidth??t,c=r.spotDepth??n,d=r.count,l=r.rotationY,x=Math.cos(l),p=Math.sin(l),f=r.along??"x";for(let u=0;u<d;u++){let h=0,m=0;f==="x"?h=(u-(d-1)/2)*a:m=(u-(d-1)/2)*c;const w=r.anchor[0],y=r.anchor[1],S=r.anchor[2],C=w+h*x-m*p,P=S+h*p+m*x;o.push({id:`${r.idPrefix}-${u+1}`,position:[C,y,P],rotation:[0,l,0],spotWidth:r.spotWidth,spotDepth:c})}}return o}const he=[{id:1,label:"简单 (EASY)",difficultyStars:1,winText:"AUV 我就知道你可以的",loseText:"你会玩个刁",winSubText:"这还是国内吗，哪还有这么宽的车位啊",loseSubText:"这种不是闭着眼睛停吗",timeLimitSec:60,bgm:"/BGM/TokyoDrift.mp3",wallet:5e3,penaltyPerHit:1e3,initialPos:[0,0,10],initialRotY:Math.PI,spotWidth:1.8,targetSpots:["A-2","B-3"],emptySpotsCount:2,boundary:{size:40},carports:[{position:[0,0,-3.7],width:7.2,depth:3.4,height:2.25}],walls:[{position:[0,.5,-6],args:[8,1,.2]},{position:[0,.5,6],args:[8,1,.2]}],parkingLayout:[{kind:"yipai",idPrefix:"A",anchor:[0,0,-3.7],count:4,rotationY:0},{kind:"yipai",idPrefix:"B",anchor:[0,0,3.7],count:4,rotationY:Math.PI}],propObstacles:[{kind:"dianpingche",position:[-2.2,0,0],rotation:[0,.4,0]}]},{id:2,label:"中等 (MEDIUM)",difficultyStars:2,winText:"就这样吧，算你过了",loseText:"不是，这都倒不进去吗",winSubText:"TM 第一次出险就给了侧方停车",loseSubText:"小胡，明年保费给他涨个5000",timeLimitSec:100,bgm:"/BGM/huantaipingyang.mp3",wallet:3e3,penaltyPerHit:1e3,initialPos:[0,0,8],initialRotY:2*Math.PI,spotWidth:1.3,spotDepth:3.2,targetSpots:["A-3"],emptySpotsCount:1,boundary:{size:40},walls:[{position:[0,0,-1],args:[13,1,.4]}],parkingLayout:[{kind:"yipai",idPrefix:"A",anchor:[0,0,0],count:4,rotationY:-Math.PI/2,along:"z"}],propObstacles:[{kind:"xuegaotong",position:[3,0,2]},{kind:"xuegaotong",position:[-4,0,2]}]},{id:3,label:"困难 (HARD)",difficultyStars:3,winText:"还行吧",loseText:"玩的明白吗你",winSubText:"有点东西啊",loseSubText:"理他做什么，想停哪停哪",timeLimitSec:90,bgm:"/BGM/lixiang.mp3",wallet:3e3,penaltyPerHit:1e3,initialPos:[0,0,8],initialRotY:2*Math.PI,spotWidth:1.3,spotDepth:3,targetSpots:["A-6"],silentEmptySpots:["B-6","B-5"],emptySpotsCount:1,boundary:{size:40},walls:[{position:[0,.5,-4.4],args:[8,.8,.8]},{position:[4.32,.5,0],args:[.8,.8,8.5]}],parkingLayout:[{kind:"yipai",idPrefix:"A",anchor:[0,0,-2.2],count:6,rotationY:0},{kind:"yipai",idPrefix:"B",anchor:[0,0,2.2],count:6,rotationY:Math.PI}],propObstacles:[{kind:"lixiangbaimo",position:[-2.65,0,2.6],rotation:[0,-.2,0]}]},{id:4,label:"炼狱 (HELL)",difficultyStars:4,winText:"算你厉害",loseText:"没用的东西",winSubText:"这种车位我一般也不停",loseSubText:"你先打方向，然后再踩油门啊",timeLimitSec:100,bgm:"/BGM/AE86.mp3",wallet:3e3,penaltyPerHit:2e3,initialPos:[-9,0,0],initialRotY:0,spotWidth:1.3,spotDepth:3,targetSpots:["R-1"],emptySpotsCount:1,boundary:{size:40},walls:[{position:[0,.5,-4.2],args:[9,1,.5]},{position:[0,.5,4.2],args:[9,1,.5]},{position:[4,.5,0],args:[.5,1,8]}],parkingLayout:[{kind:"yipai",idPrefix:"TL",anchor:[-3.2,0,-2.2],count:3,rotationY:0},{kind:"yipai",idPrefix:"BL",anchor:[-3.2,0,2.2],count:3,rotationY:Math.PI},{kind:"yipai",idPrefix:"R",anchor:[1.9,0,0],count:6,rotationY:-Math.PI/2,along:"x"}],propObstacles:[{kind:"xuegaotong",position:[3.2,0,3.5]},{kind:"dianpingche",position:[0,0,-3],rotation:[0,-1,0]}]},{id:5,label:"炼狱 (HELL)",difficultyStars:4,winText:"愣头青，这种车位都停",loseText:"别挪了 再挪也进不去了",winSubText:"小胡，明年保费给他涨个5000",loseSubText:"小胡，明年保费给他涨个2000",timeLimitSec:100,bgm:"/BGM/TokyoDrift.mp3",wallet:3e3,penaltyPerHit:2e3,initialPos:[-10,0,0],initialRotY:0,spotWidth:1.2,targetSpots:["B-4"],silentEmptySpots:["B-3"],emptySpotsCount:1,boundary:{size:40},walls:[{position:[0,0,-2.8],args:[13.5,.2,1]},{position:[0,0,2.8],args:[13.5,.2,1]},{position:[7,.5,0],args:[.5,1,5.5]}],parkingLayout:[{kind:"yipai",idPrefix:"A",anchor:[0,0,1.6],count:4,rotationY:-Math.PI/2,along:"z"},{kind:"yipai",idPrefix:"B",anchor:[0,0,-1.6],count:4,rotationY:-Math.PI/2,along:"z"}],propObstacles:[{kind:"dianpingche",position:[6,.5,0],rotation:[0,-3.14,0]},{kind:"lixiangbaimo",position:[1.4,0,-1.1],rotation:[0,.15,0]}]},{id:6,label:"炼狱 (HELL)",difficultyStars:4,winText:"通关成功",loseText:"龙卷风摧毁停车场",winSubText:"有点东西啊",loseSubText:"你故意找茬是吧",timeLimitSec:90,bgm:"/BGM/F1.mp3",wallet:3e3,penaltyPerHit:3e3,initialPos:[0,0,8],initialRotY:2*Math.PI,spotWidth:1.3,spotDepth:3,enableSpaceJump:!0,targetSpots:["A-6","A-5","A-4"],silentEmptySpots:["B-1","B-2"],emptySpotsCount:3,boundary:{size:40},walls:[{position:[0,.5,-4.1],args:[7.5,.3,.3]},{position:[4.2,.5,0],args:[.3,.3,8.5]},{position:[-4.2,.5,0],args:[.3,.3,8.5]}],parkingLayout:[{kind:"yipai",idPrefix:"A",anchor:[0,0,-2.2],count:6,rotationY:0},{kind:"yipai",idPrefix:"B",anchor:[-.6,0,2.2],count:5,rotationY:Math.PI}],propObstacles:[{kind:"lixiangbaimo",position:[1.8,0,2.5],rotation:[0,.3,0]}]}],ht=[{name:"Side",offset:new $(0,.8,4)},{name:"Closeup",offset:new $(-1.5,1,-2)},{name:"Left",offset:new $(0,.8,-4)},{name:"Front",offset:new $(3,.5,0)},{name:"Top",offset:new $(0,3.5,0)}],Xn=ht.map(e=>e.name),zt={w:!1,a:!1,s:!1,d:!1,space:!1},ee=vt(e=>({keys:{...zt},setKey:(t,n)=>e(o=>o.keys[t]===n?o:{keys:{...o.keys,[t]:n}}),resetKeys:()=>e({keys:{...zt}})})),ae={wheelSpeed:0,chetoufangxiang:new $(1,0,0)},_t=vt(e=>({remainingTime:he[0].timeLimitSec,setRemainingTime:t=>e(n=>({remainingTime:typeof t=="function"?t(n.remainingTime):t}))})),ve=vt(e=>({paintByVehicle:{},setVehiclePaint:(t,n)=>{const o=De(t);o.paints.some(r=>r.id===n)&&e(r=>({paintByVehicle:{...r.paintByVehicle,[o.id]:n}}))},currentCamera:0,setCurrentCamera:t=>e({currentCamera:t}),tip:{visible:!1,type:"",position:{x:0,y:0}},setTip:t=>e(n=>({tip:{...n.tip,...t}}))})),Un=`
//
// psrdnoise3.glsl
//
// Authors: Stefan Gustavson (stefan.gustavson@gmail.com)
// and Ian McEwan (ijm567@gmail.com)
// Version 2021-12-02, published under the MIT license (see below)
//
// Copyright (c) 2021 Stefan Gustavson and Ian McEwan.
//
// Permission is hereby granted, free of charge, to any person obtaining a
// copy of this software and associated documentation files (the "Software"),
// to deal in the Software without restriction, including without limitation
// the rights to use, copy, modify, merge, publish, distribute, sublicense,
// and/or sell copies of the Software, and to permit persons to whom the
// Software is furnished to do so, subject to the following conditions:
//
// The above copyright notice and this permission notice shall be included
// in all copies or substantial portions of the Software.
//
// THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
// IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
// FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL
// THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
// LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING
// FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER
// DEALINGS IN THE SOFTWARE.
//

//
// Periodic (tiling) 3-D simplex noise (tetrahedral lattice gradient noise)
// with rotating gradients and analytic derivatives.
//
// This is (yet) another variation on simplex noise. Unlike previous
// implementations, the grid is axis-aligned to permit rectangular tiling.
// The noise pattern can be made to tile seamlessly to any integer periods
// up to 289 units in the x, y and z directions. Specifying a longer
// period than 289 will result in errors in the noise field.
//
// This particular version of 3-D noise also implements animation by rotating
// the generating gradient at each lattice point around a pseudo-random axis.
// The rotating gradients give the appearance of a swirling motion, and
// can serve a similar purpose for animation as motion along the fourth
// dimension in 4-D noise. 
//
// The rotating gradients in conjunction with the built-in ability to
// compute exact analytic derivatives allow for "flow noise" effects
// as presented by Ken Perlin and Fabrice Neyret.
//

// Use Perlin's rotated grid instead of the new tiling grid?
// Enabling this adds about 1% to the execution time and
// requires all periods to be multiples of 3. Other
// integer periods can be specified, but when not evenly
// divisible by 3, the actual period will be 3 times longer.
// Take care not to overstep the maximum allowed period (288).
//#define PERLINGRID

// Enable faster gradient rotations?
// Enabling this saves about 10% on execution time,
// but the function will not run faster for alpha = 0.
//#define FASTROTATION


// Permutation polynomial for the hash value
vec4 permute(vec4 x) {
     vec4 xm = mod(x, 289.0);
     return mod(((xm*34.0)+10.0)*xm, 289.0);
}

//
// 3-D tiling simplex noise with rotating gradients and first order
// analytical derivatives.
// "vec3 x" is the point (x,y,z) to evaluate
// "vec3 period" is the desired periods along x,y,z, up to 289.
// (If Perlin's grid is used, multiples of 3 up to 288 are allowed.)
// "float alpha" is the rotation (in radians) for the swirling gradients.
// The "float" return value is the noise value, and
// the "out vec3 gradient" argument returns the x,y,z partial derivatives.
//
// The function executes 15-20% faster if alpha is constant == 0.0
// across all fragments being executed in parallel.
// (This speedup will not happen if FASTROTATION is enabled. Do not specify
// FASTROTATION if you are not actually going to use the rotation.)
//
// Setting any period to 0.0 or a negative value will skip the periodic
// wrap for that dimension. Setting all periods to 0.0 makes the function
// execute 10-15% faster.
//
// Not using the return value for the gradient will make the compiler
// eliminate the code for computing it. This speeds up the function by
// around 10%.
//
float psrdnoise(vec3 x, vec3 period, float alpha, out vec3 gradient)
{

#ifndef PERLINGRID
  // Transformation matrices for the axis-aligned simplex grid
  const mat3 M = mat3(0.0, 1.0, 1.0,
                      1.0, 0.0, 1.0,
                      1.0, 1.0, 0.0);

  const mat3 Mi = mat3(-0.5, 0.5, 0.5,
                        0.5,-0.5, 0.5,
                        0.5, 0.5,-0.5);
#endif

  vec3 uvw;

  // Transform to simplex space (tetrahedral grid)
#ifndef PERLINGRID
  // Use matrix multiplication, let the compiler optimise
  uvw = M * x;
#else
  // Optimised transformation to uvw (slightly faster than
  // the equivalent matrix multiplication on most platforms)
  uvw = x + dot(x, vec3(1.0/3.0));
#endif

  // Determine which simplex we're in, i0 is the "base corner"
  vec3 i0 = floor(uvw);
  vec3 f0 = fract(uvw); // coords within "skewed cube"

  // To determine which simplex corners are closest, rank order the
  // magnitudes of u,v,w, resolving ties in priority order u,v,w,
  // and traverse the four corners from largest to smallest magnitude.
  // o1, o2 are offsets in simplex space to the 2nd and 3rd corners.
  vec3 g_ = step(f0.xyx, f0.yzz); // Makes comparison "less-than"
  vec3 l_ = 1.0 - g_;             // complement is "greater-or-equal"
  vec3 g = vec3(l_.z, g_.xy);
  vec3 l = vec3(l_.xy, g_.z);
  vec3 o1 = min( g, l );
  vec3 o2 = max( g, l );

  // Enumerate the remaining simplex corners
  vec3 i1 = i0 + o1;
  vec3 i2 = i0 + o2;
  vec3 i3 = i0 + vec3(1.0);

  vec3 v0, v1, v2, v3;

  // Transform the corners back to texture space
#ifndef PERLINGRID
  v0 = Mi * i0;
  v1 = Mi * i1;
  v2 = Mi * i2;
  v3 = Mi * i3;
#else
  // Optimised transformation (mostly slightly faster than a matrix)
  v0 = i0 - dot(i0, vec3(1.0/6.0));
  v1 = i1 - dot(i1, vec3(1.0/6.0));
  v2 = i2 - dot(i2, vec3(1.0/6.0));
  v3 = i3 - dot(i3, vec3(1.0/6.0));
#endif

  // Compute vectors to each of the simplex corners
  vec3 x0 = x - v0;
  vec3 x1 = x - v1;
  vec3 x2 = x - v2;
  vec3 x3 = x - v3;

  if(any(greaterThan(period, vec3(0.0)))) {
    // Wrap to periods and transform back to simplex space
    vec4 vx = vec4(v0.x, v1.x, v2.x, v3.x);
    vec4 vy = vec4(v0.y, v1.y, v2.y, v3.y);
    vec4 vz = vec4(v0.z, v1.z, v2.z, v3.z);
	// Wrap to periods where specified
	if(period.x > 0.0) vx = mod(vx, period.x);
	if(period.y > 0.0) vy = mod(vy, period.y);
	if(period.z > 0.0) vz = mod(vz, period.z);
    // Transform back
#ifndef PERLINGRID
    i0 = M * vec3(vx.x, vy.x, vz.x);
    i1 = M * vec3(vx.y, vy.y, vz.y);
    i2 = M * vec3(vx.z, vy.z, vz.z);
    i3 = M * vec3(vx.w, vy.w, vz.w);
#else
    v0 = vec3(vx.x, vy.x, vz.x);
    v1 = vec3(vx.y, vy.y, vz.y);
    v2 = vec3(vx.z, vy.z, vz.z);
    v3 = vec3(vx.w, vy.w, vz.w);
    // Transform wrapped coordinates back to uvw
    i0 = v0 + dot(v0, vec3(1.0/3.0));
    i1 = v1 + dot(v1, vec3(1.0/3.0));
    i2 = v2 + dot(v2, vec3(1.0/3.0));
    i3 = v3 + dot(v3, vec3(1.0/3.0));
#endif
	// Fix rounding errors
    i0 = floor(i0 + 0.5);
    i1 = floor(i1 + 0.5);
    i2 = floor(i2 + 0.5);
    i3 = floor(i3 + 0.5);
  }

  // Compute one pseudo-random hash value for each corner
  vec4 hash = permute( permute( permute( 
              vec4(i0.z, i1.z, i2.z, i3.z ))
            + vec4(i0.y, i1.y, i2.y, i3.y ))
            + vec4(i0.x, i1.x, i2.x, i3.x ));

  // Compute generating gradients from a Fibonacci spiral on the unit sphere
  vec4 theta = hash * 3.883222077;  // 2*pi/golden ratio
  vec4 sz    = hash * -0.006920415 + 0.996539792; // 1-(hash+0.5)*2/289
  vec4 psi   = hash * 0.108705628 ; // 10*pi/289, chosen to avoid correlation

  vec4 Ct = cos(theta);
  vec4 St = sin(theta);
  vec4 sz_prime = sqrt( 1.0 - sz*sz ); // s is a point on a unit fib-sphere

  vec4 gx, gy, gz;

  // Rotate gradients by angle alpha around a pseudo-random ortogonal axis
#ifdef FASTROTATION
  // Fast algorithm, but without dynamic shortcut for alpha = 0
  vec4 qx = St;         // q' = norm ( cross(s, n) )  on the equator
  vec4 qy = -Ct; 
  vec4 qz = vec4(0.0);

  vec4 px =  sz * qy;   // p' = cross(q, s)
  vec4 py = -sz * qx;
  vec4 pz = sz_prime;

  psi += alpha;         // psi and alpha in the same plane
  vec4 Sa = sin(psi);
  vec4 Ca = cos(psi);

  gx = Ca * px + Sa * qx;
  gy = Ca * py + Sa * qy;
  gz = Ca * pz + Sa * qz;
#else
  // Slightly slower algorithm, but with g = s for alpha = 0, and a
  // useful conditional speedup for alpha = 0 across all fragments
  if(alpha != 0.0) {
    vec4 Sp = sin(psi);          // q' from psi on equator
    vec4 Cp = cos(psi);

    vec4 px = Ct * sz_prime;     // px = sx
    vec4 py = St * sz_prime;     // py = sy
    vec4 pz = sz;

    vec4 Ctp = St*Sp - Ct*Cp;    // q = (rotate( cross(s,n), dot(s,n))(q')
    vec4 qx = mix( Ctp*St, Sp, sz);
    vec4 qy = mix(-Ctp*Ct, Cp, sz);
    vec4 qz = -(py*Cp + px*Sp);

    vec4 Sa = vec4(sin(alpha));       // psi and alpha in different planes
    vec4 Ca = vec4(cos(alpha));

    gx = Ca * px + Sa * qx;
    gy = Ca * py + Sa * qy;
    gz = Ca * pz + Sa * qz;
  }
  else {
    gx = Ct * sz_prime;  // alpha = 0, use s directly as gradient
    gy = St * sz_prime;
    gz = sz;  
  }
#endif

  // Reorganize for dot products below
  vec3 g0 = vec3(gx.x, gy.x, gz.x);
  vec3 g1 = vec3(gx.y, gy.y, gz.y);
  vec3 g2 = vec3(gx.z, gy.z, gz.z);
  vec3 g3 = vec3(gx.w, gy.w, gz.w);

  // Radial decay with distance from each simplex corner
  vec4 w = 0.5 - vec4(dot(x0,x0), dot(x1,x1), dot(x2,x2), dot(x3,x3));
  w = max(w, 0.0);
  vec4 w2 = w * w;
  vec4 w3 = w2 * w;

  // The value of the linear ramp from each of the corners
  vec4 gdotx = vec4(dot(g0,x0), dot(g1,x1), dot(g2,x2), dot(g3,x3));

  // Multiply by the radial decay and sum up the noise value
  float n = dot(w3, gdotx);

  // Compute the first order partial derivatives
  vec4 dw = -6.0 * w2 * gdotx;
  vec3 dn0 = w3.x * g0 + dw.x * x0;
  vec3 dn1 = w3.y * g1 + dw.y * x1;
  vec3 dn2 = w3.z * g2 + dw.z * x2;
  vec3 dn3 = w3.w * g3 + dw.w * x3;
  gradient = 39.5 * (dn0 + dn1 + dn2 + dn3);

  // Scale the return value to fit nicely into the range [-1,1]
  return 39.5 * n;
}




float psrdnoiseAA(vec3 p, vec3 period, float alpha, out vec3 gradient) {
    // Estimate derivatives
    float delta = max(length(fwidth(p)), 0.001); // avoid divide by zero
    float total = 0.0;
    const int samples = 4;
    
    // Jittered 2D samples within pixel footprint
    vec2 offsets[4] = vec2[](
        vec2(-0.3, -0.3),
        vec2( 0.3, -0.3),
        vec2(-0.3,  0.3),
        vec2( 0.3,  0.3)
    );
    
    for (int i = 0; i < samples; ++i) {
        vec2 offset = offsets[i] * delta;
        total += psrdnoise(p + vec3(offset, 0.0), period, alpha, gradient);
    }
    
    return total / float(samples);
}

`,Hn=`
// 3D hash function
vec3 hash3(vec3 p) {
    p = vec3(dot(p, vec3(127.1, 311.7, 74.7)),
             dot(p, vec3(269.5, 183.3, 246.1)),
             dot(p, vec3(113.5, 271.9, 124.6)));
    return -1.0 + 2.0 * fract(sin(p) * 43758.5453);
}

// Generate a stable grayscale value from a 3D position
float hashColorGrayscale(vec3 p) {
    // Use a consistent hashing trick to get a pseudo-random grayscale
    return fract(sin(dot(p, vec3(12.9898, 78.233, 37.719))) * 43758.5453);
}

// 3D Voronoi with grayscale color output
float voronoi3DGrayscale(vec3 p) {
    vec3 i_p = floor(p);
    vec3 f_p = fract(p);

    float minDist = 999.0;
    vec3 closestCell;

    for (int z = -1; z <= 1; ++z) {
        for (int y = -1; y <= 1; ++y) {
            for (int x = -1; x <= 1; ++x) {
                vec3 offset = vec3(x, y, z);
                vec3 point = hash3(i_p + offset);
                vec3 diff = offset + point - f_p;
                float dist = length(diff);

                if (dist < minDist) {
                    minDist = dist;
                    closestCell = i_p + offset + point;
                }
            }
        }
    }

    return hashColorGrayscale(closestCell);
}

float voronoi3DGrayscaleAA(vec3 p) {
    // Estimate derivatives
    float delta = max(length(fwidth(p)), 0.001); // avoid divide by zero
    float total = 0.0;
    const int samples = 4;

    // Jittered 2D samples within pixel footprint
    vec2 offsets[4] = vec2[](
        vec2(-0.3, -0.3),
        vec2( 0.3, -0.3),
        vec2(-0.3,  0.3),
        vec2( 0.3,  0.3)
    );

    for (int i = 0; i < samples; ++i) {
        vec2 offset = offsets[i] * delta;
        total += voronoi3DGrayscale(p + vec3(offset, 0.0));
    }

    return total / float(samples);
}
`,ct=new Ie("red"),lt=new Ie("red"),ut=new Ie("silver");function $n(e){return`
        varying vec3 v_WorldPosition;
        varying vec3 v_Normal;
        varying vec3 v_ViewDir;

        uniform vec3 uColorPerl;
        uniform vec3 uColorPerlPrev;
        uniform vec3 uColorFlakes;
        uniform vec3 uColorFlakesPrev;
        uniform vec3 uColor;
        uniform vec3 uColorPrevious;
        uniform float uColorTransitionProgress;

        float fresnel(vec3 viewDir, vec3 normal, float power) {
          float dotNV = dot(viewDir, normal);
          return clamp(pow(1.0 - dotNV, power), 0.0, 1.0);
        }

        ${e?`${Hn}
${Un}`:""}

        float mapLinear(float value, float min1, float max1, float min2, float max2) {
          return min2 + (max2 - min2) * (value - min1) / (max1 - min1);
        }

        vec3 overlayBlend(vec3 base, vec3 blend, float factor) {
          vec3 result = mix(base, blend, factor);
          result = mix(result, 2.0 * base * blend, factor);
          return result;
        }

        void main() {
          vec3 samplePosition = v_WorldPosition;
          float dist = length(samplePosition - cameraPosition);

          // Fresnel
          float f = fresnel(v_ViewDir, v_Normal, 2.0);
          f = smoothstep(-0.2, 0.7, f);

          ${e?`
          // Flakes：超过 3m 远景时 farFade 为 0，直接跳过 27 次 3D Voronoi 循环
          float farFade = 1.0 - clamp(mapLinear(dist, 0.0, 3.0, 0.0, 1.0), 0.0, 1.0);
          float noise = 0.0;
          if (farFade > 0.001 && f > 0.001) {
            float nearFade = mix(0.12, 1.0, smoothstep(0.28, 1.15, dist));
            noise = voronoi3DGrayscale(samplePosition * 1000.0);
            noise = smoothstep(0.2, 1.0, noise) * f * farFade * nearFade;
          }

          csm_Roughness = mapLinear(noise, 0.0, 1.0, 0.3, 0.2);
          csm_Metalness = mapLinear(noise, 0.0, 1.0, 1.0, 0.0);

          // Orange peel：仅在近距离 4.5m 内计算橘皮微法线，并传 alpha=0 走快路径
          if (dist < 4.5) {
            vec3 gradient;
            psrdnoise(samplePosition * 100.0, vec3(0.0), 0.0, gradient);
            csm_ClearcoatNormal = normalize(gradient) * 0.005;
          }
      `:`
          float noise = 0.0;
          csm_Roughness = 0.3;
          csm_Metalness = 1.0;
      `}

          // Color
          vec3 transitionColor = mix(uColorPrevious, uColor, uColorTransitionProgress);
          csm_DiffuseColor.rgb = transitionColor;

          // Color flakes
          ${e?`
          if (noise > 0.001) {
            vec3 flakeColor = overlayBlend(mix(uColorFlakesPrev, uColorFlakes, uColorTransitionProgress), csm_DiffuseColor.rgb, 0.5);
            csm_DiffuseColor.rgb = mix(csm_DiffuseColor.rgb, flakeColor, smoothstep(0.0, 0.3, noise));
          }
      `:""}

          // Color Perl
          float perlFresnel = fresnel(v_ViewDir, v_Normal, 2.0);
          perlFresnel = smoothstep(0.1, 0.4, perlFresnel);

          vec3 perlColor = overlayBlend(mix(uColorPerlPrev, uColorPerl, uColorTransitionProgress), csm_DiffuseColor.rgb, 0.2);
          csm_DiffuseColor.rgb = mix(csm_DiffuseColor.rgb, perlColor, perlFresnel);
        }
      `}class Yn extends Ln{constructor(t,n={}){const o=n.enableMicroDetail??!0,r=t;super({baseMaterial:jn,vertexShader:`
        varying vec3 v_WorldPosition;
        varying vec3 v_Normal;
        varying vec3 v_ViewDir;

        void main() {
          v_Normal = (modelMatrix * vec4(normal, 0.0)).xyz;
          v_WorldPosition = (modelMatrix * vec4(position, 1.0)).xyz;
          v_ViewDir = normalize(cameraPosition - v_WorldPosition);
        }
      `,fragmentShader:$n(o),uniforms:{uColor:{value:ct.clone()},uColorPrevious:{value:ct.clone()},uColorPerl:{value:lt.clone()},uColorPerlPrev:{value:lt.clone()},uColorFlakes:{value:ut.clone()},uColorFlakesPrev:{value:ut.clone()},uColorTransitionProgress:{value:0}},roughness:.2,metalness:1,clearcoat:1,clearcoatRoughness:0,toneMapped:!0,aoMap:r?.aoMap??null,aoMapIntensity:2,normalMap:r?.normalMap??null})}_animation=null;setColors(t,n="red",o="silver"){this.uniforms.uColorPrevious.value.copy(this.uniforms.uColor.value),this.uniforms.uColorPerlPrev.value.copy(this.uniforms.uColorPerl.value),this.uniforms.uColorFlakesPrev.value.copy(this.uniforms.uColorFlakes.value),ct.copy(this.uniforms.uColor.value),lt.copy(this.uniforms.uColorPerl.value),ut.copy(this.uniforms.uColorFlakes.value),this.uniforms.uColor.value.set(t),this.uniforms.uColorPerl.value.set(n),this.uniforms.uColorFlakes.value.set(o),this.uniforms.uColorTransitionProgress.value=0,this._animation&&this._animation.complete(),this._animation=wn(0,1,{onUpdate:r=>{this.uniforms.uColorTransitionProgress.value=r},duration:1})}dispose(){this._animation?.stop(),this._animation=null,super.dispose()}}function Zn({width:e=8,height:t=8,opacity:n=.8}){const o=Sn("./image/car-shadow.png");return i.jsxs("mesh",{rotation:[-Math.PI/2,0,0],position:[0,.01,0],children:[i.jsx("planeGeometry",{args:[e,t]}),i.jsx("meshBasicMaterial",{map:o,transparent:!0,opacity:n,depthWrite:!1,blending:An,premultipliedAlpha:!0})]})}const Vn=`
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
`,Kn=`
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
`;function Tt(e,t){Array.isArray(e)?t.setRGB(e[0]??1,e[1]??1,e[2]??1):t.set(e)}function qn({size:e=5,particleSpacing:t=.3,waveSpeed:n=.25,waveKuandu:o=.5,color:r=[.3,.8,1]}){const a=s.useRef(0),c=s.useMemo(()=>{const u=document.createElement("canvas");u.width=64,u.height=64;const h=u.getContext("2d");if(!h)return null;h.fillStyle="rgba(255, 255, 255, 1)",h.beginPath(),h.arc(32,32,30,0,Math.PI*2),h.fill();const m=new Kt(u);return m.needsUpdate=!0,m},[]),{positions:d,particleCount:l}=s.useMemo(()=>{const u=Math.floor(e*2/t)+1,h=Math.floor(e*2/t)+1,m=u*h,w=new Float32Array(m*3);let y=0;for(let S=0;S<h;S++)for(let C=0;C<u;C++)w[y*3]=-e+C*t,w[y*3+1]=0,w[y*3+2]=-e+S*t,y++;return{positions:w,particleCount:m}},[e,t]),x=s.useMemo(()=>{const u=new Ie;return Tt(r,u),new Ue({uniforms:{uRadius:{value:0},uWaveWidth:{value:o},uSize:{value:e},uPointSize:{value:3},uColor:{value:u},uMap:{value:c}},vertexShader:Vn,fragmentShader:Kn,transparent:!0,depthWrite:!1,blending:wt})},[c]);s.useEffect(()=>{Tt(r,x.uniforms.uColor.value)},[r,x]),s.useEffect(()=>{x.uniforms.uWaveWidth.value=o,x.uniforms.uSize.value=e},[x,o,e]),s.useEffect(()=>()=>{x.dispose()},[x]),s.useEffect(()=>()=>{c?.dispose()},[c]);const f=e*Math.SQRT2*2+o*2;return Pe((u,h)=>{a.current+=h,x.uniforms.uRadius.value=a.current*n*10%f}),i.jsxs("points",{children:[i.jsx("bufferGeometry",{children:i.jsx("bufferAttribute",{attach:"attributes-position",count:l,array:d,itemSize:3,args:[d,3,!1]})}),i.jsx("primitive",{object:x,attach:"material"})]})}const Lt=140,Jn=-.02,Ve=10,we=.15,Qn=1e-4,dt=1e-4,eo=.01,to=.02,no=1e-4,jt=.5,oo=.95,ro=.2,ao=.6,so=.9,io=.04,co=[.7,.8,.8],lo=.1,_e=.06,uo=[.55,.75,.75],fo=.1,At=.05,mo=[.01,.01,.01],po=[.03,.03,.04],ho=[.008,.008,.008],go=[.5,.5,1],xo=[.5,.5,.5];function Ce(e){return`vec3(${e.join(", ")})`}const vo=`
  varying vec3 vWorldPosition;

  void main() {
    vec4 worldPosition = modelMatrix * vec4(position, 1.0);
    vWorldPosition = worldPosition.xyz;
    gl_Position = projectionMatrix * viewMatrix * worldPosition;
  }
`,yo=`
  varying vec3 vWorldPosition;

  uniform vec2 uCameraXZ;
  uniform float uTime;


      float gridAxisLine(float coord, float cellSize, float lineWidth) {
    float distanceToLine = abs(fract(coord / cellSize - 0.5) - 0.5) * cellSize;
    float aa = max(fwidth(coord) * 1.5, 0.0005);
    return 1.0 - smoothstep(lineWidth, lineWidth + aa, distanceToLine);
  }

  float gridLine(vec2 worldXZ, float cellSize, float lineWidth) {
    float lineX = gridAxisLine(worldXZ.x, cellSize, lineWidth);
    float lineZ = gridAxisLine(worldXZ.y, cellSize, lineWidth);
    return max(lineX, lineZ);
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

  float fbm(vec2 p) {
    float value = 0.0;
    float amplitude = 0.5;

    for (int i = 0; i < 4; i++) {
      value += amplitude * valueNoise(p);
      p = p * 2.03 + vec2(17.13, 9.27);
      amplitude *= 0.5;
    }

    return value;
  }

  float distressedGroundMask(vec2 worldXZ) {
    float broadWear = fbm(worldXZ * ${jt} + vec2(12.4, 5.7));
    float midWear = fbm(worldXZ * ${jt*2.8} + vec2(41.2, 19.6));
    float grain = valueNoise(worldXZ * ${oo} + vec2(3.3, 71.8));
    float wear = broadWear * 0.66 + midWear * 0.25 + grain * 0.09;
    float mask = smoothstep(${ro}, ${ao}, wear);
    return mix(${io}, 1.0, mix(1.0, mask, ${so}));
  }

  float isolatedLineMask(float lineId, float seed, float chance) {
    float selfMask = step(1.0 - chance, hash11(lineId + seed));
    float prevMask = step(1.0 - chance, hash11(lineId - 1.0 + seed));
    float nextMask = step(1.0 - chance, hash11(lineId + 1.0 + seed));
    return selfMask * (1.0 - max(prevMask, nextMask));
  }

  float isolatedLineMaskWithBlockers(
    float lineId,
    float seed,
    float chance,
    float blockerPrev,
    float blockerSelf,
    float blockerNext
  ) {
    float selfMask = step(1.0 - chance, hash11(lineId + seed));
    float prevMask = step(1.0 - chance, hash11(lineId - 1.0 + seed));
    float nextMask = step(1.0 - chance, hash11(lineId + 1.0 + seed));
    float localIsolation = selfMask * (1.0 - max(prevMask, nextMask));
    float blocked = max(blockerSelf, max(blockerPrev, blockerNext));
    return localIsolation * (1.0 - blocked);
  }

  float crossMask(vec2 local, float extent, float thickness) {
    float horizontal = 1.0 - smoothstep(thickness, thickness + 0.012, abs(local.y));
    horizontal *= 1.0 - smoothstep(extent, extent + 0.04, abs(local.x));

    float vertical = 1.0 - smoothstep(thickness, thickness + 0.012, abs(local.x));
    vertical *= 1.0 - smoothstep(extent, extent + 0.04, abs(local.y));

    return max(horizontal, vertical);
  }

  void main() {
    vec2 worldXZ = vWorldPosition.xz;
    float distanceToCamera = distance(worldXZ, uCameraXZ);
    // 16m 以外 fade 为 0，直接早退跳过高开销的网格与多层 fbm 噪声计算
    if (distanceToCamera >= 16.0) discard;
    float majorGridSize = ${we*6};

    float fineGrid = gridLine(worldXZ, ${we}, ${Qn});
    float majorGrid = gridLine(worldXZ, majorGridSize, ${dt});

    float majorLineX = gridAxisLine(worldXZ.x, majorGridSize, ${dt});
    float majorLineZ = gridAxisLine(worldXZ.y, majorGridSize, ${dt});
    float majorLineIdX = floor(worldXZ.x / majorGridSize);
    float majorLineIdZ = floor(worldXZ.y / majorGridSize);
    float brightLineMaskX = isolatedLineMask(majorLineIdX, 17.0, ${_e});
    float brightLineMaskZ = isolatedLineMask(majorLineIdZ, 53.0, ${_e});
    float brightMajorGrid = max(
      majorLineX * brightLineMaskX,
      majorLineZ * brightLineMaskZ
    );
    float brightLineMaskXPrev = isolatedLineMask(majorLineIdX - 1.0, 17.0, ${_e});
    float brightLineMaskXNext = isolatedLineMask(majorLineIdX + 1.0, 17.0, ${_e});
    float brightLineMaskZPrev = isolatedLineMask(majorLineIdZ - 1.0, 53.0, ${_e});
    float brightLineMaskZNext = isolatedLineMask(majorLineIdZ + 1.0, 53.0, ${_e});
    float brightLineMaskX2 = isolatedLineMaskWithBlockers(
      majorLineIdX,
      117.0,
      ${At},
      brightLineMaskXPrev,
      brightLineMaskX,
      brightLineMaskXNext
    );
    float brightLineMaskZ2 = isolatedLineMaskWithBlockers(
      majorLineIdZ,
      153.0,
      ${At},
      brightLineMaskZPrev,
      brightLineMaskZ,
      brightLineMaskZNext
    );
    float brightMajorGrid2 = max(
      majorLineX * brightLineMaskX2,
      majorLineZ * brightLineMaskZ2
    );

    vec2 dotCell = fract(worldXZ / ${we*12}) - 0.5;
    float dotDistance = length(dotCell);
    float pulse = 0.78 + 0.22 * sin(uTime * 1.35 + floor(worldXZ.x / ${we*12}) * 0.7 + floor(worldXZ.y / ${we*12}) * 1.1);
    float glowDot = smoothstep(${eo}, 0.0, dotDistance) * pulse;

    vec2 crossCell = mod(worldXZ + ${we*9}, ${we*18}) - ${we*9};
    float cross = crossMask(crossCell, ${to}, ${no});

    vec3 baseColor = ${Ce(mo)};
    vec3 fineColor = ${Ce(po)} * fineGrid;
    vec3 majorColor = ${Ce(ho)} * majorGrid * 1.6;
    vec3 brightMajorColor =
      ${Ce(co)} *
      brightMajorGrid *
      ${lo};
    vec3 brightMajorColor2 =
      ${Ce(uo)} *
      brightMajorGrid2 *
      ${fo};
    vec3 dotColor = ${Ce(go)} * glowDot;
    vec3 crossColor = ${Ce(xo)} * cross;

    float centerGlow = smoothstep(4.0, 0.0, distanceToCamera) * 0.14;
    vec3 color = baseColor + fineColor + majorColor + brightMajorColor + brightMajorColor2 + dotColor + crossColor + vec3(centerGlow * 0.12, centerGlow * 0.22, centerGlow * 0.3);

    float fade = 1.0 - smoothstep(4.0, 16.0, distanceToCamera);
    float alpha = clamp((fineGrid * 0.22) + (majorGrid * 0.45) + (brightMajorGrid * 0.45) + (brightMajorGrid2 * 0.28) + (glowDot * 0.65) + (cross * 0.3) + 0.08, 0.0, 1.0);
    float distressMask = distressedGroundMask(worldXZ);
    alpha *= distressMask;
    alpha *= fade;
    color *= 0.45 + distressMask * 0.55;

    gl_FragColor = vec4(color, alpha);
  }
`;function wo(){const e=s.useRef(null),{camera:t}=Ge(),n=s.useMemo(()=>new Ue({uniforms:{uCameraXZ:{value:new Je},uTime:{value:0}},vertexShader:vo,fragmentShader:yo,transparent:!0,depthWrite:!1,side:qt}),[]);return s.useEffect(()=>()=>{n.dispose()},[n]),Pe(o=>{if(!e.current)return;const r=Math.round(o.camera.position.x/Ve)*Ve,a=Math.round(o.camera.position.z/Ve)*Ve;e.current.position.set(r,Jn,a),n.uniforms.uCameraXZ.value.set(t.position.x,t.position.z),n.uniforms.uTime.value=o.clock.elapsedTime}),i.jsxs("mesh",{ref:e,rotation:[-Math.PI/2,0,0],renderOrder:-2,children:[i.jsx("planeGeometry",{args:[Lt,Lt,1,1]}),i.jsx("primitive",{object:n,attach:"material"})]})}class bo extends Ue{constructor(){super({transparent:!0,depthWrite:!1,vertexShader:`
        varying vec2 vUv;
        varying vec3 vWorldPosition;

        void main() {
          vUv = uv;
          vWorldPosition = (modelMatrix * instanceMatrix * vec4(position, 1.0)).xyz;
          gl_Position = projectionMatrix * modelViewMatrix * instanceMatrix * vec4(position, 1.0);
        }
      `,fragmentShader:`
        varying vec2 vUv;
        varying vec3 vWorldPosition;

        uniform sampler2D uMap;
        // --- 关键点 2: 定义接收透明度的变量 ---
        uniform float uOpacity;

        void main() {
            vec4 mapColor = texture2D(uMap, vUv);
            gl_FragColor = mapColor;

            float mask = vWorldPosition.y;
            mask = clamp(mask / 3.0, 0.0, 1.0); // Ensure mask is between 0 and 1
            mask = smoothstep(0.1, 1.0, mask); // Smooth transition

            float cameraFacingZ = dot(normalize(cameraPosition), vec3(0.0, 0.0, 1.0));
            cameraFacingZ = clamp(cameraFacingZ, 0.0, 1.0); // Ensure value is between 0 and 1

            

          
            // --- 关键点 3: 应用外部透明度 ---
            // 注意：你原来的 0.05 太低了，可能导致看不见，我建议调高或者由外部控制
            gl_FragColor.a *= mask * uOpacity * cameraFacingZ;
        }
      `,uniforms:{uMap:{value:null},uOpacity:{value:0}}})}set map(t){this.uniforms.uMap.value=t,this.needsUpdate=!0}set cloudOpacity(t){this.uniforms&&this.uniforms.uOpacity&&(this.uniforms.uOpacity.value=t)}}function So({modelPath:e,speedRef:t,color:n,scale:o=.5,position:r=[.1,-.68,0],intensity:a=.4,glowWidth:c=.2,doubleSided:d=!0}){const{scene:l}=Vt(e),x=s.useMemo(()=>{const m=l.clone(!0);return m.visible=!1,m},[l]),p=s.useRef([]),f=s.useRef(0),u=s.useRef(0),h=s.useRef(new Ie);return Array.isArray(n)?h.current.setRGB(...n):h.current.copy(n),s.useEffect(()=>{const m=[];return f.current=0,u.current=0,x.visible=!1,x.traverse(w=>{if(!(w instanceof bt))return;const y=new Ue({uniforms:{uTime:{value:0},uTravel:{value:0},uVisibility:{value:0},uOffset:{value:m.length*.61803398875%1},uIntensity:{value:a},uGlowWidth:{value:c},uColor:{value:h.current.clone()}},vertexShader:`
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
        `,transparent:!0,blending:wt,side:d?qt:Pn,depthWrite:!1});w.material=y,m.push(y)}),p.current=m,()=>{m.forEach(w=>w.dispose()),p.current=[]}},[x,a,c,d]),Pe((m,w)=>{const y=t.current,S=be.smoothstep(Math.abs(y),.04,.16);if(u.current=be.damp(u.current,S,8,w),x.visible=u.current>.001,Math.abs(y)>.04&&(f.current+=w*.9*Math.sign(y)),!!x.visible)for(const C of p.current)C.uniforms.uTime.value=m.clock.elapsedTime,C.uniforms.uTravel.value=f.current,C.uniforms.uVisibility.value=u.current,C.uniforms.uColor.value.copy(h.current)}),i.jsx("primitive",{object:x,scale:o,position:r})}function Mo(e){const t=e.clone(!0),n=new Map,o=r=>{let a=n.get(r);return a||(a=r.clone(),n.set(r,a)),a};return t.traverse(r=>{r instanceof bt&&(r.material=Array.isArray(r.material)?r.material.map(o):o(r.material))}),t}function Co(e){const t=new Set,n=o=>{if(o)for(const r of Array.isArray(o)?o:[o])t.add(r)};e.traverse(o=>{o instanceof bt&&(n(o.material),n(o.userData.yuanshiMaterial))}),t.forEach(o=>o.dispose())}const gt=[{node:"zuoqianmen",key:"left"},{node:"youqianmen",key:"right"},{node:"zuohoumen",key:"rearLeft"},{node:"youhoumen",key:"rearRight"},{node:"cheweiyi",key:"cheweiyi"}];function Ro(e){for(let t=e;t;t=t.parent){const n=gt.find(o=>t.name.startsWith(o.node));if(n)return n}return null}function Eo(e,t){e&&(t&&e.time===0&&e.reset(),e.enabled=!0,e.paused=!1,e.setEffectiveTimeScale(t?1:-2),e.play())}const ko=({currentModel:e="xiaomi su7-action3",keyPressed:t,setIsLoading:n,setLoadingProgress:o,setWheelSpeed:r,setChetoufangxiang:a})=>{const c=s.useRef(0),d=s.useRef(null),l=s.useRef(0);s.useRef(null);const x=s.useRef(new $),p=s.useRef(new $(0,1,0)),f=s.useRef(new $),u=s.useRef(new $),h=s.useRef(new $),m=()=>t??ee.getState().keys,w=v=>{v!==l.current&&(l.current=v,ae.wheelSpeed=v,r?.(v))};s.useEffect(()=>(ae.wheelSpeed=0,ae.chetoufangxiang.set(1,0,0),()=>{ae.wheelSpeed=0}),[e]);const{raycaster:y,camera:S}=Ge(),[C,P]=s.useState(!0),I=De(e),H=I.modelPath,{scene:T,animations:M}=Vt(H),L=s.useMemo(()=>Mo(T),[T]);s.useEffect(()=>()=>Co(L),[L]);const F=ve(v=>Jt(I.id,v.paintByVehicle[I.id])),Z=s.useRef(F);Z.current=F;const V=s.useCallback(v=>{_.current.length===0||!v||requestAnimationFrame(()=>{_.current.forEach(g=>{g.setColors(v.color,v.perl,v.flake)})})},[]),K=I.flow,N=s.useMemo(()=>{const v=F;if(!v)return K.color;const g=new Ie(v.flake);return[g.r,g.g,g.b]},[F,K.color]),oe=.008,J=.79,Q=.95,se=.01,ie=I.wheelRadius,b=I.wheelbase,k=.52,E=s.useRef(0),z=s.useRef(0),G=.0045,X=.039,de=-.03,ge=.0015,ce=.04,W=s.useRef(null),q=s.useRef(null),fe=s.useRef(null),rt=s.useRef(null),me=s.useRef(null),te=s.useRef(null),le=s.useRef(null),[at,He]=s.useState({}),xe=s.useRef({}),Oe=at.cheweiyi??!1,{setTip:re}=ve();s.useEffect(()=>()=>re({visible:!1}),[re]);const ye=s.useRef(null),Se=s.useRef({}),Me={zuoqianlun:s.useRef(null),youqianlun:s.useRef(null),zuohoulun:s.useRef(null),youhoulun:s.useRef(null)},_=s.useRef([]),A=s.useRef(null),B=s.useRef(null),ke=s.useRef(null);s.useRef(null),s.useEffect(()=>{const v=new In(L);ye.current=v,Se.current={},xe.current={},He({}),re({visible:!1});for(const g of gt){const R=M.find(ue=>ue.name===`${g.node}动作`);if(!R)continue;const j=v.clipAction(R);j.setLoop(Dn,1),j.clampWhenFinished=!0,Se.current[g.key]=j}return()=>{v.stopAllAction(),v.uncacheRoot(L),Se.current={},ye.current=null}},[L,M,re]),s.useEffect(()=>{if(!W.current)return;_.current=[];const v=new Map;W.current&&W.current.traverse(g=>{g.userData.yuanshiMaterial&&(g.material=g.userData.yuanshiMaterial,delete g.userData.yuanshiMaterial)}),W.current.traverse(g=>{g.isMesh&&(g.castShadow=!0),g.name in Me&&(Me[g.name].current=g),g.name==="zuoqianlunParent"&&(te.current=g),g.name==="youqianlunParent"&&(le.current=g),g.name==="carbodyParent"&&(fe.current=g),g.name==="car_center_point"&&(rt.current=g),g.name==="cheyuandian"&&(me.current=g);let R;Array.isArray(g.material)?R=g.material.map((j,ue)=>({material:j,materialIndex:ue})).filter(({material:j})=>j!=null):R=g.material?[{material:g.material,materialIndex:0}]:[],R.forEach(({material:j,materialIndex:ue})=>{if(j.name==="Car_body"){g.userData.yuanshiMaterial||(g.userData.yuanshiMaterial=Array.isArray(g.material)?[...g.material]:g.material.clone());const ze=`${j.aoMap?.uuid??""}_${j.normalMap?.uuid??""}`;let pe=v.get(ze);pe||(pe=new Yn(j,{enableMicroDetail:!0}),v.set(ze,pe),_.current.push(pe)),Array.isArray(g.material)?g.material[ue]=pe:g.material=pe}j.name==="Car_window"&&(A.current=j),j.name==="Car_backlight"&&(B.current=j),j.name==="dadeng"&&(ke.current=j)})}),V(Z.current)},[V,e]);const[Mt,pn]=s.useState(!1);s.useEffect(()=>{Mt||(pn(!0),n(!0),o(0));let v,g=0;const R=()=>{g+=Math.random()*15,g>=100?(g=100,o(100),setTimeout(()=>{n(!1)},500),clearInterval(v)):o(Math.round(g))};if(L)v=setInterval(R,50);else{const j=setInterval(()=>{L&&(clearInterval(j),v=setInterval(R,100))},100)}return()=>{v&&clearInterval(v)}},[H,L,n,o,Mt]),s.useEffect(()=>{V(F)},[V,F]);const $e=s.useCallback((v,g)=>{B.current&&(v?(B.current.color.set(1,0,0),B.current.emissive.set(1,0,0),B.current.emissiveIntensity=50):(B.current.color.set(1,1,1),B.current.emissive.set(1,1,1),B.current.emissiveIntensity=0)),ke.current&&(ke.current.emissiveIntensity=g?100:0)},[]);s.useEffect(()=>{if(t){$e(t.s,t.w);return}const{s:v,w:g}=ee.getState().keys;return $e(v,g),ee.subscribe((R,j)=>{(R.keys.s!==j.keys.s||R.keys.w!==j.keys.w)&&$e(R.keys.s,R.keys.w)})},[$e,t]);const Fe=s.useCallback((v,g)=>{const R=Se.current[v];R&&(Eo(R,g),xe.current={...xe.current,[v]:g},He(xe.current),re({visible:!1}))},[re]),Ye=s.useCallback(v=>{if(!C||!W.current||!S)return null;const g=v.currentTarget.getBoundingClientRect(),R=new Je((v.clientX-g.left)/g.width*2-1,-((v.clientY-g.top)/g.height)*2+1);y.setFromCamera(R,S);const j=y.intersectObject(W.current,!0)[0],ue=j?Ro(j.object):null;return ue&&Se.current[ue.key]?ue:null},[C,S,y]),st=s.useCallback(v=>{const g=Ye(v);g&&Fe(g.key,!xe.current[g.key])},[Ye,Fe]),it=s.useCallback(v=>{const g=Ye(v);if(!g){re({visible:!1});return}const R=xe.current[g.key],j=g.key==="cheweiyi"?"weiyi":"door";re({visible:!0,type:`${j}${R?"Close":"Open"}`,position:{x:v.clientX+15,y:v.clientY+15}})},[Ye,re]);s.useEffect(()=>{const v=document.querySelector("canvas");if(!v)return;const g=()=>re({visible:!1});return v.addEventListener("click",st),v.addEventListener("mousemove",it),v.addEventListener("mouseleave",g),()=>{v.removeEventListener("click",st),v.removeEventListener("mousemove",it),v.removeEventListener("mouseleave",g)}},[st,it,re]);function hn(v){const g=l.current;if(Math.abs(g)>.01)for(const R of gt)R.key!=="cheweiyi"&&xe.current[R.key]&&Fe(R.key,!1);g>.35&&!Oe&&Fe("cheweiyi",!0),g<.35&&Oe&&!v.w&&Fe("cheweiyi",!1)}function gn(v){if(!fe.current)return;let g=E.current;const R=Math.abs(l.current)>=J-.01;v.w&&!R?g=Math.min(g+G,X):v.s&&!R?g=Math.max(g-G,de):g>0?(g*=.98,g<.001&&(g=0)):g<0&&(g*=.98,g>-.001&&(g=0)),E.current=g,fe.current.rotation.z=g}function xn(v){if(!fe.current||Math.abs(l.current)<.015)return;let g=z.current;v.a?g=Math.min(g+ge,ce):v.d?g=Math.max(g-ge,-ce):Math.abs(g)>0&&(g*=.98,Math.abs(g)<.001&&(g=0)),z.current=g,fe.current.rotation.x=g}const vn=v=>x.current.set(Math.cos(v),0,-Math.sin(v)).normalize();return Pe((v,g)=>{if(!W.current||!q.current||!te.current||!le.current||!fe.current)return;ye.current&&ye.current.update(g/2);const R=m();if(R.w&&!R.s){const D=Math.min(l.current+oe,J);w(D)}else if(R.s&&!R.w){const D=Math.max(l.current-oe,-J);w(D)}else if(R.s&&R.w){const D=l.current*.9,Ne=Math.abs(D)<.01?0:D;w(Ne)}else if(l.current!==0){const D=l.current*Q,Ne=Math.abs(D)<.01?0:D;w(Ne)}if(l.current!==0&&Object.values(Me).forEach(D=>{D.current&&(D.current.rotation.z-=l.current)}),R.a&&(te.current.rotation.y+=se,te.current.rotation.y=Math.min(te.current.rotation.y,k),le.current.rotation.y+=se,le.current.rotation.y=Math.min(le.current.rotation.y,k)),R.d&&(te.current.rotation.y-=se,te.current.rotation.y=Math.max(te.current.rotation.y,-k),le.current.rotation.y-=se,le.current.rotation.y=Math.max(le.current.rotation.y,-k)),!R.a&&!R.d||R.a&&R.d){te.current.rotation.y*=.9,le.current.rotation.y*=.9;const D=z.current*.95;z.current=Math.abs(D)<.002?0:D,fe.current.rotation.x=z.current}Math.abs(te.current.rotation.y)<.001&&(te.current.rotation.y=0,le.current.rotation.y=0);const j=Math.abs(l.current)<.01,ue=.8;if(j?c.current=be.lerp(c.current,.1,g*ue):c.current=be.lerp(c.current,0,g*ue*3),d.current&&(d.current.visible=c.current>.01,d.current.traverse(D=>{D.isMesh&&D.material&&D.material.uniforms&&D.material.uniforms.uOpacity&&(D.material.uniforms.uOpacity.value=c.current)})),Math.abs(l.current)<.01)return;let ze;const pe=te.current.rotation.y,Ct=Math.sign(pe),Ze=vn(q.current.rotation.y);if(ae.chetoufangxiang.copy(Ze),a&&a(Ze.clone()),Math.abs(pe)<.01){const D=l.current*ie;q.current.position.addScaledVector(Ze,D)}else{const Ne=Ct*l.current*ie;ze=b/Math.tan(Math.abs(pe));const Rt=Ne/ze,yn=f.current.copy(Ze).cross(p.current).multiplyScalar(Ct||1).normalize(),Et=u.current.copy(q.current.position).addScaledVector(yn,ze),kt=h.current.copy(q.current.position).sub(Et);kt.applyAxisAngle(p.current,-Rt),q.current.position.copy(Et).add(kt),q.current.rotation.y+=Rt}hn(R),gn(R),xn(R)}),i.jsxs(i.Fragment,{children:[i.jsx(wo,{}),i.jsxs("group",{ref:q,children:[i.jsx(Zn,{width:3.1,height:3.6,opacity:.8}),i.jsx(qn,{color:N}),i.jsx(So,{modelPath:K.path,scale:K.scale,position:K.position,intensity:K.intensity,glowWidth:K.glowWidth,doubleSided:K.doubleSided,speedRef:l,color:N}),i.jsx("group",{ref:d,children:i.jsx(Mn,{material:bo,texture:"./image/cloud.png",children:i.jsx(Cn,{seed:42,position:[0,0,-7],speed:.1,segments:20,volume:6,bounds:[20,.5,1]})})}),i.jsx("primitive",{object:L,ref:W})]})]})},zo=.79,_o=1.2,Pt=.12;function To({wheelSpeed:e,wheelSpeedRef:t,currentModel:n,chetoufangxiang:o}){const r=Ge(T=>T.controls),a=Ge(T=>T.scene),c=Ge(T=>T.camera),d=s.useRef(null),l=s.useRef(new $),x=s.useRef(new $),p=s.useRef(!0),f=s.useRef(!1),u=s.useRef(!1),h=s.useRef(!1),m=s.useRef(new $),w=s.useRef(new $),y=s.useRef(new $),S=s.useRef(new $),C=s.useRef(new $),P=s.useRef(new On);s.useEffect(()=>{if(!r||!a)return;const T=a.getObjectByName("car_center_point");if(!T)return;d.current=T;const M=ht[0].offset,L=T.getWorldPosition(m.current);r.setLookAt(M.x,M.y,M.z,L.x,L.y,L.z,!0),l.current.copy(M),x.current.copy(M),h.current=!0},[a,r]);const I=ve(T=>T.currentCamera),H=(T,M)=>{const L=Math.atan2(-M.z,M.x);return P.current.makeRotationY(L),T.clone().applyMatrix4(P.current)};return s.useEffect(()=>{const T=o??ae.chetoufangxiang;if(!r||!T)return;const M=a.getObjectByName("xiangjimubiao")??a.getObjectByName("car_center_point");if(!M)return;d.current=M;const L=ht[I];if(!L)return;const F=H(L.offset,T),Z=M.getWorldPosition(m.current),V=C.current.copy(Z).add(F);r.setLookAt(V.x,V.y,V.z,Z.x,Z.y,Z.z,!1),l.current.copy(F),x.current.copy(F)},[r,n,I,o,a]),s.useEffect(()=>{if(d.current=a.getObjectByName("car_center_point"),h.current=!1,d.current&&r&&!h.current){const T=d.current.getWorldPosition(m.current),M=C.current.copy(T).add(l.current);r.setLookAt(M.x,M.y,M.z,T.x,T.y,T.z,!0),h.current=!0}},[r,a,n]),s.useEffect(()=>{c instanceof Fn&&c.fov!==35&&(c.fov=35,c.updateProjectionMatrix())},[c]),Pe(T=>{if(!d.current||!r||!c)return;const M=d.current.getWorldPosition(m.current),L=e??t?.current??ae.wheelSpeed,F=p.current,Z=Math.abs(L)===0;if(p.current=Z,Z&&!F){const Q=c.getWorldPosition(w.current);x.current.copy(Q).sub(M),f.current=!1,u.current=!0,r.enabled=!1;return}if(Z){if(u.current){x.current.lerp(l.current,Pt);const se=C.current.copy(M).add(x.current);r.setLookAt(se.x,se.y,se.z,M.x,M.y,M.z,!0),x.current.distanceTo(l.current)<.01&&(x.current.copy(l.current),u.current=!1,r.enabled=!0);return}const Q=c.getWorldPosition(w.current);l.current.copy(Q).sub(M),x.current.copy(l.current);return}u.current=!1,f.current||(r.enabled=!1,f.current=!0);const V=be.clamp(Math.abs(L)/zo,0,1),K=be.lerp(1,_o,V),N=y.current.copy(l.current).multiplyScalar(K);x.current.lerp(N,Pt);const oe=S.current.set(0,0,0),J=C.current.copy(M).add(x.current).add(oe);r.setLookAt(J.x,J.y,J.z,M.x,M.y,M.z,!0)}),i.jsx(Rn,{makeDefault:!0,minPolarAngle:be.degToRad(1),maxPolarAngle:be.degToRad(90),maxDistance:13,minDistance:.5,smoothTime:0})}function Lo(){return i.jsxs(i.Fragment,{children:[i.jsx(En,{files:"./image/zwartkops_straight_afternoon_1k.hdr",background:!1,backgroundIntensity:0,environmentIntensity:.25,resolution:512,frames:1,children:i.jsxs("group",{children:[i.jsx(We,{form:"rect",color:"white",intensity:20,onUpdate:e=>e.lookAt(0,0,0),position:[0,10,0],scale:[20,5,1]}),i.jsx(We,{form:"rect",color:"white",intensity:40,onUpdate:e=>e.lookAt(0,0,0),position:[0,0,-2],scale:[4,2,1]}),i.jsx(We,{form:"rect",color:"white",intensity:20,onUpdate:e=>e.lookAt(0,0,0),position:[0,-10,0],scale:[20,7,1]}),i.jsx(We,{form:"ring",color:"white",intensity:20,onUpdate:e=>e.lookAt(0,0,0),position:[-10,2,5],scale:[10,10,1]}),i.jsx(We,{form:"ring",color:"white",intensity:20,onUpdate:e=>e.lookAt(0,0,0),position:[10,2,5],scale:[-5,5,1]})]})}),i.jsx("ambientLight",{intensity:.1}),i.jsx("directionalLight",{castShadow:!0,position:[0,10,0],intensity:4,"shadow-radius":1,"shadow-mapSize-width":2048,"shadow-mapSize-height":2048,"shadow-camera-near":.5,"shadow-camera-far":80,"shadow-camera-left":-30,"shadow-camera-right":30,"shadow-camera-top":30,"shadow-camera-bottom":-30,"shadow-bias":-2e-4})]})}const jo="linear-gradient(90deg, #F59D3C 0%, #FFD5A8 25%, #F59D3C 51.44%, #EE4034 71.15%, #F59D3C 100%)";function Ao({style:e,isGameMode:t=!1}){return i.jsxs("div",{className:"app-logo",style:{position:"fixed",left:36,top:26,zIndex:999,display:"flex",alignItems:"center",gap:24,pointerEvents:"none",...e},children:[i.jsx("img",{src:t?"./image/diyutingchechanglogo.png":"./image/xiaomi 1.png",alt:t?"炼狱停车场 logo":"小米汽车 logo",style:{width:32,height:32,objectFit:"contain",display:"block",flexShrink:0}}),i.jsx("span",{style:{fontSize:20,fontWeight:600,lineHeight:1,letterSpacing:"0.04em",whiteSpace:"nowrap",...t?{display:"inline-block",backgroundImage:jo,WebkitBackgroundClip:"text",backgroundClip:"text",WebkitTextFillColor:"transparent",color:"transparent",filter:"drop-shadow(0 1px 1px rgba(0, 0, 0, 0.35))"}:{color:"#ffffff",textShadow:"0 1px 2px rgba(0,0,0,0.15)"}},children:t?"炼狱停车场":"小米汽车"})]})}function Po({keyPressed:e,onKeyChange:t,style:n}){const o=ee(p=>p.keys),r=ee(p=>p.setKey),a=ee(p=>p.resetKeys),c=e??o,d=t??r;s.useEffect(()=>{const p=h=>{if(h.repeat)return;const m=h.key.toLowerCase();(m==="w"||m==="a"||m==="s"||m==="d")&&d(m,!0)},f=h=>{const m=h.key.toLowerCase();(m==="w"||m==="a"||m==="s"||m==="d")&&d(m,!1)},u=()=>{t||a()};return window.addEventListener("keydown",p),window.addEventListener("keyup",f),window.addEventListener("blur",u),()=>{window.removeEventListener("keydown",p),window.removeEventListener("keyup",f),window.removeEventListener("blur",u)}},[d,t,a]);const l=p=>d(p,!0),x=p=>d(p,!1);return i.jsxs("ul",{id:"Control_f",style:n,children:[i.jsx("li",{className:"Control_s",children:i.jsx("button",{className:`Direction_Control ${c.w?"button-active":""}`,id:"W_Control",onMouseDown:()=>l("w"),onMouseUp:()=>x("w"),onMouseLeave:()=>x("w"),children:"W"})}),i.jsxs("li",{className:"Control_s",children:[i.jsx("button",{className:`Direction_Control ${c.a?"button-active":""}`,id:"A_Control",onMouseDown:()=>l("a"),onMouseUp:()=>x("a"),onMouseLeave:()=>x("a"),children:"A"}),i.jsx("button",{className:`Direction_Control ${c.s?"button-active":""}`,id:"S_Control",onMouseDown:()=>l("s"),onMouseUp:()=>x("s"),onMouseLeave:()=>x("s"),children:"S"}),i.jsx("button",{className:`Direction_Control ${c.d?"button-active":""}`,id:"D_Control",onMouseDown:()=>l("d"),onMouseUp:()=>x("d"),onMouseLeave:()=>x("d"),children:"D"})]})]})}function Io({keyPressed:e,onKeyChange:t,enableSpaceJump:n=!1,style:o}){const r=ee(u=>u.keys),a=ee(u=>u.setKey),c=ee(u=>u.resetKeys),d=e??r,l=t??a;s.useEffect(()=>{const u=w=>{if(w.repeat)return;const y=w.key.toLowerCase(),S=y===" "?"space":y;(S==="w"||S==="a"||S==="s"||S==="d")&&l(S,!0),n&&S==="space"&&l("space",!0)},h=w=>{const y=w.key.toLowerCase(),S=y===" "?"space":y;(S==="w"||S==="a"||S==="s"||S==="d")&&l(S,!1),n&&S==="space"&&l("space",!1)},m=()=>{t||c()};return window.addEventListener("keydown",u),window.addEventListener("keyup",h),window.addEventListener("blur",m),()=>{window.removeEventListener("keydown",u),window.removeEventListener("keyup",h),window.removeEventListener("blur",m)}},[l,t,c,n]);const x=u=>l(u,!0),p=u=>l(u,!1),f=(u,h={})=>{const m=d[u];return i.jsxs("div",{className:`game-key-wrapper ${m?"active":""}`,onMouseDown:()=>x(u),onMouseUp:()=>p(u),onMouseLeave:()=>p(u),style:h,children:[i.jsx("div",{className:"layer-glow"}),i.jsx("div",{className:"layer-border"}),i.jsx("div",{className:"layer-inner-shadow"}),i.jsx("div",{className:"layer-body",children:i.jsx("span",{className:"key-text",children:u.toUpperCase()})})]})};return i.jsx("ul",{id:"Control_f_game",style:o,children:i.jsxs("li",{className:"Control_s_game controls-row",children:[i.jsxs("div",{className:"wasd-stack",children:[i.jsx("div",{className:"wasd-row w-row",children:f("w")}),i.jsxs("div",{className:"wasd-row asd-row",children:[f("a"),f("s"),f("d")]})]}),n&&i.jsxs("div",{className:`game-key-wrapper ${d.space?"active":""}`,onMouseDown:()=>x("space"),onMouseUp:()=>p("space"),onMouseLeave:()=>p("space"),style:{marginLeft:"12px",minWidth:120,width:120},children:[i.jsx("div",{className:"layer-glow"}),i.jsx("div",{className:"layer-border"}),i.jsx("div",{className:"layer-inner-shadow"}),i.jsx("div",{className:"layer-body",children:i.jsx("span",{className:"key-text",children:"SPACE"})})]})]})})}const Xe={"xiaomi su7-action3":{image:"/image/su7_select_normal.png",hoverImage:"/image/su7_select_hover.png",subtitle:"优雅与驾趣"},su7U2:{image:"/image/su7U_select_normal.png",hoverImage:"/image/su7U_select_hover.png",subtitle:"极致性能"},"xiaomi-yu7":{image:"/image/yu7_select.png",subtitle:"从容探索"}},Do="/image/MI.svg";function Oo({currentModel:e,setCurrentModel:t}){const[n,o]=s.useState(!1),r=s.useRef(null),a=s.useRef(null),c=s.useId();s.useEffect(()=>{if(!n)return;const l=p=>{r.current?.contains(p.target)||o(!1)},x=p=>{p.key==="Escape"&&(o(!1),a.current?.focus())};return document.addEventListener("pointerdown",l),document.addEventListener("keydown",x),()=>{document.removeEventListener("pointerdown",l),document.removeEventListener("keydown",x)}},[n]);const d=l=>{[" ","w","a","s","d"].includes(l.key.toLowerCase())&&l.stopPropagation()};return i.jsxs("div",{ref:r,className:`model-selector${n?" is-open":""}`,onKeyDown:d,onBlur:l=>{l.currentTarget.contains(l.relatedTarget)||o(!1)},children:[i.jsxs("button",{ref:a,type:"button",className:"model-selector__trigger","aria-expanded":n,"aria-controls":c,onClick:()=>o(l=>!l),children:[i.jsx("img",{src:Do,width:"18",height:"18",alt:"","aria-hidden":"true"}),i.jsx("span",{children:"其他车型"}),i.jsx("svg",{className:"model-selector__chevron",width:"14",height:"14",viewBox:"0 0 16 16",fill:"none",stroke:"currentColor",strokeWidth:"1.5","aria-hidden":"true",children:i.jsx("path",{d:"m4 6 4 4 4-4",strokeLinecap:"round",strokeLinejoin:"round"})})]}),n&&i.jsxs("section",{id:c,className:"model-selector__panel","aria-label":"选择其他车型",children:[i.jsx("header",{className:"model-selector__heading",children:i.jsxs("div",{children:[i.jsx("span",{className:"model-selector__eyebrow",children:"XIAOMI GARAGE"}),i.jsx("h2",{children:"探索其他车型"})]})}),i.jsx("ul",{className:"model-selector__grid",children:Qe.filter(l=>l.id!==e).map(l=>i.jsx("li",{children:i.jsxs("button",{type:"button",className:"model-selector__card","data-model":l.id,"aria-label":`选择${l.label}`,onClick:()=>{o(!1),a.current?.focus(),t?.(l.id)},children:[i.jsx("div",{className:"model-selector__image",children:i.jsx("img",{src:Xe[l.id].image,alt:l.label})}),i.jsxs("div",{className:"model-selector__details",children:[i.jsxs("div",{children:[i.jsx("strong",{children:l.label.replace("小米 ","")}),i.jsx("span",{children:Xe[l.id].subtitle})]}),i.jsx("span",{className:"model-selector__arrow","aria-hidden":"true",children:"↗"})]})]})},l.id))})]})]})}function Fo({progress:e,style:t}){const[n,o]=s.useState([]),[r,a]=s.useState(0),c=s.useRef(null),d=s.useRef(null),l=s.useRef(null);return s.useEffect(()=>((async()=>{try{const f=await(await fetch("./textures/sprite2.json")).json();o(Object.values(f.frames)),l.current=Date.now()}catch(p){console.error("加载雪碧图帧数据失败：",p)}})(),()=>{d.current&&cancelAnimationFrame(d.current)}),[]),s.useEffect(()=>{if(n.length===0)return;const x=()=>{const f=Date.now()-l.current,u=30,h=n.length,m=Math.floor(f/u)%h;a(m),d.current=requestAnimationFrame(x)};return d.current=requestAnimationFrame(x),()=>{d.current&&cancelAnimationFrame(d.current)}},[n]),s.useEffect(()=>{if(!c.current||n.length===0)return;const x=n[r].frame,p=n[r].spriteSourceSize,f=c.current;f.style.backgroundPosition=`-${x.x}px -${x.y}px`,f.style.width=`${x.w}px`,f.style.height=`${x.h}px`,f.style.left=`${p.x}px`,f.style.top=`${p.y}px`},[r,n]),i.jsxs("div",{id:"loading_bg",style:t,children:[i.jsx("div",{id:"loading_f",children:i.jsx("div",{id:"loading_png",ref:c,style:{width:680,height:250,backgroundImage:"url(./image/sprite2.png)",backgroundRepeat:"no-repeat",position:"relative"}})}),i.jsx("div",{id:"loading_progress",children:i.jsx("div",{className:"progress_bar",style:{width:`${Math.min(e||0,98)}%`}})})]})}const No=({wheelSpeed:e,wheelSpeedRef:t,maxWheelSpeed:n=.79,maxDisplaySpeed:o=120,style:r})=>{const a=s.useRef([]),c=s.useRef([]),d=s.useRef(!1),l=s.useRef(!1),x=s.useRef(0),p=s.useRef(-1),f=s.useRef(0),u=s.useRef(e);u.current=e;const h=s.useRef(null),m=s.useRef(null);return s.useEffect(()=>{let w=!1;return(async()=>{try{const[S,C]=await Promise.all([fetch("textures/speedanimation1.json"),fetch("textures/speedanimation2.json")]),P=await S.json(),I=await C.json();if(w)return;a.current=Object.values(P.frames),c.current=Object.values(I.frames),d.current=!0}catch(S){console.error("加载雪碧图数据失败:",S)}})(),()=>{w=!0}},[]),s.useEffect(()=>{const w=(C,P)=>{if(!C||!P)return;const{frame:I,spriteSourceSize:H}=P;C.style.backgroundPosition=`-${I.x}px -${I.y}px`,C.style.width=`${I.w}px`,C.style.height=`${I.h}px`,C.style.left=`${H.x}px`,C.style.top=`${H.y}px`};let y=0;const S=C=>{if(d.current){const P=a.current,I=c.current;if(P.length>0&&I.length>0){const H=u.current??t?.current??ae.wheelSpeed,T=Math.min(Math.abs(H)/n*o,o);if(T>=o&&!l.current?(l.current=!0,h.current&&(h.current.style.display="none"),m.current&&(m.current.style.display="block"),p.current=-1):T<o&&l.current&&(l.current=!1,h.current&&(h.current.style.display="block"),m.current&&(m.current.style.display="none")),l.current){if(C-f.current>=16.7){f.current=C;const M=(x.current+1)%I.length;x.current=M,w(m.current,I[M])}}else{const M=Math.min(Math.floor(T/o*P.length),P.length-1);M!==p.current&&(p.current=M,w(h.current,P[M]))}}}y=window.requestAnimationFrame(S)};return y=window.requestAnimationFrame(S),()=>window.cancelAnimationFrame(y)},[o,n,t]),i.jsxs("div",{id:"speedanimation",style:{position:"fixed",right:"8%",bottom:"-10px",width:"200px",height:"200px",zIndex:1003,...r},children:[i.jsx("div",{ref:h,id:"speedanimation1",style:{position:"absolute",background:"url(./image/speedanimation1.png) no-repeat",backgroundSize:"auto",display:"block"}}),i.jsx("div",{ref:m,id:"speedanimation2",style:{position:"absolute",background:"url(./image/speedanimation2.png) no-repeat",backgroundSize:"auto",display:"none"}})]})},Wo=({currentModel:e})=>{const[t,n]=s.useState(!1),o=s.useRef(e),r=s.useRef(null),a=De(e).transitionVideo;return s.useEffect(()=>{if(e===o.current)return;o.current=e;const c=r.current;if(!c)return;n(!0),c.currentTime=0;let d=!1;return c.play().catch(()=>{d||n(!1)}),()=>{d=!0,c.pause()}},[e]),i.jsx("div",{id:"guochang-video",className:"guochang-video",style:{display:t?"flex":"none"},children:i.jsx("video",{ref:r,className:"fullscreen-video",src:a,preload:"metadata",playsInline:!0,onEnded:()=>n(!1),onError:()=>n(!1)},a)})};var Qt={color:void 0,size:void 0,className:void 0,style:void 0,attr:void 0},It=Ee.createContext&&Ee.createContext(Qt),Bo=["attr","size","title"];function Go(e,t){if(e==null)return{};var n=Xo(e,t),o,r;if(Object.getOwnPropertySymbols){var a=Object.getOwnPropertySymbols(e);for(r=0;r<a.length;r++)o=a[r],!(t.indexOf(o)>=0)&&Object.prototype.propertyIsEnumerable.call(e,o)&&(n[o]=e[o])}return n}function Xo(e,t){if(e==null)return{};var n={};for(var o in e)if(Object.prototype.hasOwnProperty.call(e,o)){if(t.indexOf(o)>=0)continue;n[o]=e[o]}return n}function et(){return et=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var o in n)Object.prototype.hasOwnProperty.call(n,o)&&(e[o]=n[o])}return e},et.apply(this,arguments)}function Dt(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var o=Object.getOwnPropertySymbols(e);t&&(o=o.filter(function(r){return Object.getOwnPropertyDescriptor(e,r).enumerable})),n.push.apply(n,o)}return n}function tt(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?Dt(Object(n),!0).forEach(function(o){Uo(e,o,n[o])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):Dt(Object(n)).forEach(function(o){Object.defineProperty(e,o,Object.getOwnPropertyDescriptor(n,o))})}return e}function Uo(e,t,n){return t=Ho(t),t in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function Ho(e){var t=$o(e,"string");return typeof t=="symbol"?t:t+""}function $o(e,t){if(typeof e!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var o=n.call(e,t);if(typeof o!="object")return o;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}function en(e){return e&&e.map((t,n)=>Ee.createElement(t.tag,tt({key:n},t.attr),en(t.child)))}function Y(e){return t=>Ee.createElement(Yo,et({attr:tt({},e.attr)},t),en(e.child))}function Yo(e){var t=n=>{var{attr:o,size:r,title:a}=e,c=Go(e,Bo),d=r||n.size||"1em",l;return n.className&&(l=n.className),e.className&&(l=(l?l+" ":"")+e.className),Ee.createElement("svg",et({stroke:"currentColor",fill:"currentColor",strokeWidth:"0"},n.attr,o,c,{className:l,style:tt(tt({color:e.color||n.color},n.style),e.style),height:d,width:d,xmlns:"http://www.w3.org/2000/svg"}),a&&Ee.createElement("title",null,a),e.children)};return It!==void 0?Ee.createElement(It.Consumer,null,n=>t(n)):t(Qt)}function ea(e){return Y({attr:{viewBox:"0 0 448 512"},child:[{tag:"path",attr:{d:"M9.4 233.4c-12.5 12.5-12.5 32.8 0 45.3l160 160c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L109.2 288 416 288c17.7 0 32-14.3 32-32s-14.3-32-32-32l-306.7 0L214.6 118.6c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0l-160 160z"},child:[]}]})(e)}function ta(e){return Y({attr:{viewBox:"0 0 320 512"},child:[{tag:"path",attr:{d:"M182.6 9.4c-12.5-12.5-32.8-12.5-45.3 0l-96 96c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0L128 109.3l0 293.5L86.6 361.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3l96 96c12.5 12.5 32.8 12.5 45.3 0l96-96c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0L192 402.7l0-293.5 41.4 41.4c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3l-96-96z"},child:[]}]})(e)}function na(e){return Y({attr:{viewBox:"0 0 640 512"},child:[{tag:"path",attr:{d:"M296 136l0-48 48 0 0 48-48 0zM288 32c-26.5 0-48 21.5-48 48l0 4L121.6 84C111.2 62.7 89.3 48 64 48C28.7 48 0 76.7 0 112s28.7 64 64 64c25.3 0 47.2-14.7 57.6-36l66.9 0c-58.9 39.6-98.9 105-104 180L80 320c-26.5 0-48 21.5-48 48l0 64c0 26.5 21.5 48 48 48l64 0c26.5 0 48-21.5 48-48l0-64c0-26.5-21.5-48-48-48l-3.3 0c5.9-67 48.5-123.4 107.5-149.1c8.6 12.7 23.2 21.1 39.8 21.1l64 0c16.6 0 31.1-8.4 39.8-21.1c59 25.7 101.6 82.1 107.5 149.1l-3.3 0c-26.5 0-48 21.5-48 48l0 64c0 26.5 21.5 48 48 48l64 0c26.5 0 48-21.5 48-48l0-64c0-26.5-21.5-48-48-48l-4.5 0c-5-75-45.1-140.4-104-180l66.9 0c10.4 21.3 32.3 36 57.6 36c35.3 0 64-28.7 64-64s-28.7-64-64-64c-25.3 0-47.2 14.7-57.6 36L400 84l0-4c0-26.5-21.5-48-48-48l-64 0zM88 376l48 0 0 48-48 0 0-48zm416 48l0-48 48 0 0 48-48 0z"},child:[]}]})(e)}function oa(e){return Y({attr:{viewBox:"0 0 448 512"},child:[{tag:"path",attr:{d:"M208 0L332.1 0c12.7 0 24.9 5.1 33.9 14.1l67.9 67.9c9 9 14.1 21.2 14.1 33.9L448 336c0 26.5-21.5 48-48 48l-192 0c-26.5 0-48-21.5-48-48l0-288c0-26.5 21.5-48 48-48zM48 128l80 0 0 64-64 0 0 256 192 0 0-32 64 0 0 48c0 26.5-21.5 48-48 48L48 512c-26.5 0-48-21.5-48-48L0 176c0-26.5 21.5-48 48-48z"},child:[]}]})(e)}function ra(e){return Y({attr:{viewBox:"0 0 448 512"},child:[{tag:"path",attr:{d:"M32 32C14.3 32 0 46.3 0 64l0 96c0 17.7 14.3 32 32 32s32-14.3 32-32l0-64 64 0c17.7 0 32-14.3 32-32s-14.3-32-32-32L32 32zM64 352c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 96c0 17.7 14.3 32 32 32l96 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-64 0 0-64zM320 32c-17.7 0-32 14.3-32 32s14.3 32 32 32l64 0 0 64c0 17.7 14.3 32 32 32s32-14.3 32-32l0-96c0-17.7-14.3-32-32-32l-96 0zM448 352c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 64-64 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l96 0c17.7 0 32-14.3 32-32l0-96z"},child:[]}]})(e)}function aa(e){return Y({attr:{viewBox:"0 0 448 512"},child:[{tag:"path",attr:{d:"M64 32C28.7 32 0 60.7 0 96L0 416c0 35.3 28.7 64 64 64l320 0c35.3 0 64-28.7 64-64l0-242.7c0-17-6.7-33.3-18.7-45.3L352 50.7C340 38.7 323.7 32 306.7 32L64 32zm0 96c0-17.7 14.3-32 32-32l192 0c17.7 0 32 14.3 32 32l0 64c0 17.7-14.3 32-32 32L96 224c-17.7 0-32-14.3-32-32l0-64zM224 288a64 64 0 1 1 0 128 64 64 0 1 1 0-128z"},child:[]}]})(e)}function sa(e){return Y({attr:{viewBox:"0 0 448 512"},child:[{tag:"path",attr:{d:"M32 288c-17.7 0-32 14.3-32 32s14.3 32 32 32l384 0c17.7 0 32-14.3 32-32s-14.3-32-32-32L32 288zm0-128c-17.7 0-32 14.3-32 32s14.3 32 32 32l384 0c17.7 0 32-14.3 32-32s-14.3-32-32-32L32 160z"},child:[]}]})(e)}function ia(e){return Y({attr:{viewBox:"0 0 512 512"},child:[{tag:"path",attr:{d:"M416 208c0 45.9-14.9 88.3-40 122.7L502.6 457.4c12.5 12.5 12.5 32.8 0 45.3s-32.8 12.5-45.3 0L330.7 376c-34.4 25.2-76.8 40-122.7 40C93.1 416 0 322.9 0 208S93.1 0 208 0S416 93.1 416 208zM136 184c-13.3 0-24 10.7-24 24s10.7 24 24 24l144 0c13.3 0 24-10.7 24-24s-10.7-24-24-24l-144 0z"},child:[]}]})(e)}function ca(e){return Y({attr:{viewBox:"0 0 512 512"},child:[{tag:"path",attr:{d:"M416 208c0 45.9-14.9 88.3-40 122.7L502.6 457.4c12.5 12.5 12.5 32.8 0 45.3s-32.8 12.5-45.3 0L330.7 376c-34.4 25.2-76.8 40-122.7 40C93.1 416 0 322.9 0 208S93.1 0 208 0S416 93.1 416 208zM184 296c0 13.3 10.7 24 24 24s24-10.7 24-24l0-64 64 0c13.3 0 24-10.7 24-24s-10.7-24-24-24l-64 0 0-64c0-13.3-10.7-24-24-24s-24 10.7-24 24l0 64-64 0c-13.3 0-24 10.7-24 24s10.7 24 24 24l64 0 0 64z"},child:[]}]})(e)}function la(e){return Y({attr:{viewBox:"0 0 384 512"},child:[{tag:"path",attr:{d:"M73 39c-14.8-9.1-33.4-9.4-48.5-.9S0 62.6 0 80L0 432c0 17.4 9.4 33.4 24.5 41.9s33.7 8.1 48.5-.9L361 297c14.3-8.7 23-24.2 23-41s-8.7-32.2-23-41L73 39z"},child:[]}]})(e)}function ua(e){return Y({attr:{viewBox:"0 0 448 512"},child:[{tag:"path",attr:{d:"M256 80c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 144L48 224c-17.7 0-32 14.3-32 32s14.3 32 32 32l144 0 0 144c0 17.7 14.3 32 32 32s32-14.3 32-32l0-144 144 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-144 0 0-144z"},child:[]}]})(e)}function da(e){return Y({attr:{viewBox:"0 0 512 512"},child:[{tag:"path",attr:{d:"M48.5 224L40 224c-13.3 0-24-10.7-24-24L16 72c0-9.7 5.8-18.5 14.8-22.2s19.3-1.7 26.2 5.2L98.6 96.6c87.6-86.5 228.7-86.2 315.8 1c87.5 87.5 87.5 229.3 0 316.8s-229.3 87.5-316.8 0c-12.5-12.5-12.5-32.8 0-45.3s32.8-12.5 45.3 0c62.5 62.5 163.8 62.5 226.3 0s62.5-163.8 0-226.3c-62.2-62.2-162.7-62.5-225.3-1L185 183c6.9 6.9 8.9 17.2 5.2 26.2s-12.5 14.8-22.2 14.8L48.5 224z"},child:[]}]})(e)}function fa(e){return Y({attr:{viewBox:"0 0 512 512"},child:[{tag:"path",attr:{d:"M463.5 224l8.5 0c13.3 0 24-10.7 24-24l0-128c0-9.7-5.8-18.5-14.8-22.2s-19.3-1.7-26.2 5.2L413.4 96.6c-87.6-86.5-228.7-86.2-315.8 1c-87.5 87.5-87.5 229.3 0 316.8s229.3 87.5 316.8 0c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0c-62.5 62.5-163.8 62.5-226.3 0s-62.5-163.8 0-226.3c62.2-62.2 162.7-62.5 225.3-1L327 183c-6.9 6.9-8.9 17.2-5.2 26.2s12.5 14.8 22.2 14.8l119.5 0z"},child:[]}]})(e)}function ma(e){return Y({attr:{viewBox:"0 0 448 512"},child:[{tag:"path",attr:{d:"M64 32C28.7 32 0 60.7 0 96L0 416c0 35.3 28.7 64 64 64l320 0c35.3 0 64-28.7 64-64l0-320c0-35.3-28.7-64-64-64L64 32zM192 256l48 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-48 0 0 64zm48 64l-48 0 0 32c0 17.7-14.3 32-32 32s-32-14.3-32-32l0-64 0-120c0-22.1 17.9-40 40-40l72 0c53 0 96 43 96 96s-43 96-96 96z"},child:[]}]})(e)}function pa(e){return Y({attr:{viewBox:"0 0 448 512"},child:[{tag:"path",attr:{d:"M135.2 17.7C140.6 6.8 151.7 0 163.8 0L284.2 0c12.1 0 23.2 6.8 28.6 17.7L320 32l96 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 96C14.3 96 0 81.7 0 64S14.3 32 32 32l96 0 7.2-14.3zM32 128l384 0 0 320c0 35.3-28.7 64-64 64L96 512c-35.3 0-64-28.7-64-64l0-320zm96 64c-8.8 0-16 7.2-16 16l0 224c0 8.8 7.2 16 16 16s16-7.2 16-16l0-224c0-8.8-7.2-16-16-16zm96 0c-8.8 0-16 7.2-16 16l0 224c0 8.8 7.2 16 16 16s16-7.2 16-16l0-224c0-8.8-7.2-16-16-16zm96 0c-8.8 0-16 7.2-16 16l0 224c0 8.8 7.2 16 16 16s16-7.2 16-16l0-224c0-8.8-7.2-16-16-16z"},child:[]}]})(e)}function ha(e){return Y({attr:{viewBox:"0 0 512 512"},child:[{tag:"path",attr:{d:"M256 32c14.2 0 27.3 7.5 34.5 19.8l216 368c7.3 12.4 7.3 27.7 .2 40.1S486.3 480 472 480L40 480c-14.3 0-27.6-7.7-34.7-20.1s-7-27.8 .2-40.1l216-368C228.7 39.5 241.8 32 256 32zm0 128c-13.3 0-24 10.7-24 24l0 112c0 13.3 10.7 24 24 24s24-10.7 24-24l0-112c0-13.3-10.7-24-24-24zm32 224a32 32 0 1 0 -64 0 32 32 0 1 0 64 0z"},child:[]}]})(e)}function Zo(e){return Y({attr:{viewBox:"0 0 640 512"},child:[{tag:"path",attr:{d:"M533.6 32.5C598.5 85.2 640 165.8 640 256s-41.5 170.7-106.4 223.5c-10.3 8.4-25.4 6.8-33.8-3.5s-6.8-25.4 3.5-33.8C557.5 398.2 592 331.2 592 256s-34.5-142.2-88.7-186.3c-10.3-8.4-11.8-23.5-3.5-33.8s23.5-11.8 33.8-3.5zM473.1 107c43.2 35.2 70.9 88.9 70.9 149s-27.7 113.8-70.9 149c-10.3 8.4-25.4 6.8-33.8-3.5s-6.8-25.4 3.5-33.8C475.3 341.3 496 301.1 496 256s-20.7-85.3-53.2-111.8c-10.3-8.4-11.8-23.5-3.5-33.8s23.5-11.8 33.8-3.5zm-60.5 74.5C434.1 199.1 448 225.9 448 256s-13.9 56.9-35.4 74.5c-10.3 8.4-25.4 6.8-33.8-3.5s-6.8-25.4 3.5-33.8C393.1 284.4 400 271 400 256s-6.9-28.4-17.7-37.3c-10.3-8.4-11.8-23.5-3.5-33.8s23.5-11.8 33.8-3.5zM301.1 34.8C312.6 40 320 51.4 320 64l0 384c0 12.6-7.4 24-18.9 29.2s-25 3.1-34.4-5.3L131.8 352 64 352c-35.3 0-64-28.7-64-64l0-64c0-35.3 28.7-64 64-64l67.8 0L266.7 40.1c9.4-8.4 22.9-10.4 34.4-5.3z"},child:[]}]})(e)}function Vo(e){return Y({attr:{viewBox:"0 0 576 512"},child:[{tag:"path",attr:{d:"M301.1 34.8C312.6 40 320 51.4 320 64l0 384c0 12.6-7.4 24-18.9 29.2s-25 3.1-34.4-5.3L131.8 352 64 352c-35.3 0-64-28.7-64-64l0-64c0-35.3 28.7-64 64-64l67.8 0L266.7 40.1c9.4-8.4 22.9-10.4 34.4-5.3zM425 167l55 55 55-55c9.4-9.4 24.6-9.4 33.9 0s9.4 24.6 0 33.9l-55 55 55 55c9.4 9.4 9.4 24.6 0 33.9s-24.6 9.4-33.9 0l-55-55-55 55c-9.4 9.4-24.6 9.4-33.9 0s-9.4-24.6 0-33.9l55-55-55-55c-9.4-9.4-9.4-24.6 0-33.9s24.6-9.4 33.9 0z"},child:[]}]})(e)}function tn({currentModel:e,compact:t=!1}){const n=De(e),o=ve(a=>Jt(n.id,a.paintByVehicle[n.id])),r=ve(a=>a.setVehiclePaint);return i.jsxs("div",{className:`vehicle-paint-picker${t?" vehicle-paint-picker--compact":""}`,role:"group","aria-label":`${n.label}车漆`,children:[i.jsx("div",{className:"vehicle-paint-options",children:n.paints.map(a=>i.jsx("button",{type:"button",className:"vehicle-paint-option","aria-label":a.label,"aria-pressed":o.id===a.id,title:a.label,onClick:()=>r(n.id,a.id),children:i.jsx("span",{"aria-hidden":"true",style:{background:`radial-gradient(circle at 28% 20%, ${a.flake}, ${a.color} 48%, ${a.perl})`}})},a.id))}),i.jsxs("span",{className:"vehicle-paint-label","aria-live":"polite",children:[n.label," · ",o.label]})]})}function Ko({currentModel:e="xiaomi su7-action3",showCameraControls:t=!0,musicMuted:n=!1,onToggleMusicMuted:o,isGameMode:r=!1}){const a=ve(p=>p.currentCamera),[c,d]=s.useState(!0),{tip:l}=ve(),x=p=>{switch(p){case"doorOpen":return"打开车门";case"doorClose":return"关闭车门";case"weiyiOpen":return"打开尾翼";case"weiyiClose":return"关闭尾翼";default:return""}};return i.jsxs(i.Fragment,{children:[t&&i.jsx("div",{style:{position:"absolute",top:0,left:"50%",transform:"translateX(-50%)",width:"100%",zIndex:1e3,padding:"1rem 2rem",boxSizing:"border-box",maxWidth:"700px",pointerEvents:"none",display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",opacity:c?1:0,transition:"opacity 0.3s ease-in-out"},children:i.jsx("div",{style:{display:"flex",justifyContent:"center",gap:"0.6rem",marginTop:"1rem"},children:Xn.map((p,f)=>{const u=a===f;return i.jsx("button",{style:{padding:"0.5rem 0.5rem",minWidth:"4.5rem",cursor:"pointer",pointerEvents:"all",borderRadius:"10px",border:u?"3px solid #FFF":"3px solid transparent",background:u?"linear-gradient(180deg, #E8E8E8 0%, #FEFEFE 100%)":"#555",color:u?"#000":"#fff",boxShadow:u?"0 2.698px 2.923px -1.349px rgba(0, 0, 0, 0.25)":"none",transition:"background 0.3s, color 0.3s, box-shadow 0.3s, border-color 0.3s"},onClick:()=>ve.setState(h=>({currentCamera:f})),children:p},f)})})}),i.jsx("div",{children:i.jsx("div",{className:"door-tip",style:{display:l.visible?"block":"none",left:`${l.position.x}px`,top:`${l.position.y}px`},children:x(l.type)})}),!r&&i.jsx("footer",{style:{position:"absolute",bottom:"3.2rem",left:"50%",transform:"translateX(-50%)",width:"100%",display:"flex",flexDirection:"row",maxWidth:"700px",alignItems:"center",justifyContent:"center",gap:"2rem",padding:"1rem 1rem",boxSizing:"border-box",color:"#fff",zIndex:1e3,pointerEvents:"none"},children:i.jsxs("div",{style:{display:"flex",alignItems:"center",justifyContent:"flex-start",gap:"0.8rem",opacity:c?1:0,transition:"opacity 0.3s ease-in-out"},children:[i.jsx(tn,{currentModel:e}),i.jsx("button",{type:"button","aria-label":n?"开启音乐":"静音音乐",title:n?"开启音乐":"静音音乐",style:{width:"2rem",height:"2rem",display:"inline-flex",alignItems:"center",justifyContent:"center",borderRadius:"50%",border:n?"1px solid rgba(255, 255, 255, 0.35)":"1px solid rgba(255, 255, 255, 0.75)",background:n?"rgba(24, 24, 24, 0.68)":"linear-gradient(180deg, rgba(255,255,255,0.22), rgba(255,255,255,0.08))",color:"#fff",cursor:"pointer",pointerEvents:"all",boxShadow:n?"none":"0 0 12px rgba(90, 210, 255, 0.28)",transition:"background 0.2s ease, border-color 0.2s ease, box-shadow 0.2s ease, transform 0.2s ease"},onClick:o,children:n?i.jsx(Vo,{size:"1rem"}):i.jsx(Zo,{size:"1rem"})})]})})]})}function qo(){return i.jsxs(kn,{multisampling:4,children:[i.jsx(zn,{intensity:.75,mipmapBlur:!0,luminanceThreshold:7}),i.jsx(_n,{})]})}const Jo=["#FFD466","#FFFFFF","#AC1C1C"],ft=90,nn=10,on=40;function Qo(e){const t=parseInt(e.replace("#",""),16);return[(t>>16&255)/255,(t>>8&255)/255,(t&255)/255]}function er(e){const t=Jo.map(o=>{const[r,a,c]=Qo(o);return{r,g:a,b:c}}),n=new Float32Array(e*3);for(let o=0;o<e;o++){const r=o*3,a=t[Math.floor(Math.random()*t.length)],c=t[Math.floor(Math.random()*t.length)],d=Math.random();n[r]=a.r+(c.r-a.r)*d,n[r+1]=a.g+(c.g-a.g)*d,n[r+2]=a.b+(c.b-a.b)*d}return n}const tr=`
  attribute vec3 aRandomFactor;
  #ifdef USE_VERTEX_COLORS
    attribute vec3 color;
    varying vec3 vColor;
  #endif

  uniform float uTime;
  uniform float uPointSize;
  uniform float uScale;
  uniform vec2 uCameraXZ;
  uniform float uBoxXZ;
  uniform float uYMin;
  uniform float uYMax;
  uniform float uIsGame;

  varying float vFogFactor;

  void main() {
    #ifdef USE_VERTEX_COLORS
      vColor = color;
    #endif

    // 基于时间与随机因子的平滑周期漂移（在 GPU 内完成，避免 CPU 每帧遍历）
    vec3 drift;
    if (uIsGame > 0.5) {
      drift.x = sin(uTime * 0.24 + aRandomFactor.x * 2.1) * 2.2
              + cos(uTime * 0.11 + aRandomFactor.z * 1.4) * 1.4
              + uTime * 0.35 * sign(aRandomFactor.x);
      drift.y = uTime * (0.28 + abs(aRandomFactor.y) * 0.14)
              + sin(uTime * 0.55 + aRandomFactor.y * 2.0) * 0.55;
      drift.z = cos(uTime * 0.21 + aRandomFactor.z * 2.1) * 2.2
              + sin(uTime * 0.13 + aRandomFactor.y * 1.5) * 1.4
              + uTime * 0.30 * sign(aRandomFactor.z);
    } else {
      drift.x = sin(uTime * 0.18 + aRandomFactor.x * 2.0) * 1.8
              + uTime * 0.18 * sign(aRandomFactor.x);
      drift.y = sin(uTime * 0.32 + aRandomFactor.y * 2.0) * 0.45
              + uTime * 0.08 * aRandomFactor.y;
      drift.z = cos(uTime * 0.18 + aRandomFactor.z * 2.0) * 1.8
              + uTime * 0.18 * sign(aRandomFactor.z);
    }

    vec3 pos = position + drift;

    // 水平方向以相机为中心的无缝周期包裹，保证视野内粒子始终连续
    float halfBox = uBoxXZ * 0.5;
    pos.x = mod(pos.x - uCameraXZ.x + halfBox, uBoxXZ) - halfBox + uCameraXZ.x;
    pos.z = mod(pos.z - uCameraXZ.y + halfBox, uBoxXZ) - halfBox + uCameraXZ.y;

    // 竖直方向高度回卷
    float ySpan = max(uYMax - uYMin, 0.001);
    pos.y = mod(pos.y - uYMin, ySpan) + uYMin;

    vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
    float dist = -mvPosition.z;
    gl_PointSize = max(1.0, uPointSize * (uScale / max(dist, 0.1)));
    gl_Position = projectionMatrix * mvPosition;

    // 结合线性雾距衰减，避免远景突然裁剪
    float fogDepth = length(mvPosition.xyz);
    vFogFactor = 1.0 - smoothstep(${nn.toFixed(1)}, ${on.toFixed(1)}, fogDepth);
  }
`,nr=`
  uniform sampler2D uMap;
  #ifdef USE_VERTEX_COLORS
    varying vec3 vColor;
  #endif
  varying float vFogFactor;

  void main() {
    if (vFogFactor <= 0.01) discard;
    vec4 tex = texture2D(uMap, gl_PointCoord);
    float alpha = tex.a * vFogFactor;
    if (alpha < 0.05) discard;

    #ifdef USE_VERTEX_COLORS
      vec3 baseColor = vColor * tex.rgb;
    #else
      vec3 baseColor = tex.rgb;
    #endif

    gl_FragColor = vec4(baseColor, alpha);
  }
`;function or({mode:e="showroom"}){const t=e==="game",n=t?1600:800,o=t?.26:.2,r=t?.2:0,a=t?11:5,c=s.useMemo(()=>new Je,[]),d=s.useMemo(()=>{const h=document.createElement("canvas");h.width=64,h.height=64;const m=h.getContext("2d");if(!m)return null;const w=m.createRadialGradient(32,32,0,32,32,32);w.addColorStop(0,"rgba(255,255,255,1)"),w.addColorStop(1,"rgba(158, 158, 158, 0)"),m.fillStyle=w,m.beginPath(),m.arc(32,32,32,0,Math.PI*2),m.fill();const y=new Kt(h);return y.needsUpdate=!0,y},[]),{positions:l,randomFactors:x,colors:p}=s.useMemo(()=>{const h=new Float32Array(n*3),m=new Float32Array(n*3);for(let y=0;y<n*3;y+=3)h[y]=(Math.random()-.5)*ft,h[y+1]=r+Math.random()*(a-r),h[y+2]=(Math.random()-.5)*ft,m[y]=(Math.random()-.5)*3,m[y+1]=(Math.random()-.5)*3,m[y+2]=(Math.random()-.5)*3;const w=t?er(n):null;return{positions:h,randomFactors:m,colors:w}},[n,t,a,r]),f=s.useMemo(()=>new Ue({uniforms:{uTime:{value:0},uPointSize:{value:o},uScale:{value:400},uCameraXZ:{value:new Je},uBoxXZ:{value:ft},uYMin:{value:r},uYMax:{value:a},uIsGame:{value:t?1:0},uMap:{value:d}},defines:p?{USE_VERTEX_COLORS:""}:{},vertexShader:tr,fragmentShader:nr,transparent:!0,depthWrite:!1,blending:wt}),[p,t,o,d,a,r]),u=s.useRef(f);return s.useEffect(()=>{u.current=f},[f]),s.useEffect(()=>()=>{f.dispose()},[f]),s.useEffect(()=>()=>{d?.dispose()},[d]),Pe(h=>{const m=u.current;h.gl.getDrawingBufferSize(c),m.uniforms.uTime.value=h.clock.elapsedTime,m.uniforms.uScale.value=c.y*.5,m.uniforms.uCameraXZ.value.set(h.camera.position.x,h.camera.position.z)}),i.jsxs("points",{name:"ambient-particles",frustumCulled:!1,children:[i.jsxs("bufferGeometry",{children:[i.jsx("bufferAttribute",{attach:"attributes-position",count:n,array:l,itemSize:3,args:[l,3,!1]}),i.jsx("bufferAttribute",{attach:"attributes-aRandomFactor",count:n,array:x,itemSize:3,args:[x,3,!1]}),p&&i.jsx("bufferAttribute",{attach:"attributes-color",count:n,array:p,itemSize:3,args:[p,3,!1]})]}),i.jsx("primitive",{object:f,attach:"material"})]})}function rr({mode:e}){const t=e==="game"?"#201e1c":"#323438";return i.jsx("fog",{attach:"fog",args:[t,nn,on]})}function ar({isGameMode:e=!1}){const t=e?"game":"showroom";return i.jsxs(i.Fragment,{children:[i.jsx(rr,{mode:t}),i.jsx(or,{mode:t},t)]})}const Re=240,mt=1e3,Ot=240,sr=30,ir=encodeURI("./image/Start animation - Left.png"),cr=encodeURI("./image/Start animation - Right.png"),lr={position:"fixed",inset:0,zIndex:8e3,pointerEvents:"auto"},ur={position:"absolute",inset:0,background:"rgba(20, 11, 5, 0.85)"},dr={position:"absolute",inset:0,display:"flex",alignItems:"center",justifyContent:"center",overflow:"hidden",pointerEvents:"none"},Ft={position:"absolute",left:"50%",top:"50%",width:"100vw",height:"100vh",objectFit:"cover",objectPosition:"center center",pointerEvents:"none",userSelect:"none",willChange:"transform, opacity",transition:`transform ${Re}ms cubic-bezier(0.25, 0.46, 0.45, 0.94), 
               scale ${Re}ms cubic-bezier(0.25, 0.46, 0.45, 0.94),
               opacity ${Re}ms cubic-bezier(0.25, 0.46, 0.45, 0.94)`};function fr({active:e,onComplete:t}){const[n,o]=s.useState(!1),[r,a]=s.useState(0),[c,d]=s.useState("none"),l=s.useRef(t);if(l.current=t,s.useLayoutEffect(()=>{if(!e)return;d("none"),a(1);const u=requestAnimationFrame(()=>{d(`opacity ${Ot}ms ease`)});return()=>cancelAnimationFrame(u)},[e]),s.useEffect(()=>{if(!e){o(!1),a(0),d("none");return}o(!1);let u=0;const h=[],m=requestAnimationFrame(()=>{u=requestAnimationFrame(()=>{o(!0),h.push(window.setTimeout(()=>{o(!1)},Re+mt)),h.push(window.setTimeout(()=>{a(0)},Re+mt+Re)),h.push(window.setTimeout(()=>{l.current()},Re+mt+Ot))})});return()=>{cancelAnimationFrame(m),cancelAnimationFrame(u),h.forEach(w=>window.clearTimeout(w))}},[e]),!e)return null;const x={...ur,opacity:r,transition:c},p={...Ft,transform:`translate(-50%, -50%) translateX(${n?"0vw":"-110vw"}) translateY(${n?"0vh":"30vh"}) scale(${n?"1":"0.9"})`,opacity:n?1:0},f={...Ft,transform:`translate(-50%, -50%) translateX(${n?"0vw":"110vw"}) translateY(${n?"0vh":"-30vh"}) scale(${n?"1":"0.9"})`,opacity:n?1:0,transitionDelay:`${sr}ms`};return i.jsxs("div",{style:lr,"aria-hidden":!0,children:[i.jsx("div",{style:x}),i.jsxs("div",{style:dr,children:[i.jsx("img",{src:ir,alt:"",draggable:!1,style:p}),i.jsx("img",{src:cr,alt:"",draggable:!1,style:f})]})]})}const rn={showroomIdle:"/BGM/dipingxian6.mp3",showroomDriveBeauty:"/BGM/beauty%20and%20a%20beat.mp3",showroomDriveF1:"/BGM/F1.mp3",showroomDriveAE86:"/BGM/AE86.mp3",gameDrive:"/BGM/TokyoDrift.mp3"},mr="/BGM/engine.mp3",Nt=rn.gameDrive,pr={begin:"/BGM/Begin.mp3",crash:"/BGM/Crash.mp3",failure:"/BGM/Failure.mp3",success:"/BGM/Success.mp3"},xt=["showroomDriveBeauty","showroomDriveF1","showroomDriveAE86"],Wt=.55,hr=1200,gr=.015,xr=3e3,vr=15e3,Bt=.5,Gt=.02,yr=.1,Xt=.75,wr=250,Ut="parkingGame:lastShowroomDriveTrack",br=e=>{const t=xt.filter(r=>r!==e),n=t.length>0?t:xt,o=Math.floor(Math.random()*n.length);return n[o]},pt=e=>!!(e&&xt.includes(e));function Sr({isGameMode:e,wheelSpeedRef:t,gameResult:n,isLoading:o,gameSessionKey:r,isMuted:a,collisionCount:c,gameIntroActive:d,gameBgmSrc:l=Nt}){const x=s.useRef({}),p=s.useRef({}),f=s.useRef(null),u=s.useRef(null),h=s.useRef(null),m=s.useRef(!1),w=s.useRef(r),y=s.useRef(null),S=s.useRef(null),C=s.useRef(null),P=s.useRef(!1),I=s.useRef(null),H=s.useRef(c),T=s.useRef(0),[M,L]=s.useState(null),[F,Z]=s.useState(0),V=l||Nt,K=s.useCallback(()=>{const b=window.localStorage.getItem(Ut);return pt(b)?b:null},[]),N=s.useCallback(()=>{const b=h.current??K(),k=br(b);return window.localStorage.setItem(Ut,k),k},[K]),oe=s.useCallback(()=>t?.current??ae.wheelSpeed,[t]),J=s.useCallback(()=>{const b=ee.getState().keys;return b.w||b.s||Math.abs(oe())>gr},[oe]),[Q,se]=s.useState(()=>J());s.useEffect(()=>{const b=()=>{const z=J();se(G=>G===z?G:z)};b();const k=ee.subscribe(b),E=window.setInterval(b,100);return()=>{k(),window.clearInterval(E)}},[J]),s.useEffect(()=>{const b=()=>{S.current&&(window.clearTimeout(S.current),S.current=null)};if(o){b(),L(null);return}if(w.current!==r&&(w.current=r,m.current=!1),e){if(b(),C.current=null,n){m.current=!1,L(null);return}Q&&(m.current=!0),L(m.current?"gameDrive":null);return}if(m.current=!1,Q){b();const k=performance.now(),E=C.current;if(!(!!h.current&&E!==null&&k-E<=vr)){if(h.current){const G=x.current[h.current];G&&(G.currentTime=0)}h.current=N()}C.current=null,h.current||(h.current=N()),L(h.current);return}return C.current||(C.current=performance.now()),S.current||(S.current=window.setTimeout(()=>{S.current=null,L("showroomIdle")},xr)),h.current||L("showroomIdle"),b},[n,r,Q,e,o,N]);const ie=s.useCallback(b=>{const k=p.current[b];k&&(k.pause(),k.currentTime=0,k.volume=Xt,k.muted=a,k.play().catch(()=>{}))},[a]);s.useEffect(()=>{const b=x.current,k=p.current;Object.entries(rn).forEach(([z,G])=>{const X=new Audio(G);X.loop=!0,X.preload=z==="showroomIdle"?"metadata":"none",X.volume=0,b[z]=X}),Object.entries(pr).forEach(([z,G])=>{const X=new Audio(G);X.loop=!1,X.preload="none",X.volume=Xt,k[z]=X});const E=new Audio(mr);return E.loop=!0,E.preload="none",E.volume=0,f.current=E,()=>{y.current&&window.cancelAnimationFrame(y.current),Object.values(b).forEach(z=>{z.pause(),z.src=""}),Object.values(k).forEach(z=>{z.pause(),z.src=""}),E.pause(),E.src="",f.current=null}},[]),s.useEffect(()=>{Object.values(x.current).forEach(b=>{b.muted=a}),Object.values(p.current).forEach(b=>{b.muted=a}),f.current&&(f.current.muted=a)},[a]),s.useEffect(()=>{const b=x.current.gameDrive;if(!b)return;const k=new URL(V,window.location.href).href;b.src!==k&&(u.current==="gameDrive"&&(b.pause(),b.volume=0,u.current=null,L(null)),b.src=V,b.currentTime=0,b.load())},[V]),s.useEffect(()=>{e&&d&&!P.current&&ie("begin"),P.current=d},[d,e,ie]),s.useEffect(()=>{e&&n&&n!==I.current&&ie(n==="win"?"success":"failure"),I.current=n},[n,e,ie]),s.useEffect(()=>{if(c>H.current&&e){const b=performance.now();b-T.current>=wr&&(T.current=b,ie("crash"))}H.current=c},[c,e,ie]),s.useEffect(()=>{const b=()=>{const z=f.current;if(!z)return;const G=ee.getState().keys;if(e||o||!Q||G.s){z.paused||(z.pause(),z.currentTime=0),z.volume=0;return}const X=Math.min(Math.abs(oe())/yr,1),de=G.w||X>=1?Bt:Gt+(Bt-Gt)*X;Math.abs(z.volume-de)>.005&&(z.volume=de),z.paused&&z.play().catch(()=>{})};b();const k=ee.subscribe(b),E=!e&&!o&&Q?window.setInterval(b,80):null;return()=>{k(),E!==null&&window.clearInterval(E)}},[Q,e,o,oe]),s.useEffect(()=>{const b=()=>{Z(E=>E+1)},k={once:!0};return window.addEventListener("pointerdown",b,k),window.addEventListener("keydown",b,k),()=>{window.removeEventListener("pointerdown",b),window.removeEventListener("keydown",b)}},[]),s.useEffect(()=>{if(M===u.current)return;y.current&&window.cancelAnimationFrame(y.current);const b=u.current,k=b?x.current[b]:null,E=M?x.current[M]:null,z=performance.now(),G=k?.volume??0;u.current=M,E&&((!pt(M)||E.currentTime<=0)&&(E.currentTime=0),E.volume=0,E.play().catch(()=>{u.current=b}));const X=de=>{const ge=Math.min(Math.max((de-z)/hr,0),1);if(k&&(k.volume=G*(1-ge)),E&&(E.volume=Wt*ge),ge<1){y.current=window.requestAnimationFrame(X);return}k&&(k.pause(),pt(b)&&M==="showroomIdle"||(k.currentTime=0),k.volume=0),E&&(E.volume=Wt),y.current=null};y.current=window.requestAnimationFrame(X)},[F,M])}const Be=.5,Te={defaultWidth:3.6*Be,minWidth:3.2*Be,boothWidth:1.6*Be,boothDepth:1.6*Be,boothHeight:2.4*Be,boothSideMargin:1.3,oppositeSideMargin:.2};function an(e,t=!1){const n=Math.max(Te.minWidth,e),o=t?-1:1,r=[-n/2-.1,n/2+.1].flatMap(a=>[-1.35,.25].map(c=>({x:a,z:c*o})));return{width:n,zSign:o,booth:{x:-n/2-.62,z:-.75*o,width:Te.boothWidth,depth:Te.boothDepth,height:Te.boothHeight},hinge:{x:-n/2-.12,z:-.2*o},bollards:r,bounds:{minX:-n/2-Te.boothSideMargin,maxX:n/2+Te.oppositeSideMargin,minZ:t?-.35:-1.45,maxZ:t?1.45:.35}}}const Mr=3,Cr=.18,Rr=.38,ga=.018,Er=1.1,kr=.25,zr=.5,_r=2*Er+2*kr+zr,xa=.06,Ht=.8,Tr=.6,Lr=.12,ne=1e-7,Le=(e,t)=>Math.hypot(e.x-t.x,e.z-t.z),je=e=>!!(e&&Number.isFinite(e.x)&&Number.isFinite(e.z));function jr(e){return e.map((t,n)=>{const o=e[Math.max(0,n-1)],r=e[Math.min(e.length-1,n+1)],a=n===0||n===e.length-1?1/3:1/6,c=(r.x-o.x)*a,d=(r.z-o.z)*a;return{...t,in:{x:t.x-c,z:t.z-d},out:{x:t.x+c,z:t.z+d}}})}function nt(e){if(!Array.isArray(e.nodes)||e.nodes.length<2||!Number.isFinite(e.width)||e.nodes.some(o=>!je(o)||!je(o.in)||!je(o.out)))return[];const t=[];let n=0;for(let o=1;o<e.nodes.length;o++){const r=e.nodes[o-1],a=e.nodes[o],c=Le(r,r.out)+Le(r.out,a.in)+Le(a.in,a),d=Math.max(12,Math.min(256,Math.ceil(c/Lr)));for(let l=o===1?0:1;l<=d;l++){const x=l/d,p=1-x,f={x:p**3*r.x+3*p*p*x*r.out.x+3*p*x*x*a.in.x+x**3*a.x,z:p**3*r.z+3*p*p*x*r.out.z+3*p*x*x*a.in.z+x**3*a.z};let u=3*p*p*(r.out.x-r.x)+6*p*x*(a.in.x-r.out.x)+3*x*x*(a.x-a.in.x),h=3*p*p*(r.out.z-r.z)+6*p*x*(a.in.z-r.out.z)+3*x*x*(a.z-a.in.z),m=Math.hypot(u,h);if(m<ne&&(u=a.x-r.x,h=a.z-r.z,m=Math.hypot(u,h)),m<ne)continue;const w={x:u/m,z:h/m},y=t.at(-1);if(y){const P=Le(y.center,f);if(P<ne)continue;n+=P}const S=-w.z*e.width/2,C=w.x*e.width/2;t.push({center:f,tangent:w,left:{x:f.x+S,z:f.z+C},right:{x:f.x-S,z:f.z-C},distance:n})}}return t}function Ar(e){return Number.isFinite(e)&&e>=_r}function va(e,t){if(!Ar(e.width))return[];const n=t??nt(e);if(n.length<2)return[];const o=n.at(-1).distance,r=Ht+Tr,a=[];let c=0;const d=(l,x)=>{const p=n[x],f=n[Math.min(x+1,n.length-1)];if(Math.abs(p.distance-l)<ne)return p;if(Math.abs(f.distance-l)<ne)return f;const u=(l-p.distance)/(f.distance-p.distance),h={x:p.center.x+(f.center.x-p.center.x)*u,z:p.center.z+(f.center.z-p.center.z)*u},m=p.tangent.x+(f.tangent.x-p.tangent.x)*u,w=p.tangent.z+(f.tangent.z-p.tangent.z)*u,y=Math.hypot(m,w),S=y>ne?{x:m/y,z:w/y}:p.tangent,C=-S.z*e.width/2,P=S.x*e.width/2;return{center:h,tangent:S,left:{x:h.x+C,z:h.z+P},right:{x:h.x-C,z:h.z-P},distance:l}};for(let l=0;l<o-ne;l+=r){const x=Math.min(l+Ht,o);for(;c<n.length-2&&n[c+1].distance<=l;)c++;const p=[d(l,c)];for(;c<n.length-2&&n[c+1].distance<x-ne;)c++,n[c].distance>l+ne&&p.push(n[c]);p.push(d(x,c)),a.push(p)}return a}function sn(e){const t=nt(e);return[...t.map(n=>({x:n.left.x-n.tangent.z*e.curbWidth,z:n.left.z+n.tangent.x*e.curbWidth})),...t.map(n=>({x:n.right.x+n.tangent.z*e.curbWidth,z:n.right.z-n.tangent.x*e.curbWidth})).reverse()]}function Pr(e){const t=nt(e),n=[];for(const o of[1,-1]){const r=t.map(a=>({x:a.center.x-a.tangent.z*o*(e.width+e.curbWidth)/2,z:a.center.z+a.tangent.x*o*(e.width+e.curbWidth)/2}));for(let a=1;a<r.length;a++){const c=r[a-1],d=r[a],l=Le(c,d);l<ne||n.push({position:[(c.x+d.x)/2,e.curbHeight/2,(c.z+d.z)/2],halfExtents:[l/2+.025,e.curbHeight/2,e.curbWidth/2],rotationY:Math.atan2(-(d.z-c.z),d.x-c.x)})}}return n}function Ke(e,t,n){return(t.x-e.x)*(n.z-e.z)-(t.z-e.z)*(n.x-e.x)}function Ir(e,t,n,o){if(Math.max(e.x,t.x)+ne<Math.min(n.x,o.x)||Math.max(n.x,o.x)+ne<Math.min(e.x,t.x)||Math.max(e.z,t.z)+ne<Math.min(n.z,o.z)||Math.max(n.z,o.z)+ne<Math.min(e.z,t.z))return!1;const r=Ke(e,t,n),a=Ke(e,t,o),c=Ke(n,o,e),d=Ke(n,o,t);return r*a<=0&&c*d<=0}function $t(e){if(!e||!Array.isArray(e.nodes)||e.nodes.length<2||e.nodes.length>32||e.nodes.some(r=>!je(r)||!je(r.in)||!je(r.out)))return["道路需要 2–32 个有效节点和控制柄"];if(!Number.isFinite(e.width)||e.width<1.6||e.width>8||!Number.isFinite(e.curbWidth)||e.curbWidth<.1||e.curbWidth>.6||!Number.isFinite(e.curbHeight)||e.curbHeight<.25||e.curbHeight>1.2)return["道路净宽须为 1.6–8，路沿宽须为 0.1–0.6、高须为 0.25–1.2"];if(e.nodes.some((r,a)=>a>0&&Le(r,e.nodes[a-1])<.4))return["道路相邻节点距离过近，请拉开至少 0.4"];const t=nt(e);if(t.length<2||t.at(-1).distance<.8)return["道路太短，请拉开起点和终点"];const n=e.width/2+e.curbWidth+.08;for(let r=1;r<t.length;r++){const a=t[r-1],c=t[r],d=a.tangent.x*c.tangent.x+a.tangent.z*c.tangent.z,l=Math.acos(Math.max(-1,Math.min(1,d)));if(l>.001&&(c.distance-a.distance)/l<n)return["道路转弯过急或控制柄反向，请放缓弯道或减小道路宽度"]}const o=sn(e);for(let r=0;r<o.length;r++)for(let a=r+2;a<o.length;a++)if(!(r===0&&a===o.length-1)&&Ir(o[r],o[(r+1)%o.length],o[a],o[(a+1)%o.length]))return["道路或两侧路沿发生交叉，请调整节点与控制柄"];return[]}const cn="parking-game.custom-maps.v1",ln=1,Dr=5e3,Yt={width:24,depth:16},Ae=1.8,ot=3.4;function O(e){const t=typeof crypto<"u"&&"randomUUID"in crypto?crypto.randomUUID():`${Date.now()}-${Math.random().toString(16).slice(2)}`;return`${e}-${t}`}function ya(e){return O(e)}function wa(e=0,t=0){return{id:O("road"),x:e,z:t,rotationY:0,width:Mr,curbWidth:Cr,curbHeight:Rr,nodes:jr([{x:-3,z:0},{x:0,z:-1},{x:3,z:0}])}}function ba(e,t=0,n=0){const o={entrance:{width:1.8},fence:{width:4,height:1.65},carport:{width:5.4,depth:3.4,height:1.5}}[e];return{id:O("facility"),kind:e,x:t,z:n,rotationY:0,...o}}function un(e,t){return Array.from({length:e},(n,o)=>(o-(e-1)/2)*t)}function Sa(e=3,t=0,n=0){return{id:O("row"),x:t,z:n,rotationY:0,spotWidth:Ae,spotDepth:ot,spots:un(e,Ae).map(o=>({id:O("row-spot"),offsetX:o,offsetZ:0,state:"occupied"}))}}function Ma(e,t){const n=Math.max(1,Math.min(12,Math.round(t))),o=e.spots.slice(0,n);for(;o.length<n;)o.push({id:O("row-spot"),offsetX:0,offsetZ:0,state:"occupied"});const r=un(n,e.spotWidth??Ae);return{...e,spots:o.map((a,c)=>({...a,offsetX:r[c],offsetZ:0}))}}function dn(e){const t=e.parkingSpots.map(o=>({...o})),n=e.parkingRows.flatMap(o=>{const r=Math.cos(o.rotationY),a=Math.sin(o.rotationY);return o.spots.map(c=>({id:c.id,rowId:o.id,x:o.x+c.offsetX*r-c.offsetZ*a,z:o.z+c.offsetX*a+c.offsetZ*r,rotationY:o.rotationY+(c.rotationOffset??0),state:c.state,spotWidth:o.spotWidth??Ae,spotDepth:o.spotDepth??ot}))});return[...t,...n]}function qe(e="我的停车场"){const t=Date.now();return{version:ln,id:O("map"),name:e,updatedAt:t,settings:{timeLimitSec:90,penaltyPerHit:1e3},spawn:{x:-8,z:0,rotationY:0},parkingSpots:[{id:O("spot"),x:2.2,z:-3,rotationY:0,state:"occupied"},{id:O("spot"),x:4,z:-3,rotationY:0,state:"target"},{id:O("spot"),x:5.8,z:-3,rotationY:0,state:"occupied"},{id:O("spot"),x:2.2,z:3,rotationY:Math.PI,state:"occupied"},{id:O("spot"),x:4,z:3,rotationY:Math.PI,state:"occupied"},{id:O("spot"),x:5.8,z:3,rotationY:Math.PI,state:"occupied"}],parkingRows:[],walls:[{id:O("wall"),x:4,z:-5.2,length:8,rotationY:0},{id:O("wall"),x:8.2,z:0,length:10.8,rotationY:Math.PI/2},{id:O("wall"),x:4,z:5.2,length:8,rotationY:0}],obstacles:[],facilities:[],roads:[]}}function Ca(e,t){return{...structuredClone(e),id:O("map"),name:`${e.name} 副本`,updatedAt:Date.now(),parkingSpots:e.parkingSpots.map(n=>({...n,id:O("spot")})),parkingRows:e.parkingRows.map(n=>({...n,id:O("row"),spots:n.spots.map(o=>({...o,id:O("row-spot")}))})),walls:e.walls.map(n=>({...n,id:O("wall")})),obstacles:e.obstacles.map(n=>({...n,id:O("obstacle")})),facilities:e.facilities.map(n=>({...n,id:O("facility")})),roads:e.roads.map(n=>({...structuredClone(n),id:O("road")}))}}function U(e){return typeof e=="number"&&Number.isFinite(e)}function fn(e){if(!e||typeof e!="object")return!1;const t=e,n=o=>{if(!o||typeof o!="object")return!1;const r=o;return U(r.x)&&Math.abs(r.x)<=1e3&&U(r.z)&&Math.abs(r.z)<=1e3};return typeof t.id=="string"&&U(t.x)&&Math.abs(t.x)<=1e3&&U(t.z)&&Math.abs(t.z)<=1e3&&U(t.rotationY)&&U(t.width)&&t.width>=1.6&&t.width<=8&&U(t.curbWidth)&&t.curbWidth>=.1&&t.curbWidth<=.6&&U(t.curbHeight)&&t.curbHeight>=.25&&t.curbHeight<=1.2&&Array.isArray(t.nodes)&&t.nodes.length>=2&&t.nodes.length<=32&&t.nodes.every(o=>n(o)&&n(o.in)&&n(o.out))}function mn(e){if(!e||typeof e!="object")return!1;const t=e;return typeof t.id=="string"&&["entrance","fence","carport"].includes(t.kind??"")&&U(t.x)&&U(t.z)&&U(t.rotationY)&&(t.flipZ===void 0||typeof t.flipZ=="boolean")&&U(t.width)&&t.width>0&&(t.depth===void 0||U(t.depth)&&t.depth>0)&&(t.height===void 0||U(t.height)&&t.height>0)}function Or(e){if(!e||typeof e!="object")return!1;const t=e;return t.version===ln&&typeof t.id=="string"&&typeof t.name=="string"&&!!t.settings&&U(t.settings?.timeLimitSec)&&U(t.settings?.penaltyPerHit)&&!!t.spawn&&U(t.spawn?.x)&&U(t.spawn?.z)&&U(t.spawn?.rotationY)&&Array.isArray(t.parkingSpots)&&Array.isArray(t.walls)&&Array.isArray(t.obstacles)&&(t.facilities===void 0||Array.isArray(t.facilities)&&t.facilities.every(mn))&&(t.roads===void 0||Array.isArray(t.roads)&&t.roads.every(fn))}function Ra(){try{const e=window.localStorage.getItem(cn);if(!e)return[qe()];const t=JSON.parse(e);if(!Array.isArray(t))return[qe()];const n=t.filter(Or).map(o=>({...o,parkingRows:Array.isArray(o.parkingRows)?o.parkingRows:[],facilities:Array.isArray(o.facilities)?o.facilities:[],roads:Array.isArray(o.roads)?o.roads:[]}));return n.length>0?n:[qe()]}catch{return[qe()]}}function Ea(e){window.localStorage.setItem(cn,JSON.stringify(e))}function Fr(e){const t=dn(e),n=t.find(a=>a.state==="target"),o=new Map(t.map((a,c)=>[a.id,`P-${c+1}`])),r=t.filter(a=>a.state==="empty").map(a=>o.get(a.id)).filter(Boolean);return{id:-1,label:e.name,difficultyStars:2,winText:"停车完成",loseText:"本次挑战失败",winSubText:"这张停车场是你亲手设计的",loseSubText:"调整地图或再试一次",timeLimitSec:e.settings.timeLimitSec,wallet:Dr,penaltyPerHit:e.settings.penaltyPerHit,initialPos:[e.spawn.x,0,e.spawn.z],initialRotY:e.spawn.rotationY,spotWidth:1.8,spotDepth:3.4,targetSpots:n?[o.get(n.id)]:[],emptySpotsCount:n?1:0,silentEmptySpots:r,boundary:{size:40},roads:e.roads.map(a=>({position:[a.x,0,a.z],rotationY:-a.rotationY,width:a.width,curbWidth:a.curbWidth,curbHeight:a.curbHeight,nodes:structuredClone(a.nodes)})),facilities:e.facilities.map(a=>({kind:a.kind,position:[a.x,0,a.z],rotationY:-a.rotationY,flipZ:a.flipZ,width:a.width,depth:a.depth,height:a.height})),walls:e.walls.map(a=>({position:[a.x,.5,a.z],args:[a.length,1,.35],rotation:[0,a.rotationY,0]})),parkingLayout:t.map(a=>({kind:"yige",id:o.get(a.id),position:[a.x,0,a.z],rotation:[0,a.rotationY,0],spotWidth:a.spotWidth??Ae,spotDepth:a.spotDepth??ot})),propObstacles:e.obstacles.map(a=>({kind:a.kind,position:[a.x,0,a.z],rotation:[0,a.rotationY,0]}))}}function Nr(e,t,n,o,r){const a=e-n,c=t-o,d=Math.cos(-r),l=Math.sin(-r);return{x:a*d-c*l,z:a*l+c*d}}function Wr(e){const t=Math.cos(e.rotationY),n=Math.sin(e.rotationY),o=sn(e).map(r=>({x:e.x+r.x*t-r.z*n,z:e.z+r.x*n+r.z*t}));return o.length===0?{minX:e.x,maxX:e.x,minZ:e.z,maxZ:e.z}:{minX:Math.min(...o.map(r=>r.x)),maxX:Math.max(...o.map(r=>r.x)),minZ:Math.min(...o.map(r=>r.z)),maxZ:Math.max(...o.map(r=>r.z))}}function Br(e){if(e.kind==="entrance")return an(e.width,e.flipZ).bounds;if(e.kind==="fence"){const o=Math.max(.5,e.width)/2;return{minX:-o-.11,maxX:o+.11,minZ:-.11,maxZ:.11}}const t=Math.max(.8,e.width)/2,n=Math.max(1,e.depth??3.4)/2;return{minX:-t-.46,maxX:t+.46,minZ:-n-.38,maxZ:n+.49}}function Gr(e){const t=Br(e),n=Math.cos(e.rotationY),o=Math.sin(e.rotationY),r=[t.minX,t.maxX].flatMap(a=>[t.minZ,t.maxZ].map(c=>({x:e.x+a*n-c*o,z:e.z+a*o+c*n})));return{minX:Math.min(...r.map(a=>a.x)),maxX:Math.max(...r.map(a=>a.x)),minZ:Math.min(...r.map(a=>a.z)),maxZ:Math.max(...r.map(a=>a.z))}}function Zt(e,t){const n=[{x:Math.cos(e.rotationY),z:Math.sin(e.rotationY)},{x:-Math.sin(e.rotationY),z:Math.cos(e.rotationY)}],o=[{x:Math.cos(t.rotationY),z:Math.sin(t.rotationY)},{x:-Math.sin(t.rotationY),z:Math.cos(t.rotationY)}],r=(c,d)=>c.x*d.x+c.z*d.z,a={x:t.x-e.x,z:t.z-e.z};return[...n,...o].every(c=>{const d=e.halfX*Math.abs(r(n[0],c))+e.halfZ*Math.abs(r(n[1],c)),l=t.halfX*Math.abs(r(o[0],c))+t.halfZ*Math.abs(r(o[1],c));return Math.abs(r(a,c))<d+l-1e-8})}function Xr(e){const t=[];if(e.kind==="fence")t.push({x:0,z:0,halfX:Math.max(.5,e.width)/2+.11,halfZ:.11});else if(e.kind==="entrance"){const{booth:r,hinge:a,bollards:c}=an(e.width,e.flipZ);t.push({x:r.x,z:r.z,halfX:r.width/2,halfZ:r.depth/2},{x:a.x,z:a.z,halfX:.095,halfZ:.105});for(const{x:d,z:l}of c)t.push({x:d,z:l,halfX:.075,halfZ:.075})}else{const r=Math.max(.8,e.width)/2+.22,a=Math.max(1,e.depth??3.4)/2+.14;for(const c of[-r,r])for(const d of[-a,a])t.push({x:c,z:d,halfX:.16,halfZ:.16})}const n=Math.cos(e.rotationY),o=Math.sin(e.rotationY);return t.map(r=>({...r,x:e.x+r.x*n-r.z*o,z:e.z+r.x*o+r.z*n,rotationY:e.rotationY}))}function ka(e){const t=[],n=dn(e),o=n.filter(f=>f.state==="target");n.length===0&&t.push("至少放置一个停车位"),o.length!==1&&t.push("必须设置且只能设置一个目标车位");const r=Yt.width/2,a=Yt.depth/2,c=(f,u,h=0)=>Math.abs(f)+h>r||Math.abs(u)+h>a;c(e.spawn.x,e.spawn.z,.8)&&t.push("起始车超出了可编辑区域"),n.some(f=>c(f.x,f.z,Math.max(f.spotWidth??Ae,f.spotDepth??ot)/2))&&t.push("有停车位超出了可编辑区域"),e.walls.some(f=>c(f.x,f.z,.25))&&t.push("有墙体中心超出了可编辑区域"),e.obstacles.some(f=>c(f.x,f.z,.4))&&t.push("有障碍物超出了可编辑区域");const d=e.facilities.filter(mn);d.length!==e.facilities.length&&t.push("停车场设施的位置或尺寸无效"),d.some(f=>{const u=Gr(f);return u.minX<-r||u.maxX>r||u.minZ<-a||u.maxZ>a})&&t.push("有停车场设施超出了可编辑区域");const l=e.roads.filter(fn);l.length!==e.roads.length&&t.push("道路的位置、控制点或尺寸无效");for(const[f,u]of l.entries()){const h=$t(u);if(t.push(...h.map(w=>`道路 ${f+1}：${w}`)),h.length>0)continue;const m=Wr(u);(m.minX<-r||m.maxX>r||m.minZ<-a||m.maxZ>a)&&t.push(`道路 ${f+1}：路面或路沿超出了可编辑区域`)}e.walls.some(f=>{const u=Nr(e.spawn.x,e.spawn.z,f.x,f.z,f.rotationY);return Math.abs(u.x)<f.length/2+1.2&&Math.abs(u.z)<1})&&t.push("起始车与墙体距离过近");const p={x:e.spawn.x,z:e.spawn.z,halfX:1.2,halfZ:.55,rotationY:-e.spawn.rotationY};return d.some(f=>Xr(f).some(u=>Zt(p,u)))&&t.push("起始车与停车场设施重叠，请避开岗亭、围栏和立柱"),l.some(f=>{if($t(f).length>0)return!1;const u=Math.cos(f.rotationY),h=Math.sin(f.rotationY);return Pr(f).some(m=>{const[w,,y]=m.position;return Zt(p,{x:f.x+w*u-y*h,z:f.z+w*h+y*u,halfX:m.halfExtents[0],halfZ:m.halfExtents[2],rotationY:f.rotationY-m.rotationY})})})&&t.push("起始车与道路路沿重叠，请将车放在车道内或道路端口外"),t}function Ur({currentModel:e,onSelectModel:t,onExit:n,exitLabel:o,onOpenEditor:r,cameraMode:a="orbit",onToggleCamera:c}){const[d,l]=s.useState(!1),x=s.useRef(null),p=s.useRef(null),f=s.useId();return s.useEffect(()=>{if(!d)return;const u=m=>{x.current?.contains(m.target)||l(!1)},h=m=>{m.key==="Escape"&&(l(!1),p.current?.focus())};return document.addEventListener("pointerdown",u),document.addEventListener("keydown",h),()=>{document.removeEventListener("pointerdown",u),document.removeEventListener("keydown",h)}},[d]),i.jsxs("nav",{className:"game-toolbar","aria-label":"游戏操作",onKeyDown:u=>{[" ","w","a","s","d"].includes(u.key.toLowerCase())&&u.stopPropagation()},children:[i.jsxs("button",{type:"button",className:"game-toolbar-button",onClick:n,"aria-label":o,title:o,children:[i.jsx("img",{src:"/image/arrow-left-s-line.svg",alt:""}),i.jsx("span",{children:"返回"})]}),i.jsx("span",{className:"game-toolbar-divider","aria-hidden":"true"}),r&&i.jsxs(i.Fragment,{children:[i.jsxs("button",{type:"button",className:"game-toolbar-button game-toolbar-button--custom",onClick:r,"aria-label":"自定义地图",children:[i.jsx("img",{src:"/image/parking-box-line.svg",alt:""}),i.jsx("span",{children:"自定义"})]}),i.jsx("span",{className:"game-toolbar-divider","aria-hidden":"true"})]}),c&&i.jsxs(i.Fragment,{children:[i.jsxs("button",{type:"button",className:"game-toolbar-button game-toolbar-button--camera",onClick:u=>{c(),u.detail>0&&u.currentTarget.blur()},"aria-label":a==="cockpit"?"切换到车外视角（V）":"切换到车内视角（V）",title:a==="cockpit"?"切换到车外视角（V）":"切换到车内视角（V）","aria-pressed":a==="cockpit",children:[i.jsxs("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.7",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:[i.jsx("circle",{cx:"12",cy:"12",r:"9"}),i.jsx("circle",{cx:"12",cy:"12",r:"2.5"}),i.jsx("path",{d:"m3.5 9.5 6.1 1.7m10.9-1.7-6.1 1.7M12 14.5V21"})]}),i.jsx("span",{children:a==="cockpit"?"车内视角":"车外视角"}),i.jsx("kbd",{"aria-hidden":"true",children:"V"})]}),i.jsx("span",{className:"game-toolbar-divider","aria-hidden":"true"})]}),i.jsxs("div",{className:"game-toolbar-settings",ref:x,onBlur:u=>{u.currentTarget.contains(u.relatedTarget)||l(!1)},children:[i.jsxs("button",{ref:p,type:"button",className:"game-toolbar-button",onClick:()=>l(u=>!u),"aria-expanded":d,"aria-controls":f,children:[i.jsx("img",{src:"/image/settings-line.svg",alt:""}),i.jsx("span",{children:"设置"})]}),d&&i.jsxs("section",{id:f,className:"game-settings-panel","aria-label":"车辆设置",children:[i.jsxs("div",{className:"game-settings-section",children:[i.jsxs("h2",{children:[i.jsx("img",{src:"/image/paint-brush-fill.svg",alt:""}),"车漆选择"]}),i.jsx(tn,{currentModel:e,compact:!0})]}),i.jsxs("div",{className:"game-settings-section",children:[i.jsxs("h2",{children:[i.jsx("img",{src:"/image/MI.svg",alt:""}),"车型选择"]}),i.jsx("ul",{className:"game-settings-models",children:Qe.filter(u=>u.id!==e).reverse().map(u=>i.jsx("li",{children:i.jsxs("button",{type:"button","aria-label":`选择${u.label}`,onClick:()=>{p.current?.focus(),t(u.id)},children:[i.jsx("img",{src:Xe[u.id].image,alt:u.label}),Xe[u.id].hoverImage?i.jsx("img",{className:"game-settings-model-hover",src:Xe[u.id].hoverImage,alt:"","aria-hidden":"true"}):i.jsxs("span",{className:"game-settings-model-hover game-settings-model-hover--text","aria-hidden":"true",children:[i.jsxs("strong",{children:["xiaomi ",u.label.replace("小米 ","")]}),i.jsx("span",{children:"立即体验"})]})]})},u.id))})]})]})]})]})}function Hr({viewports:e}){return i.jsxs("div",{className:"cockpit-mirrors",children:[i.jsxs("div",{className:"cockpit-mirror cockpit-mirror--left",children:[i.jsx("div",{ref:e[0],className:"cockpit-mirror__view",role:"img","aria-label":"左后视镜实时画面"}),i.jsx("span",{className:"cockpit-mirror__label","aria-hidden":"true",children:"左后视镜"})]}),i.jsxs("div",{className:"cockpit-mirror cockpit-mirror--right",children:[i.jsx("div",{ref:e[1],className:"cockpit-mirror__view",role:"img","aria-label":"右后视镜实时画面"}),i.jsx("span",{className:"cockpit-mirror__label","aria-hidden":"true",children:"右后视镜"})]})]})}const $r=s.lazy(()=>yt(()=>import("./LevelEditor-DbkO49CI.js"),__vite__mapDeps([0,1,2,3,4]))),Yr=s.lazy(()=>yt(()=>import("./GamePhysicsScene-CEYopgzP.js"),__vite__mapDeps([5,1,2,3,6]))),Zr=s.lazy(()=>yt(()=>import("./GameHUD-D7xeU2y9.js"),__vite__mapDeps([7,1,2,3,8])).then(e=>({default:e.GameHUD})));function Vr(){const[e,t]=s.useState("xiaomi su7-action3"),[n,o]=s.useState(!1),[r,a]=s.useState("orbit"),[c,d]=s.useState(!1),[l,x]=s.useState(!1),[p,f]=s.useState(!1),[u,h]=s.useState("showroom"),[m,w]=s.useState(null),y=s.useRef(null),S=s.useRef(null),C=s.useRef(null),P=s.useRef(null),I=s.useMemo(()=>[C,P],[]),[H,T]=s.useState(!0),[M,L]=s.useState(0),F=s.useRef(0),Z=s.useCallback(_=>{F.current=_,ae.wheelSpeed=_},[]),[V,K]=s.useState(100),[N,oe]=s.useState(0),[J,Q]=s.useState(he.length-1),[se,ie]=s.useState(he[0].wallet),[b,k]=s.useState(0),[E,z]=s.useState(null),[G,X]=s.useState(""),[de,ge]=s.useState(0),ce=s.useRef(!1),W=m??he[N],q=m!==null,fe=n&&r==="cockpit"&&!c&&!H&&!E,rt=De(e),me=s.useCallback((_=N)=>{const A=m??he[_];ie(A.wallet),k(0),z(null),_t.getState().setRemainingTime(A.timeLimitSec),ee.getState().resetKeys(),F.current=0,ae.wheelSpeed=0,ce.current=!1,K(100),ge(B=>B+1)},[m,N]);s.useEffect(()=>{if(!n||E||ce.current)return;const _=window.setInterval(()=>{_t.getState().setRemainingTime(A=>A<=1?(window.clearInterval(_),ce.current||(ce.current=!0,z("lose")),0):A-1)},1e3);return()=>window.clearInterval(_)},[n,E,de]);const te=()=>{if(m){me(N);return}if(N<he.length-1){const _=N+1;Q(A=>Math.max(A,_)),oe(_),me(_)}else oe(0),me(0)};s.useEffect(()=>{n||d(!1)},[n]),s.useEffect(()=>{n?me():(ve.getState().setCurrentCamera(0),ee.getState().resetKeys(),ae.chetoufangxiang.set(1,0,0),ae.wheelSpeed=0,F.current=0,ge(_=>_+1))},[n,me]);const le=s.useRef(null),at=_=>{if(!(ce.current||E)&&(K(A=>Math.max(0,A-_)),n)){k(B=>B+1);const A=W.penaltyPerHit;ie(B=>{const ke=Math.max(0,B-A);return ke<=0&&!ce.current&&(ce.current=!0,z("lose")),ke})}},He=s.useCallback(_=>{if(!(_!==N||ce.current||E)){if(ce.current=!0,!m){const A=Math.min(_+1,he.length-1);Q(B=>Math.max(B,A))}z("win")}},[m,N,E]),xe=s.useCallback(_=>{const A=Math.max(0,Math.min(_,J,he.length-1));w(null),oe(A),me(A)},[J,me]),Oe=!!W.enableSpaceJump,re=s.useCallback(_=>{w(Fr(_)),h("showroom"),f(!1),o(!0),d(!0)},[]),ye=s.useCallback(()=>{o(!1),m&&(h("showroom"),f(!0))},[m]),Se=s.useCallback(()=>{f(!1),u==="official-game"&&(w(null),o(!0))},[u]),Me=s.useCallback(()=>{a(_=>_==="orbit"?"cockpit":"orbit")},[]);return s.useEffect(()=>{if(!n||p||E||c||H)return;const _=A=>{const B=A.target;A.repeat||A.altKey||A.ctrlKey||A.metaKey||A.shiftKey||B instanceof HTMLElement&&(B.isContentEditable||B.closest("input, textarea, select"))||A.code==="KeyV"&&(A.preventDefault(),Me())};return window.addEventListener("keydown",_),()=>window.removeEventListener("keydown",_)},[n,p,E,c,H,Me]),Sr({isGameMode:n,wheelSpeedRef:F,gameResult:E,isLoading:H,gameSessionKey:de,isMuted:l,collisionCount:b,gameIntroActive:c,gameBgmSrc:W.bgm}),p?i.jsx(s.Suspense,{fallback:i.jsx("div",{style:{width:"100vw",height:"100vh",display:"flex",alignItems:"center",justifyContent:"center",background:"#16191d",color:"#d8dee6",fontSize:15},children:"正在加载关卡编辑器…"}),children:i.jsx($r,{onBack:Se,onPlay:re,backLabel:u==="official-game"?"返回游戏":"返回展厅"})}):i.jsxs("div",{className:n?"game-mode":"showroom-mode",style:{width:"100vw",height:"100vh",position:"relative",overflow:"hidden"},children:[i.jsxs(Tn,{dpr:[1,1.5],shadows:!0,performance:{min:.5},children:[i.jsx("color",{attach:"background",args:[n?"#1D1919":"#323438"]}),n?i.jsx(s.Suspense,{fallback:null,children:i.jsx(Yr,{currentModel:e,currentVehicle:rt,drivingCameraMode:r,isSpaceJumpEnabled:Oe,health:V,resetKey:de,levelIndex:N,currentLevelConfig:W,customLevelConfig:m,isCustomGame:q,showCockpitFeeds:fe,gameCarRBRef:y,gameCarVisualRef:S,wheelSpeedRef:F,mirrorViewports:I,onCollision:at,onSyncWheelSpeed:Z,onExitGame:ye,onParked:He,onInitTarget:_=>X(_)})}):i.jsxs(i.Fragment,{children:[i.jsx(ko,{currentModel:e,setIsLoading:T,setLoadingProgress:L,setWheelSpeed:Z},e),i.jsx(To,{wheelSpeedRef:F,currentModel:e})]}),i.jsx("group",{ref:le}),i.jsx(Lo,{}),i.jsx(qo,{}),i.jsx(ar,{isGameMode:n})]}),fe&&i.jsx(Hr,{viewports:I}),n&&i.jsx(s.Suspense,{fallback:null,children:i.jsx(Zr,{wallet:se,maxWallet:W.wallet,collisionCount:b,difficultyStars:W.difficultyStars,winText:W.winText,loseText:W.loseText,winSubText:W.winSubText,loseSubText:W.loseSubText,timeLimitSec:W.timeLimitSec,targetSpotId:G,currentLevelIndex:N,maxUnlockedLevelIndex:J,currentLevel:q?1:N+1,totalLevels:q?1:he.length,gameResult:E,onRetry:()=>me(),onNextLevel:te,onExit:ye,onSelectLevel:xe,isLastLevel:q||N===he.length-1,isCustomLevel:q})}),i.jsx(Ao,{style:{zIndex:999},isGameMode:n}),n?i.jsx(Io,{enableSpaceJump:Oe,style:{zIndex:1e3}}):i.jsx(Po,{style:{zIndex:1e3}}),!n&&i.jsx(Oo,{currentModel:e,setCurrentModel:t}),n&&!E&&i.jsx(Ur,{currentModel:e,onSelectModel:t,cameraMode:r,onToggleCamera:Me,onExit:ye,exitLabel:q?"返回编辑器":"返回展厅",onOpenEditor:q?void 0:()=>{h("official-game"),o(!1),f(!0)}},de),i.jsx(Wo,{currentModel:e}),i.jsx(No,{wheelSpeedRef:F,maxWheelSpeed:.79,maxDisplaySpeed:120,style:{zIndex:1003}}),i.jsx(Ko,{currentModel:e,showCameraControls:!n,musicMuted:l,onToggleMusicMuted:()=>x(_=>!_),isGameMode:n}),!n&&i.jsx("div",{className:"parking-button-wrapper",onClick:()=>{w(null),o(!0),d(!0)},children:i.jsx("div",{className:"parking-button-bg",children:i.jsx("button",{className:"parking-button-inner",children:"炼狱停车场"})})}),H&&i.jsx(Fo,{progress:M,style:{zIndex:9999}}),i.jsx(fr,{active:c,onComplete:()=>d(!1)})]})}bn.createRoot(document.getElementById("root")).render(i.jsx(s.StrictMode,{children:i.jsx(Vr,{})}));export{Pr as $,Mr as A,Ma as B,Yt as C,Ae as D,_r as E,ea as F,Ar as G,ta as H,ma as I,ha as J,qe as K,Ca as L,ka as M,sa as N,an as O,Wr as P,De as Q,xa as R,Mo as S,Co as T,ve as U,Jt as V,ee as W,Yn as X,ae as Y,Qe as Z,Te as _,wa as a,ga as a0,Qr as a1,he as a2,Gn as a3,_t as a4,va as b,jr as c,Ea as d,Sa as e,dn as f,ba as g,ua as h,da as i,fa as j,aa as k,Ra as l,ya as m,la as n,oa as o,pa as p,na as q,ca as r,nt as s,ia as t,ra as u,$t as v,Gr as w,ot as x,Rr as y,Cr as z};
