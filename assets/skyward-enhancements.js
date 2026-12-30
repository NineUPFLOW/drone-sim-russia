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
    const status=()=>{const txt=hud.innerText||'';const low=/заряд|батарея/i.test(txt)&&/низ|крит/i.test(txt);radio.classList.toggle('active',low||state.camera==='fpv'&&Math.random()<.04);};
    status();setInterval(status,700);
  }
  const scan=()=>document.querySelectorAll('.hud').forEach(mount);
  new MutationObserver(scan).observe(document.documentElement,{subtree:true,childList:true}); scan();
  window.skywardEnhancements={state};
})();
