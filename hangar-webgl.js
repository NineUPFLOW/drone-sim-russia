/* SKYWARD hangar: procedural WebGL fleet renderer. No remote dependencies. */
(()=>{
"use strict";
const SPECS={
 scout:{name:"YJ-4 Разведчик",body:[.85,.22,.58],arms:4,radius:1.04,prop:.37,paint:[.76,.83,.88],trim:[.19,.47,.65]},
 racer:{name:"СТРИЖ-FPV",body:[.65,.22,.52],arms:4,radius:.9,prop:.34,paint:[.11,.14,.17],trim:[1,.35,.08]},
 cine:{name:"АЛТАЙ C8",body:[1.0,.32,.78],arms:8,radius:1.25,prop:.32,paint:[.31,.34,.43],trim:[.72,.59,.95]},
 cargo:{name:"ГРУЗ-800",body:[1.13,.37,.9],arms:6,radius:1.23,prop:.37,paint:[.28,.32,.34],trim:[1,.73,.18]},
 long:{name:"КУРЬЕР LR",body:[.73,.27,1.05],arms:4,radius:1.35,prop:.49,paint:[.23,.38,.32],trim:[.37,.96,.65]}
};
const VERT=`attribute vec3 p;attribute vec3 n;uniform mat4 mvp;uniform mat4 model;varying vec3 norm;void main(){norm=mat3(model)*n;gl_Position=mvp*vec4(p,1.);}`;
const FRAG=`precision mediump float;uniform vec4 tint;varying vec3 norm;void main(){vec3 n=normalize(norm);float key=max(dot(n,normalize(vec3(-.5,.9,1.))),0.);float rim=pow(1.-abs(dot(n,vec3(0.,0.,1.))),2.);gl_FragColor=vec4(tint.rgb*(.33+.67*key)+rim*.17,tint.a);}`;
function mul(a,b){const o=new Float32Array(16);for(let c=0;c<4;c++)for(let r=0;r<4;r++)for(let k=0;k<4;k++)o[c*4+r]+=a[k*4+r]*b[c*4+k];return o}
function ident(){return new Float32Array([1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1])}
function trans(x,y,z){const m=ident();m[12]=x;m[13]=y;m[14]=z;return m}
function scale(x,y,z){const m=ident();m[0]=x;m[5]=y;m[10]=z;return m}
function ry(t){const m=ident(),c=Math.cos(t),s=Math.sin(t);m[0]=c;m[8]=s;m[2]=-s;m[10]=c;return m}
function rx(t){const m=ident(),c=Math.cos(t),s=Math.sin(t);m[5]=c;m[9]=-s;m[6]=s;m[10]=c;return m}
function rz(t){const m=ident(),c=Math.cos(t),s=Math.sin(t);m[0]=c;m[4]=-s;m[1]=s;m[5]=c;return m}
function perspective(aspect){const f=2.3,n=.1,far=60,m=new Float32Array(16);m[0]=f/aspect;m[5]=f;m[10]=(far+n)/(n-far);m[11]=-1;m[14]=2*far*n/(n-far);return m}
function cubeMesh(){const p=[],n=[],faces=[
 [[0,0,1],[[-1,-1,1],[1,-1,1],[1,1,1],[-1,1,1]]],
 [[0,0,-1],[[1,-1,-1],[-1,-1,-1],[-1,1,-1],[1,1,-1]]],
 [[0,1,0],[[-1,1,1],[1,1,1],[1,1,-1],[-1,1,-1]]],
 [[0,-1,0],[[-1,-1,-1],[-1,-1,1],[1,-1,1],[1,-1,-1]]],
 [[1,0,0],[[1,-1,1],[1,-1,-1],[1,1,-1],[1,1,1]]],
 [[-1,0,0],[[-1,-1,-1],[-1,1,-1],[-1,1,1],[-1,-1,1]]]
 ];for(const [normal,v] of faces){for(const i of [0,1,2,0,2,3]){p.push(...v[i]);n.push(...normal)}}return{p,n}}
function compile(gl,type,src){const s=gl.createShader(type);gl.shaderSource(s,src);gl.compileShader(s);if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(s));return s}
function createRenderer(canvas){const gl=canvas.getContext("webgl",{alpha:true,antialias:true,premultipliedAlpha:false});if(!gl)throw Error("WebGL недоступен");const prog=gl.createProgram();gl.attachShader(prog,compile(gl,gl.VERTEX_SHADER,VERT));gl.attachShader(prog,compile(gl,gl.FRAGMENT_SHADER,FRAG));gl.linkProgram(prog);if(!gl.getProgramParameter(prog,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(prog));gl.useProgram(prog);
 const mesh=cubeMesh(),buf=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,buf);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(mesh.p),gl.STATIC_DRAW);
 const nb=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,nb);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(mesh.n),gl.STATIC_DRAW);
 for(const [name,b] of [["p",buf],["n",nb]]){const loc=gl.getAttribLocation(prog,name);gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.enableVertexAttribArray(loc);gl.vertexAttribPointer(loc,3,gl.FLOAT,false,0,0)}
 const locM=gl.getUniformLocation(prog,"model"),locP=gl.getUniformLocation(prog,"mvp"),locC=gl.getUniformLocation(prog,"tint");gl.enable(gl.DEPTH_TEST);gl.enable(gl.BLEND);gl.blendFunc(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA);
 let w=0,h=0;function frame(spec,time,yaw,pitch){const rect=canvas.getBoundingClientRect(),dpr=Math.min(devicePixelRatio||1,2),nw=Math.max(1,Math.floor(rect.width*dpr)),nh=Math.max(1,Math.floor(rect.height*dpr));if(nw!==w||nh!==h){w=canvas.width=nw;h=canvas.height=nh;gl.viewport(0,0,w,h)}gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
 const proj=perspective(w/h),camera=trans(0,-.08,-3.65),hover=mul(ry(yaw),rx(pitch+Math.sin(time*.7)*.055)),root=mul(trans(0,Math.sin(time*1.6)*.085,0),hover),body=spec.body;
 function box(x,y,z,sx,sy,sz,color,alpha=1,rot=0){const local=mul(trans(x,y,z),mul(ry(rot),scale(sx,sy,sz))),world=mul(root,local);gl.uniformMatrix4fv(locM,false,world);gl.uniformMatrix4fv(locP,false,mul(proj,mul(camera,world)));gl.uniform4f(locC,...color,alpha);gl.drawArrays(gl.TRIANGLES,0,36)}
 box(0,0,0,...body,spec.paint);box(0,body[1]*.55,0,body[0]*.7,.1,body[2]*.75,spec.trim);
 box(0,.22,-.07,body[0]*.58,.12,body[2]*.52,[.1,.13,.16]); // battery
 box(0,-.22,body[2]*.43,.25,.19,.19,[.08,.1,.13]);box(0,-.24,body[2]*.57,.14,.13,.07,[.12,.36,.53]); // gimbal
 if(spec===SPECS.cine){box(0,-.48,.2,.4,.29,.29,[.11,.12,.17]);box(0,-.47,.38,.2,.2,.09,[.2,.23,.32])}
 if(spec===SPECS.cargo){box(0,-.52,0,.72,.38,.66,[.46,.44,.28]);for(const x of [-.65,.65]){box(x,-.56,0,.07,.07,1.35,[.7,.7,.68]);box(x,-.33,0,.07,.48,.07,[.7,.7,.68])}}
 if(spec===SPECS.long){box(0,.48,0,.07,.47,.07,[.67,.75,.73]);box(0,.73,0,.18,.09,.18,spec.trim)}
 if(spec===SPECS.racer){box(0,.2,.39,.2,.15,.13,[.06,.08,.09]);box(0,.37,-.43,.035,.42,.035,[.1,.1,.12])}
 for(let i=0;i<spec.arms;i++){const a=i*Math.PI*2/spec.arms+Math.PI/4,x=Math.cos(a)*spec.radius,z=Math.sin(a)*spec.radius;box(x*.52,.015,z*.52,.12,.095,spec.radius*.9,spec.paint,1,a+Math.PI/2);
 box(x,.05,z,.22,.16,.22,[.12,.14,.18]);box(x,.15,z,.14,.1,.14,spec.trim);
 // counter-rotating blade pair; translucent sweep disk approximates rotor motion blur
 const spin=time*25*(i%2?-1:1);for(let b=0;b<2;b++){const ang=spin+b*Math.PI;box(x+Math.cos(ang)*spec.prop*.46,.22,z+Math.sin(ang)*spec.prop*.46,spec.prop*.95,.014,.065,[.72,.77,.81],.88,Math.PI/2-ang)}
 box(x,.215,z,spec.prop*1.35,.004,spec.prop*1.35,[.66,.77,.85],.09);
 const blink=(Math.sin(time*5+i*2.7)>0.25)?1:.15;box(x,.25,z,.09,.045,.09,i%2?[.05,.95,.37]:[1,.12,.08],blink)
 }
 // floor reference
 box(0,-1.12,0,3.5,.012,3.5,[.16,.22,.27],.13);
 }
 return{frame,dispose(){gl.deleteBuffer(buf);gl.deleteBuffer(nb);gl.deleteProgram(prog)}};
}
let current=null,raf=0,observer=null,angle=.5,tilt=-.25,drag=null,renderer=null;
function dispose(){cancelAnimationFrame(raf);raf=0;if(observer)observer.disconnect();observer=null;if(renderer){renderer.dispose();renderer=null}if(current){current.remove();current=null}}
function mount(){const host=document.querySelector('.hangar-view');if(!host){if(current)dispose();return}const selected=document.querySelector('.hangar .choice.on');const id=selected?.getAttribute('data-testid')?.replace('drone-','')||'scout';if(id==="scout"){if(current)dispose();return;}
 if(current&&current.parentElement===host&&current.dataset.drone===id)return;
 dispose();const spec=SPECS[id]||SPECS.scout,canvas=document.createElement('canvas');canvas.className='skyward-fleet-webgl';canvas.dataset.drone=id;canvas.setAttribute('role','img');canvas.setAttribute('aria-label','Вращающаяся 3D-модель: '+spec.name);host.insertBefore(canvas,host.firstChild);
 try{renderer=createRenderer(canvas)}catch(err){console.warn('[SKYWARD] WebGL preview unavailable:',err);canvas.remove();return}
 current=canvas;angle=.45;tilt=-.22;let last=0;
 function loop(ms){if(current!==canvas)return;if(document.hidden){raf=requestAnimationFrame(loop);return}const t=ms/1000;angle+=(last?Math.min((ms-last)/1000,.05):0)*.18;last=ms;renderer.frame(spec,t,angle,tilt);raf=requestAnimationFrame(loop)}
 raf=requestAnimationFrame(loop);
 canvas.addEventListener('pointerdown',e=>{drag={x:e.clientX,y:e.clientY,a:angle,p:tilt};canvas.setPointerCapture(e.pointerId)});
 canvas.addEventListener('pointermove',e=>{if(!drag)return;angle=drag.a+(e.clientX-drag.x)*.012;tilt=Math.max(-.8,Math.min(.6,drag.p+(e.clientY-drag.y)*.007))});
 canvas.addEventListener('pointerup',()=>drag=null);canvas.addEventListener('pointercancel',()=>drag=null);
}
const watch=new MutationObserver(()=>{const host=document.querySelector('.hangar-view');const selected=document.querySelector('.hangar .choice.on');const id=selected?.getAttribute('data-testid')?.replace('drone-','')||'scout';if(!host||!current||current.parentElement!==host||current.dataset.drone!==id)mount()});
watch.observe(document.documentElement,{subtree:true,childList:true,attributes:true,attributeFilter:['class']});
mount();
})();
