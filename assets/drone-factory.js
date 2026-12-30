import {createOriginalDrone,GeometryBuilder,droneMaterials as T,rotorPositions,bladeGeometry,blurGeometry,beamTransform} from "./scene-CJL7qNUR.js";
import {M as MeshStandardMaterial,c as MeshBasicMaterial,g as Mesh,b as Matrix4,G as Group,ai as CylinderGeometry} from "./sky-C15sxQmf.js";
const CONFIG={
 scout:{name:"YJ-4 Разведчик",scale:1,accent:"#7fd4ff",count:4},
 racer:{name:"СТРИЖ-FPV",scale:.92,accent:"#2b2f36",count:4},
 cine:{name:"АЛТАЙ C8",scale:1.08,accent:"#e2e8f0",count:8},
 cargo:{name:"ГРУЗ-800",scale:1.13,accent:"#ea580c",count:8},
 long:{name:"КУРЬЕР LR",scale:1,accent:"#c2a878",count:4}
};
const ALIASES={yj4:"scout",strizh:"racer",altay:"cine",gruz:"cargo",courier:"long"};
export function normalizeDroneId(id){const key=String(id||"scout").toLowerCase();return CONFIG[key]?key:ALIASES[key]||"scout"}
export function createDroneMesh(droneId="scout",colorHex){
 const id=normalizeDroneId(droneId),config=CONFIG[id];
 let savedColor="";try{savedColor=localStorage.getItem("skyward.droneColor."+id)||""}catch{}
 const requested=colorHex||savedColor||config.accent;
 const accent=/^#[0-9a-f]{6}$/i.test(requested||"")?requested:config.accent;
 const original=createOriginalDrone({scale:config.scale,accent});
 const root=original.root;root.name=config.name;
 // The survey airframe is only correct for YJ-4. Other classes hide it and
 // build their own silhouette below, so the fleet does not share one body.
 if(id!=="scout"){
  for(const name of ["Airframe","Stabilized camera","Navigation and status lamps"]){const part=original.root.getObjectByName(name);if(part)part.visible=false}
  if(id!=="racer")for(const name of ["CW propellers","CCW propellers","Rotor exposure"]){const part=original.root.getObjectByName(name);if(part)part.visible=false}
 }
 const added=[],rotors=[],navLights=[];let payload,box,cable;
 // Broad, independent painted surfaces remain legible on every airframe.
 // GeometryBuilder uses millimetres and converts them to metres at build().
 const paint=id==="scout"?null:new GeometryBuilder();
 if(paint){
 const hull=id==="racer"?[86,15,105]:id==="cargo"?[135,34,142]:id==="cine"?[123,30,125]:id==="long"?[78,37,177]:[100,30,126];
 const centerY=id==="racer"?37:id==="long"?39:29;
 paint.block(T.pearl,[0,centerY,0],hull,[0,0,0],Math.min(hull[1]*.45,12));
 // Side fairings, nose cone and top deck are separate visible painted panels.
 for(const side of [-1,1]){
  paint.block(T.pearl,[side*(hull[0]*.39),centerY+5,-6],[hull[0]*.26,16,hull[2]*.7],[0,0,0],6);
  paint.block(T.pearl,[side*(hull[0]*.23),centerY+17,10],[hull[0]*.27,5,hull[2]*.56],[0,0,0],3);
 }
 paint.block(T.pearl,[0,centerY+3,-hull[2]*.49],[hull[0]*.58,20,hull[2]*.24],[0,0,0],7);
 // Motor-cap / arm-color bands make the finish visible from above.
 const paintMotors=id==="cine"||id==="cargo"?8:4;
 const armRadius=id==="long"?175:id==="cargo"?186:id==="cine"?178:143;
 for(let j=0;j<paintMotors;j++){
  const a=2*Math.PI*j/paintMotors+Math.PI/4,x=Math.cos(a)*armRadius,z=Math.sin(a)*armRadius;
  paint.disc(T.pearl,[x,55,z],15,5,[-Math.PI/2,0,0],20);
  paint.block(T.pearl,[x*.67,41,z*.67],[16,5,29],[0,-a,0],3);
 }
 const paintedMaterial=new MeshStandardMaterial({color:accent,vertexColors:false,metalness:.25,roughness:.35,side:2});
 const paintedMesh=new Mesh(paint.build(),paintedMaterial);
 paintedMesh.name="Aircraft paint — hull, fairings, nose and motor caps";
 paintedMesh.castShadow=true;root.add(paintedMesh);added.push(paintedMesh);
 }
 const structure=new GeometryBuilder(),details=new GeometryBuilder(),optics=new GeometryBuilder();
 const beam=(builder,material,start,end,width)=>{
   const {matrix,length}=beamTransform(start,end);
   builder.loft(material,matrix,[[0,width,-width/2,width/2,width*.38],[length,width,-width/2,width/2,width*.38]],2);
 };
 const motor=(x,z)=>{structure.disc(T.graphite,[x,42,z],12,14,[-Math.PI/2,0,0],20);details.disc(T.alloy,[x,50,z],12,5,[-Math.PI/2,0,0],20)};
 const make=(builder,material)=>{if(!builder.xyz.length)return;const mesh=new Mesh(builder.build(),material);mesh.castShadow=true;root.add(mesh);added.push(mesh)};
 if(id==="racer"){
   structure.block(T.fibre,[0,19,0],[92,9,112],[0,Math.PI/4,0],7);
   structure.block(T.fibre,[0,19,0],[92,9,112],[0,-Math.PI/4,0],7);
   for(let j=0;j<4;j++){const a=2*Math.PI*j/4+Math.PI/4,x=Math.cos(a)*143,z=Math.sin(a)*143;beam(structure,T.fibre,[0,21,0],[x,42,z],4.6);motor(x,z)}
   details.block(T.dark,[0,27,2],[34,12,54],[0,0,0],5);
   details.block(T.orange,[0,35,-39],[30,16,26],[Math.PI/6,0,0],4);
   optics.disc(T.glass,[0,37,-54],10,4,[Math.PI/2,0,0],20);
   beam(details,T.graphite,[0,40,8],[0,64,16],1.6);
 }else if(id==="cine"){
   structure.block(T.graphite,[0,20,0],[120,24,124],[0,0,0],14);
   details.disc(T.alloy,[0,-66,-55],32,12,[-Math.PI/2,0,0],24);
   optics.disc(T.glass,[0,-83,-55],27,9,[-Math.PI/2,0,0],24);
   for(const side of [-1,1]){beam(structure,T.graphite,[side*65,-10,-65],[side*65,-67,-65],4.5);beam(structure,T.graphite,[side*65,-67,-65],[side*65,-67,75],5)}
 }else if(id==="cargo"){
   structure.block(T.graphite,[0,18,0],[122,29,133],[0,0,0],16);
   payload=new Group();payload.position.y=-.035;root.add(payload);
   box=new Group();box.position.y=-.067;payload.add(box);
   const cargoFrame=new GeometryBuilder();
   cargoFrame.block(T.graphite,[0,0,0],[120,65,136],[0,0,0],9);
   cargoFrame.block(T.orange,[0,-4,-70],[100,13,8],[0,0,0],2);
   const cargoMesh=new Mesh(cargoFrame.build(),new MeshStandardMaterial({vertexColors:true,roughness:.48,metalness:.25,side:2}));
   box.add(cargoMesh);added.push(cargoMesh);
   cable=new Mesh(new CylinderGeometry(.0018,.0018,1,8),new MeshStandardMaterial({color:0x55595e,roughness:.55,metalness:.45}));
   cable.position.y=-.0335;cable.scale.y=.067;payload.add(cable);added.push(cable);
   for(const side of [-1,1]){beam(structure,T.alloy,[side*73,-25,-85],[side*73,-73,-85],5);beam(structure,T.alloy,[side*73,-73,-85],[side*73,-73,85],6)}
 }else if(id==="long"){
   structure.block(T.fog,[0,12,0],[62,33,196],[0,0,0],30);
   details.block(T.graphite,[0,31,-84],[38,17,58],[0,0,0],22);
   details.block(T.graphite,[0,34,80],[10,38,52],[0,0,0],12);
   details.block(T.alloy,[0,39,17],[48,11,96],[0,0,0],10);
   beam(details,T.alloy,[0,44,22],[0,68,22],2.2);
   details.disc(T.dark,[0,69,22],4,6,[-Math.PI/2,0,0],12);
 }
 // Original YJ-4 remains intact; larger variants get their own additional motor assemblies.
 if(id==="cine"||id==="cargo"||id==="long"){
   const count=id==="long"?4:config.count,radius=id==="long"?175:id==="cargo"?186:178;
   for(let j=0;j<count;j++){
     const a=2*Math.PI*j/count+Math.PI/4,x=Math.cos(a)*radius,z=Math.sin(a)*radius;
     beam(structure,T.fibre,[Math.cos(a)*35,23,Math.sin(a)*35],[x,42,z],id==="cargo"?8:5.5);
     motor(x,z);
     const prop=new Mesh(bladeGeometry(j%2?1:-1),new MeshStandardMaterial({vertexColors:true,metalness:.18,roughness:.43,side:2}));
     prop.position.set(x*.001,.063,z*.001);
     root.add(prop);added.push(prop);rotors.push({mesh:prop,spin:j%2?1:-1});
     const blur=new Mesh(blurGeometry(),new MeshBasicMaterial({color:0xe4eef7,transparent:true,opacity:.08,depthWrite:false,side:2,blending:2}));
     blur.position.copy(prop.position);root.add(blur);added.push(blur);rotors[rotors.length-1].blur=blur;
   }
 }
 make(structure,new MeshStandardMaterial({vertexColors:true,roughness:.48,metalness:.28,side:2}));
 make(details,new MeshStandardMaterial({vertexColors:true,roughness:.34,metalness:.36,side:2}));
 make(optics,new MeshStandardMaterial({vertexColors:true,roughness:.13,metalness:.26,side:2}));
 if(id!=="scout"){
  const hullSpan=id==="long"?78:id==="cargo"?135:id==="cine"?123:86,span=id==="long"?177:id==="cargo"?142:id==="cine"?125:105;
  for(const [side,color,phase] of [[-1,0xff3b30,0],[1,0x35e08a,1.7]]){
   const light=new Mesh(new CylinderGeometry(.005,.005,.013,8),new MeshBasicMaterial({color,toneMapped:false}));
   light.position.set(side*hullSpan*.44*.001,.046,-span*.47*.001);
   root.add(light);added.push(light);navLights.push({mesh:light,phase});
  }
 }
 let disposed=false;
 return {root,id,createDroppedPayload(){return box?.clone(true)},update(time,throttle=0.25,tilt=0,roll=0,yaw=0,battery=100,wind=0,ability){
  if(disposed)return;original.update(time,throttle,tilt,roll,yaw,battery,wind);
  if(payload){const length=ability?.cable??0;payload.visible=ability?.cargoMode!=="released";payload.rotation.set(ability?.swingZ??0,0,-(ability?.swingX??0));box.position.y=-.067-length;cable.scale.y=.067+length;cable.position.y=-cable.scale.y/2}
  for(const item of rotors){item.mesh.rotation.y=time*42*item.spin;item.blur.rotation.y=-time*15*item.spin;item.blur.visible=throttle>.32;item.blur.material.opacity=.04+throttle*.1}
  for(const item of navLights)item.mesh.visible=Math.sin(time*3.2+item.phase)>-.25;
 },dispose(){
  if(disposed)return;disposed=true;original.dispose();
  for(const mesh of added){mesh.geometry.dispose();mesh.material.dispose()}
 }};
}
export const DroneFactory=Object.freeze({createDroneMesh,normalizeDroneId,config:CONFIG});
window.DroneFactory=DroneFactory;
