// Frases nuevas para la práctica de escuchar (Escuchar › Frases nuevas): cosas que el estudiante nunca
// ha oído, hechas solo con palabras que ya sabe. No se enseñan en ningún otro lado ni se repasan.
// Un grupo por unidad, que se abre cuando se aprenden las palabras de esa unidad. Las frases de un grupo
// se parecen a propósito: las respuestas equivocadas que se ofrecen son los significados de las otras.
//   [inglés, guía de pronunciación, significado]   (guía: null, de app/lang.js al final de este archivo)
// node tools/check_course.js también las revisa.
(() => {
const S = (unit, ...items) => ({ unit, items: items.map(([th, en]) => [th, null, en]) });
window.SENTENCES = [
  S('greetings', ['Good evening! How are you?', '¡Buenas noches! ¿Cómo estás?'], ['Fine, thanks.', 'Bien, gracias.'], ['Hi! Bye!', '¡Hola! ¡Adiós!'], ['Good night, Mom.', 'Buenas noches, mamá.']),
  S('getting-by', ['I don\'t speak Spanish.', 'No hablo español.'], ['Do you understand?', '¿Entiendes?'], ['Repeat that more slowly.', 'Repite eso más despacio.'], ['I don\'t know what this is.', 'No sé qué es esto.']),
  S('numbers', ['I\'m twenty.', 'Tengo veinte años.'], ['Three and four is seven.', 'Tres y cuatro son siete.'], ['One hundred and one.', 'Ciento uno.'], ['How many? Five?', '¿Cuántos? ¿Cinco?']),
  S('money', ['It\'s ten dollars.', 'Son diez dólares.'], ['That\'s very cheap!', '¡Eso es muy barato!'], ['Can I pay in cash?', '¿Puedo pagar en efectivo?'], ['I don\'t need a bag.', 'No necesito bolsa.']),
  S('want-have-can', ['I don\'t want coffee.', 'No quiero café.'], ['Do you have tea?', '¿Tienes té?'], ['I need water.', 'Necesito agua.'], ['Can I do it here?', '¿Lo puedo hacer aquí?']),
  S('question-words', ['Where are you going?', '¿Adónde vas?'], ['Who is there?', '¿Quién está ahí?'], ['Why are you here?', '¿Por qué estás aquí?'], ['Where is this from?', '¿De dónde es esto?']),
  S('cafe', ['Two coffees, please.', 'Dos cafés, por favor.'], ['Tea with milk.', 'Té con leche.'], ['A large coffee to go.', 'Un café grande para llevar.'], ['A glass of water, no ice.', 'Un vaso de agua, sin hielo.']),
  S('food', ['I love fish.', 'Me encanta el pescado.'], ['I don\'t eat chicken.', 'No como pollo.'], ['This soup is delicious!', '¡Esta sopa está deliciosa!'], ['Bread, please.', 'Pan, por favor.']),
  S('market', ['Do you have another size?', '¿Tiene otra talla?'], ['Can I see this?', '¿Puedo ver esto?'], ['Where is the store?', '¿Dónde está la tienda?'], ['I\'ll take two.', 'Me llevo dos.']),
  S('directions', ['The bank is on the right.', 'El banco está a la derecha.'], ['Turn left, then go straight.', 'Gira a la izquierda, luego sigue derecho.'], ['It\'s very far.', 'Está muy lejos.'], ['The subway is near here.', 'El metro está cerca.']),
  S('transport', ['I\'m going by bus.', 'Voy en autobús.'], ['Two tickets, please.', 'Dos boletos, por favor.'], ['Where is the stop?', '¿Dónde está la parada?'], ['I need a taxi.', 'Necesito un taxi.']),
  S('airport', ['I\'m from Colombia.', 'Soy de Colombia.'], ['For one week.', 'Por una semana.'], ['Where is the exit?', '¿Dónde está la salida?'], ['This is my luggage.', 'Este es mi equipaje.']),
  S('hotel', ['I don\'t have a key.', 'No tengo llave.'], ['Breakfast is at eight.', 'El desayuno es a las ocho.'], ['A room for one night.', 'Un cuarto para una noche.'], ['The wifi doesn\'t work.', 'El wifi no funciona.']),
  S('about-you', ['I live in Texas.', 'Vivo en Texas.'], ['Are you a student?', '¿Eres estudiante?'], ['I\'m forty.', 'Tengo cuarenta años.'], ['I\'m learning Spanish.', 'Estoy aprendiendo español.']),
  S('family', ['I have a sister.', 'Tengo una hermana.'], ['My dad is a doctor.', 'Mi papá es médico.'], ['Is this your son?', '¿Este es tu hijo?'], ['I don\'t have kids.', 'No tengo hijos.']),
  S('free-time', ['I love music.', 'Me encanta la música.'], ['Do you like sports?', '¿Te gustan los deportes?'], ['Let\'s go to the park.', 'Vamos al parque.'], ['I\'m busy on Saturday.', 'El sábado estoy ocupado.']),
  S('days', ['See you on Monday.', 'Nos vemos el lunes.'], ['Today is Friday!', '¡Hoy es viernes!'], ['I work every day.', 'Trabajo todos los días.'], ['Not today. Tomorrow.', 'Hoy no. Mañana.']),
  S('telling-time', ['It\'s six thirty.', 'Son las seis y media.'], ['At nine in the morning.', 'A las nueve de la mañana.'], ['I\'m early!', '¡Llegué temprano!'], ['In ten minutes.', 'En diez minutos.']),
  S('weather', ['It\'s cold today.', 'Hoy hace frío.'], ['Is it raining?', '¿Está lloviendo?'], ['It\'s hot in the summer.', 'En verano hace calor.'], ['It\'s windy and cloudy.', 'Hace viento y está nublado.']),
  S('feelings', ['Are you tired?', '¿Estás cansado?'], ['I\'m very happy today.', 'Hoy estoy muy feliz.'], ['Don\'t be sad.', 'No estés triste.'], ['I miss my mom.', 'Extraño a mi mamá.']),
  S('health', ['My head hurts.', 'Me duele la cabeza.'], ['I need medicine.', 'Necesito medicina.'], ['Where is the doctor?', '¿Dónde está el médico?'], ['I don\'t have a fever.', 'No tengo fiebre.']),
  S('phone', ['Call me later.', 'Llámame más tarde.'], ['Who is this?', '¿Quién habla?'], ['I can\'t hear you, Mom.', 'No te oigo, mamá.'], ['Text me your number.', 'Mándame tu número.']),
  S('city', ['The school is near the park.', 'La escuela está cerca del parque.'], ['Is there a bank here?', '¿Hay un banco aquí?'], ['I live downtown.', 'Vivo en el centro.'], ['What street is it on?', '¿En qué calle está?']),
  S('faith', ['God bless your family.', 'Que Dios bendiga a tu familia.'], ['I believe in you.', 'Creo en ti.'], ['We go to church on Sunday.', 'Vamos a la iglesia el domingo.'], ['Thank God it\'s Friday!', '¡Gracias a Dios es viernes!']),
  S('reactions', ['Really? Wow!', '¿En serio? ¡Guau!'], ['That\'s great!', '¡Qué bien!'], ['Oh no! That\'s too bad.', '¡Ay, no! Qué lástima.'], ['Good luck tomorrow!', '¡Buena suerte mañana!']),
  S('home', ['Come in, please.', 'Pasa, por favor.'], ['The kitchen is small.', 'La cocina es pequeña.'], ['Mom is going to bed.', 'Mamá se va a dormir.'], ['Turn on the light.', 'Prende la luz.']),
  S('problems', ['I lost my phone.', 'Perdí mi teléfono.'], ['My car is broken.', 'Mi carro está descompuesto.'], ['Call the doctor!', '¡Llama al médico!'], ['Something is wrong with the wifi.', 'Algo anda mal con el wifi.']),
  S('opinions', ['I think so too.', 'Yo también creo que sí.'], ['Maybe tomorrow.', 'Tal vez mañana.'], ['I prefer coffee.', 'Prefiero el café.'], ['It doesn\'t matter to me.', 'A mí no me importa.']),
  S('work', ['I work at a bank.', 'Trabajo en un banco.'], ['My boss is very nice.', 'Mi jefe es muy amable.'], ['I have a meeting at ten.', 'Tengo una junta a las diez.'], ['Do you work on Saturday?', '¿Trabajas el sábado?']),
  S('describing', ['It\'s a new house.', 'Es una casa nueva.'], ['The city is very old.', 'La ciudad es muy vieja.'], ['It\'s too small.', 'Es demasiado pequeño.'], ['Small, but beautiful.', 'Pequeño, pero hermoso.']),
  S('past', ['Yesterday I read a book.', 'Ayer leí un libro.'], ['We were at the park.', 'Estábamos en el parque.'], ['It was very cold.', 'Hacía mucho frío.'], ['What did you buy?', '¿Qué compraste?']),
  S('future', ['Tomorrow I\'ll be home.', 'Mañana voy a estar en casa.'], ['We\'re going to travel.', 'Vamos a viajar.'], ['I\'m going to learn English.', 'Voy a aprender inglés.'], ['What are you going to do?', '¿Qué vas a hacer?']),
  S('doing-now', ['I\'m going to the store now.', 'Voy a la tienda ahora.'], ['Mom is cooking dinner.', 'Mamá está haciendo la cena.'], ['What is he doing?', '¿Qué está haciendo él?'], ['We\'re waiting for the bus.', 'Estamos esperando el autobús.']),
  S('comparing', ['Tea is cheaper than coffee.', 'El té es más barato que el café.'], ['Today is better than yesterday.', 'Hoy está mejor que ayer.'], ['It\'s the biggest city.', 'Es la ciudad más grande.'], ['I need less.', 'Necesito menos.']),
  S('connectors', ['Tea or coffee?', '¿Té o café?'], ['I\'m home because it\'s raining.', 'Estoy en casa porque está lloviendo.'], ['Tomorrow, if you can.', 'Mañana, si puedes.'], ['He\'s here too.', 'Él también está aquí.']),
  S('story', ['One day I went to Chicago.', 'Un día fui a Chicago.'], ['Then we went to the movies.', 'Luego fuimos al cine.'], ['Suddenly it started to rain.', 'De repente empezó a llover.'], ['That was a long time ago.', 'Eso fue hace mucho.']),
];

// La guía de pronunciación sale de app/lang.js (romanize).
for (const set of window.SENTENCES) for (const it of set.items) if (!it[1]) it[1] = window.LANG.romanize(it[0]);
})();
