/* Motor: fechas, plan, tiempos, generador, progresión y metas. Sin pantalla. */
const p2=n=>String(n).padStart(2,'0'),iso=(d=new Date)=>d.getFullYear()+'-'+p2(d.getMonth()+1)+'-'+p2(d.getDate()),dt=s=>{const[a,b,c]=s.split('-');return new Date(+a,b-1,+c,12)},shift=(s,n)=>{const d=dt(s);d.setDate(d.getDate()+n);return iso(d)},monday=s=>shift(s,-((dt(s).getDay()+6)%7)),dif=(a,b)=>Math.round((dt(b)-dt(a))/864e5);
const num=v=>{const n=parseFloat(String(v??'').replace(',','.'));return Number.isFinite(n)?n:0},cl=(v,a,b)=>Math.min(b,Math.max(a,v)),sum=(a,f)=>a.reduce((s,x)=>s+(+f(x)||0),0),fmt=(v,d=0)=>(+v||0).toLocaleString('es-AR',{maximumFractionDigits:d}),mmss=s=>{s=Math.max(0,s);return(s/60|0)+':'+p2(Math.floor(s%60))};
const DOW=['Domingo','Lunes','Martes','Miércoles','Jueves','Viernes','Sábado'],KIND={funcional:'Funcional',fuerza:'Fuerza',hibrido:'Fuerza + funcional',tenis:'Tenis',deporte:'Fuerza para tu deporte',pilates:'Pilates',movilidad:'Movilidad',cancha:'Deporte',descanso:'Descanso'};
const clone=o=>JSON.parse(JSON.stringify(o));
const nomb=i=>i.n||E[i.e]?.n||'Ejercicio',ex=i=>E[i.e]||{id:'',n:nomb(i),p:'',g:'',d:'',c:0,i:0,t:''};
const hash=s=>{let h=2166136261;for(const c of s)h=Math.imul(h^c.charCodeAt(0),16777619);return h>>>0},rng=a=>()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};

