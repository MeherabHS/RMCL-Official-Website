/**
 * Renders the README images: .github/banner.png (RMCL logo, full name, website, with the homepage) and
 * .github/deployment.png (how a deploy works). Needs the site running locally (npm run dev) for the homepage
 * screenshot, and Microsoft Edge or Chrome for Playwright.
 *
 *   node scripts/make-readme-images.mjs [http://localhost:3000]
 */
import fs from 'node:fs'
import path from 'node:path'
import { chromium } from 'playwright'
import sharp from 'sharp'

const BASE = process.argv[2] || 'http://localhost:3000'
const root = process.cwd()
const b64 = (f) => fs.readFileSync(path.join(root, f)).toString('base64')
const logoWhite = 'data:image/png;base64,' + b64('public/assets/brand/rmcl-logo-white-mono.png')
const logoColor = 'data:image/png;base64,' + b64('public/assets/rmcl-logo.png')
const globe = (fill, op) =>
  fs.readFileSync(path.join(root, 'public/assets/brand/rmcl-globe-faint.svg'), 'utf8').replace('fill="#1E90FF" fill-opacity="0.11"', `fill="${fill}" fill-opacity="${op}"`)
const FONT = '<link href="https://fonts.googleapis.com/css2?family=Inter:opsz,wght@14..32,400;14..32,500;14..32,600;14..32,700;14..32,800&display=block" rel="stylesheet">'
const GLOBE_ICON =
  '<svg viewBox="0 0 24 24" fill="none" stroke="#7FD3FF" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M2 12h20"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>'

function bannerHtml(site) {
  return `<!doctype html><html><head><meta charset="utf-8">${FONT}<style>
*{box-sizing:border-box;margin:0;padding:0}
html,body{width:1280px;height:640px;overflow:hidden}
body{font-family:Inter,system-ui,sans-serif;color:#fff;background:radial-gradient(120% 140% at 0% 0%,#3AA0FF 0%,#1E90FF 38%,#0B63CE 100%);position:relative}
.globe{position:absolute;left:-70px;bottom:-150px;height:620px}.globe svg{height:100%;width:auto}
.copy{position:absolute;left:76px;top:0;bottom:0;width:540px;display:flex;flex-direction:column;justify-content:center}
.logo{width:420px;display:block}
.rule{width:64px;height:4px;border-radius:2px;background:#fff;opacity:.85;margin:40px 0 30px}
h1{font-size:44px;line-height:1.1;font-weight:800;letter-spacing:-0.03em}
.url{margin-top:30px;display:inline-flex;align-items:center;gap:12px;align-self:flex-start;font-size:22px;font-weight:600;padding:12px 22px 12px 16px;border-radius:999px;background:#071A3D;box-shadow:0 12px 30px -12px rgba(7,26,61,.6)}
.url svg{width:24px;height:24px}
.browser{position:absolute;right:-90px;top:86px;width:700px;border-radius:16px;overflow:hidden;background:#fff;box-shadow:0 40px 80px -20px rgba(7,26,61,.55),0 0 0 1px rgba(255,255,255,.35);transform:perspective(1600px) rotateY(-9deg) rotateX(2deg);transform-origin:left center}
.bar{height:34px;background:#EEF3F9;display:flex;align-items:center;gap:7px;padding:0 14px;border-bottom:1px solid #DBE3EF}
.dot{width:11px;height:11px;border-radius:50%;background:#C9D4E5}
.bar .u{margin-left:14px;font-size:12.5px;color:#4D5B75;background:#fff;border-radius:999px;padding:4px 14px;border:1px solid #DBE3EF}
.browser img{display:block;width:100%}
</style></head><body>
<div class="globe">${globe('#FFFFFF', '0.10')}</div>
<div class="copy">
  <img class="logo" src="${logoWhite}" alt="">
  <div class="rule"></div>
  <h1>Research and Management<br>Consultants Ltd</h1>
  <div class="url">${GLOBE_ICON}rm-consultants.asia</div>
</div>
<div class="browser"><div class="bar"><span class="dot"></span><span class="dot"></span><span class="dot"></span><span class="u">rm-consultants.asia</span></div><img src="${site}" alt=""></div>
</body></html>`
}

const card = (n, title, lines, tone = '') =>
  `<div class="card ${tone}"><div class="n">${n}</div><h3>${title}</h3><ul>${lines.map((l) => `<li>${l}</li>`).join('')}</ul></div>`
const ARROW =
  '<div class="arrow"><svg viewBox="0 0 48 24"><path d="M2 12h40M32 3l10 9-10 9" fill="none" stroke="#1E90FF" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg></div>'

