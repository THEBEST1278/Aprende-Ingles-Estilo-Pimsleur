// De dónde vienen las palabras: se ve al tocar una palabra en el texto que se ilumina (subrayado de
// puntos). El inglés tiene dos mitades: las palabras cortas de todos los días vienen del inglés antiguo,
// pariente del alemán (house, bread, good), y muchas largas vienen del latín y del francés, como el
// español (information, información). Esas son regalos para un hispanohablante: se parecen al español.
//   en:    lo que significa la palabra entera
//   parts: las piezas que la forman: [inglés, guía de pronunciación, significado de la pieza]
//          (guía: null, de app/lang.js al final de este archivo)
//   note:  opcional; la historia, u otras palabras hechas igual
// Las claves son las palabras como aparecen en el curso, en minúscula.
window.ETYMOLOGY = {
  'goodbye': { en: 'adiós', parts: [['God', null, 'Dios'], ['be', null, 'esté'], ['with', null, 'con'], ['ye', null, 'ustedes (antiguo)']], note: 'De God be with ye, Dios esté con ustedes, como adiós viene de a Dios. Con los años se gastó hasta goodbye.' },
  'breakfast': { en: 'el desayuno', parts: [['break', null, 'romper'], ['fast', null, 'el ayuno']], note: 'Romper el ayuno de la noche: igual que des-ayuno en español.' },
  'tomorrow': { en: 'mañana', parts: [['to', null, 'a, para'], ['morrow', null, 'la mañana (antiguo)']], note: 'Como en español, el día siguiente se llamó por su mañana.' },
  'today': { en: 'hoy', parts: [['to', null, 'en, a'], ['day', null, 'el día']], note: 'En este día.' },
  'monday': { en: 'lunes', parts: [['moon', null, 'la luna'], ['day', null, 'el día']], note: 'El día de la luna, como lunes.' },
  'sunday': { en: 'domingo', parts: [['sun', null, 'el sol'], ['day', null, 'el día']], note: 'El día del sol.' },
  'saturday': { en: 'sábado', parts: [['Saturn', null, 'Saturno'], ['day', null, 'el día']], note: 'El día de Saturno.' },
  'weekend': { en: 'el fin de semana', parts: [['week', null, 'la semana'], ['end', null, 'el fin']], note: 'Literal: el fin de semana.' },
  'bathroom': { en: 'el baño', parts: [['bath', null, 'el baño, la tina'], ['room', null, 'el cuarto']] },
  'bedroom': { en: 'el cuarto, la recámara', parts: [['bed', null, 'la cama'], ['room', null, 'el cuarto']] },
  'downtown': { en: 'el centro', parts: [['down', null, 'abajo'], ['town', null, 'el pueblo, la ciudad']], note: 'En Nueva York el centro antiguo estaba al sur, abajo en el mapa: down town.' },
  'airport': { en: 'el aeropuerto', parts: [['air', null, 'el aire'], ['port', null, 'el puerto']], note: 'Puerto del aire, como aero-puerto.' },
  'headache': { en: 'el dolor de cabeza', parts: [['head', null, 'la cabeza'], ['ache', null, 'el dolor']] },
  'stomachache': { en: 'el dolor de estómago', parts: [['stomach', null, 'el estómago'], ['ache', null, 'el dolor']] },
  'information': { en: 'la información', parts: [['inform', null, 'informar'], ['-ation', null, '-ación']], note: 'Las palabras en -tion casi siempre son las de -ción en español: nation, nación; education, educación. Pero se dicen -shen.' },
  'education': { en: 'la educación', parts: [['educate', null, 'educar'], ['-ation', null, '-ación']] },
  'vacation': { en: 'las vacaciones', parts: [['vacate', null, 'dejar vacío'], ['-ation', null, '-ación']], note: 'Del latín vacare, estar vacío, libre: como vacaciones.' },
  'congratulations': { en: '¡felicidades!', parts: [['con-', null, 'con'], ['gratulate', null, 'alegrarse'], ['-ations', null, '-aciones']], note: 'Del latín, como congratularse en español.' },
  'beautiful': { en: 'hermoso', parts: [['beauty', null, 'la belleza'], ['-ful', null, 'lleno de']], note: 'Lleno de belleza. -ful es lleno de: helpful, útil (lleno de ayuda); careful, cuidadoso.' },
  'careful': { en: 'cuidadoso', parts: [['care', null, 'el cuidado'], ['-ful', null, 'lleno de']] },
  'teacher': { en: 'maestro, maestra', parts: [['teach', null, 'enseñar'], ['-er', null, 'el que hace']], note: '-er es el que hace algo: worker, trabajador; driver, chofer; singer, cantante.' },
  'restaurant': { en: 'el restaurante', parts: [['restaurant', null, 'que restaura (francés)']], note: 'Del francés: un lugar que restaura las fuerzas.' },
  'okay': { en: 'está bien', parts: [['O.K.', null, 'oll korrect, all correct']], note: 'Nació en Boston en 1839 como broma: O.K., oll korrect, todo correcto mal escrito a propósito. Hoy se dice en casi todo el mundo.' },
  'neighborhood': { en: 'el barrio', parts: [['neighbor', null, 'el vecino'], ['-hood', null, 'el estado, el conjunto']], note: '-hood hace sustantivos: childhood, la niñez.' },
  'understand': { en: 'entender', parts: [['under', null, 'debajo'], ['stand', null, 'estar de pie']], note: 'Literal: estar debajo. Nadie está seguro de por qué; quizás estar en medio de algo.' },
  'everything': { en: 'todo', parts: [['every', null, 'cada'], ['thing', null, 'cosa']], note: 'Cada cosa. Igual: everyone, todos (cada uno); everywhere, en todas partes.' },
  'something': { en: 'algo', parts: [['some', null, 'algún'], ['thing', null, 'cosa']] },
  'anything': { en: 'algo, nada', parts: [['any', null, 'cualquier'], ['thing', null, 'cosa']] },
  'cannot': { en: 'no puedo', parts: [['can', null, 'poder'], ['not', null, 'no']] },
};

