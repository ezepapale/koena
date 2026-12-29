/* Demostraciones: un maniquí 2D articulado. Cada demo es una lista de poses entre las que se interpola.
   Pose: [caderaX, caderaY, torso°, manoA, manoB, pieA, pieB]
   torso: 0 parado, 90 boca abajo con la cabeza a la derecha, -90 boca arriba con la cabeza a la izquierda.
   manos relativas al hombro; con un tercer valor 1 son absolutas (apoyadas). Pies siempre absolutos. */
{
const D=[1,-50],G=[15,-16],O=[3,50],F=[47,2],R=[13,3],f1=[2,4],f2=[-4,5],BH=[-6,-4];
const up=(a,b=a,h=83,t=1)=>[0,h,t,a,b,f1,f2],sq=(a,b=a,h=46,t=32)=>[-20,h,t,a,b,f1,f2];
const HP=(x={})=>[x.x||3,x.y||42,x.t||75,x.a||[50,4,1],x.b||[46,5,1],x.fa||[-68,8],x.fb||[-66,10]];
const PF=(x={})=>[x.x||0,x.y||23,x.t||84,x.a||[68,5,1],x.b||[64,6,1],x.fa||[-78,8],x.fb||[-76,9]];
const SU=(t,a,fa,fb=[fa[0]-5,fa[1]],y=9,x=0)=>[x,y,t,a,a,fa,fb];
const HD=[-13,13],LU=(a,h=46,b=a)=>[0,h,2,a,b,[34,4],[-34,9]],H=(a,h=68,t=62,b=a)=>[-22,h,t,a,b,f1,f2];
const SF=(a,b,h,fa,fb,x=0)=>[x,h,0,a,b,fa,fb];
window.DEMO={
 squat:{p:[up(D),sq(F)]},goblet:{p:[up(G),sq(G)],o:'kb'},back:{p:[up(BH),sq(BH)],o:'bar'},front:{p:[up(R),sq(R,R,46,22)],o:'bar'},
 pulse:{p:[sq(F),sq(F,F,58,26)]},band:{p:[up(D),sq(F)],o:'band'},
 thruster:{p:[sq(R,R,46,22),up(O)],o:'bar'},wall:{p:[sq(G,G,46,20),up([12,50])],o:'ball',s:[['wall',64]]},toss:{p:[sq(G,G,56,18),up(O)],o:'ball'},
 jump:{p:[sq([-20,-40]),[0,104,0,[8,48],[8,48],[2,24],[-4,25]]]},
 curlpress:{p:[up(D),up(R),up(O)],o:'db'},curl:{p:[up(D),up([15,-6])],o:'db'},ohp:{p:[up(R),up(O)],o:'bar'},altpress:{p:[up(O,R),up(R,O)],o:'db'},
 raise:{p:[up([10,-46]),up(F)],o:'disc'},lat:{v:'f',p:[SF([4,-49],[-4,-49],83,[10,4],[-10,4]),SF([49,0],[-49,0],83,[10,4],[-10,4])],o:'db'},
 dead:{p:[H(D,60,60),up(D)],o:'bar'},rdl:{p:[H(D,74,70),up(D)],o:'bar'},row:{p:[H(D),H([-10,-16])],o:'bar'},deadrow:{p:[up(D),H(D),H([-10,-16])],o:'bar'},
 swing:{p:[H([-34,-34],66,60),up(F)],o:'kb'},swingcf:{p:[H([-34,-34],66,60),up([8,49])],o:'kb'},swing1:{p:[H([-34,-34],66,60,[-20,-30]),up(F,[-8,-46])],o:'kb'},
 snatch:{p:[H(D,58,52,[-16,-34]),up(R,[-10,-44]),up(O,[-10,-44])],o:'kb'},triple:{p:[H(D,60,60),up(R),up(O)],o:'kb'},
 lunge:{p:[up(D),LU(D)]},lungeback:{p:[up(D),[-6,48,6,G,G,[26,4],[-42,9]]]},lungesplit:{p:[LU(D,72),LU(D)]},lungeoh:{p:[up(O),LU(O)],o:'kb'},lungerot:{p:[LU(F,72),LU([44,14],46,[20,30])]},
 bulg:{p:[[0,72,4,D,D,[28,4],[-42,36]],[-2,50,14,D,D,[28,4],[-42,36]]],o:'db',s:[['box',-58,28,30]]},
 step:{p:[[0,82,4,D,D,[2,4],[-4,5]],[16,88,16,D,D,[36,34],[-4,8]],[36,112,0,D,D,[36,34],[32,35]]],s:[['box',22,36,30]]},
 kneelstep:{p:[[4,46,0,G,G,[-36,8],[-36,8]],[6,62,10,G,G,[36,34],[-30,9]],[36,112,0,G,G,[36,34],[32,35]]],s:[['box',22,36,30]]},
 box:{p:[[0,60,34,[-26,-36],[-26,-36],f1,f2],[18,112,10,[30,34],[30,34],[22,56],[18,57]],[30,80,26,F,F,[42,34],[38,35]],[42,112,0,D,D,[42,34],[38,35]]],s:[['box',22,42,30]]},
 latsq:{v:'f',p:[SF([4,-46],[-4,-46],82,[12,4],[-12,4]),SF([-6,-22],[6,-22],50,[30,4],[-54,4],16)]},cross:{v:'f',p:[SF([4,-40],[-4,-40],82,[12,4],[-12,4]),SF([-6,-20],[6,-20],54,[16,4],[24,9],-2)]},
 calf:{p:[up(D),[0,95,0,D,D,[0,16],[-6,17]]],o:'db'},
 burpee:{p:[up(D),[-18,34,58,[24,4,1],[20,5,1],f1,f2],[-65,42,75,[-18,4,1],[-22,5,1],[-136,8],[-134,10]],[-18,34,58,[24,4,1],[20,5,1],f1,f2],[0,104,0,[6,49],[6,49],[2,24],[-4,25]]],l:1},
 push:{p:[HP(),HP({x:9,y:17,t:87})]},pushhr:{p:[HP(),HP({x:11,y:13,t:89}),HP({x:11,y:12,t:89,a:[2,13],b:[2,13]}),HP({x:11,y:13,t:89})],l:1},pushspider:{p:[HP(),HP({x:4,y:20,t:85,fa:[16,24]}),HP(),HP({x:4,y:20,t:85,fb:[16,26]})],l:1},
 plankh:{p:[HP(),HP({y:43.5})]},plank:{p:[PF(),PF({y:24.500})]},plankmil:{p:[PF(),HP({fa:[-76,8],fb:[-74,9],x:-4})]},planktap:{p:[HP(),HP({a:[8,-8]}),HP(),HP({b:[8,-8]})],l:1},
 planktapcl:{p:[HP(),HP({a:[8,-8]}),HP(),HP({fa:[12,16]})],l:1},plankjack:{p:[HP(),HP({y:46,fa:[-58,18],fb:[-60,20]})]},plankleg:{p:[HP(),HP({fa:[-66,38]}),HP(),HP({fb:[-66,40]})],l:1},plankrock:{p:[PF(),PF({x:14,y:24})]},
 plankdrag:{p:[HP({b:[24,4,1]}),HP({b:[62,5,1]})],o:'kbf'},plankstar:{p:[HP(),HP({y:36,t:80,a:[72,4,1],b:[70,5,1],fa:[-74,8],fb:[-74,10]})]},planklong:{p:[HP({y:32,t:80,x:0,a:[84,4,1],b:[80,5,1]}),HP({y:34,t:79,x:0,a:[84,4,1],b:[80,5,1]})]},
 climb:{p:[HP({fa:[12,16]}),HP({fb:[12,18]})]},spider:{p:[HP(),HP({fa:[26,16]}),HP(),HP({fb:[26,18]})],l:1},
 walk:{p:[up(D),[-10,80,146,[24,4,1],[20,5,1],f1,f2],[71,42,75,[118,4,1],[114,5,1],[0,8],[-2,10]],[-10,80,146,[24,4,1],[20,5,1],f1,f2]],l:1},
 floor:{p:[[-20,44,58,[24,8,1],[20,9,1],f1,f2],[0,93,0,O,O,[0,14],[-6,15]]]},toe:{p:[up([44,8],[-44,8]),[-6,82,128,[8,10,1],[-30,20],f1,f2],up([-44,8],[44,8]),[-6,82,128,[-30,20],[4,10,1],f1,f2]],l:1},
 wallclimb:{p:[HP(),[-14,66,112,[36,4,1],[32,5,1],[-70,96],[-70,86]],[-34,98,146,[8,4,1],[4,5,1],[-70,164],[-70,158]]],s:[['wall',-80]]},
 crunch:{p:[SU(-90,HD,[34,4]),SU(-62,HD,[34,4])]},situp:{p:[SU(-90,[-44,8],[36,4]),SU(-6,[42,-14],[36,4])]},situpball:{p:[SU(-90,[-44,8],[36,4]),SU(-6,[34,10],[36,4])],o:'ball'},
 legup:{p:[SU(-90,[50,-4],[78,12]),SU(-90,[50,-4],[8,88])]},feetsky:{p:[SU(-90,[50,-4],[10,88]),SU(-106,[42,-10],[-2,104],[-7,104],22)]},
 flutter:{p:[[0,9,-82,[49,-9],[49,-9],[76,30],[78,14]],[0,9,-82,[49,-9],[49,-9],[78,14],[76,30]]]},
 bike:{p:[[0,9,-62,HD,HD,[30,34],[78,16]],[0,9,-62,HD,HD,[78,16],[30,34]]]},heel:{p:[SU(-74,[47,-13],[30,4]),SU(-70,[49,-14],[30,4])]},
 twist:{p:[SU(-36,[34,-28],[54,20]),SU(-36,[10,-36],[54,20])],o:'ball'},vup:{p:[SU(-90,[-46,6],[79,9]),SU(-40,[46,20],[50,60])]},
 bridge:{p:[SU(-90,[50,-4],[34,4]),SU(-119,[50,1],[34,4],[29,4],32,-6)]},bridge1:{p:[[0,9,-90,[50,-4],[50,-4],[34,4],[62,40]],[-6,32,-119,[50,1],[50,1],[34,4],[60,72]]]},
 sup:{p:[[0,9,90,[48,-2],[48,-2],[-78,7],[-76,8]],[0,10,74,[46,14],[46,14],[-74,28],[-72,30]]]},swim:{p:[[0,10,80,[46,18],[48,-2],[-78,10],[-74,30]],[0,10,80,[48,-2],[46,18],[-74,30],[-78,10]]]},
 jack:{v:'f',p:[SF([6,-49],[-6,-49],83,[8,4],[-8,4]),SF([18,46],[-18,46],80,[32,8],[-32,8])]},jackdisc:{v:'f',p:[SF([-9,-18],[9,-18],83,[8,4],[-8,4]),SF([-6,46],[6,46],80,[32,8],[-32,8])],o:'disc'},
 skip:{p:[[0,84,2,[24,-10],[-18,-36],[16,50],[-2,8]],[0,84,2,[-18,-36],[24,-10],[-2,8],[16,50]]],q:1},rope:{p:[up([14,-34]),[0,94,0,[14,-34],[14,-34],[0,16],[-5,17]]],o:'rope',q:1},feet:{p:[[-10,64,26,[24,-18],[14,-24],[4,14],[-6,4]],[-10,64,26,[14,-24],[24,-18],[4,4],[-6,14]]],q:1},
 ski:{p:[[0,82,2,[34,24],[-26,-40],[-22,6],[22,6]],[0,82,2,[-26,-40],[34,24],[22,6],[-22,6]]],q:1},scissor:{p:[[0,48,2,D,D,[34,4],[-34,9]],[0,104,0,[10,46],[10,46],[8,26],[-8,26]],[0,48,2,D,D,[-34,9],[34,4]],[0,104,0,[10,46],[10,46],[8,26],[-8,26]]],l:1},
 run:{p:[[0,82,10,[24,-10],[-22,-30],[14,44],[-22,12]],[0,86,10,[-22,-30],[24,-10],[-22,12],[14,44]]],q:1},
 pull:{p:[[0,92,2,[2,192,1],[-2,192,1],[-10,14],[-14,15]],[-4,130,6,[2,192,1],[-2,192,1],[-22,56],[-26,57]]],s:[['high',192]]},
 trx:{p:[[-2,74,-28,[42,30],[42,30],[36,4],[32,5]],[4,76,-22,[10,4],[10,4],[36,4],[32,5]]],s:[['trx',74,196]]},
 floorp:{p:[SU(-90,[2,48],[34,4]),SU(-90,[2,16],[34,4])],o:'kb'},bench:{p:[SU(-90,[2,48],[36,4],[31,4],44),SU(-90,[2,15],[36,4],[31,4],44)],o:'bar',s:[['bench',-66,76,34]]},incline:{p:[SU(-52,[4,49],[36,4],[31,4],44),SU(-52,[12,12],[36,4],[31,4],44)],o:'db',s:[['bench',-24,40,34]]},
 thrust:{p:[[0,24,-66,[34,-12],[34,-12],[42,4],[37,5]],[2,44,-92,[40,0],[40,0],[42,4],[37,5]]],s:[['bench',-66,26,34]],o:'bar'},
 pulldown:{p:[[0,44,0,[6,49],[6,49],[36,4],[32,5]],[0,44,-8,[12,6],[12,6],[36,4],[32,5]]],s:[['bench',-18,34,34]],o:'pbar'},cable:{p:[up([44,16]),up([12,14])],o:'pbar'},pushdown:{p:[up([24,-14]),up([10,-48])],o:'pbar'},
 deck:{p:[up(F),[-20,34,32,F,F,f1,f2],[-40,14,-78,F,F,[-22,56],[-26,56]],[-20,34,32,F,F,f1,f2]],l:1},
 stretch:{p:[up(D),[-10,80,140,[20,10,1],[16,11,1],f1,f2]]},tennis:{p:[[-4,74,12,[-34,-8],[30,10],[14,4],[-22,5]],[4,78,8,[42,20],[-14,-24],[20,4],[-18,8]]],o:'rac'}
};
const L=[40,40,48,26,25];
function ik(ax,ay,bx,by,l1,l2,s){let dx=bx-ax,dy=by-ay,d=Math.hypot(dx,dy)||1,m=l1+l2-.3;if(d>m){bx=ax+dx/d*m;by=ay+dy/d*m;dx=bx-ax;dy=by-ay;d=m}d=Math.max(d,6);const a=(l1*l1-l2*l2+d*d)/(2*d),h=Math.sqrt(Math.max(0,l1*l1-a*a)),ux=dx/d,uy=dy/d;return[[ax+ux*a-uy*h*s,ay+uy*a+ux*h*s],[bx,by]]}
// s=+1: a la izquierda del segmento (rodilla), s=-1: a la derecha (codo)
function solve(p,fr){const[x,y,t,hA,hB,fA,fB]=p,r=t*Math.PI/180,u=[Math.sin(r),Math.cos(r)],s=[x+u[0]*L[2],y+u[1]*L[2]],hd=[s[0]+u[0]*18,s[1]+u[1]*18],w=fr?15:0,q=fr?8:0;
 const h=(v,o)=>v[2]?[v[0],v[1]]:[s[0]+o+v[0],s[1]+v[1]],sa=[s[0]+w,s[1]],sb=[s[0]-w,s[1]],ca=[x+q,y],cb=[x-q,y],ha=h(hA,w),hb=h(hB,-w);
 const kn=(c,g,e)=>ik(c[0],c[1],g[0],g[1],L[0],L[1],fr?e:1),el=(c,g,e)=>ik(c[0],c[1],g[0],g[1],L[3],L[4],fr?(g[1]>c[1]?-e:e):-1);
 return{c:[x,y],s,hd,u,A:{s:sa,c:ca,a:el(sa,ha,1),l:kn(ca,fA,1)},B:{s:sb,c:cb,a:el(sb,hb,-1),l:kn(cb,fB,-1)}}}
const n=v=>v.toFixed(1),cap=(a,b,r1,r2)=>{const an=Math.atan2(b[1]-a[1],b[0]-a[0])+Math.PI/2,c=Math.cos(an),s=Math.sin(an);return`M${n(a[0]+c*r1)} ${n(-a[1]-s*r1)}A${r1} ${r1} 0 0 0 ${n(a[0]-c*r1)} ${n(-a[1]+s*r1)}L${n(b[0]-c*r2)} ${n(-b[1]+s*r2)}A${r2} ${r2} 0 0 0 ${n(b[0]+c*r2)} ${n(-b[1]-s*r2)}Z`};
const P=(d,c)=>`<path d="${d}" fill="${c}"/>`;
function foot(l,fr,c){const[k,a]=l;if(fr)return P(cap([a[0],a[1]+1],[a[0],a[1]-1],5,5.5),c);let v=[a[0]-k[0],a[1]-k[1]],m=Math.hypot(...v)||1,d=[-v[1]/m,v[0]/m];if(a[1]<12&&v[1]/m<-.5)d=[1,-.04];return P(cap(a,[a[0]+d[0]*11,a[1]+d[1]*11],4.5,3.5),c)}
function draw(p,d){const fr=d.v=='f',z=solve(p,fr),o=d.o,near=['url(#m1) #E9ECE8','url(#m2) #7D878D','#F5F6F4'],far=fr?near:['url(#m3) #8B9499','url(#m4) #485158','#A7AEB2'];
 const leg=(S,c)=>P(cap(S.l[0],S.l[1],6.8,4),c[0])+P(cap(S.c,S.l[0],10.5,7),c[0])+P(cap(S.c,[S.c[0]+(S.l[0][0]-S.c[0])*.62,S.c[1]+(S.l[0][1]-S.c[1])*.62],11.5,9.6),c[1])+foot(S.l,fr,c[2]);
 const arm=(S,c)=>P(cap(S.a[0],S.a[1],4.8,3.4),c[0])+P(cap(S.s,S.a[0],6.8,4.8),c[0])+`<circle cx="${n(S.a[1][0])}" cy="${n(-S.a[1][1])}" r="4.200" fill="${c[0]}"/>`;
 const h=z.A.a[1],hb=z.B.a[1],C=(x,y,r,f,s='',w=0)=>`<circle cx="${n(x)}" cy="${n(-y)}" r="${r}" fill="${f}" stroke="${s}" stroke-width="${w}"/>`;
 const kb=(q)=>C(q[0],q[1]-3,4,'none','#A5ADB2',2.6)+C(q[0],q[1]-12,8.500,'url(#m6) #A5ADB2');
 let g=`<ellipse cx="${n(z.c[0]*.6+(z.A.l[1][0]+z.B.l[1][0])*.2)}" cy="2" rx="46" ry="3.500" fill="#000" opacity=".5"/>`;for(const s of d.s||[]){if(s[0]=='box'||s[0]=='bench')g+=`<rect x="${s[1]}" y="${-s[3]}" width="${s[2]}" height="${s[0]=='box'?s[3]:7}" rx="2" fill="#3A4249"/>`+(s[0]=='bench'?`<path d="M${s[1]+8} ${-s[3]+7}V0M${s[1]+s[2]-8} ${-s[3]+7}V0" stroke="#3A4249" stroke-width="4"/>`:'');if(s[0]=='wall')g+=`<rect x="${s[1]}" y="-190" width="5" height="190" fill="#3A4249"/>`;if(s[0]=='high')g+=`<path d="M-34 ${-s[1]}H34" stroke="#7D878D" stroke-width="5" stroke-linecap="round"/>`;if(s[0]=='trx')g+=`<path d="M${s[1]} ${-s[2]}L${n(h[0])} ${n(-h[1])}" stroke="#7D878D" stroke-width="2.500"/>`}
 let b='',a='';
 if(o=='bar'){const q=d==DEMO.back?[z.s[0]-6,z.s[1]+3]:d==DEMO.thrust?[z.c[0]+2,z.c[1]+13]:h;a=C(q[0],q[1],15,'#2F373D','#A5ADB2',3)+C(q[0],q[1],3.500,'#A5ADB2')}
 if(o=='kb')a=kb(h);if(o=='kbf')b=kb([hb[0],16]);if(o=='db'){a=`<rect x="${n(h[0]-10)}" y="${n(-h[1]-4)}" width="20" height="8" rx="3" fill="#A5ADB2"/>`;if(fr||d==DEMO.altpress)a+=`<rect x="${n(hb[0]-10)}" y="${n(-hb[1]-4)}" width="20" height="8" rx="3" fill="#A5ADB2"/>`}
 if(o=='ball')a=C(h[0]+5,h[1]+3,12,'url(#m6) #A5ADB2');if(o=='disc')a=C(fr?z.s[0]:h[0]+3,h[1]+(fr?4:0),13,'#2F373D','#A5ADB2',3);if(o=='pbar')a=C(h[0],h[1],4.500,'#A5ADB2')+`<path d="M${n(h[0])} ${n(-h[1])}L${d==DEMO.cable?90:n(h[0]+(d==DEMO.pushdown?6:0))} -200" stroke="#7D878D" stroke-width="2"/>`;
 if(o=='rope')b=`<path d="M${n(h[0])} ${n(-h[1])}C70 ${p[1]>88?16:-190} -70 ${p[1]>88?16:-190} ${n(hb[0])} ${n(-hb[1])}" fill="none" stroke="#7D878D" stroke-width="2.500"/>`;if(o=='band')a=P(cap(z.A.l[0],z.B.l[0],9,9),'#A5ADB2');if(o=='rac')b=`<path d="M${n(h[0])} ${n(-h[1])}l${p[3][0]>0?14:-14} -12" stroke="#A5ADB2" stroke-width="3"/><ellipse cx="${n(h[0]+(p[3][0]>0?24:-24))}" cy="${n(-h[1]-20)}" rx="12" ry="9" transform="rotate(${p[3][0]>0?-40:40} ${n(h[0]+(p[3][0]>0?24:-24))} ${n(-h[1]-20)})" fill="none" stroke="#A5ADB2" stroke-width="3"/>`;
 const T=[z.c[0]+z.u[0]*4,z.c[1]+z.u[1]*4],S=[z.s[0]-z.u[0]*5,z.s[1]-z.u[1]*5],body=fr?P(cap(S,T,17,12),'url(#m5) #5D676D')+P(cap(z.A.s,z.B.s,7,7),'url(#m5) #5D676D'):P(cap(S,T,13.500,10.500),'url(#m5) #5D676D');
 const head=P(cap([z.s[0],z.s[1]],[z.hd[0]-z.u[0]*4,z.hd[1]-z.u[1]*4],5,5),near[0])+`<ellipse cx="${n(z.hd[0])}" cy="${n(-z.hd[1])}" rx="9" ry="11" transform="rotate(${n(p[2])} ${n(z.hd[0])} ${n(-z.hd[1])})" fill="${near[0]}"/>`;
 return g+b+(fr?leg(z.B,far)+leg(z.A,near)+body+head+arm(z.B,far)+arm(z.A,near):arm(z.B,far)+leg(z.B,far)+head+body+leg(z.A,near)+arm(z.A,near))+a}
const lerp=(a,b,t)=>a.map((v,i)=>Array.isArray(v)?(v[2]==b[i][2]?[v[0]+(b[i][0]-v[0])*t,v[1]+(b[i][1]-v[1])*t,v[2]]:null):v+(b[i]-v)*t);
const abs=(p,fr)=>{const z=solve(p,fr);return p.map((v,i)=>i==3||i==4?[...(i==3?z.A:z.B).a[1],1]:v)}; // mezcla de mano apoyada y libre: todo a absoluto
const mix=(a,b,t,fr)=>{const r=lerp(a,b,t);return r.includes(null)?lerp(abs(a,fr),abs(b,fr),t):r};
const boxes={};function vb(k){if(boxes[k])return boxes[k];const d=DEMO[k];let x0=-40,x1=40,y1=60;for(const p of d.p){const z=solve(p,d.v=='f');for(const q of[z.hd,z.A.a[1],z.B.a[1],z.A.l[1],z.B.l[1],z.c]){x0=Math.min(x0,q[0]);x1=Math.max(x1,q[0]);y1=Math.max(y1,q[1])}}if(d.s?.some(s=>s[0]=='wall'))y1=Math.max(y1,170);if(d.s?.some(s=>s[0]=='trx'||s[0]=='high'))y1=196;const e=d.o=='rac'?42:20;x0-=e;x1+=e;y1+=18;return boxes[k]=[x0,-y1,x1-x0,y1+8]}
window.demoSVG=(k,anim,cls='')=>{if(!DEMO[k])return'';const d=DEMO[k]||DEMO.squat;k=DEMO[k]?k:'squat';const v=vb(k),i=d.p.length>2&&!d.l?d.p.length-1:1;return`<svg class="dm ${cls}" viewBox="${v.map(n).join(' ')}" aria-hidden="true" ${anim?`data-dm="${k}"`:''}><path d="M${n(v[0])} 1.500H${n(v[0]+v[2])}" stroke="#3A4249" stroke-width="1.500"/><g>${draw(d.p[i],d)}</g></svg>`};
const still=matchMedia('(prefers-reduced-motion:reduce)');
let last=0;function loop(t){requestAnimationFrame(loop);if(still.matches||document.hidden||t-last<33)return;last=t;for(const s of document.querySelectorAll('svg[data-dm]')){const d=DEMO[s.dataset.dm],N=d.p.length,T=d.q?260:d.l?620:850,HOLD=d.q?0:.22;let u=t/T,i=Math.floor(u),w=u-i,a,b;w=Math.min(1,Math.max(0,(w-HOLD/2)/(1-HOLD)));w=w*w*(3-2*w);if(d.l){a=i%N;b=(a+1)%N}else{const m=2*(N-1),j=i%m;a=j<N-1?j:m-j;b=j<N-1?j+1:m-j-1}s.lastElementChild.innerHTML=draw(mix(d.p[a],d.p[b],w,d.v=='f'),d)}}
requestAnimationFrame(loop);
}
