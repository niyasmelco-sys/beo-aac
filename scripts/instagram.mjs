// Instagram profile picture and launch post, drawn from the app's own bird and symbols.
import { createRequire } from 'node:module'
import { mkdirSync, readFileSync } from 'node:fs'
import icons from '../src/icons.gen.js'
import { ART } from '../src/art.js'
const { chromium } = createRequire(import.meta.url)('playwright')
const src = readFileSync('src/ui.jsx', 'utf8'), at = src.indexOf('<path d="M22 66q')
const bird = `<svg class="bird" viewBox="4 14 94 86">${src.slice(at, src.indexOf('</svg>', at)).replace(/strokeWidth/g, 'stroke-width').replace(/strokeLinecap/g, 'stroke-linecap').replace(/className/g, 'class')}</svg>`
const font = readFileSync('node_modules/@fontsource-variable/lexend/files/lexend-latin-wght-normal.woff2').toString('base64')
const css = `@font-face{font-family:L;src:url(data:font/woff2;base64,${font});font-weight:100 900}*{box-sizing:border-box;margin:0}body{font-family:L;color:#2a1620;background:#7fd6c8;overflow:hidden}`
const tile = (icon, word, bg, line) => `<div class="tile" style="background:${bg};border-color:${line}"><svg viewBox="0 0 32 32">${icon.startsWith('a:') ? ART[icon.slice(2)] : icons[icon]}</svg><b>${word}</b></div>`
mkdirSync('store/instagram', { recursive: true })
const b = await chromium.launch(), p = await b.newPage()
const shot = async (name, w, h, html) => { await p.setViewportSize({ width: w, height: h }); await p.setContent(`<style>${css}</style>${html}`); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(200); await p.screenshot({ path: `store/instagram/${name}.png` }) }
await shot('beo-instagram-profile', 1080, 1080, `<style>body{height:1080px;display:grid;place-items:center}.bird{width:700px;transform:translate(-6px,-6px)}</style>${bird}`)
await shot('beo-instagram-post', 1080, 1350, `<style>
body{height:1350px;padding:84px 72px 0}h1{font-size:92px;line-height:1.08;font-weight:800;letter-spacing:-2px}.sub{font-size:38px;font-weight:500;line-height:1.35;margin-top:26px}
.say{position:absolute;left:72px;top:500px;width:936px;background:#fff;border-radius:56px;padding:36px;display:flex;gap:27px}.say:after{content:"";position:absolute;left:452px;bottom:-66px;border:34px solid transparent;border-top-color:#fff;border-left-color:#fff}
.tile{flex:1;height:290px;border:8px solid;border-radius:40px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px}.tile svg{width:165px;height:165px}.tile b{font-size:50px;font-weight:700}
.bird{position:absolute;width:470px;left:44px;bottom:48px}
.name{position:absolute;left:580px;top:968px}.name b{display:block;font-size:150px;font-weight:800;line-height:1;letter-spacing:-4px}.name span{display:inline-block;background:#2a1620;color:#ffd452;font-size:34px;font-weight:700;border-radius:99px;padding:12px 30px;margin-top:22px}.name p{font-size:30px;font-weight:600;line-height:1.4;margin-top:20px}
</style><h1>Bicara lewat<br>gambar</h1><p class="sub">Untuk anak autis dan nonverbal,<br>keluarga, guru, dan terapis</p>
<div class="say">${tile('person-tipping-hand', 'aku', '#ffe36e', '#b58d00')}${tile('a:want', 'mau', '#b9e8a4', '#3f8a2c')}${tile('teddy-bear', 'main', '#b9e8a4', '#3f8a2c')}</div>
${bird}<div class="name"><b>Beo</b><span>Aplikasi AAC gratis</span><p>Bahasa Indonesia<br>dan English</p></div>`)
await b.close()
