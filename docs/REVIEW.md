# Checking the English (and the Spanish): a guide for the native speaker

The course was written by Claude, not by a native speaker, so every phrase needs a native speaker's eye
before learners rely on it. The phrases are in [app/course.js](../app/course.js), the conversations in
[app/dialogues.js](../app/dialogues.js).

## What to look for

1. **Would an American actually say it this way?** The course teaches everyday American English, not
   textbook English. If people would say it differently, change it.
2. **The Spanish meanings and notes.** They are in Latin American Spanish (mostly Mexican: *carro*,
   *¿bueno?* on the phone, *qué padre*). Change anything that sounds wrong or too regional.
3. **The pronunciation guide** (*jelóu*, *wóter*). It is made by `tools/pron.py` from the CMU
   dictionary. Where a word comes out wrong, add it to `EXTRA` in `tools/pron.py` in ARPAbet (the file
   explains how), then run `python3 tools/pron.py`.
4. **The computer voice.** Listen in the app: if a voice says something wrong, note it. Your recording
   (see [RECORDING-GUIDE.md](RECORDING-GUIDE.md)) replaces it.

Edit the file on GitHub (the pencil icon), or tell Claude the phrase id (like `hello`) and the fix. After
changing a phrase, run `python3 tools/pron.py`, `node tools/check_course.js` and
`python3 tools/generate_audio.py`.

Also worth a look: the sounds in [app/letters.js](../app/letters.js), the stress page and sound pairs in
[app/tones.js](../app/tones.js), the new sentences in [app/drills.js](../app/drills.js), the word stories
in [app/etymology.js](../app/etymology.js), the songs in [app/songs.js](../app/songs.js) and the word
meanings in [app/lexicon.js](../app/lexicon.js).

## Please check these first

| Phrase id | Question |
|---|---|
| `good-evening` | Is *Good evening!* natural as a greeting in the US, or too formal? |
| `cold-sick` | *Tengo gripa* for *I have a cold*: right for most learners, or *estoy resfriado*? |
| `hello-phone` | *Bueno, ¿diga?*: *bueno* is Mexican, *¿diga?* is Spain. Keep one? |
| `under-name` | *Under the name Garcia*: natural at a hotel desk? |
| `wake-up` | Are wake-up calls still a thing worth teaching? |
| `per-hour` | *Fifteen dollars an hour*: fine as an example wage? |
| `amen` | The note says *éimen* or *ámen*: which do you hear most? |
| `cool` | *¡Qué padre!* is Mexican. A more neutral meaning? |
| `stress` (song) | The stress chant: are *a record / to record*, *a present / to present* said as taught? |
| `psalm` | Psalm 23:1–3 in the King James Version, with the Reina-Valera 1909 as the Spanish meaning. |
