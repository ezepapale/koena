/* Cuenta y sincronización de KOENA. Sesión, llamadas al servidor y una copia local que funciona sin señal. */
(()=>{
const C=window.KN_CFG,LS={g(k){try{return JSON.parse(localStorage.getItem('kn.'+k))}catch{return null}},s(k,v){try{v==null?localStorage.removeItem('kn.'+k):localStorage.setItem('kn.'+k,JSON.stringify(v));return 1}catch{return 0}}};
let ses=LS.g('ses'),ref=null;
class Err extends Error{constructor(m,s,c){super(m);this.s=s;this.c=c}}
const red=async(p,o)=>{let r;try{r=await fetch(C.url+p,o)}catch{throw new Err('Sin conexión. Revisá internet y probá de nuevo.',0)}const t=await r.text();let j=null;try{j=t?JSON.parse(t):null}catch{}if(!r.ok)throw new Err(j?.error||j?.message||j?.msg||'No se pudo completar.',r.status,j?.error_code||j?.code);return j};
const H=t=>({apikey:C.key,'Content-Type':'application/json',Authorization:'Bearer '+(t||C.key)});
const pon=j=>{ses={at:j.access_token,rt:j.refresh_token,ex:Date.now()+(j.expires_in-60)*1000,id:j.user.id};LS.s('ses',ses)};
/* un solo refresco a la vez, también entre pestañas */
async function renueva(){const f=async()=>{const g=LS.g('ses');if(g&&g.rt!=ses?.rt)ses=g;if(ses?.ex>Date.now())return;try{pon(await red('/auth/v1/token?grant_type=refresh_token',{method:'POST',headers:H(),body:JSON.stringify({refresh_token:ses.rt})}))}catch(e){if(e.s>=400&&e.s<500&&e.s!=429){ses=null;LS.s('ses',null);fuera()}throw e}};return ref=ref||(navigator.locks?navigator.locks.request('kn-ses',f):f()).finally(()=>ref=null)}
const token=async()=>{if(!ses)throw new Err('Ingresá de nuevo.',401);if(ses.ex<Date.now())await renueva();return ses.at};
const rpc=async(f,a={})=>{const go=async()=>red('/rest/v1/rpc/'+f,{method:'POST',headers:H(await token()),body:JSON.stringify(a)});try{return await go()}catch(e){if(e.s!=401||!ses)throw e;ses.ex=0;return go()}};
const fn=async(a,b={},con=1)=>red('/functions/v1/koena',{method:'POST',headers:H(con?await token():''),body:JSON.stringify({a,...b})});
let fuera=()=>{};
/* ---------- copia local ---------- */
let M={},cola={},desde=null,ls=new Set,sub=0,id=null,tm=null;
const cl=x=>JSON.parse(JSON.stringify(x)),guarda=()=>LS.s('d.'+id,{M,cola,desde}),avisa=r=>{for(const f of ls)f(r)};
function abre(u){id=u;const g=LS.g('d.'+u)||{};M=g.M||{};cola=g.cola||{};desde=g.desde||null}
async function sube(){if(sub||!id)return;sub=1;clearTimeout(tm);try{for(;;){const r=Object.keys(cola)[0];if(!r)break;const n=cola[r];await rpc('docs_guardar',{p_ruta:r,p_data:M[r]??null});if(cola[r]===n){delete cola[r];if(M[r]===null)delete M[r]}guarda()}}catch(e){if(e.s==400){const r=Object.keys(cola)[0];console.warn('no se guardó',r,e.message);const n=cola[r];delete cola[r];if(Object.keys(cola).length)setTimeout(sube,50);cola[r]=n}tm=setTimeout(sube,20000)}finally{sub=0}}
let baj=null;const baja=()=>baj=baj||(async()=>{const j=await rpc('docs_traer',{p_desde:desde}),c=[];for(const{r,d}of j.docs){if(r in cola)continue;if(JSON.stringify(M[r])==JSON.stringify(d))continue;if(d===null)delete M[r];else M[r]=d;c.push(r)}desde=j.hasta;guarda();c.forEach(avisa)})().finally(()=>baj=null);
const pone=(r,v)=>{M[r]=v===null?null:cl(v);cola[r]=Date.now()+Math.random();if(!guarda())throw{code:'quota_exceeded'};setTimeout(()=>avisa(r),0);sube()};
const mez=(a,b)=>{const o={...a};for(const k in b)o[k]=b[k]&&typeof b[k]=='object'&&!Array.isArray(b[k])?mez(o[k]&&typeof o[k]=='object'&&!Array.isArray(o[k])?o[k]:{},b[k]):b[k];return o};
const corta=p=>p.split('/').slice(3).join('/'),snap=r=>({id:r.split('/').pop(),exists:M[r]!=null,data:()=>M[r]!=null?cl(M[r]):undefined,metadata:{fromCache:false}});
const doc=p=>{const r=corta(p);return{id:p.split('/').pop(),get:async()=>snap(r),set:async v=>pone(r,v),update:async v=>{if(M[r]==null)throw{code:'invalid_argument'};pone(r,mez(M[r],cl(v)))},delete:async()=>pone(r,null),onSnapshot(n){const f=q=>{if(!q||q==r)n(snap(r))};ls.add(f);setTimeout(f,0);return()=>ls.delete(f)}}};
const col=p=>{const b=corta(p),pre=b?b+'/':'',hijo=r=>r.startsWith(pre)&&!r.slice(pre.length).includes('/');const q={doc:i=>doc(p+'/'+i),orderBy:()=>q,limit:()=>q,onSnapshot(n){const f=r=>{if(r&&!hijo(r))return;const docs=Object.keys(M).filter(r=>hijo(r)&&M[r]!=null).map(snap);n({docs,empty:!docs.length,metadata:{fromCache:false}})};ls.add(f);setTimeout(f,0);return()=>ls.delete(f)}};return q};
addEventListener('online',()=>{sube();if(id)baja().catch(()=>{})});document.addEventListener('visibilitychange',()=>{if(!document.hidden&&id){sube();baja().catch(()=>{})}});
/* la app pide sus servicios acá; la IA no está en esta versión y la app ya sabe seguir sin ella */
window.claude={use:async n=>({db:{collection:col,doc},user:{id:async()=>id}})[n]||null};
const limpia=()=>{for(const k of Object.keys(localStorage))if(!k.startsWith('kn.'))localStorage.removeItem(k)};
window.NUBE={rpc,fn,LS,limpia,hay:()=>!!ses,pendientes:()=>Object.keys(cola).length,alSalir:f=>fuera=f,
 async entra(email,password){try{pon(await red('/auth/v1/token?grant_type=password',{method:'POST',headers:H(),body:JSON.stringify({email:email.trim().toLowerCase(),password})}))}catch(e){throw e.s==400?new Err('El email o la contraseña no coinciden.',400):e.s==429?new Err('Demasiados intentos. Esperá unos minutos.',429):e}},
 /* prepara los datos de esta persona; si el teléfono tenía otra cuenta, borra su copia antes */
 async abre(){const d=LS.g('dueño');if(d!=ses.id){limpia();if(d)LS.s('d.'+d,null);LS.s('dueño',ses.id)}abre(ses.id);try{await baja()}catch(e){if(e.s||!desde)throw e}sube()},
 async sale(){if(id&&Object.keys(cola).length){await sube();if(Object.keys(cola).length)throw new Err('Hay cambios sin subir. Conectate a internet y probá de nuevo.',0)}try{await red('/auth/v1/logout?scope=local',{method:'POST',headers:H(await token())})}catch{}const u=LS.g('dueño');LS.s('ses',null);LS.s('cuenta',null);LS.s('dueño',null);if(u)LS.s('d.'+u,null);limpia();location.reload()},
 todo:()=>cl(M)};
})();
