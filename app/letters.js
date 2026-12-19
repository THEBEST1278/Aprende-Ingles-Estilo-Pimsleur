// Los sonidos del inglés, para la pestaña Sonidos: los que el español no tiene, los que se escriben de
// otra manera y las letras que no se dicen. El inglés no se dice como se escribe: estas tarjetas
// enseñan a oír cada sonido, a decirlo y a reconocer cómo se escribe.
//
// Cada item es un sonido.
//   th      – cómo se escribe (lo que se ve en grande)
//   name    – una palabra clave que lo tiene, dicha por la voz en inglés
//   rom     – la palabra en la guía de pronunciación (de app/lang.js)
//   kind    – 'vowel', 'cons' o 'spell'
//   sound   – el sonido en la guía, corto: se ve en grande en la tarjeta
//   say     – lo que explica el narrador
//   example – una frase con el sonido {th, en}
//   spell   – las letras que lo escriben, para iluminarlas en el ejemplo
// Un hablante nativo debe revisar cada ejemplo (docs/REVIEW.md).

(() => {
  const S = (key, kind, th, name, sound, say, example, spell) => ({ id: 'L:' + key, th, name, kind, sound, say, example, spell: spell || [th.toLowerCase()] });
  const ex = (th, en) => ({ th, en });

  window.LETTERS = {
    groups: [
      {
        key: 'long-short', title: 'Sonidos 1 · Vocales largas y cortas',
        items: [
          S('ee', 'vowel', 'ee', 'see', 'ii', 'La i larga: estira los labios como sonriendo y alárgala. Se escribe ee, ea, o e sola', ex('Nice to meet you.', 'Mucho gusto.'), ['ee', 'ea']),
          S('i', 'vowel', 'i', 'sit', 'i', 'La i corta: más relajada y más cerca de la e que la i del español. Si la alargas, sit se vuelve seat, asiento', ex('This is it.', 'Esto es.'), ['i']),
          S('oo', 'vowel', 'oo', 'food', 'uu', 'La u larga: labios redondos, y alárgala', ex('Food for you, too.', 'Comida para ti también.'), ['oo', 'ou']),
          S('u-good', 'vowel', 'oo', 'good', 'u', 'La u corta: relajada, sin redondear mucho los labios. Good, book, would', ex('Good book.', 'Buen libro.'), ['oo', 'ou']),
          S('a-cat', 'vowel', 'a', 'cat', 'a', 'La a de cat: abre la boca como para la a, pero di e. Queda entre las dos', ex('That black cat.', 'Ese gato negro.'), ['a']),
          S('u-cup', 'vowel', 'u', 'cup', 'a', 'La u de cup: una a corta y relajada, con la boca a medio abrir. Así suenan bus, much, love', ex('A cup of love.', 'Una taza de amor.'), ['u', 'o']),
          S('o-hot', 'vowel', 'o', 'hot', 'a', 'La o de hot: en Estados Unidos es una a abierta. Hot dog suena jat dag', ex('A hot dog.', 'Un hot dog.'), ['o']),
          S('e-bed', 'vowel', 'e', 'bed', 'e', 'La e de bed: como la e del español, un poco más abierta', ex('Get some rest.', 'Descansa un poco.'), ['e']),
        ],
      },
      {
        key: 'glides', title: 'Sonidos 2 · Vocales que se deslizan',
        items: [
          S('ay', 'vowel', 'ay', 'day', 'ei', 'La a larga del inglés suena ei: day, name, great. Nunca una a sola', ex('Have a great day.', 'Que tengas un gran día.'), ['ay', 'a', 'ea']),
          S('o-go', 'vowel', 'o', 'go', 'ou', 'La o larga suena ou: los labios se cierran al final. Go, no, home', ex('No, go home.', 'No, vete a casa.'), ['o']),
          S('i-my', 'vowel', 'i', 'my', 'ai', 'La i larga suena ai: my, I, time, nice', ex('I like my time.', 'Me gusta mi tiempo.'), ['i', 'y']),
          S('ow', 'vowel', 'ow', 'now', 'au', 'ow y ou muchas veces suenan au: now, how, house', ex('How about now?', '¿Qué tal ahora?'), ['ow', 'ou']),
          S('oy', 'vowel', 'oy', 'boy', 'oi', 'oy y oi suenan oi, como en el español hoy', ex('A boy with a toy.', 'Un niño con un juguete.'), ['oy', 'oi']),
          S('er', 'vowel', 'er', 'her', 'er', 'er, ir, ur suenan igual: una vocal oscura con la lengua doblada hacia atrás. Her, first, turn', ex('Her first word.', 'Su primera palabra.'), ['er', 'ir', 'ur', 'or']),
          S('schwa', 'vowel', 'a', 'about', 'e', 'La vocal sin fuerza: cualquier vocal fuera de la sílaba fuerte se vuelve un sonido corto y flojo, casi una e muda. About, banana, the', ex('A banana for the baby.', 'Un plátano para el bebé.'), ['a']),
        ],
      },
      {
        key: 'consonants', title: 'Sonidos 3 · Consonantes nuevas',
        items: [
          S('th', 'cons', 'th', 'think', 'th', 'La th sin voz: la punta de la lengua entre los dientes, y sopla. No es t ni s', ex('Thank you, I think so.', 'Gracias, creo que sí.')),
          S('dh', 'cons', 'th', 'this', 'dh', 'La th con voz: igual, la lengua entre los dientes, pero con zumbido. This, the, mother. Parecida a la d suave de nada', ex('This is my mother.', 'Esta es mi mamá.')),
          S('v', 'cons', 'v', 'very', 'v', 'La v: los dientes de arriba sobre el labio de abajo, y zumba. Very no es berry, una baya', ex('Very good.', 'Muy bien.')),
          S('z', 'cons', 'z', 'zoo', 'z', 'La z zumba como una abeja: lengua de s, con voz. Muchas s entre vocales o al final también suenan z: is, was, easy', ex('It\'s easy.', 'Es fácil.'), ['z', 's']),
          S('sh', 'cons', 'sh', 'she', 'sh', 'La sh: como cuando pides silencio, shh. She no es chi', ex('She\'s in the shop.', 'Ella está en la tienda.')),
          S('ch', 'cons', 'ch', 'chair', 'ch', 'La ch es como la del español: chair, check. Cuidado de no cambiarla por sh: chair, silla; share, compartir', ex('Check, please.', 'La cuenta, por favor.')),
          S('j', 'cons', 'j', 'job', 'dy', 'La j del inglés no es la jota: es dy, como la y fuerte de yo en muchas partes. Job, just, George', ex('Just a job.', 'Solo un trabajo.'), ['j', 'g']),
          S('h', 'cons', 'h', 'hello', 'j', 'La h sí suena, pero suave: solo aire, como empañar un vidrio. No es la jota rasposa', ex('Hello! How are you?', '¡Hola! ¿Cómo estás?')),
          S('y', 'cons', 'y', 'yes', 'y', 'La y es suave, casi una i. Yes no es jes', ex('Yes, you can.', 'Sí, puedes.')),
          S('w', 'cons', 'w', 'we', 'w', 'La w es una u rápida: los labios redondos. We, water, what', ex('We want water.', 'Queremos agua.'), ['w', 'wh']),
          S('r', 'cons', 'r', 'red', 'r', 'La r del inglés no vibra ni toca el paladar: la lengua se dobla hacia atrás y se queda en el aire', ex('Red or green?', '¿Rojo o verde?')),
        ],
      },
      {
        key: 'endings', title: 'Sonidos 4 · Principios y finales',
        items: [
          S('s-start', 'spell', 'st', 'street', 's', 'Ninguna palabra en inglés empieza con es: street, school, Spanish empiezan directo con la s. No digas estreet', ex('Spanish school.', 'Escuela de español.'), ['st', 'sc', 'sp', 'sm', 'sn']),
          S('ed-t', 'spell', '-ed', 'worked', 't', 'La -ed del pasado suena t después de p, k, s, sh, ch, f: worked, helped, washed. Sin vocal', ex('I worked and walked.', 'Trabajé y caminé.'), ['ed']),
          S('ed-d', 'spell', '-ed', 'played', 'd', 'Después de los demás sonidos la -ed suena d, sin vocal: played, called, lived', ex('I called and played.', 'Llamé y jugué.'), ['ed']),
          S('ed-id', 'spell', '-ed', 'wanted', 'id', 'Solo después de t o d la -ed es una sílaba, id: wanted, needed', ex('I wanted and needed it.', 'Lo quería y lo necesitaba.'), ['ed']),
          S('s-z', 'spell', '-s', 'dogs', 'z', 'La -s del plural zumba, z, después de un sonido con voz: dogs, kids, days. Después de p, t, k, f es s: cats', ex('Dogs and cats.', 'Perros y gatos.'), ['s']),
          S('es', 'spell', '-es', 'buses', 'iz', 'Después de s, z, sh, ch, j la -s es una sílaba: buses, watches, pages', ex('Two buses.', 'Dos autobuses.'), ['es']),
          S('ng', 'cons', 'ng', 'sing', 'ng', 'La ng es un solo sonido, en la garganta, como la n de tengo. La g no se oye sola: sing, no sin-g', ex('Sing a song.', 'Canta una canción.')),
          S('final', 'spell', 't', 'cat', 't', 'El inglés termina palabras en consonante, y hay que decirlas: cat, bad, back. Si las sueltas, cat se vuelve ca', ex('Get that hat.', 'Agarra ese sombrero.'), ['t', 'd', 'k']),
        ],
      },
      {
        key: 'silent', title: 'Sonidos 5 · Letras que no se dicen',
        items: [
          S('silent-e', 'spell', 'e', 'make', 'ei', 'La e del final no suena, pero cambia la vocal de antes: mad es loco, made es hecho; hat es sombrero, hate es odiar', ex('I made a cake.', 'Hice un pastel.'), ['e']),
          S('gh', 'spell', 'gh', 'night', 'ai', 'gh casi nunca suena: night, light, eight, daughter', ex('Good night.', 'Buenas noches.')),
          S('kn', 'spell', 'kn', 'know', 'n', 'kn al principio es solo n: know, knife, knee', ex('I know.', 'Ya sé.')),
          S('wr', 'spell', 'wr', 'write', 'r', 'wr al principio es solo r: write, wrong', ex('Write it down.', 'Escríbelo.')),
          S('mb', 'spell', 'mb', 'climb', 'm', 'mb al final es solo m: climb, thumb, comb', ex('Climb the tree.', 'Súbete al árbol.')),
          S('alk', 'spell', 'l', 'walk', 'o', 'En walk, talk y could, should, would la l no suena', ex('Let\'s talk and walk.', 'Platiquemos y caminemos.'), ['l']),
          S('h-silent', 'spell', 'h', 'hour', 'au', 'Unas pocas palabras tienen h muda: hour, honest. Las demás sí la dicen', ex('In one hour.', 'En una hora.')),
        ],
      },
    ],
  };

  // Las palabras clave y los ejemplos en la guía de pronunciación salen de app/lang.js.
  for (const g of window.LETTERS.groups) for (const it of g.items) {
    it.rom = it.rom || window.LANG.romanize(it.name);
    if (it.example && !it.example.rom) it.example.rom = window.LANG.romanize(it.example.th);
  }
})();