// Familias: palabras que comparten una raíz. Para Palabras › Familias.
window.ROOTS = [
  { root: 'help', en: 'ayuda; ayudar', note: '-ful es lleno de, -less es sin: helpful, que ayuda; helpless, sin ayuda.', words: [['help', null, 'ayuda; ayudar'], ['helpful', null, 'útil, servicial'], ['helpless', null, 'indefenso'], ['helper', null, 'ayudante']] },
  { root: 'work', en: 'trabajo; trabajar', words: [['work', null, 'trabajo; trabajar'], ['worker', null, 'trabajador'], ['coworker', null, 'compañero de trabajo'], ['homework', null, 'la tarea']] },
  { root: 'friend', en: 'amigo', words: [['friend', null, 'un amigo'], ['friendly', null, 'amable'], ['friendship', null, 'la amistad'], ['boyfriend', null, 'el novio']] },
  { root: 'happy', en: 'feliz', note: 'un- es no: unhappy, infeliz. -ness hace sustantivos: happiness, la felicidad.', words: [['happy', null, 'feliz'], ['unhappy', null, 'infeliz'], ['happiness', null, 'la felicidad'], ['happily', null, 'felizmente']] },
  { root: 'care', en: 'cuidado', words: [['care', null, 'cuidado; importar'], ['careful', null, 'cuidadoso'], ['careless', null, 'descuidado'], ['take care', null, 'cuídate']] },
  { root: 'teach', en: 'enseñar', words: [['teach', null, 'enseñar'], ['teacher', null, 'maestro'], ['taught', null, 'enseñó']] },
  { root: '-tion', en: '-ción', note: 'Cientos de palabras: cambia -ción por -tion y casi siempre aciertas. Pero se dice shen, con la fuerza antes.', words: [['information', null, 'la información'], ['education', null, 'la educación'], ['vacation', null, 'las vacaciones'], ['question', null, 'la pregunta']] },
  { root: 'day', en: 'el día', words: [['today', null, 'hoy'], ['birthday', null, 'el cumpleaños'], ['Monday', null, 'el lunes'], ['daily', null, 'diario']] },
  { root: 'room', en: 'el cuarto', words: [['bedroom', null, 'la recámara'], ['bathroom', null, 'el baño'], ['living room', null, 'la sala'], ['classroom', null, 'el salón de clases']] },
];

// La guía de pronunciación sale de app/lang.js (romanize).
for (const e of Object.values(window.ETYMOLOGY)) for (const p of e.parts) if (!p[1]) p[1] = window.LANG.romanize(p[0]);
for (const r of window.ROOTS) for (const w of r.words) if (!w[1]) w[1] = window.LANG.romanize(w[0]);
