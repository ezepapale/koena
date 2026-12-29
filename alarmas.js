/* Avisos del cronómetro: chicharras, cuenta final con voz y anuncios. Todo se agenda en el reloj de audio,
   así cae en el segundo justo aunque la pantalla se trabe. Voces, femenina y masculina: corpus Sharvard en español, CC BY 3.0. */
const AV=(()=>{
let cur=0,ac,out,VI=null,VB=null,trae=null,vivos=[],clave=null,L=[],n=0,mudoEl=null,buf={},cual=null,pr=0;
const P=()=>window.PZ?.D?.perfil||{},snd=()=>P().snd!==false,voz=()=>snd()&&P().vt!==false,tope=()=>P().cta??10,vz=()=>P().vz=='h'?'h':'f',esIOS=/iPhone|iPad|iPod/.test(navigator.userAgent);
/* con el iPhone en silencio el navegador calla los avisos, salvo que la sesión sea de reproducción */
function abre(){try{if(!ac){ac=new(window.AudioContext||webkitAudioContext);const c=ac.createDynamicsCompressor();c.threshold.value=-10;c.ratio.value=8;c.connect(ac.destination);out=c}ac.resume();
 const fuerte=P().sil!==false&&snd()&&window.PZ?.run;if(navigator.audioSession)navigator.audioSession.type=fuerte?'playback':'auto';else if(esIOS&&fuerte){if(!mudoEl){const w=new Uint8Array(844);const v=new DataView(w.buffer),s=(o,t)=>[...t].forEach((c,i)=>w[o+i]=c.charCodeAt(0));s(0,'RIFF');v.setUint32(4,836,true);s(8,'WAVEfmt ');v.setUint32(16,16,true);v.setUint16(20,1,true);v.setUint16(22,1,true);v.setUint32(24,8000,true);v.setUint32(28,8000,true);v.setUint16(32,1,true);v.setUint16(34,8,true);s(36,'data');v.setUint32(40,800,true);w.fill(128,44);mudoEl=new Audio(URL.createObjectURL(new Blob([w],{type:'audio/wav'})));mudoEl.loop=true}mudoEl.play().catch(()=>{})}}catch{}return ac}
const cierra=()=>{pr++;para();clave=null;try{mudoEl?.pause();if(navigator.audioSession)navigator.audioSession.type='auto'}catch{}};
const base=['n1','n2','n3','n4','n5','n6','n7','n8','n9','n10','prep','arranca','desc','sigue','mitad','ultimo','ultv','min1','seg30','fin','tope','listo','bloque','serie','ronda','vamos','prueba'];
async function carga(nombres=[]){if(!abre()||!voz())return;const q=vz(),lee=(f,m)=>fetch(f).then(r=>{if(!r.ok)throw 0;return r[m]()});if(cual!=q){cual=q;trae=null;VI=VB=null;buf={}}let i,d;const mio=trae??=Promise.all([lee(`voz-${q}.json`,'json'),lee(`voz-${q}.mp3`,'arrayBuffer')]);try{[i,d]=await mio}catch{if(trae==mio)trae=null;return}if(cual!=q)return;VI=i;VB=d;const bf=buf;
 for(const k of[...base,...nombres.map(x=>'e:'+x)])if(i[k]&&!bf[k])try{bf[k]=await ac.decodeAudioData(d.slice(i[k][0],i[k][0]+i[k][1]))}catch{}}
/* ---------- sonidos ---------- */
function tono(t,f,d,v,tipo='square'){const o=ac.createOscillator(),g=ac.createGain();o.type=tipo;o.frequency.value=f;g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(v,t+.008);g.gain.setValueAtTime(v,t+d-.03);g.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(g).connect(out);o.start(t);o.stop(t+d+.02);vivos.push({o,c:cur})}
const chicharra=(t,d)=>{for(const[f,v,k]of[[392,.2,'sawtooth'],[415,.2,'sawtooth'],[784,.1,'square'],[196,.16,'square']])tono(t,f,d,v,k)};
const SON={tic:t=>tono(t,1320,.05,.16,'sine'),tac:t=>tono(t,1046,.13,.34),ini:t=>{tono(t,1568,.55,.3);tono(t,1046,.55,.2)},corta:t=>chicharra(t,.45),larga:t=>chicharra(t,1.5),triple:t=>{chicharra(t,.4);chicharra(t+.55,.4);chicharra(t+1.1,.9)}};
const DUR={tic:.05,tac:0,ini:.6,corta:.5,larga:1.55,triple:2.05};
function dice(t,k){const b=buf[k];if(b){const s=ac.createBufferSource(),g=ac.createGain();s.buffer=b;g.gain.value=1.25;s.connect(g).connect(out);s.start(t);vivos.push({o:s,c:cur});return b.duration}
 if(k.startsWith('e:')&&(!VI||!VI[k])&&'speechSynthesis'in window){const id=setTimeout(()=>window.PZ?.decir?.(k.slice(2)),Math.max(0,(t-ac.currentTime)*1000));vivos.push({c:cur,o:{stop(){clearTimeout(id);speechSynthesis.cancel()}}});return 1.6}return 0}
const largoV=ks=>ks.reduce((a,k)=>a+(buf[k]?.duration||(k.startsWith('e:')?1.6:.8))+.06,0);
/* un aviso: s sonido, v lista de voces, max segundos disponibles para hablar */
function toca(c,t){t=Math.max(t,ac.currentTime+.005);cur=t;if(snd()&&c.s&&!(c.num&&voz()&&buf[c.v[0]]))SON[c.s](t);if(!voz()||!c.v?.length)return;let q=t+(c.s&&!c.num?DUR[c.s]+.08:0),ks=c.v;if(c.max){const h=c.max-(q-t);if(largoV(ks)>h)ks=ks.filter(k=>k.startsWith('e:'));if(largoV(ks)>h)return}for(const k of ks)q+=dice(q,k)+.06}
/* al pasar solo de tramo se deja terminar lo que ya empezó; al pausar o saltear se corta todo */
const para=suave=>{const h=ac?.currentTime||0;vivos=vivos.filter(x=>{if(suave===1&&x.c<=h+.06)return true;try{x.o.stop()}catch{}return false})};
/* ---------- agenda: se llama en cada paso del reloj con la posición actual, en segundos ---------- */
function sigue(k,lista,t){if(!ac)return;if(k!==clave){para(1);clave=k;L=k?lista().sort((a,b)=>a.t-b.t):[];n=0;while(n<L.length&&L[n].t<t-.3)n++}
 if(ac.state!='running'){if(!document.hidden)ac.resume?.().catch?.(()=>{});return}
 const hz=document.hidden?75:2.5;while(n<L.length&&L[n].t<=t+hz){const c=L[n++];if(c.t<t-.4)continue;toca(c,ac.currentTime+c.t-t)}if(vivos.length>80)vivos=vivos.slice(-60)}
/* cuántos segundos se cuentan según lo que dura el tramo */
const cu=(d,m=10)=>[10,5,3].find(x=>x<=Math.min(m,tope())&&x<=d/2.5)||0;
const cuenta=(fin,c)=>{const o=[];for(let i=c;i>0;i--)o.push({t:fin-i,s:i>3?'tic':'tac',v:['n'+i],num:1,vis:i});if(!c&&snd())for(let i=3;i>0;i--)o.push({t:fin-i,s:'tac',vis:i});return o};
const nom=i=>'e:'+nomb(i),mit=()=>P().mit!==false;
function deBloque(b,ultimo){const F=ultimo?{s:'triple',v:['listo']}:{s:'larga',v:['fin']},o=[],p0=b.i[0];
 o.push({t:-10,v:b.i[0].e||b.i[0].n!='Trabajo'?['prep','arranca',nom(p0)]:['prep'],max:4.9},...cuenta(0,Math.min(5,tope()||0)),{t:0,s:'ini'});
 if(timed(b)){const S=segs(b);let c=0;S.forEach((s,q)=>{const nx=S[q+1],fin=c+s.d,cn=cu(s.d,b.f=='emom'&&nx?5:10),it=b.i[s.i];
   if(s.k=='r'){const z=it.e=='pausa'?S.slice(q+1).find(x=>x.k=='w'):s,quedan=S.slice(q+1).filter(x=>x.k=='w').length,w=nx&&S.slice(q+1).find(x=>x.k=='w'),nuevaV=w&&w.n>0&&w.i==0&&w.n==Math.max(...S.map(x=>x.n||0))&&!S.slice(0,q).some(x=>x.k=='w'&&x.n==w.n);
    if(w&&!(b.i[w.i].n=='Trabajo'&&!b.i[w.i].e)){const v=quedan==1?['ultimo',nom(b.i[w.i])]:nuevaV&&w.n>0?['ultv',nom(b.i[w.i])]:s.d>=15?['desc','sigue',nom(b.i[w.i])]:['sigue',nom(b.i[w.i])];o.push({t:c+(q?.5:.6),v,max:s.d-cn-.7})}else o.push({t:c+.5,v:[quedan==1?'ultimo':'desc'],max:s.d-cn-.7})}
   else{if(q&&S[q-1].k=='w')o.push({t:c,s:'ini',v:b.f=='emom'&&s.i!=S[q-1].i?[nom(it)]:[]});
    const cambia=nx&&nx.k=='w'&&nx.i!=s.i&&b.f!='emom',ta=fin-cn-3.6;if(cambia&&s.d>=20)o.push({t:ta,v:['sigue',nom(b.i[nx.i])],max:3.4});
    if(mit()&&s.d>=30&&s.d/2>cn+1.5&&!(cambia&&c+s.d/2>ta-1.6)&&b.f!='emom')o.push({t:c+s.d/2,v:['mitad'],s:voz()?null:'tic'})}
   if(!(cn==0&&s.d<8))o.push(...cuenta(fin,cn));if(s.k=='w'&&nx?.k=='r')o.push({t:fin,s:'corta'});else if(s.k=='r'&&nx)o.push({t:fin,s:nx.k=='w'?'ini':'corta'});c=fin});o.push({t:c,...F});return o}
 const T=(b.f=='amrap'||b.f=='asc')?b.min*60:b.cap?b.cap*60:0;if(!T)return o;const am=b.f=='amrap'||b.f=='asc';
 if(mit()&&T>=240)o.push({t:T/2,s:'tic',v:['mitad']});if(T>=120)o.push({t:T-60,s:'tac',v:['min1']});if(T>=90)o.push({t:T-30,s:'tac',v:['seg30']});o.push(...cuenta(T,cu(T)),am?{t:T,...F}:{t:T,s:'larga',v:['tope']});return o}
const dePausa=(d,v)=>[...(d>=75?[{t:d-30,s:'tac',v:['seg30']}]:[]),...(v=='bloque'&&d>=40?[{t:d-20,v:['bloque']}]:[]),...cuenta(d,cu(d)),{t:d,s:'ini',v:[v=='serie'?'serie':'vamos']}];
const ya=c=>{if(abre())toca(c,ac.currentTime+.02)};
return{abre,cierra,carga,sigue,deBloque,dePausa,ya,para,get ctx(){return ac},snd,voz,cu,
 prueba(){abre();para();const m=++pr;carga().then(()=>{if(m!=pr)return;para();const t=ac.currentTime+.1;for(let i=10;i>0;i--)toca({s:'tac',v:['n'+i],num:1},t+10-i);toca({s:'larga',v:['prueba']},t+10)})}}})();
