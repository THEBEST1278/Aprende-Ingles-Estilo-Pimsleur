# Aprende inglés de oído

*English by ear*

Un curso de **inglés americano** gratis, que se aprende **escuchando y
hablando, sin tener que leer al principio**. Funciona como Pimsleur y Anki juntos. El narrador habla
español; las voces hablan inglés. Como el inglés no se dice como se escribe, el curso entrena desde la
primera semana **los sonidos que el español no tiene** (la *th*, la *v*, la i larga y la corta) y **el
acento**, la sílaba fuerte de cada palabra.

Está hecho a partir de [Learn Thai by Ear](https://github.com/newhopelaw/learn-thai) de NewhopeLaw (por
el camino de los cursos de hebreo, mandarín, japonés y ruso): el mismo método y el mismo motor, al revés:
aquí la lengua de la app es el español y la que se aprende es el inglés.

## Cómo usarlo

1. **Cada día: Palabras.** Toca Empezar. Unos 15 minutos.
2. **Después de cada unidad: Conversar.** Su lección pone las palabras en una conversación. Sin manos,
   de 20 a 30 minutos.
3. **Desde la segunda semana: Sonidos.** Los sonidos del inglés, unos minutos al día.
4. **Unos minutos, cuando puedas: Escuchar › Oye el acento y Sonidos difíciles.**

La tarjeta **Hoy** en Palabras siempre dice qué sigue. Ver [docs/FIRST-MONTH.md](docs/FIRST-MONTH.md).

## La pronunciación

- **Una guía de pronunciación con letras del español,** con tilde en la sílaba fuerte: *Hello* es
  *jelóu*, *water* es *wóter*, *thank you* es *thank yuu*. Las vocales largas van dobles (*ii*, *uu*:
  *see* es *sii*, *sit* es *sit*); *th* es la th sin voz y *dh* la de *this*; *dy* es la j de *job*.
  Sale del [CMU Pronouncing Dictionary](https://github.com/cmusphinx/cmudict) con `tools/pron.py`.
- **Sonidos:** 41 tarjetas en 5 grupos: vocales largas y cortas, vocales que se deslizan, consonantes
  nuevas, cómo empiezan y terminan las palabras (*street* sin e; las tres -ed; las tres -s) y las letras
  que no se dicen.
- **Sonidos › Acento:** la sílaba fuerte, con un color y un dibujo para cada lugar; una tabla de palabras
  de dos, tres y cuatro sílabas; las palabras que solo cambian por el acento (*a RE-cord*, *to re-CORD*;
  *thir-TEEN*, *THIR-ty*); y lo que no se dice como se escribe (las vocales que se encogen, la t que
  suena r en *water*, *gonna*, *can* y *can't*).
- **Escuchar › Oye el acento** y **Sonidos difíciles:** pares como *sheep / ship*, *very / berry*,
  *three / tree*, *chair / share*, *cat / cut*.
- **Toca cualquier palabra** en el texto que se ilumina: la tarjeta de la palabra muestra sus sílabas,
  cómo se dice y qué significa.

## El método

- **Palabras** son tarjetas de audio con repaso espaciado. Cada frase tiene dos tarjetas: *¿Qué
  significa?* (inglés → español, entrena el oído) y *¿Cómo se dice…?* (español → inglés, entrena la
  boca).
- **Conversar** es una lección al estilo Pimsleur para cada unidad, alrededor de una conversación entre
  David y Sarah ([app/dialogues.js](app/dialogues.js)).
- **Canciones:** un canto del acento escrito para el curso, *Twinkle, Twinkle, Little Star* (1806),
  *Row, Row, Row Your Boat* (1852), *Amazing Grace* (1779) y el Salmo 23 en la Biblia King James (1611).
- **Familias de palabras:** *help*, *helpful*, *helpless*; y las palabras en -tion que son las de -ción.

### Las voces

Las voces son las voces neuronales en inglés americano de Microsoft, Andrew (aquí David) y Ava (Sarah),
hechas con [edge-tts](https://github.com/rany2/edge-tts) (`tools/generate_audio.py`). El narrador en
español es la voz del navegador. Las grabaciones de un hablante nativo reemplazan a las voces de
computadora frase por frase: se graban en [record.html](record.html), con los pasos de
[docs/RECORDING-GUIDE.md](docs/RECORDING-GUIDE.md).

## Estado

- **A1, unidades 1 a 30** y **A2, unidades 31 a 36**: 508 frases, 36 conversaciones, frases nuevas para
  escuchar en 36 grupos, 5 canciones.
- Cada frase debe revisarla un hablante nativo: [docs/REVIEW.md](docs/REVIEW.md).

## Cómo está organizado

```
index.html              la app
app/lang.js             lo que el motor necesita saber del inglés: voces, guía de pronunciación, sílabas
app/pron.js             la guía de pronunciación de cada palabra (tools/pron.py)
app/course.js           el curso: unidades y frases  ← aquí se agrega material
app/dialogues.js        una conversación para cada unidad
app/lexicon.js          el significado de cada palabra, para la tarjeta de la palabra
app/letters.js          los sonidos, para la pestaña Sonidos
app/tones.js            la tabla del acento, los pares de acento y de sonidos
app/drills.js           frases nuevas para Escuchar › Frases nuevas
app/texts.js            short texts to read, with questions (Letters › Read)
app/etymology.js        de dónde vienen las palabras, y las familias
app/songs.js            las canciones
app/app.js              el motor (del curso de tailandés), en español
audio/male, audio/female    las voces de computadora (tools/generate_audio.py)
audio/native            las grabaciones de un hablante nativo (tools/add_native.py)
worker/                 la sincronización entre dispositivos (un Cloudflare Worker)
```

### Agregar frases

Agrega un item a una unidad de `app/course.js`. Las notas van en español; lo que va entre [corchetes]
lo dice la voz en inglés:

```js
I('want-tea', 'un té, por favor', 'A tea, please.', 'La ii larga de [tea].'),
```

Y luego:

```sh
pip install edge-tts cmudict pyphen
python3 tools/pron.py               # la guía de pronunciación de las palabras nuevas
node tools/check_course.js          # errores: palabras sin guía, repetidas, sin significado
python3 tools/generate_audio.py     # las voces para cada frase nueva
node tools/recording_list.js        # las listas para grabar
sh tools/bump.sh                    # versión nueva, para que las apps instaladas se actualicen
```

## Mazo de Anki

Todo el curso (menos las canciones) es también un mazo de Anki, con submazos para las unidades, los sonidos,
las conversaciones, las frases nuevas y las familias de palabras, y las mismas grabaciones (la de un hablante
nativo donde la hay). `.github/workflows/anki.yml` lo vuelve a crear cada vez que cambian el curso o sus audios
y lo adjunta a la [versión anki](../../releases/tag/anki); la pestaña Ayuda tiene el enlace. Para crearlo tú
mismo: `pip install genanki && python tools/make_anki.py`.

## Publicar

La app son archivos estáticos: no hay nada que compilar. Con **GitHub Pages**: **Settings › Pages**,
**Deploy from a branch**, rama `main`, carpeta `/ (root)`. La sincronización entre dispositivos corre en
un Cloudflare Worker (`worker/`), en la dirección `syncUrl` de `app/lang.js`.

## Licencia

CC BY-SA 4.0, como el curso de tailandés del que viene. Ver [LICENSE](LICENSE). La guía de
pronunciación viene del CMU Pronouncing Dictionary (licencia BSD de dos cláusulas, Carnegie Mellon
University).
