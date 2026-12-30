import {createOriginalDrone,GeometryBuilder,droneMaterials as T,rotorPositions,bladeGeometry,blurGeometry,beamTransform} from "./scene-CJL7qNUR.js";
import {M as MeshStandardMaterial,c as MeshBasicMaterial,g as Mesh,b as Matrix4} from "./sky-C15sxQmf.js";
const CONFIG={
 scout:{name:"YJ-4 Разведчик",scale:1,accent:"#7fd4ff",count:4},
 racer:{name:"СТРИЖ-FPV",scale:.92,accent:"#ff8a3d",count:4},
 cine:{name:"АЛТАЙ C8",scale:1.08,accent:"#c9b6ff",count:8},
 cargo:{name:"ГРУЗ-800",scale:1.22,accent:"#ffd257",count:8},
 long:{name:"КУРЬЕР LR",scale:1,accent:"#7dffb0",count:4}
};
const ALIASES={yj4:"scout",strizh:"racer",altay:"cine",gruz:"cargo",courier:"long"};
export function normalizeDroneId(id){const key=String(id||"scout").toLowerCase();return CONFIG[key]?key:ALIASES[key]||"scout"}
export function createDroneMesh(droneId="scout",colorHex){
 const id=normalizeDroneId(droneId),config=CONFIG[id];
 let savedColor="";try{savedColor=localStorage.getItem("skyward.droneColor."+id)||""}catch{}
 const requested=colorHex&&colorHex!==config.accent?colorHex:savedColor||colorHex;
 const accent=/^#[0-9a-f]{6}$/i.test(requested||"")?requested:config.accent;
 const original=createOriginalDrone({scale:config.scale,accent});
 const root=original.root;root.name=config.name;
 const added=[],rotors=[];
 const structure=new GeometryBuilder(),details=new GeometryBuilder(),optics=new GeometryBuilder();
 const beam=(builder,material,start,end,width)=>{
   const {matrix,length}=beamTransform(start,end);
   builder.loft(material,matrix,[[0,width,-width/2,width/2,width*.38],[length,width,-width/2,width/2,width*.38]],2);
 };
 const motor=(x,z)=>{structure.disc(T.graphite,[x,42,z],19,25,[-Math.PI/2,0,0],20);details.disc(T.alloy,[x,55,z],15,7,[-Math.PI/2,0,0],20)};
 const make=(builder,material)=>{if(!builder.xyz.length)return;const mesh=new Mesh(builder.build(),material);mesh.castShadow=true;root.add(mesh);added.push(mesh)};
 if(id==="racer"){
   structure.block(T.fibre,[0,13,0],[78,13,104],[0,Math.PI/4,0],8);
   structure.block(T.fibre,[0,24,0],[78,13,104],[0,-Math.PI/4,0],8);
   details.block(T.orange,[0,34,0],[50,8,66],[0,0,0],7);
   details.disc(T.graphite,[0,39,-60],17,25,[-Math.PI/2,0,0],20);
   optics.disc(T.glass,[0,39,-77],12,4,[-Math.PI/2,0,0],20);
   beam(details,T.graphite,[0,30,50],[0,85,80],5);
 }else if(id==="cine"){
   structure.block(T.graphite,[0,20,0],[120,24,124],[0,0,0],14);
   details.disc(T.alloy,[0,-66,-55],32,12,[-Math.PI/2,0,0],24);
   optics.disc(T.glass,[0,-83,-55],27,9,[-Math.PI/2,0,0],24);
   for(const side of [-1,1]){beam(structure,T.graphite,[side*77,-10,-80],[side*77,-95,-80],9);beam(structure,T.graphite,[side*77,-95,-80],[side*77,-95,95],9)}
 }else if(id==="cargo"){
   structure.block(T.graphite,[0,18,0],[122,29,133],[0,0,0],16);
   structure.block(T.ash,[0,-102,0],[120,65,136],[0,0,0],9);
   details.block(T.orange,[0,-105,-70],[100,13,8],[0,0,0],2);
   for(const side of [-1,1]){beam(structure,T.alloy,[side*83,-25,-95],[side*83,-100,-95],10);beam(structure,T.alloy,[side*83,-100,-95],[side*83,-100,95],11)}
 }else if(id==="long"){
   structure.block(T.fog,[0,14,0],[72,37,235],[0,0,0],28);
   details.block(T.graphite,[0,49,10],[55,20,120],[0,0,0],11);
   beam(details,T.alloy,[0,59,15],[0,122,15],6);
   details.disc(T.pearl,[0,125,15],19,11,[-Math.PI/2,0,0],18);
 }
 // Original YJ-4 remains intact; larger variants get their own additional motor assemblies.
 if(id==="cine"||id==="cargo"||id==="long"){
   const count=id==="long"?4:config.count,radius=id==="long"?225:205;
   for(let j=0;j<count;j++){
     const a=2*Math.PI*j/count+Math.PI/4,x=Math.cos(a)*radius,z=Math.sin(a)*radius;
     beam(structure,T.fibre,[Math.cos(a)*35,23,Math.sin(a)*35],[x,42,z],id==="cargo"?15:9);
     motor(x,z);
     const prop=new Mesh(bladeGeometry(j%2?1:-1),new MeshStandardMaterial({vertexColors:true,metalness:.18,roughness:.43,side:2}));
     prop.position.set(x*.001,.063,z*.001);
     root.add(prop);added.push(prop);rotors.push({mesh:prop,spin:j%2?1:-1});
     const blur=new Mesh(blurGeometry(),new MeshBasicMaterial({vertexColors:true,transparent:true,opacity:.27,depthWrite:false,side:2}));
     blur.position.copy(prop.position);root.add(blur);added.push(blur);rotors[rotors.length-1].blur=blur;
   }
 }
 make(structure,new MeshStandardMaterial({vertexColors:true,roughness:.48,metalness:.28,side:2}));
 make(details,new MeshStandardMaterial({vertexColors:true,roughness:.34,metalness:.36,side:2}));
 make(optics,new MeshStandardMaterial({vertexColors:true,roughness:.13,metalness:.26,side:2}));
 let disposed=false;
 return {root,id,update(time,throttle=0.25,tilt=0,roll=0,yaw=0,battery=100,wind=0){
  if(disposed)return;original.update(time,throttle,tilt,roll,yaw,battery,wind);
  for(const item of rotors){item.mesh.rotation.y=time*42*item.spin;item.blur.rotation.y=-time*15*item.spin;item.blur.visible=throttle>.12}
 },dispose(){
  if(disposed)return;disposed=true;original.dispose();
  for(const mesh of added){mesh.geometry.dispose();mesh.material.dispose()}
 }};
}
export const DroneFactory=Object.freeze({createDroneMesh,normalizeDroneId,config:CONFIG});
window.DroneFactory=DroneFactory;
