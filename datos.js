/* Ejercicios: id|nombre|patrón|grupo|equipo|impacto 0-2|demo|kg inicial (0 = sin carga)|técnica
   patrón: sq sentadilla, hi bisagra, pu empuje, pl tracción, lu estocada, co core, ca cardio, mo movilidad
   equipo: - nada, kb pesa rusa, ba barra, db mancuernas, pb pelota, bx cajón, ro soga, tr TRX, br barra fija, bn banda, di disco, mq máquina */
const E={};`squat|Sentadilla|sq|Piernas|-|0|squat|0|Bajá con el pecho abierto y las rodillas en línea con los pies. Empujá el piso con todo el pie.
squatkb|Sentadilla con pesa rusa|sq|Piernas|kb|0|goblet|16|Pesa pegada al pecho, codos hacia abajo. Bajá controlado sin perder la espalda larga.
squatbn|Sentadilla con banda|sq|Glúteos|bn|0|band|0|Banda arriba de las rodillas. Empujá las rodillas hacia afuera durante todo el recorrido.
squatlat|Sentadilla lateral|sq|Piernas|-|0|latsq|0|Cargá una pierna y dejá la otra estirada. Talón apoyado y cadera atrás.
squatgem|Sentadilla con gemelos + lateral|sq|Piernas|-|0|calf|0|Subí a puntas de pie al terminar cada sentadilla. Después una lateral por lado.
squatx|Sentadilla cruzada|lu|Glúteos|-|0|cross|0|Cruzá una pierna por detrás y bajá vertical. Alterná los lados.
squatreb|Sentadilla con rebote|sq|Piernas|-|1|pulse|0|Quedate en la mitad de abajo y hacé rebotes cortos sin trabar las rodillas.
squatj|Sentadilla con salto|sq|Piernas|-|2|jump|0|Saltá desde la cadera y caé suave, con las rodillas flexionadas.
back|Sentadilla trasera con barra|sq|Piernas|ba|0|back|40|Barra en los trapecios, abdomen firme. Bajá hasta donde mantengas la espalda neutra.
front|Sentadilla frontal|sq|Piernas|ba|0|front|30|Codos altos y torso vertical. Si los codos caen, bajá el peso.
wallball|Wall ball|sq|Piernas|pb|1|wall|6|Sentadilla completa y lanzá al subir. Recibí la pelota ya bajando.
toss|Lanzamiento vertical|sq|Hombros|pb|1|toss|6|Impulso de piernas, brazos al final. Dejá caer la pelota si está pesada.
thruster|Thruster|sq|Piernas|ba|1|thruster|25|Sentadilla frontal y press en un solo movimiento. La fuerza sale de las piernas.
deck|Deck squat|sq|Core|-|1|deck|0|Rodá sobre la espalda y usá el impulso para pararte. Mentón al pecho.
gemelos|Gemelos|sq|Piernas|-|0|calf|0|Subí todo lo que puedas, pausa de un segundo arriba y bajá lento.
dead|Peso muerto|hi|Posterior|ba|0|dead|50|Barra pegada a las piernas. Empujá el piso y terminá con glúteos, sin tirar de la cintura.
rdl|Peso muerto rumano|hi|Posterior|ba|0|rdl|40|Rodillas apenas flexionadas, cadera bien atrás. Frená cuando sientas los isquios.
deadrow|Peso muerto + remo|hi|Posterior|ba|0|deadrow|30|Bajá con bisagra, remá al ombligo y subí. Espalda larga todo el tiempo.
thrust|Empuje de cadera con barra|hi|Glúteos|ba|0|thrust|50|Espalda alta en el banco. Subí hasta alinear hombro, cadera y rodilla.
bridge|Puente de glúteo|hi|Glúteos|-|0|bridge|0|Talones cerca de la cadera. Apretá glúteos arriba un segundo.
bridge1|Puente de glúteo a una pierna|hi|Glúteos|-|0|bridge1|0|Cadera nivelada, sin girar. Completá un lado y después el otro.
swing|Swing con pesa rusa|hi|Posterior|kb|0|swing|16|El golpe es de cadera, los brazos solo acompañan. Pesa a la altura del pecho.
swingcf|Swing americano|hi|Posterior|kb|0|swingcf|12|Mismo golpe de cadera, la pesa termina arriba de la cabeza. Costillas abajo.
swingh2h|Swing cambiando de mano|hi|Posterior|kb|0|swing1|12|Cambiá de mano cuando la pesa flota arriba. Hombro activo.
snatch|Arranque a una mano|hi|Hombros|kb|1|snatch|12|Pesa cerca del cuerpo. Girala suave arriba para que no golpee la muñeca.
triple|Triple con pesa rusa|hi|Posterior|kb|1|triple|12|Peso muerto, cargada al pecho y press. Tres movimientos, una repetición.
pushup|Flexiones de brazos|pu|Pecho|-|0|push|0|Cuerpo en bloque y codos a 45 grados. Si la cadera cae, apoyá las rodillas.
pushhr|Flexiones con manos en el aire|pu|Pecho|-|0|pushhr|0|Pecho al piso, despegá las manos un instante y empujá todo el cuerpo junto.
pushsp|Flexiones spider|pu|Pecho|-|0|pushspider|0|Al bajar, llevá la rodilla al codo del mismo lado. Alterná.
pechokb|Press de pecho con pesa rusa|pu|Pecho|kb|0|floorp|12|Acostado en el piso. Apoyá los codos suave y empujá recto.
bench|Press de banca|pu|Pecho|ba|0|bench|40|Escápulas juntas y pies firmes. Barra a la mitad del pecho. Usá topes o pedí ayuda.
incline|Press inclinado con mancuernas|pu|Pecho|db|0|incline|12|Banco a unos 30 grados. Bajá lento hasta sentir el pecho.
ohp|Press militar|pu|Hombros|ba|0|ohp|25|Glúteos y abdomen firmes. La barra sube recta, cerca de la cara.
altpress|Press de hombros alternado|pu|Hombros|db|0|altpress|8|Un brazo sube mientras el otro espera en el hombro. Sin arquear la espalda.
curlpress|Bíceps + press|pu|Brazos|db|0|curlpress|8|Curl controlado, girá las palmas y empujá arriba. Bajá en dos tiempos.
pushsq|Empuje + sentadilla con rebote|pu|Hombros|db|1|thruster|8|Dos rebotes abajo y empuje arriba al subir.
frontal|Vuelos frontales con disco|pu|Hombros|di|0|raise|5|Subí hasta la altura de los hombros, sin balancear el cuerpo.
lateral|Vuelos laterales|pu|Hombros|db|0|lat|5|Codos apenas flexionados. Subí hasta la línea de los hombros y bajá lento.
rowbar|Remo con barra|pl|Espalda|ba|0|row|35|Torso inclinado y quieto. Llevá la barra al ombligo con los codos atrás.
rowkb|Remo con dos pesas rusas|pl|Espalda|kb|0|row|12|Codos cerca del cuerpo. Juntá escápulas al final.
pullup|Dominadas|pl|Espalda|br|0|pull|0|Arrancá bajando los hombros. Si no llegás, usá banda o jalón.
pullexc|Dominadas excéntricas|pl|Espalda|br|0|pull|0|Subí con un salto y bajá en 4 segundos.
pulldown|Jalón al pecho|pl|Espalda|mq|0|pulldown|40|Pecho alto, llevá la barra a la clavícula sin tirarte atrás.
trx|TRX bíceps y tríceps|pl|Brazos|tr|0|trx|0|Cuerpo en tabla. Cuanto más adelante los pies, más difícil.
curl|Curl de bíceps con pesa rusa|pl|Brazos|kb|0|curl|8|Codos quietos al costado. Bajá en dos segundos.
estocada|Estocadas|lu|Piernas|-|1|lunge|0|Paso largo, rodilla de atrás casi al piso. Torso alto.
estfija|Estocada fija|lu|Piernas|-|0|lungesplit|0|Pies quietos, bajá vertical. Todas de un lado y después del otro.
estoh|Estocadas con peso arriba|lu|Piernas|kb|1|lungeoh|8|Brazo trabado arriba y costillas abajo. Paso corto y estable.
estrot|Estocada con rotación|lu|Piernas|-|0|lungerot|0|Bajá y girá el torso hacia la pierna de adelante. Movimiento lento.
desplante|Desplante atrás|lu|Glúteos|-|0|lungeback|0|Paso hacia atrás, peso en el talón de adelante. Cuida más la rodilla.
bulgara|Sentadilla búlgara|lu|Piernas|db|0|bulg|10|Pie de atrás en el banco. Bajá vertical y empujá con el talón de adelante.
tijera|Salto tijera|lu|Piernas|-|2|scissor|0|Cambiá de pierna en el aire. Caé suave y con control.
subida|Subida al cajón + sentadilla|lu|Piernas|bx|1|step|0|Pie entero sobre el cajón. Bajá controlado y sumá una sentadilla.
subarr|Subida al cajón desde arrodillado|lu|Glúteos|bx|1|kneelstep|0|Desde de rodillas, apoyá un pie en el cajón y subí sin impulso.
boxjump|Salto al cajón|ca|Piernas|bx|2|box|0|Caé con todo el pie y las rodillas flexionadas. Bajá caminando.
plancha|Plancha frontal|co|Core|-|0|plank|0|Codos bajo los hombros, glúteos y abdomen firmes. Respirá.
planmil|Plancha militar|co|Core|-|0|plankmil|0|De antebrazos a manos y de vuelta, sin mover la cadera.
planjack|Plank jacks|co|Core|-|1|plankjack|0|En plancha, abrí y cerrá los pies con saltos cortos.
plantap|Plancha tocando hombros|co|Core|-|0|planktap|0|Pies un poco abiertos para no balancear la cadera.
plantapx|Plancha toco hombros + escalador cruzado|co|Core|-|0|planktapcl|0|Dos toques de hombro y dos rodillas al codo contrario.
planleg|Plancha levantando pierna|co|Core|-|0|plankleg|0|Subí la pierna sin arquear la cintura. Alterná.
planrock|Plancha adelante y atrás|co|Core|-|0|plankrock|0|Mecete sobre las puntas de los pies, el cuerpo en bloque.
plandrag|Plancha arrastrando la pesa|co|Core|kb|0|plankdrag|8|Pasá la pesa por debajo del cuerpo sin girar la cadera.
planstar|Plancha estrella|co|Core|-|1|plankstar|0|Desde plancha, abrí manos y pies a la vez y volvé.
planlarga|Plancha larga|co|Core|-|0|planklong|0|Manos adelantadas. Si molesta la cintura, acercalas.
spider|Plancha spiderman|co|Core|-|0|spider|0|Rodilla al codo del mismo lado, sin levantar la cadera.
crunch|Abdominales cortos|co|Core|-|0|crunch|0|Despegá solo los hombros. Mirada al techo, sin tirar del cuello.
situp|Sit-ups|co|Core|-|0|situp|0|Subida completa y controlada. Bajá vértebra por vértebra.
abdpel|Abdominales con pelota|co|Core|pb|0|situpball|4|Pelota atrás de la cabeza al bajar, adelante al subir.
abdbaj|Abdominales bajos|co|Core|-|0|legup|0|Cintura pegada al piso. Si se despega, flexioná las rodillas.
abdcruz|Abdominales cruzados|co|Core|-|0|bike|0|Codo a la rodilla contraria, girando desde las costillas.
oblicuos|Oblicuos|co|Core|-|0|bike|0|Girá el torso, no solo los codos. Ritmo parejo.
twist|Giros rusos|co|Core|-|0|twist|0|Torso inclinado y largo. Girá los hombros completos.
talon|Toco talones|co|Core|-|0|heel|0|Hombros despegados, tocá un talón y después el otro.
flutter|Flutter kicks|co|Core|-|0|flutter|0|Piernas estiradas y bajas, patadas cortas. Cintura al piso.
bisagra|Abdominales bisagra|co|Core|-|0|vup|0|Manos y pies se juntan arriba. Alterná piernas si hace falta.
piesmanos|Pies a las manos|co|Core|-|0|vup|0|Llevá los pies a las manos con control.
t2b|Pies a la barra o pies al cielo|co|Core|-|0|feetsky|0|En el piso: piernas verticales y elevá la cadera sin impulso.
lumb|Lumbares|co|Core|-|0|sup|0|Subí poco, pausa y bajá. Mirada al piso.
lumbalt|Lumbares alternados|co|Core|-|0|swim|0|Brazo y pierna contrarios. Largo, no alto.
nado|Espinales nado|co|Core|-|0|swim|0|Pecho apenas despegado, patada y brazada cortas.
wallclimb|Wall climb|pu|Hombros|-|1|wallclimb|0|Subí caminando la pared con el abdomen firme. Llegá hasta donde controles.
jj|Jumping jacks|ca|Cardio|-|1|jack|0|Rebote suave en puntas de pie.
jjtal|Jumping jacks con talones|ca|Cardio|-|1|jack|0|Apoyá el talón adelante, alternando, mientras abrís los brazos.
jjdisco|Jumping jacks con disco|ca|Cardio|di|1|jackdisc|5|Disco del pecho a arriba de la cabeza en cada apertura.
soga|Saltos a la soga|ca|Cardio|ro|1|rope|0|Saltos bajos y muñecas sueltas.
pasadas|Saltos o pasadas laterales|ca|Cardio|-|1|skip|0|Desplazate corto y rápido, cadera baja.
skip|Skipping|ca|Cardio|-|1|skip|0|Rodillas a la altura de la cadera, apoyo en la punta del pie.
rodpecho|Rodillas al pecho|ca|Cardio|-|1|skip|0|Subí las rodillas rápido, torso alto.
repique|Repiqueteo|ca|Cardio|-|1|feet|0|Pasos mínimos y rápidos, cadera baja.
coord|Coordinación de pies|ca|Cardio|-|1|feet|0|Entradas y salidas rápidas, mirada al frente.
esquiador|Esquiadores|ca|Cardio|-|1|ski|0|Brazos y piernas alternados, saltos cortos.
burpee|Burpees|ca|Cardio|-|2|burpee|0|Pecho al piso, juntá los pies y saltá. Ritmo que puedas sostener.
escal|Escaladores|ca|Core|-|1|climb|0|Hombros sobre las manos, rodillas rápidas al pecho.
escalx|Escaladores cruzados|ca|Core|-|1|climb|0|Rodilla al codo contrario, cadera baja.
ssesc|10 saltos de soga + 10 escaladores|ca|Cardio|ro|1|rope|0|Alterná las dos cosas sin parar hasta la señal.
run|Correr 200 m|ca|Cardio|-|1|run|0|Ritmo fuerte pero parejo.
walkout|Walk out|mo|Core|-|0|walk|0|Caminá con las manos hasta plancha y volvé. Piernas lo más estiradas que puedas.
pisocielo|Piso y cielo|mo|Movilidad|-|0|floor|0|Tocá el piso en sentadilla y estirate hacia arriba.
toco|Toco cruzado|mo|Movilidad|-|0|toe|0|Mano al pie contrario, girando desde la espalda.
milswing|2 planchas militares + 6 toques de hombro|co|Core|-|0|planktap|0|Encadenalas sin apoyar las rodillas.
rodsw|6 rodillas al pecho + 3 swings|ca|Cardio|kb|1|swing|12|Pasá de una a la otra sin apuro y con buena bisagra.
pjjj|5 plank jacks + 5 jumping jacks|ca|Cardio|-|1|plankjack|0|Subí y bajá del piso con control.
pausa|Pausa|mo|Movilidad|-|0|stretch|0|Caminá y respirá por la nariz.
movcad|Movilidad de cadera|mo|Movilidad|-|0|latsq|0|Pasá lento de un lado al otro, sin rebotar.
movhom|Movilidad de hombros|mo|Movilidad|-|0|jack|0|Círculos amplios, de menor a mayor.
estira|Estiramiento posterior|mo|Movilidad|-|0|stretch|0|Rodillas flojas, dejá caer el torso y respirá.
sombra|Golpes en sombra|mo|Movilidad|-|0|tennis|0|Drive y revés suaves, girando la cadera.
tenis|Tenis|ca|Cardio|-|1|tennis|0|Entrada en calor completa antes de sacar fuerte.`.split('\n').forEach(l=>{const[id,n,p,g,q,i,d,c,t]=l.split('|');E[id]={id,n,p,g,q,i:+i,d,c:+c,t}});
const EQ={kb:'Pesas rusas',ba:'Barra y discos',db:'Mancuernas',pb:'Pelota',bx:'Cajón',ro:'Soga',tr:'TRX',br:'Barra fija',bn:'Banda',di:'Disco',mq:'Máquinas'};
/* "id reps, id reps" -> ítems */
const I=s=>s.split(',').map(x=>{const[e,...r]=x.trim().split(' ');return{e,r:r.join(' ')}});
/* Formatos: rounds(n) ladder(r) asc(r,min) pyr(r) amrap(min) tab(n) int(w,d,n|min,dup) emom(n) str tenis */
const B=[
{id:'p1',t:'A completar en escalera',b:[
 {l:'Calor',f:'rounds',n:2,i:I('squatlat 10,bridge 10,crunch 15,plancha 20"')},
 {l:'A',f:'int',w:45,d:15,n:2,i:I('deadrow,pushsq,crunch,altpress,ssesc')},
 {l:'B',f:'pyr',r:10,cap:18,i:I('squat,pechokb,situp,swing,curlpress,abdcruz,estfija,burpee')},
 {l:'C',f:'amrap',min:10,i:I('bridge1 12/12,abdcruz 12,pushup 10,lumb 8,talon 12/12')}]},
{id:'p2',t:'10 a 1, Tabata y AMRAP',b:[
 {l:'Calor',f:'asc',r:5,min:4,i:I('estrot,planmil,pisocielo')},
 {l:'A',f:'ladder',r:[10,9,8,7,6,5,4,3,2,1],cap:15,i:I('wallball,squatlat,walkout')},
 {l:'B',f:'tab',n:2,i:I('plancha,situp,abdbaj,lumbalt')},
 {l:'C',f:'amrap',min:8,i:I('plandrag 8/8,desplante 10/10,triple 12,jj 25')},
 {l:'D',f:'int',w:10,d:10,min:5,i:I('skip,frontal,squatj')}]},
{id:'p3',t:'AMRAP superior e inferior',b:[
 {l:'Calor',f:'rounds',n:3,i:I('pushup 5,squat 10,crunch 15')},
 {l:'A',f:'amrap',min:9,i:I('rowbar 12,pushsp 6/6,curlpress 12,lateral 6/6')},
 {l:'B',f:'ladder',r:[40,30,20,10],cap:9,i:I('estocada,situp')},
 {l:'C',f:'amrap',min:9,i:I('dead 14,desplante 7/7,front 14,gemelos 28')},
 {l:'D',f:'int',w:10,d:10,min:6,i:I('swing,squatx,escalx')}]},
{id:'p4',t:'Estaciones, EMOM y AMRAP',b:[
 {l:'Calor',f:'rounds',n:2,i:I('swing 20,estrot 10,bisagra 20,planrock 10')},
 {l:'A',f:'int',w:60,d:0,n:2,i:I('squatgem,milswing,rodsw,pjjj,pausa')},
 {l:'B',f:'emom',n:2,nota:'Tenés un comodín: podés saltear un minuto.',i:I('squat 25,flutter 100,plancha 40",crunch 35')},
 {l:'C',f:'amrap',min:8,i:I('estoh 12,t2b 12,snatch 12,desplante 12')},
 {l:'D',f:'tab',n:2,i:I('jjdisco,oblicuos,curl,squatj')}]},
{id:'p5',t:'Core y dos rondas largas',b:[
 {l:'Calor',f:'ladder',r:[10,8,6,4,2],i:I('squatj,pushhr,plantapx')},
 {l:'A',f:'rounds',n:2,i:I('crunch 30,twist 30,planleg 30,abdbaj 20')},
 {l:'B',f:'rounds',n:2,i:I('estoh 25/25,burpee 5,swingh2h 20/20,burpee 5,subarr 15/15,back 5,trx 20,back 5,pullup 10,back 5')},
 {l:'Final',f:'tab',n:2,opc:1,i:I('nado,tijera,spider,repique')}]},
{id:'p6',t:'Cinco bloques con barra',b:[
 {l:'A',f:'rounds',n:2,i:I('snatch 10,boxjump 10,pullup 5')},
 {l:'B',f:'rounds',n:2,nota:'Sentadilla pesada. Wall climb: 3, o 6 burpees.',i:I('back 6,wallclimb 3')},
 {l:'C',f:'rounds',n:3,i:I('toco 20,squatbn 30,abdpel 40')},
 {l:'D',f:'rounds',n:4,i:I('pullup 5,boxjump 10,snatch 10')},
 {l:'E',f:'rounds',n:5,nota:'5 o 6 rondas, según cómo llegues.',i:I('back 6,wallclimb 3')}]},
{id:'p7',t:'Circuito, 40-30-20 y Tabata',b:[
 {l:'Calor 1',f:'rounds',n:3,i:I('planjack 10,nado 10')},{l:'Calor 2',f:'rounds',n:3,i:I('squatkb 6,pushup 6')},
 {l:'A',f:'int',w:20,d:10,n:2,dup:2,i:I('jjtal,escalx,planstar,squatreb,pushhr')},
 {l:'B',f:'ladder',r:[40,30,20],cap:8,i:I('estocada,situp')},
 {l:'C',f:'amrap',min:8,i:I('swingh2h 20,subida 10,piesmanos 20,pullexc 5')},
 {l:'D',f:'tab',n:2,i:I('planmil,squatlat,planlarga,coord')}]},
{id:'p8',t:'Tres escaleras a completar',b:[
 {l:'Calor',f:'tab',n:2,i:I('escal,squat,toco,walkout')},
 {l:'A',f:'ladder',r:[10,9,8,7,6,5,4,3,2,1],x:I('jj 15'),i:I('swingcf,pushhr,back')},
 {l:'B',f:'ladder',r:[21,15,9],x:I('run 200 m'),i:I('estocada,triple,desplante')},
 {l:'C',f:'ladder',r:[10,10],x:I('toss 10'),i:I('thruster,esquiador')},
 {l:'D',f:'tab',n:2,opc:1,i:I('situp,spider,oblicuos,flutter')}]},
{id:'p9',t:'Back squat de punta a punta',b:[
 {l:'Calor',f:'tab',n:2,i:I('coord,walkout,estocada,crunch')},
 {l:'Inicio',f:'rounds',n:1,i:I('back 30')},
 {l:'A',f:'ladder',r:[21,15,9],nota:'Al terminar: 40 escaladores cruzados en total y 200 m de bonus.',i:I('pushhr,rowkb,estocada')},
 {l:'B',f:'rounds',n:2,i:I('soga 50,dead 30,pasadas 15/15,jj 50')},
 {l:'C',f:'rounds',n:2,nota:'Bonus: 200 m.',i:I('burpee 10,bisagra 20,swingcf 30,flutter 40')},
 {l:'Fin',f:'rounds',n:1,i:I('back 30')}]}];
B.forEach(x=>{x.k='funcional';x.src='Pizarra '+x.id.slice(1)});
const FN={rounds:'Rondas',ladder:'A completar',asc:'Escalera ascendente',pyr:'Acumulativo',amrap:'AMRAP',tab:'Tabata',int:'Intervalos',emom:'EMOM',str:'Fuerza',tenis:'Tenis'};
