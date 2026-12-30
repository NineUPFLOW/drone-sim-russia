/* SKYWARD world-life layer: lightweight DOM HUD enhancements with no external assets. */
(() => {
  const state={sound:true,camera:'chase',poiOpen:false};
  const once=(root,sel,make)=>{if(root.querySelector(sel))return root.querySelector(sel);const el=make();root.append(el);return el};
  const dispatch=(code)=>window.dispatchEvent(new KeyboardEvent('keydown',{code,bubbles:true}));
  function mount(hud){
    if(hud.dataset.skywardLife)return; hud.dataset.skywardLife='1';
    const top=once(hud,'.skyward-life-top',()=>{const d=document.createElement('div');d.className='skyward-life-top';return d});
    const camera=once(top,'[data-testid="sky-camera-toggle"]',()=>{const b=document.createElement('button');b.dataset.testid='sky-camera-toggle';b.type='button';b.textContent='Камера · 3-е лицо';b.onclick=()=>{dispatch('KeyC');state.camera=state.camera==='chase'?'fpv':'chase';b.textContent=state.camera==='chase'?'Камера · 3-е лицо':'Камера · FPV'};return b});
    const poi=once(hud,'.skyward-poi-panel',()=>{const d=document.createElement('div');d.className='skyward-poi-panel';d.innerHTML='<strong>ТОЧКИ В ЗОНЕ</strong><button data-poi="charge">⚡ Зарядная площадка</button><button data-poi="ring">◎ Тренировочные кольца</button><button data-poi="cargo">▣ Зона сброса</button>';d.addEventListener('click',e=>{const b=e.target.closest('[data-poi]');if(!b)return; if(b.dataset.poi==='cargo')dispatch('KeyE'); else {const session=window.__skywardSession; if(session?.sim?.toast)session.sim.toast(b.dataset.poi==='charge'?'Зарядная площадка отмечена':'Тренировочные кольца отмечены');}});return d});
    const radio=once(hud,'.skyward-radio-noise',()=>{const d=document.createElement('div');d.className='skyward-radio-noise';d.setAttribute('aria-hidden','true');return d});
    const status=()=>{const txt=hud.innerText||'';const live=window.__skywardSession?.sim?.status?.(window.__skywardSession.settings,0)?.poi;if(live){d.querySelectorAll('[data-poi]').forEach(b=>{const key=b.dataset.poi;const n=live[key];if(Number.isFinite(n)){const dx=window.__skywardSession.sim.body.pos.x-(key==='charge'?window.__skywardSession.sim.poi.charge.x:key==='ring'?window.__skywardSession.sim.poi.ring.x:window.__skywardSession.sim.poi.cargo.x);const dz=window.__skywardSession.sim.body.pos.z-(key==='charge'?window.__skywardSession.sim.poi.charge.z:key==='ring'?window.__skywardSession.sim.poi.ring.z:window.__skywardSession.sim.poi.cargo.z);const a=Math.atan2(-dx,dz)-live.heading;const dirs=['С','СВ','В','ЮВ','Ю','ЮЗ','З','СЗ'];const dir=dirs[(Math.round((a+Math.PI)/(Math.PI/4))+8)%8];b.textContent=(key==='charge'?'⚡ Зарядная площадка':key==='ring'?'◎ Тренировочные кольца':'▣ Зона сброса')+' · '+n+' м · '+dir}})}const low=/заряд|батарея/i.test(txt)&&/низ|крит/i.test(txt);radio.classList.toggle('active',low||state.camera==='fpv'&&Math.random()<.04);};
    const pause=document.querySelector('.pause-card .extras');if(pause&&!pause.querySelector('[data-testid=\"pause-sound\"]')){const b=document.createElement('button');b.dataset.testid='pause-sound';b.textContent='Звук: Вкл/Выкл';b.onclick=()=>document.querySelector('[data-testid=\"motor-sound\"]')?.click();pause.append(b)}status();setInterval(status,700);
  }
  const scan=()=>document.querySelectorAll('.hud').forEach(mount);
  new MutationObserver(scan).observe(document.documentElement,{subtree:true,childList:true}); scan();
  window.skywardEnhancements={state};
})();
