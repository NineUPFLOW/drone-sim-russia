// Game-only class mechanics, stepped by the same fixed timestep as flight physics.
const clamp=(v,min,max)=>Math.max(min,Math.min(max,v));
const smooth=(a,b,k,dt)=>a+(b-a)*(1-Math.exp(-k*dt));
export const ABILITIES={
 scout:"Оптический зум 3×", racer:"Форсаж", cine:"Кино-стабилизация",
 cargo:"Лебёдка", long:"Крейсерский автопилот"
};
export class FlightAbility {
 constructor(id){
  this.id=id;this.active=false;this.remaining=0;this.cooldown=0;
  this.zoomFactor=1;this.boost=0;this.cable=0;this.cargoMode="attached";
  this.swingX=0;this.swingZ=0;this.swingVX=0;this.swingVZ=0;
 }
 toggle(sim){
  const b=sim.body;
  if(sim.grounded||sim.result||sim.returning||sim.assisted||sim.braking){sim.toast("Способность доступна в ручном полёте");return}
  switch(this.id){
   case "scout":
    this.active=!this.active;
    if(this.active){this.previousView=sim.fpv;this.previousZoom=sim.zoom;sim.fpv=true;sim.zoom=1}
    else {sim.fpv=this.previousView;sim.zoom=this.previousZoom}
    break;
   case "racer":
    if(this.cooldown>0||this.active){sim.toast("Форсаж: "+Math.ceil(this.remaining||this.cooldown)+" с");return}
    if(b.battery<12){sim.toast("Недостаточно заряда");return}
    this.active=true;this.remaining=3;this.cooldown=0;break;
   case "cine":this.active=!this.active;break;
   case "cargo":
    if(this.cargoMode==="released"){sim.toast("Контейнер уже отцеплен");return}
    if(this.cargoMode==="lowering"){sim.toast("Лебёдка опускает контейнер");return}
    if(this.cargoMode==="lowered"){
     this.cargoMode="released";this.active=false;
     this.package={x:b.pos.x,y:b.pos.y-.13-this.cable,z:b.pos.z,vx:b.vel.x,vy:b.vel.y,vz:b.vel.z,landed:false};
     sim.toast("Контейнер отцеплен");return
    }
    if(sim.gap<2){sim.toast("Поднимитесь выше для работы лебёдки");return}
    this.cargoMode="lowering";this.active=true;sim.toast("Лебёдка: опускаем контейнер");return;
   case "long":
    if(!this.active){this.altitude=b.pos.y;this.cruiseSpeed=clamp(b.speed||8,4,18);this.heading=b.heading;this.manualGrace=.55}
    this.active=!this.active;break;
  }
  sim.toast(ABILITIES[this.id]+(this.active?" · включено":" · выключено"));
 }
 before(sim,dt,command,manual){
  const b=sim.body;
  this.manualGrace=Math.max(0,(this.manualGrace??0)-dt);
  if(this.id==="long"&&this.active&&(manual&&this.manualGrace===0||command||sim.returning||sim.assisted||sim.braking)){
   this.active=false;sim.toast("Крейсерский режим выключен");
  }
  if(this.id==="racer"){
   if(this.active){this.remaining=Math.max(0,this.remaining-dt);if(!this.remaining||sim.returning||sim.assisted||sim.braking){this.active=false;this.cooldown=8}}
   else this.cooldown=Math.max(0,this.cooldown-dt);
  }
  if(this.id==="scout"&&this.active&&!sim.fpv){this.active=false;sim.zoom=this.previousZoom}
  this.zoomFactor=smooth(this.zoomFactor,this.id==="scout"&&this.active?3:1,5,dt);
  this.boost=smooth(this.boost,this.id==="racer"&&this.active?1:0,7,dt);
  if(this.id==="long"&&this.active)return {x:Math.sin(this.heading)*this.cruiseSpeed,z:-Math.cos(this.heading)*this.cruiseSpeed,y:clamp((this.altitude-b.pos.y)*1.6,-3,3),heading:this.heading};
  return command;
 }
 after(sim,dt){
  if(this.id!=="cargo")return;
  const b=sim.body;
  if(this.cargoMode==="lowering"){
   this.cable=Math.min(1.2,Math.max(0,sim.gap-.25),this.cable+dt*.65);
   if(this.cable>=1.2){this.cargoMode="lowered";sim.toast("Контейнер опущен · E — отцепить")}
  }
  // Damped pendulum driven by the simulated airframe's acceleration.
  const len=.18+this.cable,cos=Math.cos(b.heading),sin=Math.sin(b.heading);
  const ax=b.acc.x*cos+b.acc.z*sin,az=-b.acc.x*sin+b.acc.z*cos;
  this.swingVX+=(-9.81/len*Math.sin(this.swingX)-2.4*this.swingVX-ax/len)*dt;
  this.swingVZ+=(-9.81/len*Math.sin(this.swingZ)-2.4*this.swingVZ-az/len)*dt;
  this.swingX=clamp(this.swingX+this.swingVX*dt,-.65,.65);
  this.swingZ=clamp(this.swingZ+this.swingVZ*dt,-.65,.65);
  const p=this.package;
  if(p&&!p.landed){
   p.vy-=9.81*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.z+=p.vz*dt;
   const top=sim.world.surface(p.x,p.z,p.y+.5).top+.08;
   if(p.y<=top){p.y=top;p.landed=true}
  }
 }
 get damping(){return this.id==="cine"&&this.active ? .27 : 1}
 get power(){return this.id==="racer"?1+.5*this.boost:1}
 get economy(){return this.id==="long"&&this.active ? .67 : this.id==="racer" ? 1+.55*this.boost : 1}
 get label(){return this.id==="cargo"?({attached:"Лебёдка",lowering:"Опускание…",lowered:"Отцепить груз",released:"Груз отцеплен"}[this.cargoMode]):ABILITIES[this.id]}
 get detail(){return this.id==="racer"?(this.active?Math.ceil(this.remaining)+" с":this.cooldown>0?"КД "+Math.ceil(this.cooldown)+" с":"Готов"):this.id==="cargo"?(this.cargoMode==="lowered"?"E — сброс":this.cargoMode==="released"?"Завершено":this.cargoMode==="lowering"?"В работе":"E — опустить"):this.active?"Включено":"Готов"}
 status(){return {id:this.id,label:this.label,detail:this.detail,active:this.active,disabled:this.id==="racer"&&(this.cooldown>0||this.active)||this.id==="cargo"&&["lowering","released"].includes(this.cargoMode)}}
}
