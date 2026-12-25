// El idioma que enseña esta app: inglés (americano), para hispanohablantes. Todo lo que el motor
// (app.js) necesita saber del inglés está aquí. El narrador habla español; las voces hablan inglés.
(function () {
  const PRON = (typeof window !== 'undefined' && window.PRON) || (typeof require !== 'undefined' ? (() => { try { global.window = global.window || {}; require('./pron.js'); return window.PRON; } catch (e) { return {}; } })() : {});
  const lower = s => s.toLowerCase().replace(/’/g, "'");
  // Una palabra en la guía de pronunciación (app/pron.js, de tools/pron.py): letras del español, con
  // tilde en la sílaba fuerte. Las palabras que no están se dejan como se escriben.
  const entry = w => PRON[lower(w)];
  const guideOf = w => { const e = entry(w); return e ? (Array.isArray(e) ? e[0] : e) : null; };
  function word(w, verb) {
    const e = verb && PRON[lower(w) + '>'];
    const g = e ? (Array.isArray(e) ? e[0] : e) : guideOf(w);
    return g ? g.replace(/·/g, '') : w;
  }
  // Nombres y palabras que siempre llevan mayúscula (no se bajan al empezar la frase).
  const NAMES = ['i', "i'm", "i'll", "i've", "i'd", 'david', 'sarah', 'emily', 'john', 'mike', 'lisa', 'mary',
    'america', 'american', 'english', 'spanish', 'mexico', 'mexican', 'new', 'york', 'california', 'texas',
    'florida', 'chicago', 'los', 'angeles', 'monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday',
    'sunday', 'january', 'february', 'march', 'april', 'may', 'june', 'july', 'august', 'september', 'october',
    'november', 'december', 'god', 'lord', 'jesus', 'christmas', 'christ', 'mr', 'mrs', 'ms', 'dr', 'ok', 'tom', 'anna',
    'peter', 'jim', 'kate', 'spain', 'colombia', 'puerto', 'rico', 'guatemala', 'miami', 'internet'];
  const WORD = /[A-Za-z]+(?:['’-][A-Za-z]+)*/g;

  const api = {
    code: 'en',
    bcp47: 'en-US',
    // el narrador del navegador
    narrator: 'es-US',
    narratorPrefer: ['es-us', 'es-mx', 'es-419', 'es'],
    name: 'inglés',
    dir: 'ltr',
    // Las dos personas de cada conversación (las voces Andrew y Ava de Microsoft, hasta que las
    // grabaciones de un hablante nativo las reemplacen).
    speakers: { male: 'David', female: 'Sarah' },
    testPhrase: 'Hello! How are you?',
    notLetters: /[^A-Za-z'’-]/g,
    wordRe: /[A-Za-z]/,
    romUnit: /[^\s—–]+/g,
    plainReading: false,
    stripPoints: s => s,
    // Reconocimiento de voz: sin mayúsculas, puntuación ni apóstrofos.
    speechNorm: s => lower(s).replace(/\bokay\b/g, 'ok').replace(/[\s.,!?…'"“”«»:;()—–-]/g, ''),
    syncUrl: 'https://learn-english-sync.businessempire767.workers.dev',

    // Letras › Sonidos: qué letras de `text` hacen el sonido de la tarjeta `it` (it.spell: las maneras
    // de escribirlo, p. ej. ['th']).
    part(it, text) {
      const on = [...text].map(() => false);
      const low = lower(text);
      for (const s of it.spell || [lower(it.th)]) {
        let i = low.indexOf(s);
        while (i >= 0) { for (let k = i; k < i + s.length; k++) on[k] = true; i = low.indexOf(s, i + 1); }
      }
      return on;
    },

    // La pestaña Sonidos: los sonidos del inglés que el español no tiene, o escribe de otra manera.
    letters: {
      tab: 'Sonidos',
      kinds: { vowel: 'sonido', cons: 'sonido', spell: 'escritura' },
      intro: k => 'Este sonido se dice así:',
      ask: k => '¿Cómo se dice este sonido?',
      which: k => '¿Qué letras hacen este sonido? Imagínalas.',
      soundAsk: it => '¿Cómo se dice?',
      soundIntro: n => `${n} sonidos, unos pocos nuevos en cada ronda`,
      spoken: true,
      today: 'Cinco minutos con los sonidos del inglés.',
    },

    // La guía de pronunciación: una unidad por palabra, en letras del español, con tilde en la sílaba
    // fuerte (hello: jelóu).
    romanize(text) {
      // después de to, I, you… es el verbo: to record, reCORD
      return String(text || '').replace(WORD, (w, i, all) => word(w, /(?:^|[^A-Za-z'])(?:to|I|you|we|they|can|will|don't)\s+$/i.test(all.slice(0, i)))).replace(/[“”]/g, '"');
    },
    // La clave de la grabación y del significado de una palabra: la palabra misma, en minúscula
    // cuando la mayúscula está solo porque empieza la frase (no en nombres ni en I).
    wordKey(text, from, to) {
      const w = text.slice(from, to).replace(api.notLetters, '').replace(/’/g, "'").replace(/^[-']+|[-']+$/g, '');
      const at = from + Math.max(0, text.slice(from, to).search(/[A-Za-z]/));
      const before = text.slice(0, at).replace(/[\s"“”'()—–-]+$/, '');
      const starts = !before || /[.!?…:]$/.test(before);
      return starts && /^[A-Z]/.test(w) && !NAMES.includes(lower(w)) && !/^[A-Z]{2,}$/.test(w) ? w.charAt(0).toLowerCase() + w.slice(1) : w;
    },
    // Las sílabas de una palabra, para la página Acento: [{ ch, text, stressed }] (ch: como se escribe,
    // text: la guía). `verb`: la forma que cambia el acento (reCORD).
    syllables(w, verb) {
      const e = (verb && PRON[lower(w) + '>']) || entry(w);
      if (!e) return [];
      const [g, s] = Array.isArray(e) ? e : [e, null];
      const gs = g.split('·');
      const ss = s ? s.split('·') : gs.map(x => x.normalize('NFD').replace(/[\u0300-\u036f]/g, ''));
      const one = gs.length < 2;
      return gs.map((t, i) => ({ ch: ss[i], text: t.normalize('NFD').replace(/[\u0300-\u036f]/g, ''), stressed: one || /[áéíóú]/.test(t), spelled: !!s }));
    },
    word,
    guide: guideOf,

    // El inglés casi no cambia según quién habla, pero el motor lo permite (los nombres: My name is
    // {David|Sarah}).
    //   {m|f}      la forma de quien habla: hombre | mujer
    //   {>m|f}     la forma de quien escucha: a un hombre | a una mujer
    fillForms(s, speakerFemale, listenerFemale) {
      return s
        .replace(/\{>([^|{}]*)\|([^|{}]*)\}/g, (m, man, woman) => (listenerFemale ? woman : man))
        .replace(/\{([^|{}>]*)\|([^|{}]*)\}/g, (m, man, woman) => (speakerFemale ? woman : man));
    },
  };
  if (typeof window !== 'undefined') window.LANG = api;
  if (typeof module !== 'undefined') module.exports = api;
})();
