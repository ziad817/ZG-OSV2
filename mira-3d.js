/* ZG BOOT is real, procedural 3D geometry rendered with WebGL; no image or CDN. */
(()=>{
'use strict';
const host=document.querySelector('#mira-companion'),canvas=document.querySelector('#mira-canvas');
if(!host||!canvas)return;
const fallback=host.querySelector('.mira-fallback'),controls=host.querySelector('.mira-controls');
const messages={
 ar:{title:'أهلًا، أنا ZG BOOT!',hint:'اسحب لتدويري، أو استخدم مفاتيح الأسهم.',wave:'حيّي ZG BOOT',reset:'إعادة العرض',unavailable:'تعذّر عرض المجسّم. جرّب متصفحًا يدعم WebGL.',label:'مجسّم ZG BOOT التفاعلي. اسحب للتدوير أو استخدم الأسهم، واضغط Enter للتحية.',greetings:['أهلًا، أنا ZG BOOT!','جاهز لفكرتك القادمة؟','اكتشف عالم ZG OS معي!']},
 en:{title:'Hi, I’m ZG BOOT!',hint:'Drag to rotate, or use the arrow keys.',wave:'Say hello',reset:'Reset view',unavailable:'The 3D view is unavailable. Try a browser with WebGL support.',label:'Interactive ZG BOOT 3D model. Drag or use arrow keys to rotate. Press Enter to wave.',greetings:['Hi, I’m ZG BOOT!','Ready for your next idea?','Explore the world of ZG OS with me!']},
 zh:{title:'你好，我是 ZG BOOT！',hint:'拖动或使用方向键旋转。',wave:'打个招呼',reset:'重置视角',unavailable:'暂时无法显示 3D 模型，请使用支持 WebGL 的浏览器。',label:'ZG BOOT 交互式 3D 模型。拖动或使用方向键旋转，按 Enter 键打招呼。',greetings:['你好，我是 ZG BOOT！','准备好开启下一个创意了吗？','一起探索 ZG OS 的世界吧！']}
};
let greeting=0;
const locale=()=>messages[document.documentElement.lang.split('-')[0]]||messages.en;
function localize(){const t=locale();host.querySelector('.mira-greeting').textContent=t.greetings[greeting];host.querySelector('.mira-hint').textContent=t.hint;host.querySelector('[data-mira-wave]').textContent=t.wave;host.querySelector('[data-mira-reset]').textContent=t.reset;fallback.textContent=t.unavailable;canvas.setAttribute('aria-label',t.label);}
localize();new MutationObserver(localize).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
let gl;try{gl=canvas.getContext('webgl',{alpha:true,antialias:true,powerPreference:'low-power',premultipliedAlpha:false});}catch{}
if(!gl){canvas.hidden=true;return;}
const G=window.MiraGeometry,{mul,translate,scale,rotateX,rotateY,rotateZ}=G;
const vs=`attribute vec3 position;attribute vec3 normal;uniform mat4 model;uniform mat4 vp;uniform mat3 normalTransform;varying vec3 N;varying vec3 P;void main(){vec4 p=model*vec4(position,1.0);P=p.xyz;N=normalize(normalTransform*normal);gl_Position=vp*p;}`;
const fs=`precision mediump float;varying vec3 N;varying vec3 P;uniform vec3 color;uniform float glow;uniform float shine;void main(){vec3 n=normalize(N),v=normalize(vec3(0.0,0.4,6.6)-P);vec3 l=normalize(vec3(-3.0,5.0,6.0)-P);vec3 fill=normalize(vec3(4.0,1.0,2.0));float diffuse=max(dot(n,l),0.0);float rim=pow(1.0-max(dot(n,v),0.0),3.0);float spec=pow(max(dot(n,normalize(l+v)),0.0),64.0)*shine;float second=max(dot(n,fill),0.0);vec3 lit=color*(0.27+0.63*diffuse+0.22*second)+vec3(0.8,1.0,0.9)*rim*0.18+vec3(1.0,0.96,0.84)*spec;gl_FragColor=vec4(mix(lit,color,glow),1.0);}`;
function shader(type,source){const s=gl.createShader(type);gl.shaderSource(s,source);gl.compileShader(s);if(!gl.getShaderParameter(s,gl.COMPILE_STATUS)){gl.deleteShader(s);throw Error('ZG BOOT shader could not compile');}return s;}
let program,meshes;
try{
 const vertex=shader(gl.VERTEX_SHADER,vs),fragment=shader(gl.FRAGMENT_SHADER,fs);program=gl.createProgram();gl.attachShader(program,vertex);gl.attachShader(program,fragment);gl.linkProgram(program);gl.deleteShader(vertex);gl.deleteShader(fragment);if(!gl.getProgramParameter(program,gl.LINK_STATUS))throw Error('ZG BOOT program could not link');
 function buffer(power){const data=G.roundedMesh(power);const v=gl.createBuffer(),i=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,v);gl.bufferData(gl.ARRAY_BUFFER,data.vertices,gl.STATIC_DRAW);gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,i);gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,data.indices,gl.STATIC_DRAW);return {v,i,count:data.indices.length};}
 meshes={sphere:buffer(2),rounded:buffer(4)};
}catch(error){canvas.hidden=true;fallback.hidden=false;return;}
const loc={};for(const name of ['model','vp','normalTransform','color','glow','shine'])loc[name]=gl.getUniformLocation(program,name);
loc.position=gl.getAttribLocation(program,'position');loc.normal=gl.getAttribLocation(program,'normal');
const pearl=[0.75,0.87,0.81],gold=[0.74,0.57,0.29],ink=[0.025,0.115,0.095],mint=[0.4,1,0.69],joint=[0.11,0.25,0.21];
const motion=matchMedia('(prefers-reduced-motion: reduce)');
const motionDisabled=()=>motion.matches || !document.body.classList.contains('live-motion');
let yaw=-0.25,pitch=-0.06,waveStart=-Infinity,frame=0,visible=true,drag=null,contextLost=false;
function drawPart(parent,position,size,color,shape='sphere',rotation=0,glow=0){
 const model=mul(parent,mul(translate(...position),mul(rotateZ(rotation),scale(...size)))),mesh=meshes[shape];
 gl.bindBuffer(gl.ARRAY_BUFFER,mesh.v);gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,mesh.i);gl.enableVertexAttribArray(loc.position);gl.enableVertexAttribArray(loc.normal);gl.vertexAttribPointer(loc.position,3,gl.FLOAT,false,24,0);gl.vertexAttribPointer(loc.normal,3,gl.FLOAT,false,24,12);
 gl.uniformMatrix4fv(loc.model,false,new Float32Array(model));gl.uniformMatrix3fv(loc.normalTransform,false,new Float32Array(G.normalMatrix(model)));gl.uniform3fv(loc.color,color);gl.uniform1f(loc.glow,glow);gl.uniform1f(loc.shine,color===ink?0.9:0.55);gl.drawElements(gl.TRIANGLES,mesh.count,gl.UNSIGNED_SHORT,0);
}
function render(now){
 frame=0;if(contextLost||!visible||document.hidden)return;
 const box=canvas.getBoundingClientRect(),dpr=Math.min(devicePixelRatio||1,1.5),w=Math.max(1,Math.round(box.width*dpr)),h=Math.max(1,Math.round(box.height*dpr));
 if(canvas.width!==w||canvas.height!==h){canvas.width=w;canvas.height=h;}
 gl.viewport(0,0,w,h);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);gl.enable(gl.DEPTH_TEST);gl.useProgram(program);
 const vp=mul(G.perspective(0.66,w/h,0.1,30),translate(0,-0.28,-6.6));gl.uniformMatrix4fv(loc.vp,false,new Float32Array(vp));
 const elapsed=(now-waveStart)/1000,active=!motionDisabled()&&elapsed>=0&&elapsed<1.6;
 const bob=active?Math.sin(elapsed*Math.PI/1.6)*0.065:0;
 const root=mul(translate(0,bob,0),mul(rotateY(yaw),rotateX(pitch)));
 drawPart(G.I(),[0,-1.24,0],[0.9,0.025,0.57],[0.045,0.13,0.12]);
 // Feet, legs, torso, collar and articulated shoulder joints.
 for(const sign of [-1,1]){
  drawPart(root,[sign*0.23,-0.78,0],[0.16,0.3,0.18],joint);
  drawPart(root,[sign*0.23,-0.78,0.02],[0.15,0.23,0.18],pearl);
  drawPart(root,[sign*0.25,-1.08,0.13],[0.23,0.13,0.32],gold,'rounded');
  drawPart(root,[sign*0.25,-1.04,0.14],[0.22,0.12,0.3],pearl,'rounded');
  drawPart(root,[sign*0.5,0.18,0],[0.16,0.16,0.16],gold);
 }
 drawPart(root,[0,-0.16,0],[0.45,0.55,0.32],pearl);
 drawPart(root,[0,-0.13,0.315],[0.16,0.16,0.025],gold);
 drawPart(root,[0,-0.13,0.34],[0.11,0.11,0.02],ink);
 drawPart(root,[0,-0.13,0.365],[0.045,0.045,0.012],mint,'sphere',0,0.9);
 drawPart(root,[0,0.41,0],[0.23,0.13,0.22],gold);
 // Rounded solid head, inset face display and side ear pieces.
 const head=mul(root,mul(translate(0,0.97,0),rotateZ(-0.065)));
 drawPart(head,[0,0,0],[0.79,0.59,0.47],pearl,'rounded');
 drawPart(head,[0,0,0.44],[0.7,0.49,0.09],gold,'rounded');
 drawPart(head,[0,0,0.51],[0.655,0.45,0.08],ink,'rounded');
 for(const sign of [-1,1]){drawPart(head,[sign*0.79,0,0],[0.12,0.24,0.24],gold);drawPart(head,[sign*0.85,0,0],[0.075,0.17,0.17],joint);}
 // Eyes and smile consist of round 3D beads; they are not a texture.
 for(const sign of [-1,1])for(let i=0;i<=12;i++){const a=i*Math.PI/12;drawPart(head,[sign*0.27+0.12*Math.cos(a),0.075+0.13*Math.sin(a),0.597],[0.03,0.032,0.027],mint,'sphere',0,0.95);}
 for(let i=0;i<=14;i++){const a=Math.PI+i*Math.PI/14;drawPart(head,[0.17*Math.cos(a),-0.135+0.075*Math.sin(a),0.597],[0.023,0.025,0.025],mint,'sphere',0,0.95);}
 // Left arm rests; the right arm pivots at the shoulder to wave.
 const left=mul(root,mul(translate(-0.52,0.14,0),rotateZ(-0.25)));
 drawPart(left,[0,-0.24,0],[0.12,0.28,0.13],pearl);drawPart(left,[0,-0.46,0],[0.115,0.1,0.12],gold);drawPart(left,[0,-0.57,0.03],[0.15,0.16,0.11],pearl);
 const wave=active?Math.sin(elapsed*13)*0.22*Math.sin(elapsed*Math.PI/1.6):0;
 const arm=mul(root,mul(translate(0.53,0.2,0),rotateZ(wave)));
 drawPart(arm,[0.18,0.14,0],[0.12,0.27,0.13],pearl,'sphere',-0.85);
 drawPart(arm,[0.36,0.34,0],[0.115,0.115,0.12],gold);
 drawPart(arm,[0.43,0.51,0.02],[0.105,0.23,0.12],pearl,'sphere',-0.3);
 drawPart(arm,[0.48,0.72,0.03],[0.14,0.16,0.085],pearl);
 for(let i=0;i<4;i++)drawPart(arm,[0.365+i*0.075,0.91-Math.abs(1.5-i)*0.025,0.03],[0.034,0.105,0.044],pearl,'sphere',(1.5-i)*0.12);
 drawPart(arm,[0.31,0.73,0.03],[0.04,0.1,0.05],pearl,'sphere',0.7);
 if(active)schedule();
}
function schedule(){if(!frame&&visible&&!document.hidden&&!contextLost)frame=requestAnimationFrame(render);}
function greet(){greeting=(greeting+1)%locale().greetings.length;localize();waveStart=motionDisabled()?-Infinity:performance.now();schedule();}
host.querySelector('[data-mira-wave]').addEventListener('click',greet);
host.querySelector('[data-mira-reset]').addEventListener('click',()=>{yaw=-0.25;pitch=-0.06;greeting=0;waveStart=-Infinity;localize();schedule();});
canvas.addEventListener('pointerdown',e=>{if(e.button!==0)return;drag={id:e.pointerId,x:e.clientX,y:e.clientY,startX:e.clientX,startY:e.clientY,moved:false};canvas.setPointerCapture(e.pointerId);});
canvas.addEventListener('pointermove',e=>{if(!drag||drag.id!==e.pointerId)return;const dx=e.clientX-drag.x,dy=e.clientY-drag.y;drag.moved=drag.moved||Math.hypot(e.clientX-drag.startX,e.clientY-drag.startY)>7;yaw+=dx*0.009;pitch=Math.max(-0.55,Math.min(0.55,pitch+dy*0.006));drag.x=e.clientX;drag.y=e.clientY;schedule();});
canvas.addEventListener('pointerup',e=>{if(!drag||drag.id!==e.pointerId)return;const tapped=!drag.moved;drag=null;canvas.releasePointerCapture(e.pointerId);if(tapped)greet();});
canvas.addEventListener('pointercancel',()=>{drag=null;});canvas.addEventListener('lostpointercapture',()=>{drag=null;});
canvas.addEventListener('keydown',e=>{if(e.key==='ArrowLeft')yaw-=0.15;else if(e.key==='ArrowRight')yaw+=0.15;else if(e.key==='ArrowUp')pitch=Math.max(-0.55,pitch-0.1);else if(e.key==='ArrowDown')pitch=Math.min(0.55,pitch+0.1);else if(e.key==='Enter'||e.key===' '){e.preventDefault();greet();return;}else return;e.preventDefault();schedule();});
document.addEventListener('visibilitychange',()=>{if(document.hidden){cancelAnimationFrame(frame);frame=0;}else schedule();});
motion.addEventListener('change',()=>{waveStart=-Infinity;schedule();});
if('ResizeObserver'in window)new ResizeObserver(schedule).observe(canvas);else window.addEventListener('resize',schedule);
if('IntersectionObserver'in window){let first=true;new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;if(visible){if(first&&!motionDisabled()){waveStart=performance.now();first=false;}schedule();}else{cancelAnimationFrame(frame);frame=0;}},{threshold:0.05}).observe(host);}
canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();contextLost=true;cancelAnimationFrame(frame);frame=0;canvas.hidden=true;controls.hidden=true;fallback.hidden=false;host.classList.remove('mira-ready');});
// Context loss leaves readable fallback text rather than a blank or misleading image.
fallback.hidden=true;controls.hidden=false;host.classList.add('mira-ready');schedule();
})();
