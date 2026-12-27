// Qué significa cada palabra que dicen las voces, para la tarjeta de la palabra (toca una palabra en el
// texto que se ilumina). Una línea por palabra:
//   palabra|significado|palabras del español que la traducen en las frases del curso (para iluminarlas)|nota
// Las claves son las palabras como las dicen las voces (app/lang.js: wordKey); cada una vale también con
// mayúscula (Monday, New York). tools/check_course.js avisa de cualquier palabra sin significado.
window.LEXICON = (() => {
const T = `
a|un, una|un,una|Antes de vocal es an: an apple.
about|acerca de, sobre; más o menos|sobre,acerca,unos
above|arriba de, sobre|sobre
accident|un accidente|accidente
ache|un dolor|dolor
across|al otro lado, enfrente|enfrente
address|la dirección|dirección
after|después de|después
afternoon|la tarde|tarde
ago|hace (tiempo)|hace|Va al final: two days ago, hace dos días.
agree|estar de acuerdo|acuerdo|Sin am: I agree.
air|el aire|aire
airport|el aeropuerto|aeropuerto
all|todo, todos|todo,todos
allergic|alérgico|alérgico
almost|casi|casi
also|también|también
am|soy, estoy|soy,estoy|Solo con I: I am, I'm.
amazing|asombroso, sublime|sublime,increíble
amen|amén|amén
an|un, una (antes de vocal)|un,una
and|y|y,e
angeles|(Los) Ángeles|ángeles
angry|enojado|enojado
anna|Ana|ana
another|otro, otra|otro,otra
any|algún, ningún, cualquier|
anything|algo; nada (en negativo)|algo,nada
anyway|en fin, de todos modos|fin
apple|una manzana|manzana
apply|solicitar|solicitar
appointment|una cita|cita
are|eres, estás; son, están|eres,estás,son,están
as|tan, como|tan,como
at|en, a (un lugar, una hora)|en,a
ate|comí, comió (pasado de eat)|comí
away|lejos, de distancia|
awesome|increíble|increíble
baby|un bebé|bebé
back|de vuelta, atrás|volver,regresé
bad|malo|mal,malo
bag|una bolsa|bolsa
banana|un plátano|plátano
bank|el banco|banco
bath|el baño, la tina|baño
bathroom|el baño|baño
battery|la batería|batería
be|ser, estar|ser,estar,esté
beach|la playa|playa
beans|frijoles|frijoles
beautiful|hermoso, bonito|hermoso,bonito,bonita,hermosa
beauty|la belleza|belleza
because|porque|porque
bed|la cama|cama,dormir
bedroom|el cuarto, la recámara|cuarto
beef|carne de res|res
been|estado, sido|estado
before|antes|antes
believe|creer|creo
berry|una baya|baya
beside|junto a|junto
best|el mejor|mejor
better|mejor|mejor
bible|la Biblia|biblia
big|grande|grande
bigger|más grande|grande
biggest|el más grande|grande
bill|la cuenta (en Inglaterra)|cuenta
birthday|el cumpleaños|cumpleaños
black|negro|negro
bless|bendecir|bendiga,bendecir
blessed|bendecido|bendecido
blind|ciego|ciego
blocks|cuadras|cuadras
boat|un bote, un barco|bote
book|un libro|libro
bookstore|una librería|librería
bored|aburrido (sin nada que hacer)|aburrido
boring|aburrido (que aburre)|aburrido
boss|el jefe|jefe
boy|un niño, un muchacho|niño
boyfriend|el novio|novio
bread|el pan|pan
break|romper|romper
breakfast|el desayuno|desayuno
broken|roto, descompuesto|roto,descompuesto
brother|el hermano|hermano
bus|el autobús|autobús
buses|autobuses|autobuses
business|los negocios, el trabajo|trabajo
busy|ocupado|ocupado
but|pero|pero
buy|comprar|compraste
by|con (tarjeta), en|con
bye|adiós, chao|adiós
cake|un pastel|pastel
call|llamar; una llamada|llamar,llama,llamo
called|llamé, llamó|llamé
calling|llamando|habla
can|poder; puedo, puedes|puedo,puede,puedes
can't|no puedo, no puede|puedo|Se dice largo y fuerte: kant.
car|el carro, el coche|carro
card|una tarjeta|tarjeta
care|el cuidado; importar|cuidado
careful|cuidadoso|cuidado
careless|descuidado|descuidado
cash|efectivo|efectivo
cat|un gato|gato
cats|gatos|gatos
cents|centavos|centavos
chair|una silla|silla
change|el cambio|cambio
cheap|barato|barato
cheaper|más barato|barato
check|la cuenta (en un restaurante); revisar|cuenta
checkout|la salida (del hotel)|salida
chicago|Chicago|chicago
chicken|el pollo|pollo
chip|un chip, una papita|chip
christmas|Navidad|navidad
church|la iglesia|iglesia
city|la ciudad|ciudad
classroom|el salón de clases|salón
clean|limpiar; limpio|limpiar
climb|subir, trepar|súbete
clock|el reloj|reloj
closed|cerrado|cerrado
cloudy|nublado|nublado
coffee|el café|café
coffees|cafés|cafés
cold|frío; un resfriado|frío,gripa
colombia|Colombia|colombia
color|el color|color
come|venir|pasa,venir,entrar
coming|viniendo|voy,llegas
computer|la computadora|computadora
conditioning|(aire) acondicionado|acondicionado
congratulations|¡felicidades!|felicidades
construction|la construcción|construcción
cook|cocinar|cocinar
cooking|cocinando|haciendo
cool|¡qué padre!, fresco|padre
corner|la esquina|esquina
could|podría|
course|curso; of course, claro|claro
coworker|el compañero de trabajo|compañero
cup|una taza|taza
cut|cortar|cortar
dad|papá|papá
daily|diario|diario
dance|bailar|bailar
daughter|la hija|hija
david|David|david
day|el día|día
days|días|días
degrees|grados|grados
delayed|retrasado|retrasó
delicious|delicioso|delicioso,deliciosa
depends|depende|depende
desert|el desierto|desierto
diamond|un diamante|diamante
did|hice, hizo (pasado de do); en preguntas, no se traduce|
didn't|no (en pasado)|no
different|diferente|diferente
difficult|difícil|difícil
dinner|la cena|cena
do|hacer; en preguntas, no se traduce|hacer,haces
doctor|el médico, la doctora|médico
does|hace; en preguntas, no se traduce|
doesn't|no (con he, she, it)|no
dog|un perro|perro
dogs|perros|perros
doing|haciendo|haciendo
dollar|un dólar|dólar
dollars|dólares|dólares
don't|no|no|Es do not. Así se niega: I don't know.
done|terminado, hecho|termino
down|abajo|abajo
downtown|el centro|centro
dream|un sueño|sueño
drink|beber, tomar|tome
drive|manejar|manejo
drugstore|la farmacia|farmacia
dying|muriendo; acabándose|acaba
early|temprano|temprano
easter|Pascua|pascuas
easy|fácil|fácil
eat|comer|comer,como,comiste
eating|comiendo|comiendo
educate|educar|educar
education|la educación|educación
eight|ocho|ocho
eighty|ochenta|ochenta
elevator|el elevador|elevador
eleven|once|once
else|más (algo más)|más
end|el fin, el final|fin
english|inglés|inglés
evening|la noche (temprano), la tarde|noches
every|cada, todos los|todos,cada
exactly|exactamente|exacto
excited|emocionado|emoción
excuse|disculpar|disculpa,disculpe
exit|la salida|salida
expensive|caro|caro
experience|la experiencia|experiencia
faith|la fe|fe
family|la familia|familia
far|lejos|lejos
fast|rápido; el ayuno|rápido
faster|más rápido|rápido
favorite|favorito|favorito
feel|sentir; me siento|siento
fever|la fiebre|fiebre
fifteen|quince|quince
fifty|cincuenta|cincuenta
fill|llenar|llenar
finally|al final, por fin|final
find|encontrar|encuentro
fine|bien|bien
first|primero|primero,primera
fish|el pescado, el pez|pescado
five|cinco|cinco
flight|el vuelo|vuelo
flu|la gripe|gripe
food|la comida|comida
fool|un tonto|tonto
football|el fútbol americano|fútbol
for|para, por|para,por
forty|cuarenta|cuarenta
found|encontrado, hallado|hallado
four|cuatro|cuatro
fourteen|catorce|catorce
free|libre, gratis|libre
friday|el viernes|viernes
friend|un amigo|amigo
friendly|amable|amable
friends|amigos|amigos
friendship|la amistad|amistad
from|de, desde|de
fruit|la fruta|fruta
full|lleno; completo|completo,lleno
game|un partido, un juego|partido
garcia|García|garcía
gas|la gasolina|gasolinera
gate|la puerta (del aeropuerto)|puerta
gently|suavemente|suavemente
get|conseguir, llegar, recibir|llego
getting|bajándome (getting off)|bajo
glass|un vaso|vaso
go|ir|ir,voy,va,vamos
god|Dios|dios
going|yendo; going to, ir a|voy,vas,va
gonna|going to dicho rápido: voy a|voy
good|bueno, bien|bueno,buena,buenos,buenas,bien
goodbye|adiós|adiós
grace|la gracia|gracia
grandparents|los abuelos|abuelos
great|genial, gran|genial,gran
green|verde|verde
grocery|(tienda de) comestibles|tienda
guitar|la guitarra|guitarra
had|tuve, tenía (pasado de have)|tuve
hair|el pelo|pelo
hands|las manos|manos
happened|pasó|pasó
happily|felizmente|felizmente
happiness|la felicidad|felicidad
happy|feliz|feliz,felices
hat|un sombrero|sombrero
have|tener|tengo,tienes,tiene
he|él|él
he's|él está, él es|está
head|la cabeza|cabeza
headache|dolor de cabeza|cabeza
hear|oír|oigo
hello|hola|hola,bueno
help|ayuda; ayudar|ayuda,ayudar,ayudo,auxilio
helper|ayudante|ayudante
helpful|útil, servicial|útil
helpless|indefenso|indefenso
her|ella, la, le; su (de ella)|ella,su
here|aquí|aquí
here's|aquí está|aquí
hi|hola|hola
high|alto|alto
hold|sostener; hold on, espere|momento
home|la casa, el hogar|casa
homework|la tarea|tarea
hood|(-hood) el estado, el conjunto|
hope|esperar, ojalá|ojalá
hospital|el hospital|hospital
hot|caliente; hace calor|calor
hotel|el hotel|hotel
hour|una hora|hora
house|la casa|casa
how|cómo; qué tan|cómo,qué
how's|cómo está|qué
hundred|cien, ciento|cien,ciento
hungry|con hambre|hambre
hurts|duele|duele
husband|el esposo|esposo
I|yo|yo|Siempre con mayúscula.
I'd|yo quisiera (I would)|quisiera
I'll|yo (haré): el futuro, I will|
I'm|yo soy, yo estoy|soy,estoy|Es I am.
I've|yo he|he
ice|el hielo|hielo
idea|una idea|idea
if|si|si
in|en, dentro|en
included|incluido|incluido
increase|un aumento; aumentar|aumento
inform|informar|informar
information|la información|información
insurance|el seguro|seguro
is|es, está|es,está
isn't|no es, no está|no
it|lo, la; (no se traduce como sujeto)|lo
it's|es, está|es,está|Es it is.
jam|la mermelada|mermelada
japanese|japonés|japonés
jet|un avión a chorro|avión
job|un trabajo, un empleo|trabajo,puesto
just|solo, apenas|solo
keep|quedarse con, guardar|quédese
key|la llave|llave
kid|un niño|niño
kids|hijos, niños|hijos
kitchen|la cocina|cocina
know|saber, conocer|sé
large|grande|grande
last|último; pasado|pasado,pasada
late|tarde|tarde
later|más tarde, luego|luego,tarde
leadeth|guía, pastorea (antiguo)|pastoreará
learn|aprender|aprender
learning|aprendiendo|aprendiendo
leave|dejar; irse|dejar
left|la izquierda|izquierda
less|menos|menos
let|dejar; let's, vamos a|
let's|vamos (a)|vamos|Es let us.
library|la biblioteca|biblioteca
lie|acostarse (lie down)|yacer
life|la vida|vida
light|la luz|luz
like|gustar; como|gusta,como
listening|escuchando|escuchando
little|pequeño; a little, un poco|poco,estrellita
live|vivir|vivo,vivir
living|viviendo; living room, la sala|vivir,sala
long|largo; how long, cuánto tiempo|tiempo,mucho
looking|buscando (looking for); mirando|busco,mirando
looks|se ve|ve
lord|el Señor|señor,jehová
los|Los (Ángeles)|los
lose|perder|perder
lost|perdido; perdí|perdido,perdí
lot|mucho (a lot)|mucho,muchos
love|amar; me encanta|encanta,amor
luck|la suerte|suerte
luggage|el equipaje|equipaje
lunch|el almuerzo, la comida|almuerzo
made|hice, hecho (pasado de make)|hice
main|principal (Main Street)|main
m|(a.m., p.m.: de la mañana, de la tarde)|mañana,noche
make|hacer|haces
maketh|hace (antiguo)|hará
man|un hombre|hombre
many|muchos; how many, cuántos|cuántos
map|el mapa|mapa
married|casado|casado
matter|importar|importa
may|poder (con permiso)|permite
maybe|tal vez|tal
me|me, mí|me,mí,yo
mean|significar|significa
meat|la carne|carne
medicine|la medicina|medicina
medium|mediano|mediano
meet|conocer, verse|conocerte,ver
meeting|una junta, una reunión|junta
men|hombres|hombres
menu|el menú|menú
merrily|alegremente|alegremente
merry|feliz (Merry Christmas)|feliz
message|un mensaje|mensaje
mexican|mexicano|mexicano
mexico|México|méxico
mike|Mike|mike
milk|la leche|leche
mind|la mente; never mind, olvídalo|olvídalo
minute|un minuto|momentito,minuto
minutes|minutos|minutos
miss|extrañar; perder (el autobús)|extraño,extrañar
missed|perdí|perdí
mistake|un error|error
misunderstand|malentender|malentender
mom|mamá|mamá
monday|el lunes|lunes
moon|la luna|luna
more|más|más
morning|la mañana|mañana,días
morrow|la mañana (antiguo)|
mother|la madre|madre,mamá
movies|el cine|cine
much|mucho; how much, cuánto|cuánto,muchas
music|la música|música
my|mi, mis|mi,mis
name|el nombre|nombre,llamo,llama
near|cerca|cerca
need|necesitar|necesito,necesita
needed|necesitaba|necesitaba
neighbor|el vecino|vecino
neighborhood|el barrio|barrio
neither|tampoco (me neither)|tampoco
nervous|nervioso|nervioso
never|nunca|nunca
new|nuevo|nuevo,nueva
next|próximo, siguiente; al lado (next to)|próxima,lado,después
nice|agradable, bonito|gusto,bonito,amable
night|la noche|noche,noches
nights|noches|noches
nine|nueve|nueve
nineteen|diecinueve|diecinueve
ninety|noventa|noventa
no|no|no
noon|el mediodía|mediodía
not|no|no
now|ahora|ahora
number|el número|número
nuts|las nueces|nueces
o'clock|en punto (las tres en punto)|
object|un objeto; oponerse|objeto
of|de|de
off|apagado; bajarse (getting off)|apaga,bajo
office|la oficina|oficina
oh|¡oh!, ¡ay!|ay,oh
okay|está bien, de acuerdo|bien
old|viejo; how old, qué edad|viejo,años
on|en, sobre|en
once|una vez; once upon a time, había una vez|vez
one|uno, una|uno,una,un
open|abierto; abrir|abierto
opinion|la opinión|opinión
or|o|o
out|afuera|
p|(p.m.: de la tarde o de la noche)|noche
parents|los padres|padres
park|el parque; estacionarse|parque,estaciono
part|una parte; part time, medio tiempo|medio
party|una fiesta|fiesta
passport|el pasaporte|pasaporte
password|la contraseña|contraseña
pastures|los pastos|pastos
pay|pagar|pagar
peace|la paz|paz
people|la gente|gente
permit|un permiso; permitir|permiso
pharmacy|la farmacia|farmacia
phone|el teléfono|teléfono
photographer|el fotógrafo|fotógrafo
plan|planear|planearlo
plans|planes|planes
played|jugué|jugué
please|por favor|favor
police|la policía|policía
port|el puerto|puerto
post|el correo (post office)|correo
praise|alabar|alabado
pray|orar, rezar|orar
prefer|preferir|prefiero
present|un regalo; presentar|regalo
problem|un problema|problema
project|un proyecto|proyecto
purpose|el motivo, el propósito|motivo
quarter|un cuarto|cuarto
question|una pregunta|pregunta
quiet|tranquilo, callado|tranquilo
quite|bastante|bastante
rain|llover; la lluvia|llover,llueve
raining|lloviendo|lloviendo
rains|llueve|llueve
read|leer; leí (pasado, se dice red)|leer,leí
ready|listo|lista,listo
really|de verdad, muy; ¿en serio?|serio,muy
receipt|el recibo|recibo
record|un disco; grabar|disco,grabar
red|rojo|rojo
relatives|los parientes|parientes
repeat|repetir|repetir,repite
reservation|una reservación|reservación
rest|descansar; el resto|descansa
restaurant|un restaurante|restaurante
restoreth|restaura, conforta (antiguo)|confortará
restroom|el baño (en un lugar público)|baño
rice|el arroz|arroz
right|la derecha; correcto|derecha,razón
rise|subir|subir
room|un cuarto|cuarto
round|redondo; round trip, ida y vuelta|vuelta
row|remar|rema
sad|triste|triste
sale|la venta; on sale, en oferta|oferta
same|el mismo, lo mismo|mismo
sarah|Sarah|sarah
saturday|el sábado|sábado
saturn|Saturno|saturno
saved|salvó|salvó
saw|vi (pasado de see)|vi
say|decir|dice,dices
scared|asustado|miedo
schedule|el horario|horario
school|la escuela|escuela
seat|un asiento|asiento,siéntate
see|ver|ver,vemos,veo
seven|siete|siete
shall|(futuro solemne)|
share|compartir|compartir
she|ella|ella
she's|ella está, ella es|está
sheep|una oveja|oveja
shepherd|un pastor|pastor
ship|un barco|barco
shirt|una camisa|camisa
shop|una tienda|tienda
show|mostrar, enseñar|enseña
sick|enfermo|enfermo,enferma
sing|cantar|canta
single|soltero|soltero
sink|el fregadero|fregadero
sip|un sorbo|sorbo
sister|la hermana|hermana
sit|sentarse|sentarse
six|seis|seis
sixteen|dieciséis|dieciséis
sixty|sesenta|sesenta
size|la talla|talla
sky|el cielo|cielo
sleeping|durmiendo|durmiendo
sleepy|con sueño|sueño
slow|lento|lento
slowly|despacio|despacio
small|pequeño, chico|pequeño,chico
smaller|más chico|chico
smells|huele|huele
snowing|nevando|nevando
so|tan; así que|tan,así
soccer|el fútbol|fútbol
some|algo de, unos|
someday|algún día|algún
something|algo|algo
son|el hijo|hijo
song|una canción|canción
soon|pronto|pronto,mejores
sorry|perdón, lo siento|perdón,siento
soul|el alma|alma
sound|un sonido|sonido
sounds|suena|parece
soup|la sopa|sopa
spain|España|españa
spanish|español|español
speak|hablar|hablar,habla,hablo
sports|los deportes|deportes
stand|estar de pie|
star|una estrella|estrella
start|empezar|empiezo
started|empezó|empezó
states|los estados|estados
station|la estación|gasolinera
stay|quedarse|quedo
staying|quedándose|queda
still|quieto; todavía|reposo
stolen|robado|robaron
stomach|el estómago|estómago
stomachache|dolor de estómago|estómago
stop|la parada|parada
store|la tienda|tienda
straight|derecho|derecho
stream|un arroyo|río
street|la calle|calle
student|un estudiante|estudiante
subway|el metro|metro
suddenly|de repente|repente
sugar|el azúcar|azúcar
suitcase|la maleta|maleta
summer|el verano|verano
sun|el sol|sol
sunday|el domingo|domingo
sunny|soleado|sol
supermarket|el supermercado|supermercado
sure|claro, seguro|claro,seguro
sweet|dulce|dulce
swim|nadar|nadar
table|una mesa|mesa
take|tomar, llevar|llevo,lleva,tome,tarda
talk|hablar, platicar|hablamos,platiquemos
tall|alto|alto
tank|un tanque|tanque
taught|enseñó|enseñó
taxi|un taxi|taxi
tea|el té|té
teach|enseñar|enseñar
teacher|maestro, maestra|maestro
television|la televisión|televisión
tell|decir, contar|cuéntame
ten|diez|diez
texas|Texas|texas
text|un mensaje de texto; mandar un mensaje|mensaje
than|que (más grande que)|que
thank|agradecer; thank you, gracias|gracias
thanks|gracias|gracias
that|eso, ese, esa; que|eso,ese,esa,que
that's|eso es|es,eso
the|el, la, los, las|el,la,los,las
then|luego, después|luego,después
there|ahí, allí; there is, hay|ahí,hay
there's|hay|hay
these|estos, estas|estos
they|ellos, ellas|ellos
they're|ellos están, ellos son|están
thing|una cosa|cosa
think|pensar, creer|creo,piensas
thirsty|con sed|sed
thirteen|trece|trece
thirty|treinta|treinta,media
this|esto, este, esta|esto,este,esta
thousand|mil|mil
three|tres|tres
thursday|el jueves|jueves
ticket|un boleto|boleto
tickets|boletos|boletos
time|el tiempo; la hora; una vez|tiempo,hora
tired|cansado|cansado,cansada
to|a, para|a,para
today|hoy|hoy
tomorrow|mañana|mañana
too|también; demasiado|también,demasiado
total|el total|total
towels|las toallas|toallas
town|el pueblo|pueblo
toy|un juguete|juguete
train|el tren|tren
travel|viajar|viajar
tree|un árbol|árbol
trip|un viaje|viaje
try|probar, intentar|probar
tuesday|el martes|martes
turn|girar, voltear; turn off, apagar|gire,gira,apaga
twelve|doce|doce
twenty|veinte|veinte
twinkle|brillar, titilar|brilla
two|dos|dos
ugly|feo|feo
umbrella|el paraguas|paraguas
under|debajo; a nombre de (under the name)|nombre
understand|entender|entiendo,entiendes
unhappy|infeliz|infeliz
united|unidos|unidos
up|arriba|arriba
upon|sobre (once upon a time, había una vez)|
us|nosotros, nos|
use|usar|usar
vacate|dejar vacío|
vacation|las vacaciones|vacaciones
vegetables|las verduras|verduras
very|muy|muy,mucho
vest|un chaleco|chaleco
visit|visitar|visitar
visiting|visitando|visitar
vote|votar|votar
waiting|esperando|esperando
wake-up|despertar (wake-up call)|despierta
walk|caminar|caminar,caminemos
walked|caminé|caminé
walking|caminando; voy a pie|pie
wallet|la cartera|cartera
want|querer|quiero,quieres,quiere
wanted|quería, quise|quería
was|era, estaba, fue|era,estaba,fue
wash|lavar|lávate,lavar
watch|un reloj; mirar|reloj
water|el agua|agua
waters|las aguas|aguas
way|el camino; la manera|camino,ida
we|nosotros|
we're|estamos, somos|estamos
weather|el clima|clima
wednesday|el miércoles|miércoles
week|la semana|semana
weekend|el fin de semana|fin
weeks|semanas|semanas
welcome|bienvenido; you're welcome, de nada|bienvenido,nada
well|bien|bien
went|fui, fue (pasado de go)|fui,fuimos
were|estábamos, estaban; eran|estábamos
what|qué; lo que|qué
what's|qué es, cuál es|cuál,qué
when|cuándo; cuando|cuándo,cuando
where|dónde|dónde
whether|si (o no)|
which|cuál|cuál
who|quién|quién
who's|quién es|quién
why|por qué|por
wife|la esposa|esposa
wifi|el wifi|wifi
will|(el futuro: I will, I'll)|
windy|con viento|viento
winter|el invierno|invierno
with|con|con
wonder|preguntarse|pregunto
word|una palabra|palabra
work|trabajar; el trabajo|trabajo,trabajar,trabajé,funciona
worked|trabajé|trabajé
worker|un trabajador|trabajador
working|trabajando; funcionando|trabajando,funciona
world|el mundo|mundo
worried|preocupado|preocupado
worry|preocuparse|preocupes
worse|peor|peor
worst|el peor|peor
would|(condicional: I would like, quisiera)|
wow|¡guau!|guau
wretch|un miserable|miserable
write|escribir|escríbelo
wrong|mal, equivocado|mal,razón
yam|un camote|camote
ye|ustedes (antiguo)|
year|un año|año
years|años|años
yes|sí|sí
yesterday|ayer|ayer
yet|todavía|todavía
york|(Nueva) York|york
you|tú, usted, ustedes; te, ti|tú,te,ti,usted
you're|tú eres, tú estás|eres,estás
your|tu, tus, su|tu,tus,su
yourself|tú mismo|
zero|cero|cero
zip|un cierre|cierre
zoo|el zoológico|zoológico
`;
const out = {};
for (const line of T.trim().split('\n')) {
  const [w, en, match, note] = line.split('|');
  const e = { en, match: match ? match.split(',') : [] };
  if (note) e.note = note;
  out[w] = e;
  const cap = w.charAt(0).toUpperCase() + w.slice(1), low = w.charAt(0).toLowerCase() + w.slice(1);
  if (!out[cap]) out[cap] = e;
  if (!out[low]) out[low] = e;
}
return out;
})();

// Words of the short texts (texts.js).
Object.assign(window.LEXICON, {
  "Boston": { en: "Boston", match: ["boston"] },
  "children": { en: "hijos, niños", match: ["hijos"] },
  "cafe": { en: "un café (el lugar)", match: ["café"] },
  "café": { en: "un café (el lugar)", match: [] },
  "market": { en: "un mercado", match: ["mercado"] },
  "eggs": { en: "huevos", match: ["huevos"] },
  "kilo": { en: "un kilo", match: ["un kilo"] },
  "tomatoes": { en: "tomates, jitomates", match: ["tomates"] },
  "tonight": { en: "esta noite", match: ["esta"] },
  "museum": { en: "un museo", match: ["museo"] },
  "dear": { en: "querido, querida; mi amor", match: ["mi amor"] },
  "says": { en: "dice (él, ella)", match: ["dice"] },
  "sleep": { en: "dormir, duerme", match: ["duerme"] },
  "praying": { en: "orando, rezando", match: ["orando"] },
  "Emma": { en: "Emma (un nombre)", match: ["emma"] },
  "said": { en: "dijo", match: ["dijo"] },
});
