// Short texts to read (Letters › Read › Short texts): signs, messages and a story, from words of the course.
// after: the unit that has most of its words. voice: who reads it ('male', 'female'; null: the learner's own voice).
//   lines: [inglés, pronunciation guide, meaning]   (guide: null, from app/lang.js at the end of this file)
//   questions: [question, right answer, wrong, wrong]; a number stands for that line of the text (0: the first)
window.TEXTS = [
  { key: "signs", level: "A1", after: "directions", voice: null, title: "Letreros en la calle", kind: "Letreros", lines: [
    ["Open", null, "Abierto"],
    ["Closed today", null, "Cerrado hoy"],
    ["Exit", null, "Salida"],
    ["Bathroom", null, "Baño"],
    ["Pharmacy", null, "Farmacia"],
  ], questions: [
    ["¿Qué letrero indica por dónde salir?", 2, 0, 4],
    ["Te duele la cabeza. ¿Qué letrero buscas?", 4, 3, 2],
    ["¿Cuál te dice que vuelvas mañana?", 1, 0, 3],
  ] },
  { key: "hello-note", level: "A1", after: "about-you", voice: "female", title: "Sarah se presenta", kind: "Una presentación", lines: [
    ["Hello! My name is Sarah.", null, "¡Hola! Me llamo Sarah."],
    ["I live in Boston.", null, "Vivo en Boston."],
    ["I'm thirty, and I'm a teacher.", null, "Tengo treinta años y soy maestra."],
    ["I'm married, and I have two children.", null, "Estoy casada y tengo dos hijos."],
    ["I like music.", null, "Me gusta la música."],
  ], questions: [
    ["¿Cuántos años tiene Sarah?", "Treinta", "Veinte", "Cincuenta"],
    ["¿En qué trabaja?", "Es maestra", "Es doctora", "Es estudiante"],
    ["¿Cuántos hijos tiene?", "Dos", "Uno", "Tres"],
  ] },
  { key: "late-friend", level: "A1", after: "telling-time", voice: "male", title: "Un amigo que llega tarde", kind: "Un mensaje", lines: [
    ["Hi! Sorry, I'm late.", null, "¡Hola! Perdón, voy tarde."],
    ["It's raining a lot.", null, "Está lloviendo mucho."],
    ["I'm on the bus.", null, "Estoy en el autobús."],
    ["I'll be at the cafe in ten minutes.", null, "Llego al café en diez minutos."],
    ["I'm very hungry! See you soon!", null, "¡Tengo mucha hambre! ¡Nos vemos pronto!"],
  ], questions: [
    ["¿Qué tiempo hace?", "Está lloviendo", "Hace sol", "Está nevando"],
    ["¿Cómo viene tu amigo?", "En autobús", "En tren", "A pie"],
    ["¿Dónde se van a ver?", "En el café", "En la estación", "En el hotel"],
  ] },
  { key: "shopping-list", level: "A1", after: "market", voice: "female", title: "La lista de compras", kind: "Una nota", lines: [
    ["Please go to the market.", null, "Por favor, ve al mercado."],
    ["We need bread, milk, and eggs.", null, "Necesitamos pan, leche y huevos."],
    ["And a kilo of tomatoes.", null, "Y un kilo de tomates."],
    ["Don't buy fish. It's too expensive.", null, "No compres pescado: es demasiado caro."],
    ["Thank you! See you tonight.", null, "¡Gracias! Nos vemos esta noche."],
  ], questions: [
    ["¿Cuántos tomates tienes que comprar?", "Un kilo", "Medio kilo", "Dos kilos"],
    ["¿Qué no debes comprar?", "Pescado", "Huevos", "Pan"],
    ["¿Cuándo se van a ver?", "Esta noche", "Mañana", "El domingo"],
  ] },
  { key: "trip-message", level: "A2", after: "past", voice: "female", title: "Un mensaje desde Chicago", kind: "Un mensaje", lines: [
    ["Hi! I'm in Chicago now.", null, "¡Hola! Ahora estoy en Chicago."],
    ["It's my first time here, and it's very beautiful.", null, "Es mi primera vez aquí, y es muy bonito."],
    ["Yesterday I went to the museum.", null, "Ayer fui al museo."],
    ["The food is very good, and it's cheap.", null, "La comida es muy buena y es barata."],
    ["It's going to rain tomorrow, so I'm staying at the hotel.", null, "Mañana va a llover, así que me quedo en el hotel."],
    ["I miss you!", null, "¡Te extraño!"],
  ], questions: [
    ["¿Qué hizo ayer tu amiga?", "Fue al museo", "Fue al mercado", "Fue a la playa"],
    ["¿Cómo es la comida?", "Buena y barata", "Buena pero cara", "No muy buena"],
    ["¿Por qué se queda mañana en el hotel?", "Va a llover", "Va a hacer mucho calor", "El museo está cerrado"],
  ] },
  { key: "get-well", level: "A2", after: "health", voice: "female", title: "Un mensaje de la abuela", kind: "Un mensaje", lines: [
    ["Hello, my dear! How are you today?", null, "¡Hola, mi amor! ¿Cómo estás hoy?"],
    ["Your mom says you have a fever.", null, "Tu mamá dice que tienes fiebre."],
    ["Drink tea and sleep a lot.", null, "Toma té y duerme mucho."],
    ["Don't go to work tomorrow.", null, "No vayas al trabajo mañana."],
    ["I'm praying for you.", null, "Estoy orando por ti."],
    ["Get well soon. God bless you!", null, "Que te mejores pronto. ¡Dios te bendiga!"],
  ], questions: [
    ["¿Qué dice mamá?", "Que tienes fiebre", "Que te duele la cabeza", "Que llegas tarde"],
    ["¿Qué debes tomar?", "Té", "Café", "Leche"],
    ["¿Qué no debes hacer mañana?", "Ir al trabajo", "Dormir mucho", "Tomar té"],
  ] },
  { key: "lost-wallet", level: "A2", after: "story", voice: null, title: "La billetera perdida", kind: "Un cuento", lines: [
    ["One day, Emma went to the market.", null, "Un día, Emma fue al mercado."],
    ["Suddenly she said, \"Where is my wallet?\"", null, "De repente dijo: «¿Dónde está mi billetera?»."],
    ["She was very worried.", null, "Estaba muy preocupada."],
    ["A man said, \"Is this your wallet?\"", null, "Un hombre dijo: «¿Esta es tu billetera?»."],
    ["\"Yes! Thank you!\" said Emma.", null, "«¡Sí! ¡Gracias!», dijo Emma."],
    ["In the end, she was happy. \"Thank God!\"", null, "Al final estaba feliz. «¡Gracias a Dios!»."],
  ], questions: [
    ["¿Adónde fue Emma?", "Al mercado", "Al banco", "Al hotel"],
    ["¿Qué le faltaba?", "La billetera", "El teléfono", "La llave"],
    ["¿Quién la tenía?", "Un hombre", "Una amiga", "Su esposo"],
  ] },
];
for (const t of window.TEXTS) for (const l of t.lines) if (!l[1]) l[1] = window.LANG.romanize(l[0]);