function deployHtml() {
  return `<!doctype html><html><head><meta charset="utf-8">${FONT}<style>
*{box-sizing:border-box;margin:0;padding:0}
html,body{width:1280px;height:656px;overflow:hidden}
body{font-family:Inter,system-ui,sans-serif;color:#071A3D;background:linear-gradient(180deg,#F5F9FF 0%,#EAF2FD 100%);position:relative;padding:44px 56px}
.globe{position:absolute;right:-60px;top:-120px;height:560px;transform:scaleX(-1)}.globe svg{height:100%;width:auto}
header{display:flex;align-items:center;justify-content:space-between;position:relative}
header img{height:46px}
header .tag{font-size:15px;font-weight:600;color:#0B63CE;background:#fff;border:1px solid #CFE0F5;border-radius:999px;padding:8px 16px}
h1{margin-top:30px;font-size:38px;font-weight:800;letter-spacing:-0.03em;position:relative}
h1 span{color:#1E90FF}
.cmd{margin-top:14px;display:inline-block;font:600 17px/1 ui-monospace,SFMono-Regular,Consolas,monospace;color:#E6F1FF;background:#071A3D;border-radius:10px;padding:12px 16px;position:relative}
.cmd b{color:#7FD3FF;font-weight:600}
.flow{margin-top:30px;display:grid;grid-template-columns:1fr 48px 1fr 48px 1.25fr;align-items:stretch;gap:12px;position:relative}
.arrow{display:flex;align-items:center}.arrow svg{width:48px;height:24px}
.card{background:#fff;border:1px solid #D9E5F4;border-radius:20px;padding:22px 22px 20px;box-shadow:0 18px 40px -26px rgba(11,40,90,.35)}
.card.server{background:#071A3D;color:#fff;border-color:#071A3D}
.n{width:34px;height:34px;border-radius:50%;background:#1E90FF;color:#fff;font-weight:700;display:flex;align-items:center;justify-content:center;font-size:16px}
h3{margin-top:14px;font-size:21px;font-weight:700;letter-spacing:-0.01em}
ul{margin-top:12px;list-style:none;display:grid;gap:9px}
li{font-size:15px;line-height:1.4;padding-left:18px;position:relative;color:#3D4A63}
.server li{color:rgba(255,255,255,.86)}
li::before{content:"";position:absolute;left:0;top:7px;width:7px;height:7px;border-radius:50%;background:#1E90FF}
code{font:600 13.5px ui-monospace,Consolas,monospace;color:#0B63CE}.server code{color:#7FD3FF}
.foot{margin-top:24px;display:flex;gap:12px;flex-wrap:wrap;position:relative}
.pill{font-size:14.5px;font-weight:600;border-radius:999px;padding:9px 15px;background:#fff;border:1px solid #CFE0F5;color:#071A3D}
.pill.good{background:#E7F7EE;border-color:#BFE8CF;color:#0F6B3A}
</style></head><body>
<div class="globe">${globe('#1E90FF', '0.10')}</div>
<header><img src="${logoColor}" alt=""><span class="tag">Deployment</span></header>
<h1>From your computer to <span>rm-consultants.asia</span></h1>
<div class="cmd"><b>$</b> bash deploy/deploy.sh root@YOUR_DROPLET_IP</div>
<div class="flow">
  ${card(1, 'Your computer', ['Content is edited in code (<code>lib/</code>, <code>components/</code>)', 'Keys file checked for typos and injection', '<code>npm run build</code> writes the static site to <code>out/</code>, images pre-resized'])}
  ${ARROW}
  ${card(2, 'Upload', ['<code>out/</code> unpacked next to the live copy', 'Swapped in at once: no half-copied site', 'Previous copy kept for rollback'])}
  ${ARROW}
  ${card(3, 'DigitalOcean Droplet · nginx', ['Serves the static pages, HTTPS by Let&#39;s Encrypt', 'Redirects, security headers, caching, gzip', 'Contact form: nginx (njs) &rarr; Brevo API &rarr; your inbox', 'Every config tested; any failure rolls back automatically'], 'server')}
</div>
<div class="foot"><span class="pill good">No Node.js</span><span class="pill good">No database</span><span class="pill good">No PM2</span><span class="pill">Brevo key stays on the server</span><span class="pill">5 form posts / minute per visitor</span></div>
</body></html>`
}

const browser = await chromium.launch({ channel: 'msedge' })

// Homepage screenshot, taken when the cycling place word says "in Bangladesh"
const home = await browser.newPage({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 2 })
await home.goto(BASE + '/', { waitUntil: 'networkidle', timeout: 120000 })
await home.addStyleTag({ content: 'nextjs-portal{display:none!important}' })
await home.waitForTimeout(5000)
for (let i = 0; i < 80; i++) {
  if (/in Bangladesh\s*$/.test(await home.$eval('h1', (h) => h.innerText))) break
  await home.waitForTimeout(250)
}
await home.waitForTimeout(600)
const site = 'data:image/png;base64,' + (await home.screenshot()).toString('base64')

async function render(html, h, out, png) {
  const p = await browser.newPage({ viewport: { width: 1280, height: h }, deviceScaleFactor: 2 })
  await p.setContent(html, { waitUntil: 'networkidle' })
  await p.evaluate(() => document.fonts.ready)
  await p.waitForTimeout(400)
  await sharp(await p.screenshot()).png(png).toFile(out)
  console.log(out, (fs.statSync(out).size / 1024) | 0, 'KB')
}
fs.mkdirSync('.github', { recursive: true })
await render(bannerHtml(site), 640, '.github/banner.png', { compressionLevel: 9 })
await render(deployHtml(), 656, '.github/deployment.png', { compressionLevel: 9, palette: true, quality: 95 })
await browser.close()
