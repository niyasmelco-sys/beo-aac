# Beo

**Open or install the free app: https://niyasmelco-sys.github.io/beo-aac/**

A picture talker (AAC) and word-learning app for children who speak little or not at all, and for the families, speech therapists and special educators beside them. One codebase runs on the web, Android phones and tablets, iPhone and iPad.

- **Talk**: 48 main words that never move, 25 folders, 424 words and phrases (colours, numbers to 20, family, animals, pets, daily routine and more), spelling, a sentence strip and a spoken voice
- **Learn**: animated word cards, Find it, Match, Make a sentence, Speech sounds with a moving mouth and record-and-compare
- **Plan**: First and Then, a day schedule, a visual timer
- **Grown-ups** (behind a question): own words with photos and recorded voices, goals and tallies, progress, several children, touch and sensory settings, backup

Everything works offline and stays on the device. Each child can use **Bahasa Indonesia (the default) or English**.

## Run it

```bash
npm install        # needs Node 24 or newer
npm run dev        # open the address it prints
npm test           # logic tests
npm run build && npm run test:ui   # drives the app in a browser (needs Playwright)
node test/id.mjs   # walks every screen in Indonesian
npm run sync       # build and copy into the Android and iOS projects
```

## Where things are

| File | What it holds |
|---|---|
| `src/vocab.js` | Every word, folder, sentence and speech sound. After adding a symbol run `npm run icons` |
| `src/id.js` | Indonesian words, screens, speech sounds and sentence grammar |
| `src/art.js` | Hand-drawn animated symbols (in, out, more, finished...) |
| `src/sound.js` | Speech, recording and chimes |
| `src/store.js`, `src/logic.js` | Saving on the device; tested rules |
| `src/Talk.jsx`, `Learn.jsx`, `Plan.jsx`, `Grownups.jsx` | The four screens |
| `scripts/make-images.mjs` | App icon, splash and store pictures |
| `docs/STORES.md` | Step-by-step publishing guide with listing text and form answers |

Fluent Emoji © Microsoft (MIT). Lexend (SIL OFL 1.1).

## Web link

GitHub Pages serves the `gh-pages` branch. To update the site, run the **Web link** workflow (Actions, Web link, Run workflow). People can install the app from that link. Before a store release, put a name and support email in the contact line of `public/privacy.html`.

## Counting visits

`src/count.js` can count opens and installs, without names, at the public web address only. It sends them to the GoatCounter site named in `CODE` (empty turns it off), and never runs in the store apps. `node test/count.mjs` checks exactly what is sent.