/* ---- tiempos ---- */
const reps=r=>{r=String(r||'');if(/"/.test(r))return num(r)/2.6;const m=r.match(/(\d+)\s*\/\s*(\d+)/);return m?+m[1]+ +m[2]:num(r)};
const secRep=e=>e.id=='run'?75/200:e.id=='wallclimb'?13:e.id=='pullexc'?6:e.q=='ba'||e.id=='pullup'?4.2:e.i==2?3.4:['jj','soga','flutter','jjtal','skip','talon','toco'].includes(e.id)?.8:e.p=='co'||e.id=='gemelos'?1.9:2.6;
const stepSec=(its,k)=>sum(its,i=>(k||reps(i.r)||10)*secRep(ex(i))+13);
function segs(b){let L=[];const add=(d,k,i,n)=>L.push({d,k,i,n});const N=b.i.length;
 if(b.f=='emom'){for(let n=0;n<b.n;n++)b.i.forEach((_,i)=>add(60,'w',i,n));return L}
 const w=b.f=='tab'?20:b.w,d=b.f=='tab'?10:b.d,dup=b.dup||1,tot=b.min?Math.round(b.min*60/(w+d)):b.n*N*dup;
 for(let q=0;q<tot;q++){const i=Math.floor(q/dup)%N;add(w,b.i[i].e=='pausa'?'r':'w',i,Math.floor(q/dup/N));if(d&&q<tot-1)add(d,'r',Math.floor((q+1)/dup)%N,0)}return L}
const timed=b=>['tab','int','emom'].includes(b.f);
/* vuelta k de un bloque libre: lista de ítems con reps, o null si no hay más */
function step(b,k){const X=b.x||[];if(b.f=='amrap')return b.i;if(b.f=='rounds')return k<b.n?[...b.i,...X]:null;if(b.f=='ladder')return k<b.r.length?[...b.i.map(i=>({...i,r:String(b.r[k])})),...X]:null;if(b.f=='asc')return b.i.map(i=>({...i,r:String(b.r+k)}));if(b.f=='pyr')return k<b.i.length?b.i.slice(0,k+1).reverse().map(i=>({...i,r:String(b.r)})):null;return null}
function dur(b){if(timed(b))return sum(segs(b),s=>s.d);if(b.min&&b.f!='tenis')return b.min*60;if(b.f=='tenis')return b.min*60;if(b.f=='str')return sum(b.i,i=>i.s*(42+i.d)-i.d+60);let t=0;for(let k=0;k<40;k++){const s=step(b,k);if(!s)break;t+=stepSec(s)}return b.cap?Math.min(t,b.cap*60):t}
const mins=b=>Math.max(1,Math.round(dur(b)/60)),total=r=>Math.round((sum(r.b,dur)+Math.max(0,r.b.length-1)*100)/60);
function head(b){switch(b.f){case'amrap':return b.i.length==1?b.min+' minutos seguidos':'AMRAP '+b.min+'′';case'tab':return'Tabata';case'emom':return'EMOM ×'+b.n;case'int':return(b.d?b.w+'″ × '+b.d+'″':b.w+'″ por estación')+(b.min?', '+b.min+'′':b.n>1?', '+b.n+' vueltas':'');case'rounds':return b.n==1?'Una vez':b.n+' rondas';case'ladder':return b.r.length>5?b.r[0]+' a '+b.r.at(-1):b.r.join('-');case'asc':return b.r+' +1, '+b.min+'′';case'pyr':return'Acumulativo de a '+b.r;case'str':return'Fuerza';case'tenis':return b.n||'Tenis';}}
function expl(b){switch(b.f){case'amrap':return b.i.length==1?`Sostené un ritmo parejo durante ${b.min} minutos.`:`Todas las rondas que puedas en ${b.min} minutos.`;case'tab':return'20 segundos a fondo y 10 de pausa. Va pasando solo.';case'emom':return'Arrancás un ejercicio al empezar cada minuto. Lo que sobra es descanso.';case'int':return b.d?`${b.w} segundos de trabajo y ${b.d} de pausa. Va pasando solo.`:`${b.w} segundos por estación, sin pausa entre ellas.`;case'rounds':return b.n==1?'De corrido, a buen ritmo.':`${b.n} rondas completas, sin apuro en la técnica.`;case'ladder':return`Repeticiones de cada ejercicio: ${b.r.join(', ')}.`+(b.cap?` Tope de ${b.cap} minutos.`:'')+(b.x?` En cada vuelta sumás ${b.x.map(i=>i.r+' '+nomb(i).toLowerCase()).join(' y ')}.`:'');case'asc':return`Empezás con ${b.r} de cada uno y sumás una repetición por vuelta, ${b.min} minutos.`;case'pyr':return`Hacés el 1; después 2 y 1; después 3, 2 y 1, y así. Siempre ${b.r} repeticiones.`+(b.cap?` Tope de ${b.cap} minutos.`:'');case'str':return'Serie por serie, con descanso automático.';case'tenis':return'Dejalo corriendo o cargá los minutos al terminar.';}}

/* ---- bloques que agrega la app ---- */
const MOV={l:'Movilidad',f:'int',w:30,d:0,n:2,app:1,i:I('movcad,movhom,pisocielo,estrot')},CALMA={l:'Vuelta a la calma',f:'int',w:45,d:0,n:2,app:1,i:I('estira,movcad,movhom')};
const wrap=r=>({...r,b:[MOV,...r.b,CALMA].map(clone)});
const S1=(e,s,r,d)=>({e,s,lo:r[0],hi:r[1],d,r:s+' × '+(r[0]==r[1]?r[0]:r[0]+'-'+r[1])});

/* ---- generador: la lógica de las pizarras ----
   calor corto → A a completar → B core o cadencia → C AMRAP → D final corto e intenso.
   Balancea patrones, no repite en el día, evita lo último que hiciste y baja impacto si mañana hay tenis. */
const POOL=o=>Object.values(E).filter(e=>!NOE.includes(e.id)&&e.g!='Pilates'&&!['remoerg','bicifija','eliptico','prensa','cuadri','isquio','abduct','remosent','facepull','triceps','aperturas','pallof','copen','marcha','trote','tirofut','tirobasq','bote','hockeypase','toques','sombrapad','sillas','pushpared','pausa','movcad','movhom','estira','sombra','tenis','milswing','rodsw','pjjj','ssesc','squatgem','pushsq'].includes(e.id)&&(e.q=='-'||o.eq.includes(e.q))&&!['bench','incline','thrust','bulgara','pulldown'].includes(e.id));
function gen(o){const R=rng(o.seed),used=new Set,pool=POOL(o),foco=o.foco||'completo',max=o.suave?1:2;
 const pick=(p,f=()=>1)=>{let c=pool.filter(e=>p.includes(e.p)&&!used.has(e.id)&&e.i<=max&&f(e));if(!c.length)c=pool.filter(e=>p.includes(e.p)&&e.i<=max&&!used.has(e.id));if(!c.length)c=pool.filter(e=>!used.has(e.id)&&e.i<=max&&f(e));if(!c.length)c=pool.filter(e=>!used.has(e.id));const w=c.map(e=>(o.evitar?.has(e.id)?.25:1)*(o.suave&&(e.p=='lu'||e.i)?.45:1));let x=R()*sum(w,v=>v),i=0;while(i<c.length-1&&(x-=w[i])>0)i++;used.add(c[i].id);return c[i]};
 const one=a=>a[Math.floor(R()*a.length)],up=foco=='superior',lo=foco=='inferior',co=foco=='core',ca=foco=='cardio';
 const rp=e=>e.id=='run'?'200 m':e.p=='ca'?(e.i==2?one([6,8,10]):one([20,25,30])):e.p=='co'?one([12,16,20]):e.p=='lu'?one(['8/8','10/10','7/7']):e.id=='pullup'?5:e.id=='pullexc'?4:e.id=='wallclimb'?3:e.q=='ba'?one([10,12]):e.id=='gemelos'?28:one([10,12,14]);
 const it=(e,r)=>({e:e.id,r:String(r??'')}),nb=e=>e.q=='-',lad=e=>!['run','wallclimb','pullexc','pullup','subarr'].includes(e.id),b=[];
 const W=one(['asc','tab','r3']);
 if(W=='asc')b.push({l:'Calor',f:'asc',r:5,min:4,i:[pick(['mo']),pick(['co'],e=>nb(e)&&!e.i),pick(['sq'],e=>nb(e)&&!e.i)].map(e=>it(e))});
 if(W=='tab')b.push({l:'Calor',f:'tab',n:2,i:[pick(['ca'],e=>nb(e)&&e.i<2&&e.id!='run'),pick(['mo']),pick(['sq'],e=>nb(e)&&!e.i),pick(['co'],nb)].map(e=>it(e))});
 if(W=='r3')b.push({l:'Calor',f:'rounds',n:3,i:[it(pick(['pu'],e=>nb(e)&&e.id!='wallclimb'),5),it(pick(['sq'],e=>nb(e)&&!e.i),10),it(pick(['co'],nb),15)]});
 const PA=up?[['pu'],['pl'],['ca']]:lo?[['sq'],['hi'],['ca']]:co?[['sq'],['pu'],['co']]:ca?[['ca'],['sq'],['ca']]:[['sq','hi'],['pu'],['ca','sq']],A3=()=>PA.map(p=>it(pick(p,e=>lad(e)&&e.i<=1))),largo=o.min>=70;
 const T=one(['esc','21','est','sup']);
 if(T=='esc')b.push({l:'A',f:'ladder',r:[10,9,8,7,6,5,4,3,2,1],cap:largo?18:15,i:A3()});
 if(T=='21')b.push({l:'A',f:'ladder',r:[21,15,9],cap:largo?15:12,x:[{e:o.suave?'jj':'run',r:o.suave?'20':'200 m'}],i:A3()});
 if(T=='est')b.push({l:'A',f:'int',w:45,d:15,n:largo?3:2,i:[...PA,['co'],['lu']].map(p=>it(pick(p,e=>e.id!='run')))});
 if(T=='sup')b.push({l:'A',f:'amrap',min:largo?12:9,i:(lo?[['sq'],['hi'],['lu'],['sq']]:[['pl'],['pu'],['co'],['pu']]).map(p=>{const e=pick(p);return it(e,rp(e))})});
 const Q=one(['tab','4030','emom']);
 if(Q=='tab')b.push({l:'B',f:'tab',n:2,i:[0,1,2,3].map(()=>it(pick(['co'])))});
 if(Q=='4030')b.push({l:'B',f:'ladder',r:o.suave?[30,20,10]:[40,30,20],cap:9,i:[it(pick(up?['pu']:o.suave?['hi']:['lu'],e=>nb(e)&&e.i<2&&lad(e))),it(pick(['co'],e=>nb(e)&&!e.i))]});
 if(Q=='emom')b.push({l:'B',f:'emom',n:2,nota:'Tenés un comodín: podés saltear un minuto.',i:[it(pick(up?['pu']:['sq'],e=>nb(e)&&e.i<2),up?12:20),it(pick(['ca'],e=>nb(e)&&e.i<2&&e.id!='run'),40),it(E.plancha,'40"'),it(pick(['co'],e=>nb(e)&&e.id!='plancha'),25)]});
 b.push({l:'C',f:'amrap',min:o.min>=60?12:8,i:(up?[['pl'],['pu'],['co'],['ca']]:lo?[['hi'],['lu'],['sq'],['co']]:co?[['co'],['hi'],['co'],['lu']]:ca?[['ca'],['hi'],['ca'],['co']]:[['hi'],['pl'],['lu'],['co']]).map(p=>{const e=pick(p);return it(e,rp(e))})});
 if(largo)b.push({l:'D',f:'rounds',n:3,i:[[up?'pl':'sq',e=>e.q!='-'],[lo?'hi':'pu',e=>e.q!='-'],['co',nb]].map(([p,f])=>{const e=pick([p],f);return it(e,rp(e))})});
 if(o.min>=50){const i=[pick(['hi','sq'],e=>e.q=='-'||e.q=='kb'),pick(up?['pu']:['ca'],e=>e.id!='run'),pick(['co','ca'],e=>nb(e)&&e.id!='run')].map(e=>it(e));const l=largo?'E':'D';b.push(R()<.55?{l,f:'int',w:10,d:10,min:6,i}:{l,f:'tab',n:2,i:[...i,it(pick(['co']))]})}
 return{id:'g'+o.seed.toString(36),k:'funcional',src:'Generada',t:{completo:'Cuerpo completo',superior:'Tren superior',inferior:'Tren inferior',core:'Core',cardio:'Cardio'}[foco],b}}

/* ---- fuerza ---- */
function fuerza(k,des){const q=n=>des?Math.max(2,n-1):n;
 if(k=='fuerza')return{id:'fA',k,src:des?'Semana de descarga':'Gimnasio',t:'Sentadilla, banca y remo',b:[{l:'Fuerza',f:'str',i:[S1('back',q(4),[5,6],150),S1('bench',q(4),[6,8],120),S1('rowbar',q(4),[8,10],90),S1('rdl',q(3),[8,10],90),S1('ohp',q(3),[8,10],90)]},{l:'Core',f:'tab',n:2,i:I('plancha,abdbaj,talon,lumbalt')}]};
 return{id:'fB',k,src:des?'Semana de descarga':'Gimnasio + funcional',t:'Peso muerto, dominadas y AMRAP',b:[{l:'Fuerza',f:'str',i:[S1('dead',q(4),[4,5],150),S1('pullup',q(4),[4,8],120),S1('incline',q(3),[8,10],90),S1('bulgara',q(3),[8,10],75)]}]}}
const TEN=(min=60)=>({id:'tenis',k:'tenis',src:'Cancha',t:'Tenis',b:[{l:'Calor',f:'int',w:40,d:10,n:1,i:I('skip,movhom,squatlat,estrot,sombra,coord')},{l:'Cancha',f:'tenis',min,i:I('tenis')},clone(CALMA)]});

/* ---- registros ---- */
const e1=(kg,r)=>kg*(1+Math.min(r,12)/30);
/* historia de un ejercicio: [{date, sets:[{kg,r}]}] de más viejo a más nuevo */
const hist=(ss,id,solo)=>ss.map(s=>({date:s.date,rpe:s.rpe,sets:(s.lifts?.[id]||[]).filter(x=>!solo||!x.m)})).filter(s=>s.sets.length); // m: peso usado en un bloque de funcional, no una serie medida
function sug(D,id,it){const o=D.perfil.sug?.[id];if(o)return{kg:+o,por:'Ajustado por el entrenador'};const H=hist(D.ses,id),F=hist(D.ses,id,1).at(-1),l=it?.hi&&F||H.at(-1),c=E[id]?.c||0;if(!l)return{kg:c,nuevo:1,por:c?'Peso de prueba: tienen que quedarte 2 o 3 repeticiones':''};
 const top=Math.max(...l.sets.map(s=>s.kg)),hv=l.sets.filter(s=>s.kg==top),big=['back','dead','rdl','thrust','front'].includes(id);
 if(top&&dif(l.date,iso())>10)return{kg:Math.round(top*.9/2.5)*2.5,por:'Volvés de una pausa: arrancá un 10 % más liviano'};
 if(!it?.hi||!F)return{kg:top,por:'La última vez: '+fmt(top,1)+' kg'};
 const min=Math.min(...hv.map(s=>s.r));if(hv.length>=Math.min(2,it.s)&&min>=it.hi&&(l.rpe||7)<=9)return{kg:top?top+(big?5:2.5):0,por:top?'Completaste todo la última vez: subí '+(big?5:2.5)+' kg':'La última vez completaste todo',up:1};
 if(min<it.lo-1&&top)return{kg:Math.max(0,Math.round(top*.95/2.5)*2.5),por:'Bajá un poco y recuperá la técnica'};return{kg:top,por:'Repetí '+fmt(top,1)+' kg y buscá '+it.hi+' repeticiones',}}
const MET={movilidad:3,deporte:6,pilates:3.5,cancha:7,voley:5,hockey:8,basquet:7,running:9,ciclismo:7.5,boxeo:8,yoga:3,funcional:7,fuerza:5,hibrido:6,tenis:7,caminata:3.5,correr:9,futbol:7,bici:7,natacion:7,padel:6,otro:5};
/* actividades sueltas que se anotan al terminar: nombre y minutos sugeridos */
const ACT={caminata:['Caminata',45],correr:['Correr',30],futbol:['Fútbol',60],bici:['Bicicleta',45],natacion:['Natación',40],padel:['Pádel',60],voley:['Vóley',90],hockey:['Hockey',70],basquet:['Básquet',60],pilates:['Pilates',50],yoga:['Yoga',60],boxeo:['Boxeo',60],otro:['Otra actividad',45]};
const peso=D=>(typeof window!='undefined'&&window.RZ?.listo?.()&&RZ.kg())||+D.perfil.kg||80; // el peso se registra en el módulo de nutrición
const kcalSes=(D,k,min)=>Math.round(MET[k]*peso(D)*min/60*.95);

/* ---- plan ---- */
const pro=(D,d)=>D.plan?.dias?.[D.dias[d]?.pl?.w??dt(d).getDay()],kindOf=(D,d)=>D.dias[d]?.pl?.k||(D.plan?pro(D,d)?.k||'descanso':D.perfil.wk[dt(d).getDay()]||'descanso'),done=(D,d)=>D.ses.filter(s=>s.date==d);
const imp=r=>sum(r.b,b=>sum(b.i,i=>ex(i).i+(ex(i).p=='lu'?1:0)));
const lib=D=>D.plan?.ok?[...D.rut,...B].filter(r=>r.b.every(b=>[...b.i,...(b.x||[])].every(i=>D.plan.ok.includes(i.e)))):[...D.rut,...B];
function plan(D,d){const P=D.dias[d]?.pl||{},k=kindOf(D,d),sv=P.f||D.dias[d]?.feel,wk=Math.floor(dif(monday(D.perfil.ini||d),d)/7),des=wk>=0&&wk%4==3,ten=['tenis','cancha'].includes(kindOf(D,shift(d,1)));let r;
 if(k=='descanso')return{k,t:'Descanso',src:'Recuperación',b:[]};
 const PR=!P.r&&D.plan&&pro(D,d);if(P.r)r=clone(P.r);else if(PR&&PR.k==k){r=clone(PR.r);if(des)for(const b of r.b)if(b.f=='str')for(const i of b.i){i.s=Math.max(2,i.s-1);i.r=i.s+' × '+(i.lo==i.hi?i.lo:i.lo+'-'+i.hi)}}else if(k=='tenis')r=TEN(D.perfil.ten||60);
 else if(k=='funcional'){const c=id=>D.ses.filter(s=>s.rid==id&&s.date<d).length;r=clone(P.id&&lib(D).find(x=>x.id==P.id)||[...lib(D)].sort((a,b)=>c(a.id)-c(b.id)||(ten?imp(a)-imp(b):0)||(hash(a.id+D.perfil.ini)-hash(b.id+D.perfil.ini)))[0])}
 else{r=fuerza(['fuerza','hibrido'].includes(k)?k:'fuerza',des);if(k=='hibrido'){const g=gen({seed:hash(d+'h'),min:45,foco:'completo',eq:D.perfil.eq,evitar:ult(D)});const c=g.b.find(b=>b.l=='C');c.min=10;c.l='Funcional';r.b.push(c)}}
 r.k=k;if(!['tenis','cancha'].includes(k)&&!r.b[0].app)r=wrap(r);if(P.sin)r.b=r.b.filter(b=>!b.app);
 if(sv=='cansado'&&!['tenis','cancha'].includes(k)){r.aj='Bajé el volumen porque llegás cansado.';for(const b of r.b){if(b.app)continue;if(b.f=='amrap')b.min=Math.max(5,Math.round(b.min*.75));if(b.f=='str')for(const i of b.i){i.s=Math.max(2,i.s-1);i.r=i.s+' × '+i.lo+'-'+i.hi}if(b.f=='rounds'&&b.n>2)b.n--;if(b.f=='int'&&b.n>2)b.n--;if(b.cap)b.cap=Math.round(b.cap*.8)}}
 r.des=des;return r}
const ult=D=>{const s=D.ses.at(-1),o=new Set;for(const x of D.ses.slice(-2))for(const e of x.ej||[])o.add(e);return o};

/* ---- avisos ---- */
const semana=(D,d)=>{const m=monday(d);return D.ses.filter(s=>s.date>=m&&s.date<=shift(m,6))},dias=ss=>new Set(ss.map(s=>s.date)).size;
const planif=D=>D.plan?Object.keys(D.plan.dias).length:D.perfil.wk.filter(k=>k!='descanso').length;
function avisos(D,d){const A=[],S=D.ses,w=semana(D,d),hoy=(dt(d).getDay()+6)%7,m=monday(d),P=planif(D);if(!S.length)return['Hoy es tu primera sesión. Anotá los pesos aunque sean livianos: con eso ajusto la próxima.'];
 let deb=0;for(let i=0;i<hoy;i++){const x=shift(m,i);if(x>=D.perfil.ini&&kindOf(D,x)!='descanso'&&!done(D,x).length)deb++}
 if(deb>1)A.push(`Quedaron ${deb} sesiones sin hacer esta semana. No las acumules: hacé la de hoy y seguí.`);
 const l3=S.slice(-3);if(l3.length==3&&l3.every(s=>s.rpe>=9))A.push('Tres sesiones seguidas al límite. En la próxima dejá 2 repeticiones en reserva o marcá que llegás cansado.');
 let c=0,x=d;if(!done(D,x).length)x=shift(x,-1);while(done(D,x).length){c++;x=shift(x,-1)}if(c>=4)A.push(`Llevás ${c} días seguidos. Mañana conviene descansar o caminar.`);
 const las=S.at(-1),dd=dif(las.date,d);if(dd>4)A.push(`Pasaron ${dd} días desde la última sesión. `+(dd>10?'Te bajé las cargas un 10 % para volver.':'Retomá con la primera serie más liviana.'));
 for(const id of['back','bench','dead','rowbar']){const s=sug(D,id,{s:4,hi:id=='dead'?5:id=='bench'?8:id=='back'?6:10,lo:4});if(s.up&&A.length<3){A.push(`${E[id].n}: completaste todas las series. La próxima va con ${fmt(s.kg,1)} kg.`)}}
 if(typeof window!='undefined'&&window.RZ?.listo?.())for(const q of RZ.signals())if(A.length<3)A.push(q[0]+'. '+q[1]);
 if(!A.length)A.push(dias(w)>=P?'Semana completa. Lo que queda es dormir y comer bien.':`Vas ${dias(w)} de ${P} esta semana. Seguí el plan como está.`);return A.slice(0,3)}
function records(D){const o={};for(const s of D.ses)for(const[id,L]of Object.entries(s.lifts||{}))for(const x of L){if(x.m)continue;const v=x.kg?e1(x.kg,x.r):x.r;if(!o[id]||v>o[id].v)o[id]={id,v,kg:x.kg,r:x.r,date:s.date}}return Object.values(o).filter(r=>E[r.id]).sort((a,b)=>b.date.localeCompare(a.date))}
