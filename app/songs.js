// Canciones para la pestaña Canción. Solo letras libres de usar: un canto escrito para esta app, dos
// canciones infantiles del siglo XIX, un himno de 1779 y unos versículos del Salmo 23 en la Biblia King
// James (1611). (Una canción moderna necesita el permiso de su autor; sin él puede ir "solo palabras",
// con sections: [], enseñando su vocabulario mientras la letra se lee en la fuente.)
//   sections: frases con th (inglés), en (significado en español), gloss: pares [español, inglés] en el
//             orden del español, para que el significado se ilumine palabra por palabra. rom (la guía de
//             pronunciación) sale de app/lang.js.
//   words: el vocabulario clave, que se enseña al principio de la lección (y se agrega a Palabras)
// node tools/check_course.js también las revisa. Un hablante nativo debe revisar cada frase.
window.SONGS = [
  {
    id: 'stress',
    title: 'RE-cord, re-CORD',
    titleEn: 'El canto del acento',
    artist: 'Un canto para el acento · escrito para esta app',
    source: '',
    video: '',
    about: 'Palabras que se escriben igual pero cambian de acento, y los números que solo se distinguen por él. Exagéralo: la sílaba fuerte larga y alta, y las demás pequeñas. Da una palmada en la sílaba fuerte.',
    sections: [
      { name: 'Canto', lines: [
        { th: 'A record, to record', en: 'un disco, grabar', gloss: [['un disco', 'A record'], ['grabar', 'to record']] },
        { th: 'I record a record', en: 'grabo un disco', gloss: [['grabo', 'I record'], ['un disco', 'a record']] },
        { th: 'A present, to present', en: 'un regalo, presentar', gloss: [['un regalo', 'A present'], ['presentar', 'to present']] },
        { th: 'I present a present', en: 'presento un regalo', gloss: [['presento', 'I present'], ['un regalo', 'a present']] },
        { th: 'Thirteen, thirty', en: 'trece, treinta', gloss: [['trece', 'Thirteen'], ['treinta', 'thirty']] },
        { th: 'Fifteen, fifty', en: 'quince, cincuenta', gloss: [['quince', 'Fifteen'], ['cincuenta', 'fifty']] },
      ] },
    ],
    words: [
      { id: 'song-a-record', en: 'un disco, un récord', th: 'A record' },
      { id: 'song-to-record', en: 'grabar', th: 'To record' },
      { id: 'song-a-present', en: 'un regalo', th: 'A present' },
      { id: 'song-to-present', en: 'presentar', th: 'To present' },
    ],
    more: [],
  },
  {
    id: 'twinkle',
    title: 'Twinkle, Twinkle, Little Star',
    titleEn: 'Brilla, brilla, estrellita',
    artist: 'Jane Taylor, 1806 · canción infantil',
    source: 'https://en.wikipedia.org/wiki/Twinkle,_Twinkle,_Little_Star',
    sourceLabel: 'Sobre la canción',
    video: '',
    about: 'La canción de cuna que todos los niños de habla inglesa conocen, con la melodía de Estrellita, ¿dónde estás? Fíjate en la i larga de sky y high: suena ai.',
    sections: [
      { name: 'Estrofa', lines: [
        { th: 'Twinkle, twinkle, little star,', en: 'brilla, brilla, estrellita,', gloss: [['brilla, brilla', 'Twinkle, twinkle'], ['estrellita', 'little star']] },
        { th: 'How I wonder what you are!', en: '¡cómo me pregunto qué eres!', gloss: [['cómo', 'How'], ['me pregunto', 'I wonder'], ['qué', 'what'], ['eres', 'you are']] },
        { th: 'Up above the world so high,', en: 'allá arriba, sobre el mundo, tan alto,', gloss: [['allá arriba', 'Up'], ['sobre', 'above'], ['el mundo', 'the world'], ['tan alto', 'so high']] },
        { th: 'Like a diamond in the sky.', en: 'como un diamante en el cielo.', gloss: [['como', 'Like'], ['un diamante', 'a diamond'], ['en el cielo', 'in the sky']] },
      ] },
    ],
    words: [
      { id: 'song-star', en: 'una estrella', th: 'A star' },
      { id: 'song-little', en: 'pequeño, pequeña', th: 'Little' },
      { id: 'song-sky', en: 'el cielo', th: 'The sky' },
      { id: 'song-world', en: 'el mundo', th: 'The world' },
    ],
    more: [
      { id: 'song-high', en: 'alto, en lo alto', th: 'High' },
      { id: 'song-wonder', en: 'me pregunto', th: 'I wonder' },
    ],
  },
  {
    id: 'row',
    title: 'Row, Row, Row Your Boat',
    titleEn: 'Rema, rema, rema tu bote',
    artist: 'Canción infantil, 1852',
    source: 'https://en.wikipedia.org/wiki/Row,_Row,_Row_Your_Boat',
    sourceLabel: 'Sobre la canción',
    video: '',
    about: 'Una canción de cuatro frases que se canta en ronda: cada voz empieza cuando la anterior va en la segunda frase. Practica la r inglesa, con la lengua doblada hacia atrás, y la ii larga de dream.',
    sections: [
      { name: 'Ronda', lines: [
        { th: 'Row, row, row your boat', en: 'rema, rema, rema tu bote', gloss: [['rema, rema, rema', 'Row, row, row'], ['tu bote', 'your boat']] },
        { th: 'Gently down the stream.', en: 'suavemente río abajo.', gloss: [['suavemente', 'Gently'], ['río abajo', 'down the stream']] },
        { th: 'Merrily, merrily, merrily, merrily,', en: 'alegremente, alegremente, alegremente, alegremente,', gloss: [['alegremente, alegremente, alegremente, alegremente', 'Merrily, merrily, merrily, merrily']] },
        { th: 'Life is but a dream.', en: 'la vida no es más que un sueño.', gloss: [['la vida', 'Life'], ['no es más que', 'is but'], ['un sueño', 'a dream']] },
      ] },
    ],
    words: [
      { id: 'song-boat', en: 'un bote, un barco', th: 'A boat' },
      { id: 'song-life', en: 'la vida', th: 'Life' },
      { id: 'song-dream', en: 'un sueño', th: 'A dream' },
    ],
    more: [
      { id: 'song-gently', en: 'suavemente', th: 'Gently' },
      { id: 'song-stream', en: 'un arroyo, la corriente', th: 'A stream' },
    ],
  },
  {
    id: 'grace',
    title: 'Amazing Grace',
    titleEn: 'Sublime gracia',
    artist: 'John Newton, 1779 · himno',
    source: 'https://en.wikipedia.org/wiki/Amazing_Grace',
    sourceLabel: 'Sobre el himno',
    video: '',
    about: 'El himno más cantado en inglés, escrito por un antiguo capitán de barcos de esclavos que se arrepintió. En español se canta como Sublime gracia. La primera estrofa.',
    sections: [
      { name: 'Estrofa 1', lines: [
        { th: 'Amazing grace, how sweet the sound', en: 'sublime gracia, qué dulce el sonido', gloss: [['sublime', 'Amazing'], ['gracia', 'grace'], ['qué dulce', 'how sweet'], ['el sonido', 'the sound']] },
        { th: 'That saved a wretch like me!', en: 'que salvó a un miserable como yo!', gloss: [['que salvó', 'That saved'], ['a un miserable', 'a wretch'], ['como yo', 'like me']] },
        { th: 'I once was lost, but now am found,', en: 'una vez estuve perdido, pero ahora fui hallado,', gloss: [['una vez estuve perdido', 'I once was lost'], ['pero ahora', 'but now'], ['fui hallado', 'am found']] },
        { th: 'Was blind, but now I see.', en: 'era ciego, pero ahora veo.', gloss: [['era ciego', 'Was blind'], ['pero ahora', 'but now'], ['veo', 'I see']] },
      ] },
    ],
    words: [
      { id: 'song-grace', en: 'la gracia', th: 'Grace' },
      { id: 'song-sweet', en: 'dulce', th: 'Sweet' },
      { id: 'song-sound', en: 'un sonido', th: 'A sound' },
      { id: 'song-saved', en: 'salvó', th: 'Saved' },
    ],
    more: [
      { id: 'song-blind', en: 'ciego', th: 'Blind' },
      { id: 'song-found', en: 'encontrado', th: 'Found' },
    ],
  },
  {
    id: 'psalm',
    title: 'The Lord is my shepherd',
    titleEn: 'El Señor es mi pastor (Salmo 23:1–3)',
    artist: 'Salmo 23:1–3 · Biblia King James, 1611',
    source: '',
    video: '',
    about: 'Los primeros versículos del Salmo 23 en la Biblia King James, la Biblia inglesa de los últimos cuatrocientos años. Su inglés es antiguo y solemne, como la Reina-Valera en español (el significado aquí es de la Reina-Valera de 1909): shall not want es no me faltará; maketh y leadeth son las formas viejas de makes y leads.',
    sections: [
      { name: 'Versículo 1', lines: [
        { th: 'The Lord is my shepherd;', en: 'Jehová es mi pastor;', gloss: [['Jehová', 'The Lord'], ['es', 'is'], ['mi pastor', 'my shepherd']] },
        { th: 'I shall not want.', en: 'nada me faltará.', gloss: [['nada me faltará', 'I shall not want']] },
      ] },
      { name: 'Versículos 2 y 3', lines: [
        { th: 'He maketh me to lie down in green pastures:', en: 'en lugares de delicados pastos me hará yacer:', gloss: [['en lugares de delicados pastos', 'in green pastures'], ['me hará yacer', 'He maketh me to lie down']] },
        { th: 'He leadeth me beside the still waters.', en: 'junto a aguas de reposo me pastoreará.', gloss: [['junto a', 'beside'], ['aguas de reposo', 'the still waters'], ['me pastoreará', 'He leadeth me']] },
        { th: 'He restoreth my soul.', en: 'confortará mi alma.', gloss: [['confortará', 'He restoreth'], ['mi alma', 'my soul']] },
      ] },
    ],
    words: [
      { id: 'song-lord', en: 'el Señor', th: 'The Lord' },
      { id: 'song-shepherd', en: 'un pastor', th: 'A shepherd' },
      { id: 'song-green', en: 'verde', th: 'Green' },
      { id: 'song-soul', en: 'el alma', th: 'The soul' },
    ],
    more: [
      { id: 'song-waters', en: 'las aguas', th: 'The waters' },
      { id: 'song-lie-down', en: 'acostarse', th: 'To lie down' },
    ],
  },
];

// La guía de pronunciación sale de app/lang.js (romanize).
for (const song of window.SONGS) {
  for (const sec of song.sections || []) for (const line of sec.lines) if (!line.rom) line.rom = window.LANG.romanize(line.th);
  for (const w of [...song.words, ...(song.more || [])]) if (!w.rom) w.rom = window.LANG.romanize(w.th);
}

// Las palabras de cada canción se vuelven una unidad de Palabras (las clave primero), con repaso espaciado
// como todo lo demás.
for (const song of window.SONGS) {
  song.more = song.more || [];
  window.COURSE.units.push({ key: `song-${song.id}`, title: `Canción · ${song.titleEn}`, items: [...song.words, ...song.more], song: song.id });
}
