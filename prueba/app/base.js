/* Lo común a la app del socio y al portal de gestión: ingreso, hojas, avisos y botones. */
(()=>{
const N=window.NUBE,$=(s,r=document)=>r.querySelector(s),h=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const kb=(a,t,c='go',v='',x='')=>`<button type="button" class="${c}" data-k="${a}" data-v="${h(v)}" ${x}>${t}</button>`;
const LOGO='<svg class="mk" aria-hidden="true"><use href="#kn"/></svg>',I={x:'M6 6l12 12M18 6L6 18',r:'M9 5l7 7-7 7',l:'M15 5l-7 7 7 7',mas:'M12 5v14M5 12h14',ok:'M5 13l4 4L19 7',rot:'M4 12a8 8 0 0 1 14-5l2 2M20 4v5h-5M20 12a8 8 0 0 1-14 5l-2-2M4 20v-5h5'},ic=k=>`<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="${I[k]}"/></svg>`;
const f0=(d,o={day:'numeric',month:'short',year:'numeric'})=>d?new Date(d.length>10?d:d+'T12:00').toLocaleDateString('es-AR',o):'',pesos=n=>'$ '+Number(n||0).toLocaleString('es-AR',{maximumFractionDigits:2}),dif=(a,b)=>Math.round((new Date(b.slice(0,10)+'T12:00')-new Date(a.slice(0,10)+'T12:00'))/864e5);
let tt;const toast=m=>{let t=$('#ktoast');(D?.open?D:document.body).append(t);t.textContent=m;t.hidden=false;clearTimeout(tt);tt=setTimeout(()=>t.hidden=true,3600)};
const campo=(k,l,x='',v='')=>`<label>${l}<input name="${k}" ${x} value="${h(v)}"></label>`,clave=(k,l,ac,ay='')=>`<label>${l}<span class="kpw"><input name="${k}" type="password" autocomplete="${ac}" required minlength="${ac=='new-password'?6:1}" maxlength="72"><button type="button" data-k="ver" aria-label="Mostrar contraseña" aria-pressed="false">Ver</button></span>${ay?`<span class="s" style="color:var(--soft)">${ay}</span>`:''}</label>`;
const pie=t=>`<p class="ker" role="alert"></p><button class="go">${t}</button>`;
let D;const hoja=(t,c)=>{if(!D){D=document.createElement('dialog');D.className='kho';D.setAttribute('aria-label','Panel');document.body.append(D);D.addEventListener('click',e=>{if(e.target==D)D.close()});D.addEventListener('close',()=>{const t=$('#ktoast');document.body.append(t)})}D.querySelector('#ktoast')&&document.body.append($('#ktoast'));D.innerHTML=`<div class="sh"><header><h2>${h(t)}</h2><button type="button" class="ib" data-k="cierra" aria-label="Cerrar">${ic('x')}</button></header>${c}</div>`;if(!D.open)D.showModal();D.scrollTop=0},cierra=()=>D?.open&&D.close();
/* ---------- pantallas antes de entrar ---------- */
const X={yo:N.LS.g('cuenta'),em:'',sigue:null,marca:'Deporte y Salud'};let R;
const P={
 entrar:()=>`${X.lema||''}<form data-f="entrar">${campo('email','Email','type="email" autocomplete="username" inputmode="email" required',X.em)}${clave('clave','Contraseña','current-password')}<p class="ker" role="alert"></p><button class="go">Ingresar</button>${kb('v','Olvidé mi contraseña','tx','olvide')}</form>${X.alta?`<div class="kot"><p>¿Todavía no tenés cuenta?</p>${kb('v','Registrarme','b2','alta')}</div>`:''}`,
 olvide:()=>`<form data-f="olvide"><h1>Contraseña <em>nueva.</em></h1><p>Avisamos al equipo de Koena. Te pasan una contraseña temporal y la cambiás al ingresar.</p>${campo('email','Tu email','type="email" autocomplete="username" inputmode="email" required',X.em)}<p class="ker" role="alert"></p><button class="go">Pedirla</button>${kb('v','Volver','tx','entrar')}</form>`,
 pedida:()=>`<div class="kot"><h1>Pedido <em>enviado.</em></h1><p>Si ese email tiene cuenta, el equipo ya ve tu pedido. Escribiles para que te pasen la contraseña temporal.</p>${kb('v','Volver a ingresar','go','entrar')}</div>`,
 cambiar:()=>`<form data-f="cambiar"><h1>Elegí tu <em>contraseña.</em></h1><p>La temporal sirve solo para entrar esta vez.</p><input type="hidden" autocomplete="username" value="${h(X.yo.email)}">${clave('actual','Contraseña temporal','current-password')}${clave('nueva','Contraseña nueva','new-password','Al menos 6 caracteres.')}<p class="ker" role="alert"></p><button class="go">Guardar y entrar</button>${kb('salir','Cerrar sesión','tx')}</form>`,
 suspendido:()=>`<div class="kot"><h1>Tu cuenta está <em>en pausa.</em></h1><p>Tus datos siguen guardados. Hablá con el equipo de Koena para volver a activarla.</p>${kb('reintentar','Probar de nuevo')}${kb('salir','Cerrar sesión','tx')}</div>`,
 sinred:()=>`<div class="kot"><h1>No pude <em>conectar.</em></h1><p>La primera vez hace falta internet para traer tus datos.</p>${kb('reintentar','Probar de nuevo')}${N.hay()?kb('salir','Cerrar sesión','tx'):''}</div>`
};
function pinta(v,ancho){if(!R){R=document.createElement('div');R.id='kn-in';document.body.append(R)}R.innerHTML=`<div class="ola"></div><div class="kbx ${ancho?'w':''}"><header>${LOGO}<div><b>Koena</b><span>${X.marca}</span></div></header>${P[v]()}</div>`;R.dataset.v=v;R.scrollTop=0;$('#sp')?.classList.add('off')}
const FM={
 async entrar(d){X.em=d.email;await N.entra(d.email,d.clave);await X.sigue()},
 async olvide(d){await N.fn('olvide',{email:d.email},0);pinta('pedida')},
 async cambiar(d){await N.fn('miclave',{actual:d.actual,nueva:d.nueva});await N.entra(X.yo.email,d.nueva);await X.sigue()},
 async clave(d){await N.fn('miclave',{actual:d.actual,nueva:d.nueva});await N.entra(X.yo.email,d.nueva);cierra();toast('Contraseña cambiada. Se cerraron las otras sesiones.')}
};
const K={v:v=>{const e=$('[name=email]',R);if(e)X.em=e.value;pinta(v)},reintentar:()=>X.sigue(),cierra,
 ver:(v,b)=>{const i=b.previousElementSibling,m=i.type=='password';i.type=m?'text':'password';b.textContent=m?'Ocultar':'Ver';b.setAttribute('aria-pressed',m)},
 salir:async()=>{if(!R&&!D?.open)return hoja('Cerrar sesión',`<p>Tus datos quedan guardados en tu cuenta.</p><div class="row">${kb('cierra','Me quedo','b2')}${kb('salir','Cerrar sesión')}</div>`);await N.sale()},
 miclave:()=>hoja('Cambiar contraseña',`<form data-f="clave"><input type="hidden" autocomplete="username" value="${h(X.yo.email)}">${clave('actual','Contraseña actual','current-password')}${clave('nueva','Contraseña nueva','new-password','Al menos 6 caracteres.')}${pie('Cambiar')}</form>`),
 async copiar(c){try{await navigator.clipboard.writeText(c);toast('Copiada')}catch{toast('No pude copiar. Mantené apretado el texto.')}}};
document.addEventListener('submit',async e=>{const k=e.target.dataset?.f;if(!k||!FM[k])return;e.preventDefault();const fm=e.target,b=$('button.go',fm),er=$('.ker',fm);if(b?.disabled)return;if(b)b.disabled=true;if(er)er.textContent='';try{await FM[k](Object.fromEntries(new FormData(fm)),fm)}catch(x){const m=x.message||'No se pudo completar.';if(er?.isConnected)er.textContent=m;else toast(m)}finally{if(b)b.disabled=false}});
document.addEventListener('click',async e=>{const b=e.target.closest?.('[data-k]');if(!b||b.disabled)return;const f=K[b.dataset.k];if(!f)return;b.disabled=true;try{await f(b.dataset.v,b)}catch(x){console.error(x);toast(x.message||'No se pudo completar.')}finally{b.disabled=false}});
const carga=async L=>{for(const s of L)await new Promise((ok,no)=>{const e=document.createElement('script');e.src=s+'.js?v='+(window.KN_CFG.v||1);e.onload=ok;e.onerror=()=>no(Error('No pude cargar la app.'));document.body.append(e)})};
window.KB={N,$,h,kb,ic,LOGO,f0,pesos,dif,toast,campo,clave,pie,hoja,cierra,X,P,FM,K,pinta,carga,quita(){R?.remove();R=null},hoja_:()=>D,raiz:()=>R};
})();
