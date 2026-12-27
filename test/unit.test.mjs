import test from 'node:test'
import assert from 'node:assert/strict'
import { FOLDERS, WORDS, SOUNDS, SENTENCES, LEVELS, DEFAULT_STEPS } from '../src/vocab.js'
import * as L from '../src/logic.js'
import icons from '../src/icons.gen.js'
import { ART } from '../src/art.js'

test('every word has a unique id, a kind and a symbol', () => {
  const all = FOLDERS.flatMap(f => f.words), home = FOLDERS.flatMap(f => f.words.filter(w => w.folder === f.id).map(w => w.id))
  assert.ok(all.every(Boolean), 'every =reference points at a real word')
  assert.equal(new Set(home).size, home.length)
  for (const f of FOLDERS) assert.equal(new Set(f.words.map(w => w.id)).size, f.words.length, f.id)
  for (const w of [...all, ...FOLDERS]) assert.ok(w.icon.startsWith('a:') ? ART[w.icon.slice(2)] : icons[w.icon], w.icon)
  for (const id of [...SOUNDS.flatMap(s => s.words), ...DEFAULT_STEPS]) assert.ok(WORDS[id], id)
  for (const x of SENTENCES.flat()) assert.ok(WORDS[x] || FOLDERS.some(f => f.id === x), x)
})
test('a bigger vocabulary or a hidden word never moves a tile', () => {
  const k = L.newKid(), at = l => { k.set.level = l; return L.folderWords(k, 'core').map(w => w?.id) }
  const [a, b, c] = [1, 2, 3].map(at)
  assert.deepEqual([a.length, b.length, c.length], Object.values(LEVELS))
  assert.deepEqual(b.slice(0, 12), a); assert.deepEqual(c.slice(0, 24), b)
  k.hidden = ['want']; const h = at(3); assert.equal(h[1], undefined); assert.equal(h[2], c[2])
})
test('rounds always include the target once, with no lookalikes', () => {
  for (const f of FOLDERS.filter(f => f.words.length >= 6)) for (let i = 0; i < 40; i++) {
    const { target, options } = L.makeRound(f.words, 6, f.words[0].id)
    assert.equal(options.filter(o => o.id === target.id).length, 1); assert.notEqual(target.id, f.words[0].id)
    assert.equal(new Set(options.map(o => o.icon)).size, options.length)
  }
})
test('old or broken saves still open', () => {
  assert.equal(L.migrate(undefined).kids.length, 1)
  const m = L.migrate({ active: 'gone', kids: [{ id: 'a', name: 'Sam', set: { level: 3 } }] })
  assert.equal(m.active, 'a'); assert.equal(m.kids[0].set.level, 3); assert.equal(m.kids[0].set.rate, 0.9)
})
test('backups are checked before use', () => {
  assert.throws(() => L.readBackup('nope')); assert.throws(() => L.readBackup('{"app":"x"}'))
  assert.throws(() => L.readBackup(JSON.stringify({ app: 'beo', state: { kids: [{ id: '../x' }] } })))
  const s = L.newState(), ok = 'data:image/jpeg;base64,AAAA'
  const r = L.readBackup(JSON.stringify({ app: 'beo', state: s, media: { p1: ok, p2: 'javascript:alert(1)' } }))
  assert.deepEqual(r.media, { p1: ok }); assert.equal(r.state.kids[0].id, s.kids[0].id)
})
test('spreadsheet cells cannot run as formulas', () => {
  const k = L.newKid(); k.goals = [{ id: 'g', text: '=1+1, "x"', trials: [{ d: '2026-01-01', r: 'own' }, { d: '2026-01-01', r: 'not' }] }]
  assert.match(L.toCSV(k), /"'=1\+1, ""x""",2026-01-01,,1,0,2/)
})
test('Indonesian covers every word, folder and sentence of the interface', async () => {
  const { WORDS_ID: ID, ID_FOLDERS, UI_ID, SOUNDS_ID, SENTENCES_ID } = await import('../src/id.js'), { readFileSync, readdirSync } = await import('node:fs')
  assert.deepEqual(Object.keys(WORDS).filter(id => !ID[id]?.label), [])
  assert.deepEqual(Object.keys(ID).filter(id => !WORDS[id]), [])
  assert.deepEqual(FOLDERS.filter(f => !ID_FOLDERS[f.id]).map(f => f.id), [])
  const used = readdirSync('src').filter(f => /jsx?$/.test(f) && f !== 'lang.js').flatMap(f => [...readFileSync('src/' + f, 'utf8').matchAll(/\btr\('([^']+)'/g)].map(m => m[1]))
  assert.deepEqual([...new Set(used)].filter(k => !UI_ID[k]), [])
  for (const [k, v] of Object.entries(UI_ID)) assert.deepEqual((v.match(/\{\w+\}/g) || []).sort(), (k.match(/\{\w+\}/g) || []).sort(), k)
  for (const s of SOUNDS_ID) for (const w of s.words) assert.ok(ID[w].label.includes(s.letter), `${s.letter} is not in ${ID[w].label}`)
  for (const x of SENTENCES_ID.flat()) assert.ok(WORDS[x] || FOLDERS.some(f => f.id === x), x)
  // two words with one label in one folder would confuse a child (dia is both he and she)
  for (const f of FOLDERS) { const l = f.words.filter(w => w.only !== 'en' && w.id !== 'she').map(w => ID[w.id].label); assert.equal(new Set(l).size, l.length, f.id + ' ' + l.filter((x, i) => l.indexOf(x) !== i)) }
})
test('Indonesian sentences use Indonesian grammar', () => {
  const k = L.newKid(); assert.equal(k.set.lang, 'id')
  const say = (...ids) => L.arrange(ids.map(i => L.findWord(k, i)), 'id').map(w => w.label).join(' ')
  for (const [ids, out] of [
    ['i want apple', 'aku mau apel'], ['i want more apple', 'aku mau apel lagi'], ['more play', 'main lagi'], ['i want more', 'aku mau lagi'], ['big dog', 'anjing besar'], ['my big dog', 'anjing besar punyaku'],
    ['i want red ball', 'aku mau bola merah'], ['that ball', 'bola itu'], ['look that', 'lihat yang itu'], ['i dont want eat', 'aku tidak mau makan'], ['dont go', 'jangan pergi'], ['not hot', 'tidak panas'], ['not dog', 'bukan anjing'],
    ['ball is big', 'bola besar'], ['this is ball', 'ini adalah bola'], ['i feel happy', 'aku merasa senang'], ['my head hurt', 'kepala punyaku sakit'], ['where mum', 'di mana ibu'], ['n2 big ball', 'dua bola besar'], ['big n2 ball', 'dua bola besar'], ['i want orange-f', 'aku mau jeruk'],
  ]) assert.equal(say(...ids.split(' ')), out)
  assert.equal(L.arrange([{ label: 'I' }, { label: 'want' }], 'en').length, 2)
  const has = id => FOLDERS.some(f => L.folderWords(k, f.id).some(w => w?.id === id))
  assert.ok(has('bakso') && !has('the')); k.set.lang = 'en'; assert.ok(!has('bakso') && has('the'))
  assert.notEqual(L.voiceKey(k, 'mum'), L.voiceKey({ set: { lang: 'id' } }, 'mum'))
})
test('profiles from the Tamil version open in Indonesian and keep everything else', () => {
  const k = L.migrate({ active: 'a', kids: [{ id: 'a', name: 'Sam', set: { lang: 'ta', level: 3 }, voices: { ta_mum: 'v1' }, custom: [{ id: 'c1', label: 'Rex' }], goals: [{ id: 'g' }], plan: { first: 'idli', then: 'c1', steps: ['wake-up', 'dosa', 'c1'] } }, { id: 'b', set: { lang: 'en' } }] }).kids
  assert.equal(k[0].set.lang, 'id'); assert.equal(k[1].set.lang, 'en'); assert.equal(k[0].voices.ta_mum, 'v1'); assert.equal(k[0].goals.length, 1)
  assert.deepEqual([k[0].plan.first, k[0].plan.then, k[0].plan.steps], ['toilet', 'c1', ['wake-up', 'c1']])
})

test('the most natural voice wins, and never an online one by itself', () => {
  const v = (name, lang, localService = true) => ({ name, lang, localService, voiceURI: name })
  const list = [v('Fred', 'en-US'), v('Zoe (Premium)', 'en-US'), v('Samantha', 'en-US'), v('Aria Online (Natural)', 'en-US', false), v('Damayanti', 'id-ID'), v('x', 'in_ID')]
  assert.equal(L.bestVoice(list, 'en').name, 'Zoe (Premium)'); assert.equal(L.bestVoice(list, 'id').name, 'Damayanti')
  assert.equal(L.sortVoices(list, 'en').at(-1).name, 'Fred'); assert.ok(L.speaks(list[5], 'id')); assert.ok(!L.speaks(v('Other', 'it-IT'), 'id'))
  assert.equal(L.slowRate(0.9), 0.63); assert.equal(L.slowRate(0.5), 0.5)
})
