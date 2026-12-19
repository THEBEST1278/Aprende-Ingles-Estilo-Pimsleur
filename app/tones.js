// El acento y los sonidos difíciles del inglés, para la página Acento (Sonidos › Acento), Escuchar ›
// Oye el acento y Escuchar › Sonidos difíciles.
//
// Toda palabra inglesa de dos sílabas o más tiene una sílaba fuerte: más larga, más alta y más clara.
// Las demás se encogen, y su vocal se vuelve un sonido corto y flojo. El inglés no marca el acento con
// tilde, y no hay reglas fijas: hay que aprenderlo con cada palabra. A veces cambia el significado:
// a RE-cord, un disco, un récord; to re-CORD, grabar.
//
//   check(word)        el acento de una palabra: sus sílabas, cuál es la fuerte y cómo se dice
//   CHART              palabras de dos, tres y cuatro sílabas, por sílaba fuerte
//   CONTRASTS          palabras que solo cambian por el acento, para la página Acento y el ejercicio
//   CHANGES            sonidos que no se dicen como se escriben, con ejemplos
//   SOUNDS, KINDS      pares de palabras que cambian por un solo sonido, para Escuchar › Sonidos difíciles
//
// Las sílabas y el acento salen del CMU Pronouncing Dictionary (tools/pron.py). Un hablante nativo debe
// revisar cada palabra (docs/REVIEW.md).
(function () {
  const LANG = typeof window !== 'undefined' && window.LANG ? window.LANG : require('./lang.js');

  const LIST = ['1', '2', '3', '4'];
  const ORD = { 1: 'primera', 2: 'segunda', 3: 'tercera', 4: 'cuarta', 5: 'quinta', 6: 'sexta' };
  const LABEL = { 1: 'Fuerte la 1.ª', 2: 'Fuerte la 2.ª', 3: 'Fuerte la 3.ª', 4: 'Fuerte la 4.ª' };
  const SHORT = { 1: '1.ª', 2: '2.ª', 3: '3.ª', 4: '4.ª' };
  const TONE_NAMES = { 1: 'primera sílaba', 2: 'segunda sílaba', 3: 'tercera sílaba', 4: 'cuarta sílaba' };
  const TONE_HOW = { 1: 'la primera sílaba es la fuerte', 2: 'la segunda sílaba es la fuerte', 3: 'la tercera sílaba es la fuerte', 4: 'la cuarta sílaba es la fuerte' };
  const peak = x => `M2 13 L${x - 3} 13 L${x} 3 L${x + 3} 13 L22 13`;
  const CONTOUR = { 1: peak(5), 2: peak(10), 3: peak(15), 4: peak(19) };

  // El acento de una palabra, o de una palabra con a, an, the o to delante (a record, to record: el
  // verbo lleva el acento de verbo). Null para lo que no es una sola palabra.
  function check(word) {
    const t = String(word || '').trim().replace(/[.!?,]+$/, '');
    const m = t.match(/^(a|an|the|to)\s+(\S+)$/i);
    const verb = !!m && /^to$/i.test(m[1]);
    const w = (m ? m[2] : t).replace(LANG.notLetters, '');
    if (!w || /\s/.test(m ? m[2] : t)) return null;
    const parts = LANG.syllables(w, verb);
    if (!parts.length) return null;
    const n = parts.length;
    let k = parts.findIndex(s => s.stressed);
    if (k < 0) k = 0;
    const syls = parts.map((s, i) => ({ ch: s.ch, text: s.text, tone: i === k ? 'hi' : 'lo', stressed: i === k, drop: false }));
    const tone = String(Math.min(k + 1, 4));
    const a = { syls, tones: syls.map(s => s.tone), tone, pattern: tone, drop: k + 1, morae: n, stress: k };
    a.sound = syls.map(s => (s.stressed && n > 1 ? s.text.toUpperCase() : s.text)).join('-');
    a.why = n < 2
      ? 'Una sílaba: no hay que escoger, esa es la fuerte.'
      : `${n} sílabas (${parts.map(s => s.ch).join('·')}): la fuerte es la ${ORD[k + 1]}, ${parts[k].ch}. Se dice más o menos ${a.sound}: solo la sílaba fuerte suena completa.`;
    return a;
  }

  const W = (th, rom, en) => [th, rom || LANG.romanize(th), en];

  const CHART = {
    heads: ['2 sílabas', '3 sílabas', '4 sílabas'],
    cols: [
      { key: '1', label: '1.ª', sub: 'fuerte la primera' },
      { key: '2', label: '2.ª', sub: 'fuerte la segunda' },
      { key: '3', label: '3.ª', sub: 'fuerte la tercera' },
      { key: '4', label: '4.ª', sub: 'fuerte la cuarta' },
    ],
    rows: {
      '2 sílabas': { 1: [W('water', null, 'agua'), W('coffee', null, 'café')], 2: [W('hotel', null, 'hotel'), W('guitar', null, 'guitarra')], 3: [], 4: [] },
      '3 sílabas': { 1: [W('family', null, 'familia'), W('yesterday', null, 'ayer')], 2: [W('tomorrow', null, 'mañana'), W('computer', null, 'computadora')], 3: [W('afternoon', null, 'la tarde'), W('Japanese', null, 'japonés')], 4: [] },
      '4 sílabas': { 1: [W('television', null, 'televisión')], 2: [W('photographer', null, 'fotógrafo')], 3: [W('education', null, 'educación'), W('information', null, 'información')], 4: [W('misunderstand', null, 'malentender')] },
    },
  };

  // Palabras que solo cambian por el acento: el sustantivo lleva la fuerza al principio, el verbo al
  // final. Y los números en -teen y en -ty.
  const CONTRASTS = [
    { key: 'record', title: 'a RE-cord o to re-CORD', note: 'Un disco, un récord: RE-kerd. Grabar: ri-KORD.', words: [W('a record', null, 'un disco; un récord'), W('to record', null, 'grabar')] },
    { key: 'present', title: 'a PRE-sent o to pre-SENT', note: 'Un regalo: PRE-zent. Presentar: pri-ZENT.', words: [W('a present', null, 'un regalo'), W('to present', null, 'presentar')] },
    { key: 'object', title: 'an OB-ject o to ob-JECT', note: 'Un objeto: AB-dyekt. Oponerse: eb-DYEKT.', words: [W('an object', null, 'un objeto'), W('to object', null, 'oponerse')] },
    { key: 'desert', title: 'a DE-sert o to de-SERT', note: 'Un desierto: DE-zert. Abandonar: di-ZERT. (El postre, dessert, también es di-ZERT.)', words: [W('a desert', null, 'un desierto'), W('to desert', null, 'abandonar')] },
    { key: 'project', title: 'a PRO-ject o to pro-JECT', note: 'Un proyecto: PRA-dyekt. Proyectar: pre-DYEKT.', words: [W('a project', null, 'un proyecto'), W('to project', null, 'proyectar')] },
    { key: 'increase', title: 'an IN-crease o to in-CREASE', note: 'Un aumento: IN-kriis. Aumentar: in-KRIIS.', words: [W('an increase', null, 'un aumento'), W('to increase', null, 'aumentar')] },
    { key: 'permit', title: 'a PER-mit o to per-MIT', note: 'Un permiso: PER-mit. Permitir: per-MIT.', words: [W('a permit', null, 'un permiso'), W('to permit', null, 'permitir')] },
    { key: 'thirteen', title: 'thir-TEEN o THIR-ty', note: 'Trece lleva la fuerza al final, treinta al principio. Así se distinguen al oído, sobre todo en precios y horas.', words: [W('thirteen', null, 'trece'), W('thirty', null, 'treinta')] },
    { key: 'fourteen', title: 'four-TEEN o FOR-ty', note: 'Catorce: for-TIIN. Cuarenta: FOR-ti.', words: [W('fourteen', null, 'catorce'), W('forty', null, 'cuarenta')] },
    { key: 'fifteen', title: 'fif-TEEN o FIF-ty', note: 'Quince: fif-TIIN. Cincuenta: FIF-ti.', words: [W('fifteen', null, 'quince'), W('fifty', null, 'cincuenta')] },
    { key: 'sixteen', title: 'six-TEEN o SIX-ty', note: 'Dieciséis: siks-TIIN. Sesenta: SIKS-ti.', words: [W('sixteen', null, 'dieciséis'), W('sixty', null, 'sesenta')] },
  ];

  // Sonidos que no se dicen como se escriben. En la página Acento, una tarjeta cada uno.
  const CHANGES = [
    { key: 'schwa', title: 'Las vocales sin fuerza se encogen', note: 'Fuera de la sílaba fuerte, casi toda vocal se vuelve un sonido corto y flojo, como una e muda: banana es be-NA-ne, about es e-BAUT. Es lo que más cambia tu acento: no digas todas las vocales completas.',
      words: [W('banana', null, 'plátano'), W('about', null, 'acerca de'), W('today', null, 'hoy'), W('problem', null, 'problema')] },
    { key: 'flap', title: 'La t entre vocales suena como una r suave', note: 'En inglés americano, una t entre dos vocales se dice rápida, como la r de pero: water es WA-rer, better BE-rer, city SI-ri.',
      words: [W('water', null, 'agua'), W('better', null, 'mejor'), W('city', null, 'ciudad'), W('party', null, 'fiesta')] },
    { key: 'gonna', title: 'going to, want to: gonna, wanna', note: 'Al hablar rápido, going to se vuelve gonna, y want to, wanna. No se escribe así, pero así se oye todo el tiempo.',
      words: [W('I\'m going to go.', null, 'voy a ir'), W('I want to eat.', null, 'quiero comer')] },
    { key: 'can', title: 'can y can\'t', note: 'En una frase, can se dice corto y flojo, ken; can\'t, largo y fuerte, kant, y la t casi no se oye. Fíjate en la vocal.',
      words: [W('I can go.', null, 'puedo ir'), W('I can\'t go.', null, 'no puedo ir')] },
    { key: 'linking', title: 'Las palabras se juntan', note: 'Una consonante al final se pega a la vocal de la palabra siguiente: an apple suena a-NA-pel, turn it off, ter-ni-TOF.',
      words: [W('an apple', null, 'una manzana'), W('Turn it off.', null, 'apágalo'), W('Come in.', null, 'pasa')] },
    { key: 'ed', title: 'La -ed casi nunca es una sílaba', note: 'worked es una sílaba, werkt; played también, pleid. Solo después de t o d se oye: wanted, WAN-tid.',
      words: [W('worked', null, 'trabajé'), W('played', null, 'jugué'), W('wanted', null, 'quise')] },
    { key: 'silent', title: 'Letras que no se dicen', note: 'Muchas palabras tienen letras mudas: la gh de night, la k de know, la w de write, la l de walk, la b de climb.',
      words: [W('night', null, 'noche'), W('know', null, 'saber'), W('write', null, 'escribir'), W('walk', null, 'caminar')] },
    { key: 'th', title: 'the antes de vocal', note: 'the se dice dhe antes de consonante (the car), y dhi antes de vocal (the apple).',
      words: [W('the car', null, 'el carro'), W('the apple', null, 'la manzana')] },
  ];

  // Pares que cambian por un solo sonido, para Escuchar › Sonidos difíciles.
  const SOUNDS = [
    { key: 'sheep', kind: 'i', title: 'sheep o ship', words: [W('sheep', null, 'oveja'), W('ship', null, 'barco')] },
    { key: 'leave', kind: 'i', title: 'leave o live', words: [W('leave', null, 'irse'), W('live', null, 'vivir')] },
    { key: 'seat', kind: 'i', title: 'seat o sit', words: [W('seat', null, 'asiento'), W('sit', null, 'sentarse')] },
    { key: 'feel', kind: 'i', title: 'feel o fill', words: [W('feel', null, 'sentir'), W('fill', null, 'llenar')] },
    { key: 'full', kind: 'u', title: 'full o fool', words: [W('full', null, 'lleno'), W('fool', null, 'tonto')] },
    { key: 'very', kind: 'bv', title: 'very o berry', words: [W('very', null, 'muy'), W('berry', null, 'una baya')] },
    { key: 'vote', kind: 'bv', title: 'vote o boat', words: [W('vote', null, 'votar'), W('boat', null, 'bote')] },
    { key: 'vest', kind: 'bv', title: 'vest o best', words: [W('vest', null, 'chaleco'), W('best', null, 'el mejor')] },
    { key: 'think', kind: 'th', title: 'think o sink', words: [W('think', null, 'pensar'), W('sink', null, 'fregadero')] },
    { key: 'three', kind: 'th', title: 'three o tree', words: [W('three', null, 'tres'), W('tree', null, 'árbol')] },
    { key: 'thank', kind: 'th', title: 'thank o tank', words: [W('thank', null, 'agradecer'), W('tank', null, 'tanque')] },
    { key: 'they', kind: 'th', title: 'they o day', words: [W('they', null, 'ellos'), W('day', null, 'día')] },
    { key: 'chair', kind: 'sh', title: 'chair o share', words: [W('chair', null, 'silla'), W('share', null, 'compartir')] },
    { key: 'watch', kind: 'sh', title: 'watch o wash', words: [W('watch', null, 'reloj; mirar'), W('wash', null, 'lavar')] },
    { key: 'cheap', kind: 'sh', title: 'cheap o sheep', words: [W('cheap', null, 'barato'), W('sheep', null, 'oveja')] },
    { key: 'cat', kind: 'a', title: 'cat o cut', words: [W('cat', null, 'gato'), W('cut', null, 'cortar')] },
    { key: 'hat', kind: 'a', title: 'hat o hot', words: [W('hat', null, 'sombrero'), W('hot', null, 'caliente')] },
    { key: 'bad', kind: 'a', title: 'bad o bed', words: [W('bad', null, 'malo'), W('bed', null, 'cama')] },
    { key: 'man', kind: 'a', title: 'man o men', words: [W('man', null, 'hombre'), W('men', null, 'hombres')] },
    { key: 'zip', kind: 'z', title: 'zip o sip', words: [W('zip', null, 'cierre'), W('sip', null, 'sorbo')] },
    { key: 'rise', kind: 'z', title: 'rise o rice', words: [W('rise', null, 'subir'), W('rice', null, 'arroz')] },
    { key: 'jet', kind: 'j', title: 'jet o yet', words: [W('jet', null, 'avión a chorro'), W('yet', null, 'todavía')] },
    { key: 'jam', kind: 'j', title: 'jam o yam', words: [W('jam', null, 'mermelada'), W('yam', null, 'camote')] },
    { key: 'hold', kind: 'h', title: 'hold o old', words: [W('hold', null, 'sostener'), W('old', null, 'viejo')] },
    { key: 'hair', kind: 'h', title: 'hair o air', words: [W('hair', null, 'pelo'), W('air', null, 'aire')] },
  ];
  const KINDS = { i: 'ii o i', u: 'uu o u', bv: 'b o v', th: 'th o t, s, d', sh: 'ch o sh', a: 'a, e, o', z: 'z o s', j: 'j o y', h: 'con h o sin h' };

  const api = { check, CHART, CONTRASTS, CHANGES, SOUNDS, KINDS, LIST, LABEL, SHORT, CONTOUR, TONE_NAMES, TONE_HOW, TONE_SHORT: SHORT, BY_SYLLABLE: true, SIGN_NAMES: {}, CLASS_NAMES: {}, MARK_NAMES: {} };
  if (typeof window !== 'undefined') window.TONES = api;
  if (typeof module !== 'undefined') module.exports = api;
})();
