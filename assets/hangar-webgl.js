import {DroneFactory} from "./drone-factory.js";
import {aE as WebGLRenderer,aF as Scene,aG as PerspectiveCamera,aO as DirectionalLight,aP as HemisphereLight,g as Mesh,M as MeshStandardMaterial} from "./sky-C15sxQmf.js";
import {GeometryBuilder,droneMaterials as materials} from "./scene-CJL7qNUR.js";
const IDS=["scout","racer","cine","cargo","long"];
let host=null,canvas=null,renderer=null,scene=null,camera=null,model=null,frameId=0;
let podiumMeshes=[];
let active="",yaw=-.72,pitch=-.38,drag=null,previous=0;
const PAINTS=[{name:"Графитовый карбон",hex:"#2b2f36"},{name:"Арктический белый",hex:"#e2e8f0"},{name:"Тактический оливковый",hex:"#4b5335"},{name:"Спасательный оранжевый",hex:"#ea580c"},{name:"Песочный пустынный",hex:"#c2a878"}];
function dispose(){
 cancelAnimationFrame(frameId);frameId=0;
 if(model){scene?.remove(model.root);model.dispose();model=null}
 if(renderer){renderer.dispose();renderer.forceContextLoss();renderer=null}
 if(canvas){canvas.remove();canvas=null}
 for(const mesh of podiumMeshes){mesh.geometry.dispose();mesh.material.dispose()}podiumMeshes=[];
 scene=null;camera=null;host=null;
}
function selectId(){
 const button=document.querySelector(".hangar .choice.on");
 const id=button?.getAttribute("data-testid")?.replace(/^drone-/,"");
 return IDS.includes(id)?id:"scout";
}
function change(){
 const nextHost=document.querySelector(".hangar-view"),id=selectId();
 if(!nextHost){if(host)dispose();return}
 if(host===nextHost&&id===active&&model)return;
 if(host!==nextHost){
  dispose();host=nextHost;canvas=document.createElement("canvas");
  canvas.className="skyward-fleet-webgl";canvas.setAttribute("aria-label","Интерактивная 3D-модель дрона");
  canvas.style.touchAction="none";host.prepend(canvas);
  try{
   renderer=new WebGLRenderer({canvas,alpha:true,antialias:true,powerPreference:"high-performance"});
   renderer.setClearColor(0,0);
   scene=new Scene();camera=new PerspectiveCamera(45,1,.01,20);
   const key=new DirectionalLight(0xffffff,3);key.position.set(1.7,2.4,2.8);scene.add(key);
   const rim=new DirectionalLight(0xa6dcff,4.2);rim.position.set(-2.2,2.4,-2.8);scene.add(rim);
   const warmRim=new DirectionalLight(0xffc68a,2.1);warmRim.position.set(2.4,1.1,-1.5);scene.add(warmRim);
   scene.add(new HemisphereLight(0xcfe8ff,0x263346,2.2));
   const platform=new GeometryBuilder();
   platform.disc(materials.graphite,[0,-210,0],405,13,[-Math.PI/2,0,0],64);
   platform.disc(materials.slate,[0,-202,0],390,3,[-Math.PI/2,0,0],64);
   platform.disc(materials.dark,[0,-199,0],320,3,[-Math.PI/2,0,0],64);
   platform.disc(materials.graphite,[0,-197,0],275,3,[-Math.PI/2,0,0],64);
   const podium=new Mesh(platform.build(),new MeshStandardMaterial({vertexColors:true,metalness:.62,roughness:.36}));
   podium.receiveShadow=true;scene.add(podium);podiumMeshes.push(podium);
   const marks=new GeometryBuilder();
   const ring=(radius,width,segments,material)=>{
    for(let i=0;i<segments;i++){
     const a=i*2*Math.PI/segments,b=(i+1)*2*Math.PI/segments;
     const x1=Math.cos(a)*radius,z1=Math.sin(a)*radius,x2=Math.cos(b)*radius,z2=Math.sin(b)*radius;
     const mid=[(x1+x2)/2,-194,(z1+z2)/2];
     const len=Math.hypot(x2-x1,z2-z1);
     marks.block(material,mid,[width,2,len],[0,-(a+b)/2,0],0.7);
    }
   };
   ring(381,3,64,materials.nickel);ring(310,2,64,materials.alloy);ring(218,1.5,64,materials.silver);
   for(let i=0;i<48;i++){
    const a=i*Math.PI/24,r=i%4===0?344:355;
    marks.block(i%4===0?materials.silver:materials.nickel,[Math.cos(a)*r,-192,Math.sin(a)*r],[i%4===0?25:12,2,2],[0,-a,0],.4);
   }
   const marksMesh=new Mesh(marks.build(),new MeshStandardMaterial({vertexColors:true,metalness:.78,roughness:.25,emissive:0x0d2937,emissiveIntensity:.55}));
   scene.add(marksMesh);podiumMeshes.push(marksMesh);
   const bounce=new DirectionalLight(0x5caad1,.8);bounce.position.set(-1,-.2,1.8);scene.add(bounce);
   canvas.addEventListener("pointerdown",e=>{drag={x:e.clientX,y:e.clientY,yaw,pitch};canvas.setPointerCapture(e.pointerId)});
   canvas.addEventListener("pointermove",e=>{if(!drag)return;yaw=drag.yaw+(e.clientX-drag.x)*.009;pitch=Math.max(-1.1,Math.min(.2,drag.pitch+(e.clientY-drag.y)*.007))});
   canvas.addEventListener("pointerup",()=>drag=null);
   canvas.addEventListener("pointercancel",()=>drag=null);
   canvas.addEventListener("wheel",e=>{e.preventDefault();zoom=Math.max(.65,Math.min(1.65,zoom+e.deltaY*.0007))},{passive:false});
  }catch(error){console.error("[Ангар] Ошибка WebGL:",error);dispose();return}
 }
 active=id;window.SELECTED_DRONE_ID=id;
 let palette=host.querySelector(".skyward-paint-picker");
 if(!palette){
  palette=document.createElement("div");palette.className="skyward-paint-picker";
  palette.setAttribute("aria-label","Раскраска дрона");host.append(palette);
 }
 let selectedPaint="";try{selectedPaint=localStorage.getItem("skyward.droneColor."+id)||""}catch{}
 if(!PAINTS.some(p=>p.hex===selectedPaint))selectedPaint=PAINTS[0].hex;
 palette.replaceChildren(...PAINTS.map(({name,hex:color})=>{
  const button=document.createElement("button");button.type="button";button.className="skyward-paint";
  button.style.backgroundColor=color;button.title=name;
  button.setAttribute("aria-label",name);button.setAttribute("aria-pressed",String(color===selectedPaint));
  if(color===selectedPaint)button.classList.add("is-active");
  button.addEventListener("click",()=>{
   try{localStorage.setItem("skyward.droneColor."+active,color)}catch(error){console.warn("[Ангар] Сохранение цвета:",error)}
   palette.querySelectorAll(".skyward-paint").forEach(swatch=>{const chosen=swatch===button;swatch.classList.toggle("is-active",chosen);swatch.setAttribute("aria-pressed",String(chosen))});
   if(model){scene.remove(model.root);model.dispose()}
   try{model=DroneFactory.createDroneMesh(active,color);scene.add(model.root)}
   catch(error){console.error("[Ангар] Не удалось сменить цвет:",error);model=DroneFactory.createDroneMesh("scout");scene.add(model.root)}
  });
  return button;
 }));
 try{localStorage.setItem("skyward.selectedDroneId",id)}catch(error){console.warn("[Ангар] Не удалось сохранить выбор:",error)}
 if(model){scene.remove(model.root);model.dispose();model=null}
 try{model=DroneFactory.createDroneMesh(id,selectedPaint);scene.add(model.root)}
 catch(error){console.error("[Ангар] Ошибка создания модели:",error);
  try{model=DroneFactory.createDroneMesh("scout");scene.add(model.root)}
  catch(fallbackError){console.error("[Ангар] Ошибка резервной модели:",fallbackError);return}
 }
 if(!frameId)frameId=requestAnimationFrame(tick);
}
let zoom=1;
function tick(ms){
 frameId=0;
 if(!canvas||!renderer||!model||!scene)return;
 try{
  const {width,height}=canvas.getBoundingClientRect();
  if(width>0&&height>0){
   renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2));
   renderer.setSize(width,height,false);
   camera.aspect=width/height;camera.updateProjectionMatrix();
   const seconds=ms*.001,dt=previous?Math.min((ms-previous)*.001,.05):0;previous=ms;
   if(!drag)yaw+=dt*.15;
   model.root.rotation.set(pitch+Math.sin(seconds*.7)*.016,yaw,Math.sin(seconds*.8)*.02);
   model.root.position.y=Math.sin(seconds*1.25)*.012;
   model.update(seconds,.3);
   camera.position.set(0,.145,.39*zoom);camera.lookAt(0,.015,0);
   renderer.render(scene,camera);
  }
 }catch(error){console.error("[Ангар] Ошибка кадра:",error);
  try{if(model?.id!=="scout"){scene.remove(model.root);model.dispose();model=DroneFactory.createDroneMesh("scout");scene.add(model.root)}}catch(fallbackError){console.error("[Ангар] Ошибка восстановления:",fallbackError)}
 }
 if(canvas&&renderer)frameId=requestAnimationFrame(tick);
}
const observer=new MutationObserver(change);
observer.observe(document.documentElement,{subtree:true,childList:true,attributes:true,attributeFilter:["class"]});
change();
window.addEventListener("pagehide",dispose,{once:true});
