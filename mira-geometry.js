/* Procedural geometry and column-major transforms for ZG BOOT. No external assets. */
(function(root){
'use strict';
const I=()=>[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1];
function mul(a,b){const c=new Array(16).fill(0);for(let j=0;j<4;j++)for(let i=0;i<4;i++)for(let k=0;k<4;k++)c[j*4+i]+=a[k*4+i]*b[j*4+k];return c;}
function translate(x,y,z){const a=I();a[12]=x;a[13]=y;a[14]=z;return a;}
function scale(x,y,z){return [x,0,0,0,0,y,0,0,0,0,z,0,0,0,0,1];}
function rotateX(a){const c=Math.cos(a),s=Math.sin(a);return [1,0,0,0,0,c,s,0,0,-s,c,0,0,0,0,1];}
function rotateY(a){const c=Math.cos(a),s=Math.sin(a);return [c,0,-s,0,0,1,0,0,s,0,c,0,0,0,0,1];}
function rotateZ(a){const c=Math.cos(a),s=Math.sin(a);return [c,s,0,0,-s,c,0,0,0,0,1,0,0,0,0,1];}
function perspective(fov,aspect,near,far){const f=1/Math.tan(fov/2),d=near-far;return [f/aspect,0,0,0,0,f,0,0,0,0,(far+near)/d,-1,0,0,2*far*near/d,0];}
function normalMatrix(m){
 const a=[m[0],m[1],m[2]],b=[m[4],m[5],m[6]],c=[m[8],m[9],m[10]];
 const cross=(u,v)=>[u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]];
 const bc=cross(b,c),ca=cross(c,a),ab=cross(a,b),det=a.reduce((s,v,i)=>s+v*bc[i],0);
 return [...bc,...ca,...ab].map(v=>v/det);
}
function roundedMesh(power=2,latitudes=24,longitudes=40){
 const vertices=[],indices=[],sp=(v,p)=>Math.sign(v)*Math.pow(Math.abs(v),p),e=2/power;
 for(let i=0;i<=latitudes;i++){
  const lat=-Math.PI/2+Math.PI*i/latitudes;
  for(let j=0;j<=longitudes;j++){
   const lon=Math.PI*2*j/longitudes;
   const x=sp(Math.cos(lat),e)*sp(Math.cos(lon),e),y=sp(Math.sin(lat),e),z=sp(Math.cos(lat),e)*sp(Math.sin(lon),e);
   const nx=sp(x,power-1),ny=sp(y,power-1),nz=sp(z,power-1),n=Math.hypot(nx,ny,nz);
   vertices.push(x,y,z,nx/n,ny/n,nz/n);
  }
 }
 for(let i=0;i<latitudes;i++)for(let j=0;j<longitudes;j++){const a=i*(longitudes+1)+j,b=a+longitudes+1;indices.push(a,b,a+1,b,b+1,a+1);}
 return {vertices:new Float32Array(vertices),indices:new Uint16Array(indices)};
}
const api={I,mul,translate,scale,rotateX,rotateY,rotateZ,perspective,normalMatrix,roundedMesh};
if(typeof module==='object'&&module.exports)module.exports=api;else root.MiraGeometry=api;
})(typeof window!=='undefined'?window:globalThis);
