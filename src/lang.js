import { UI_ID } from './id.js'
import { getKid } from './store.js'

export const LANGS = [['id', 'Bahasa Indonesia'], ['en', 'English']]
export const lang = () => getKid().set.lang
// tr('Find {x}', { x: 'dog' }): interface text in the child's language, English when missing.
export const tr = (s, v = {}) => ((lang() === 'id' && UI_ID[s]) || s).replace(/\{(\w+)\}/g, (_, k) => v[k])
