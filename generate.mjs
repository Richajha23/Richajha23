// Makes every picture used by README.md:  node generate.mjs
// Look (colours): the C part just below. Words (skills, projects): the DATA part further down.
// Numbers: everything about GitHub is read from data/github.json (written by scripts/github-data.mjs).
// Avatar art: assets/sprites/avatar-face.png, avatar-walk.png and avatar.json are used when they exist;
// otherwise the banner uses assets/photo.jpg and the contribution world uses a drawn figure.
import { mkdir, writeFile, readFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.dirname(fileURLToPath(import.meta.url));
const ASSETS = process.env.PROFILE_OUT || path.join(root, 'assets');           // where the pictures go
const SPRITES = process.env.PROFILE_SPRITES || path.join(root, 'assets', 'sprites');
const out = (f, s) => writeFile(path.join(ASSETS, f), s);
const readOpt = (p) => readFile(p).catch(() => null);
const bgUri = async (n) => { const b = await readFile(path.join(root, 'assets', 'bg', n)).catch(() => null); return b ? 'data:image/jpeg;base64,' + b.toString('base64') : null; };
const BG = { banner: [await bgUri('banner.jpg')], wide: [await bgUri('wide-a.jpg'), await bgUri('wide-b.jpg')], card: [await bgUri('card-a.jpg'), await bgUri('card-b.jpg')], strip: [await bgUri('strip-1.jpg'), await bgUri('strip-2.jpg'), await bgUri('strip-3.jpg'), await bgUri('strip-4.jpg')] };
let bgN = 0;
// The interface picture behind a graphic. Each graphic carries only a crop cut to its own shape (a strip for a heading,
// a small picture for a project card), because an SVG shown through <img> cannot load a shared file. A dark glass veil keeps text readable.
const backdrop = (w, h, veil = 0.5) => { const set = h <= 100 ? BG.strip : w <= 700 ? BG.card : h === 460 ? BG.banner : BG.wide, href = set[bgN++ % set.length]; if (!href) return ''; return `<image href="${href}" width="${w}" height="${h}" preserveAspectRatio="${set === BG.wide ? ['xMidYMid', 'xMinYMin', 'xMaxYMax'][bgN % 3] : 'xMidYMid'} slice"/>${veil ? `<rect width="${w}" height="${h}" fill="${veil >= 0.4 ? 'url(#veil)' : '#020a0f'}" opacity="${veil >= 0.4 ? 1 : veil}"/>` : ''}`; };
await mkdir(ASSETS, { recursive: true });

/* ---------- look ---------- */
// A dark reflective glass interface: glowing orange circuitry, cyan lit borders, magenta highlights.
// The backdrop itself is a picture (assets/bg/interface-*.jpg, drawn by web/tools/readme/hud.html) placed inside every card.
// PAL holds the lights (the key names are from earlier designs); C holds the text accents, all bright enough for dark glass.
const ORANGE = '#FF9A3C', CYAN = '#46D7FA', MAGENTA = '#FF5CB8', GLASS = '#041219', ICE = '#F2FAFC';
const PEACH = ORANGE, SUNSET = '#FF7A1A', SAND = '#FFD9A8', SAGE = CYAN, PETROL = GLASS, CREAM = ICE, YELLOW = '#FFB347';
const PAL = { charcoal: GLASS, white: ICE, royal: CYAN, sky: '#8FEBFF', silver: SAND, teal: CYAN, violet: ORANGE, cyan: CYAN, pink: MAGENTA, gold: YELLOW };
const C = {
  bg1: '#06161D', bg2: '#030C12', ink: ICE,
  purple: ORANGE, blue: CYAN, cyan: CYAN, pink: MAGENTA, green: '#7BEBD9', amber: '#FFB347',
};
const GH = ['#161b22', '#0e4429', '#006d32', '#26a641', '#39d353'];   // GitHub's own contribution greens (dark theme), level 0 to 4
const SANS = "-apple-system,'Segoe UI',Roboto,Helvetica,Arial,sans-serif";
const MONO = "ui-monospace,SFMono-Regular,Menlo,Consolas,'DejaVu Sans Mono',monospace";
const esc = (s) => String(s).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;');
const tw = (s, size, k = 0.58) => Math.ceil(String(s).length * size * k);   // rough text width
const rgb = (hex) => { const n = parseInt(hex.slice(1), 16); return [n >> 16, (n >> 8) & 255, n & 255]; };
const tint = (hex, a) => `rgba(${rgb(hex).join(',')},${a})`;
const shade = (hex, f) => '#' + rgb(hex).map((v) => Math.round(v * f).toString(16).padStart(2, '0')).join('');
let MUTE = '#B9D0D7';   // quiet text: 7.5:1 on white
const f1 = (n) => (Math.round(n * 10) / 10).toString();

const svg = (w, h, title, body, css = '') => `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" role="img" aria-label="${esc(title)}">
<title>${esc(title)}</title>
<defs>
  <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${C.bg1}"/><stop offset="1" stop-color="${C.bg2}"/></linearGradient>
  <linearGradient id="aurora" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="${ORANGE}"/><stop offset=".5" stop-color="${CYAN}"/><stop offset="1" stop-color="${MAGENTA}"/></linearGradient>
  <linearGradient id="edge" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${CYAN}" stop-opacity=".95"/><stop offset=".45" stop-color="${CYAN}" stop-opacity=".45"/><stop offset=".8" stop-color="${ORANGE}" stop-opacity=".9"/><stop offset="1" stop-color="${MAGENTA}" stop-opacity=".9"/></linearGradient>
  <linearGradient id="veil" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#020a0f" stop-opacity=".84"/><stop offset=".55" stop-color="#020a0f" stop-opacity=".7"/><stop offset="1" stop-color="#020a0f" stop-opacity=".36"/></linearGradient>
  <linearGradient id="glass" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".055"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>
  <filter id="blur" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="48"/></filter>
</defs>
<style>
text{font-family:${SANS}}
.m{font-family:${MONO}}
.drift{animation:drift 11s ease-in-out infinite alternate}.drift2{animation:drift 14s ease-in-out infinite alternate-reverse}
@keyframes drift{from{transform:translate(0,0)}to{transform:translate(-46px,24px)}}
.pop{animation:pop .5s ease-out both}@keyframes pop{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}
.rise{animation:rise .6s ease-out both}@keyframes rise{from{opacity:0;transform:translateX(-12px)}to{opacity:1;transform:none}}
${css}
@media (prefers-reduced-motion:reduce){*{animation:none!important}}
</style>
${body}
</svg>
`;
let clipN = 0;
// a glass card: deep navy gradient, soft glows kept inside the rounded corners, a faint top sheen and a thin gradient border
const card = (w, h, r = 24, glows = '', stroke = 'url(#edge)') => {
  const id = `cc${clipN++}`;
  return `<defs><clipPath id="${id}"><rect width="${w}" height="${h}" rx="${r}"/></clipPath></defs><rect width="${w}" height="${h}" rx="${r}" fill="url(#bg)"/><g clip-path="url(#${id})">${backdrop(w, h)}${glows}<rect width="${w}" height="${Math.min(h, 220)}" fill="url(#glass)"/></g><rect x=".75" y=".75" width="${w - 1.5}" height="${h - 1.5}" rx="${r - 0.75}" fill="none" stroke="${stroke}" stroke-width="1.5"/>`;
};
let GLOW = 0.42, CHIP = 0.16;   // strength of the soft colour washes and of chip fills (the banner raises both)
const glow = (cx, cy, r, col, o = 0.3, cls = 'drift') => `<circle class="${cls}" cx="${cx}" cy="${cy}" r="${r}" fill="${col}" opacity="${(o * GLOW).toFixed(2)}" filter="url(#blur)"/>`;
const panel = (x, y, w, h, a, r = 18) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="rgba(3,14,20,.7)" stroke="${tint(a, 0.8)}" stroke-width="1.2"/>`;
const chip = (x, y, label, accent, size = 15, h = 34, delay = null) => {
  const w = tw(label, size) + 30;
  const a = delay === null ? '' : ` class="pop" style="animation-delay:${delay.toFixed(2)}s"`;
  return { w, svg: `<g${a}><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${h / 2}" fill="rgba(3,14,20,.72)"/><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${h / 2}" fill="${tint(accent, CHIP)}" stroke="${tint(accent, 0.85)}"/><text x="${x + w / 2}" y="${y + h / 2 + size * 0.35}" font-size="${size}" font-weight="600" fill="${C.ink}" text-anchor="middle">${esc(label)}</text></g>` };
};
const txt = (x, y, size, weight, fill, s, extra = '') => `<text x="${x}" y="${y}" font-size="${size}" font-weight="${weight}" fill="${fill}" ${extra}>${esc(s)}</text>`;
const wrapN = (s, n) => { const o = []; let cur = ''; for (const w of s.split(' ')) { if ((cur + ' ' + w).trim().length > n) { o.push(cur); cur = w; } else cur = (cur + ' ' + w).trim(); } if (cur) o.push(cur); return o; };
// deterministic "random" so the pictures only change when the code or the data changes
let seed = 7; const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
const stars = (n, W, H) => Array.from({ length: n }, () => { const x = 20 + rnd() * (W - 40), y = 14 + rnd() * (H - 28), r = 0.7 + rnd() * 1.3, d = 2.4 + rnd() * 3.5, b = rnd() * 4; const col = [ORANGE, CYAN, ORANGE, MAGENTA][Math.floor(rnd() * 4)]; return `<circle cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" r="${r.toFixed(1)}" fill="${col}" opacity=".4"><animate attributeName="opacity" values=".1;.55;.1" dur="${d.toFixed(1)}s" begin="-${b.toFixed(1)}s" repeatCount="indefinite"/></circle>`; }).join('');

/* ---------- real GitHub numbers ---------- */
const GHD = JSON.parse(await readFile(path.join(root, 'data', 'github.json'), 'utf8'));
const S = GHD.stats;
const MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const day = (s, year = true) => { const [y, m, d] = s.split('-').map(Number); return `${d} ${MON[m - 1]}${year ? ' ' + y : ''}`; };
const span = (a, b) => (a === b ? day(a) : `${day(a, a.slice(0, 4) !== b.slice(0, 4))} to ${day(b)}`);
const num = (n) => Number(n).toLocaleString('en-US');
const days = (n) => `${n} ${n === 1 ? 'day' : 'days'}`;

/* ---------- avatar art (optional renders of the 3D avatar) ---------- */
const facePng = await readOpt(path.join(SPRITES, 'avatar-face.png'));
const photoJpg = facePng ? null : await readOpt(path.join(root, 'assets', 'photo.jpg'));
const walkPng = await readOpt(path.join(SPRITES, 'avatar-walk.png'));
let WALK = null;
if (walkPng) {
  try {
    const m = JSON.parse(await readFile(path.join(SPRITES, 'avatar.json'), 'utf8')).walk;
    if (m && m.frames > 0 && m.w > 0 && m.h > 0) WALK = { frames: m.frames, w: m.w, h: m.h, fps: m.fps > 0 ? m.fps : 12, href: 'data:image/png;base64,' + walkPng.toString('base64') };
  } catch { /* no usable avatar.json: the drawn figure is used */ }
}

/* The walking avatar, feet at (0,0), `height` tall, facing right.
   With a sprite strip: one frame is shown through a window and the strip is stepped sideways.
   Without: a simple light-figure with swinging legs and arms. */
const walker = (height) => {
  if (WALK) {
    const w = (height * WALK.w) / WALK.h;
    return `<svg x="${f1(-w / 2)}" y="${-height}" width="${f1(w)}" height="${height}" viewBox="0 0 ${WALK.w} ${WALK.h}" preserveAspectRatio="none" overflow="hidden"><image class="strip" href="${WALK.href}" width="${WALK.frames * WALK.w}" height="${WALK.h}" preserveAspectRatio="none"/></svg>`;
  }
  const k = height / 100, leg = 'M-3.6,-48 L3.6,-48 L2.6,-3 L7,0 L-2.6,0 Z', arm = 'M-2.6,-76 L2.6,-76 L2,-46 L-2,-46 Z';
  const swing = (v, cx, cy) => `<animateTransform attributeName="transform" type="rotate" values="${v} ${cx} ${cy};${-v} ${cx} ${cy};${v} ${cx} ${cy}" dur="1s" repeatCount="indefinite" calcMode="spline" keySplines=".4 0 .6 1;.4 0 .6 1"/>`;
  return `<g transform="scale(${f1(k * 100) / 100})">
<defs><linearGradient id="holo" gradientUnits="userSpaceOnUse" x1="0" y1="-100" x2="0" y2="0"><stop offset="0" stop-color="${C.ink}"/><stop offset=".3" stop-color="${C.cyan}"/><stop offset=".65" stop-color="${C.blue}"/><stop offset="1" stop-color="${C.purple}"/></linearGradient></defs>
<g fill="url(#holo)"><animateTransform attributeName="transform" type="translate" values="0 0;0 -1.6;0 0;0 -1.6;0 0" dur="1s" repeatCount="indefinite"/>
  <g opacity=".55"><path d="${leg}" transform="rotate(-20 0 -48)">${swing(-20, 0, -48)}</path><path d="${arm}" transform="rotate(18 0 -76)">${swing(18, 0, -76)}</path></g>
  <path d="M-6,-93 C-7,-104 8,-105 10,-94 C6,-98 0,-97 -2,-92 C-3,-80 -7,-70 -11,-62 C-14,-70 -11,-84 -6,-93 Z" opacity=".8"/>
  <circle cx="2.5" cy="-90" r="8"/>
  <path d="M-5.5,-80 C-8,-70 -7,-56 -6,-46 L7,-46 C8,-56 9,-70 6,-80 C3,-82 -2,-82 -5.5,-80 Z"/>
  <path d="${leg}" transform="rotate(20 0 -48)">${swing(20, 0, -48)}</path>
  <path d="${arm}" transform="rotate(-18 0 -76)">${swing(-18, 0, -76)}</path>
</g></g>`;
};
const WALKCSS = WALK ? `.strip{animation:strip ${(WALK.frames / WALK.fps).toFixed(2)}s steps(${WALK.frames}) infinite}@keyframes strip{to{transform:translateX(-${WALK.frames * WALK.w}px)}}` : '';

/* The robot companion: a floating pod, silver shell, dark glass visor, cyan-and-purple eyes.
   Drawn around (0,0), about 130 wide and 160 tall. `beam` adds the scanning light. */
const robot = (id, beam = true) => `<g class="bob">
<defs>
  <linearGradient id="${id}m" x1="0" y1="0" x2=".35" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset=".55" stop-color="#EEF2F7"/><stop offset="1" stop-color="#B4BFCE"/></linearGradient>
  <linearGradient id="${id}v" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#1F2937"/><stop offset="1" stop-color="#0B1220"/></linearGradient>
  <linearGradient id="${id}e" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFF6C2"/><stop offset=".45" stop-color="${PAL.cyan}"/><stop offset="1" stop-color="${PAL.violet}"/></linearGradient>
  <radialGradient id="${id}g"><stop offset="0" stop-color="${PAL.cyan}" stop-opacity=".75"/><stop offset="1" stop-color="${PAL.cyan}" stop-opacity="0"/></radialGradient>
  <linearGradient id="${id}b" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${PAL.cyan}" stop-opacity=".6"/><stop offset="1" stop-color="${PAL.violet}" stop-opacity="0"/></linearGradient>
</defs>
<ellipse cx="0" cy="84" rx="40" ry="9" fill="url(#${id}g)"><animate attributeName="rx" values="40;30;40" dur="4.4s" repeatCount="indefinite"/></ellipse>
${beam ? `<g opacity="0"><animate attributeName="opacity" values="0;0;.9;.9;0;0" keyTimes="0;.58;.64;.84;.9;1" dur="10s" repeatCount="indefinite"/><path d="M-5,56 L5,56 L46,150 L-46,150 Z" fill="url(#${id}b)"/><rect x="-40" y="100" width="80" height="2" rx="1" fill="${PAL.cyan}"><animate attributeName="y" values="70;146;70" dur="1.6s" repeatCount="indefinite"/></rect></g>` : ''}
<path d="M0,-58 L0,-72" stroke="#b6c0d2" stroke-width="3" stroke-linecap="round"/>
<circle cx="0" cy="-76" r="8" fill="${PAL.pink}" opacity=".3"><animate attributeName="opacity" values=".1;.5;.1" dur="2.2s" repeatCount="indefinite"/></circle><circle cx="0" cy="-76" r="4" fill="${PAL.pink}"/>
<path d="M-48,-30 C-66,-34 -70,-8 -58,0 L-46,-4 Z M48,-30 C66,-34 70,-8 58,0 L46,-4 Z" fill="url(#${id}m)" stroke="#94A3B8" stroke-width=".8"/>
<path d="M-60,-20 L-56,-8 M60,-20 L56,-8" stroke="${PAL.cyan}" stroke-width="2" stroke-linecap="round"/>
<ellipse cx="0" cy="44" rx="27" ry="24" fill="url(#${id}m)" stroke="#94A3B8" stroke-width=".8"/>
<ellipse cx="-36" cy="44" rx="6.5" ry="12" fill="url(#${id}m)" stroke="#94A3B8" stroke-width=".8" transform="rotate(12 -36 44)"/><ellipse cx="36" cy="44" rx="6.5" ry="12" fill="url(#${id}m)" stroke="#94A3B8" stroke-width=".8" transform="rotate(-12 36 44)"/>
<circle cx="0" cy="42" r="8" fill="#0b1024"/><circle cx="0" cy="42" r="4.5" fill="${PAL.cyan}"><animate attributeName="fill" values="${PAL.cyan};${PAL.violet};${PAL.pink};${PAL.cyan}" dur="5s" repeatCount="indefinite"/></circle>
<ellipse cx="0" cy="64" rx="12" ry="4" fill="${PAL.cyan}" opacity=".7"/>
<rect x="-11" y="12" width="22" height="10" rx="3" fill="#2a3147"/>
<rect x="-48" y="-58" width="96" height="76" rx="32" fill="url(#${id}m)" stroke="#94A3B8" stroke-width=".8"/>
<path d="M-34,-50 C-14,-56 14,-56 34,-50" stroke="#fff" stroke-width="2.5" stroke-linecap="round" fill="none" opacity=".9"/>
<rect x="-38" y="-43" width="76" height="44" rx="20" fill="url(#${id}v)" stroke="${tint(PAL.sky, 0.8)}" stroke-width="1.4"/>
<circle cx="-16" cy="-21" r="13" fill="${PAL.cyan}" opacity=".16"/><circle cx="16" cy="-21" r="13" fill="${PAL.violet}" opacity=".22"/>
<ellipse cx="-16" cy="-21" rx="7" ry="9" fill="url(#${id}e)"><animate attributeName="ry" values="9;9;1;9;9" keyTimes="0;.9;.93;.96;1" dur="4.6s" repeatCount="indefinite"/></ellipse>
<ellipse cx="16" cy="-21" rx="7" ry="9" fill="url(#${id}e)"><animate attributeName="ry" values="9;9;1;9;9" keyTimes="0;.9;.93;.96;1" dur="4.6s" repeatCount="indefinite"/></ellipse>
<path d="M-30,-34 C-24,-40 -12,-41 -4,-40" stroke="#fff" stroke-width="2" stroke-linecap="round" fill="none" opacity=".22"/>
</g>`;
const BOBCSS = `.bob{animation:bob 4.4s ease-in-out infinite}@keyframes bob{0%,100%{transform:translateY(0)}50%{transform:translateY(-8px)}}`;

/* ================= BANNER ================= */
{
  const W = 1200, H = 460, AX = 1022, AY = 228, AR = 100;   // avatar centre and radius
  // the banner is the one dark surface: light type and brighter accents here, put back at the end of this block
  const KEEP = { ...C }, KEEPMUTE = MUTE;
  Object.assign(C, {});
  GLOW = 0.5; CHIP = 0.22;
  const roles = ['Flutter Developer', 'Mobile App Developer', 'FastAPI Backends', 'Kotlin Android', 'Computer Science Student'];
  const roleColors = [C.cyan, C.pink, C.amber, C.green, C.purple];
  const tech = [['Flutter', C.cyan], ['Kotlin', C.purple], ['FastAPI', C.green], ['Firebase', C.amber], ['PostgreSQL', C.blue]];
  let cx = 64; const chips = tech.map(([l, a], i) => { const c = chip(cx, 352, l, a, 15, 34, 0.2 + i * 0.12); cx += c.w + 10; return c.svg; }).join('');

  // typing introduction: each role is typed letter by letter, held, then deleted. One timeline for all of them.
  const FS = 30, CW = 18, TX = 64, TY = 264, TYPE = 0.07, HOLD = 1.7, DEL = 0.035, REST = 0.45;
  const tl = roles.map(() => [[0, 0]]), cur = [];
  let t = 0;
  roles.forEach((r, i) => {
    for (let k = 1; k <= r.length; k++) { t += TYPE; tl[i].push([t, k]); cur.push([t, k]); }
    t += HOLD;
    for (let k = r.length - 1; k >= 0; k--) { t += DEL; tl[i].push([t, k]); cur.push([t, k]); }
    t += REST;
  });
  const T = t, kt = (a) => [...a.map(([x]) => (x / T).toFixed(4)), '1'].join(';');
  const anim = (attr, a, f) => `<animate attributeName="${attr}" calcMode="discrete" dur="${T.toFixed(2)}s" repeatCount="indefinite" keyTimes="${kt(a)}" values="${[...a.map(([, k]) => f(k)), f(a[a.length - 1][1])].join(';')}"/>`;
  const typed = roles.map((r, i) => `<clipPath id="ty${i}"><rect x="${TX}" y="${TY - 34}" width="${i ? 0 : r.length * CW}" height="46">${anim('width', tl[i], (k) => k * CW)}</rect></clipPath><text class="m" clip-path="url(#ty${i})" x="${TX}" y="${TY}" font-size="${FS}" font-weight="700" fill="${roleColors[i]}" textLength="${r.length * CW}" lengthAdjust="spacing">${esc(r)}</text>`).join('\n');
  const cursor = `<rect class="blink" x="${TX + roles[0].length * CW + 4}" y="${TY - 27}" width="3" height="34" rx="1.5" fill="${C.ink}">${anim('x', [[0, 0], ...cur], (k) => TX + k * CW + 4)}</rect>`;

  const k = (2 * AR) / 310;   // photo crop: a 310px square starting at (62, 22) of the 420px picture
  const face = facePng
    ? `<circle cx="${AX}" cy="${AY}" r="${AR}" fill="url(#bg)"/><image href="data:image/png;base64,${facePng.toString('base64')}" x="${AX - AR}" y="${AY - AR}" width="${2 * AR}" height="${2 * AR}" clip-path="url(#face)" preserveAspectRatio="xMidYMid slice"/>`
    : photoJpg
      ? `<image href="data:image/jpeg;base64,${photoJpg.toString('base64')}" x="${(AX - AR - 62 * k).toFixed(1)}" y="${(AY - AR - 22 * k).toFixed(1)}" width="${(420 * k).toFixed(1)}" height="${(420 * k).toFixed(1)}" clip-path="url(#face)" preserveAspectRatio="xMidYMid slice"/>`
      : `<circle cx="${AX}" cy="${AY}" r="${AR}" fill="url(#aurora)"/><text x="${AX}" y="${AY + 26}" font-size="76" font-weight="800" fill="${C.bg1}" text-anchor="middle">RJ</text>`;
  const glows = glow(1010, 120, 170, C.purple, 0.4) + glow(300, 500, 150, C.pink, 0.2, 'drift2') + glow(660, 30, 120, C.cyan, 0.16) + glow(1160, 440, 130, C.blue, 0.42, 'drift2') + stars(26, W, H);
  const body = `
<defs>
  <clipPath id="face"><circle cx="${AX}" cy="${AY}" r="${AR}"/></clipPath>
  <linearGradient id="ring" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${CYAN}"/><stop offset=".4" stop-color="#FFFFFF"/><stop offset=".7" stop-color="${MAGENTA}"/><stop offset="1" stop-color="${ORANGE}"/></linearGradient>
  <linearGradient id="shine" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="560" y2="0" spreadMethod="reflect"><stop offset="0" stop-color="#FFFFFF"/><stop offset=".35" stop-color="#9FEFFF"/><stop offset=".65" stop-color="#FFC48A"/><stop offset="1" stop-color="#FFFFFF"/><animateTransform attributeName="gradientTransform" type="translate" from="0 0" to="1120 0" dur="9s" repeatCount="indefinite"/></linearGradient>
  <radialGradient id="halo"><stop offset=".6" stop-color="${PAL.cyan}" stop-opacity=".0"/><stop offset=".78" stop-color="${PAL.cyan}" stop-opacity=".35"/><stop offset="1" stop-color="${PAL.pink}" stop-opacity="0"/></radialGradient>
  <linearGradient id="hero" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FFC3A0"/><stop offset=".45" stop-color="${PEACH}"/><stop offset=".85" stop-color="${SUNSET}"/><stop offset="1" stop-color="${SAND}"/></linearGradient>
  <linearGradient id="heroveil" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#020a0f" stop-opacity=".84"/><stop offset=".45" stop-color="#020a0f" stop-opacity=".5"/><stop offset="1" stop-color="#020a0f" stop-opacity=".08"/></linearGradient>
  <clipPath id="heroc"><rect width="${W}" height="${H}" rx="30"/></clipPath>
</defs>
<rect width="${W}" height="${H}" rx="30" fill="url(#bg)"/><g clip-path="url(#heroc)">${backdrop(W, H, 0)}<rect width="${W}" height="${H}" fill="url(#heroveil)"/>${glows}</g><rect x=".75" y=".75" width="${W - 1.5}" height="${H - 1.5}" rx="29.25" fill="none" stroke="url(#edge)" stroke-width="2"/>
<text x="62" y="196" font-size="92" font-weight="800" fill="url(#shine)" letter-spacing="-2">Richa Jha</text>
${typed}
${cursor}
<text x="64" y="310" font-size="19" fill="${MUTE}">Final-year CSE · Arya College, Jaipur</text>
${chips}

<circle cx="${AX}" cy="${AY}" r="${AR + 44}" fill="url(#halo)"><animate attributeName="opacity" values=".6;1;.6" dur="4.5s" repeatCount="indefinite"/></circle>
<circle cx="${AX}" cy="${AY}" r="${AR + 28}" fill="none" stroke="${C.cyan}" stroke-opacity=".45" stroke-dasharray="2 10" stroke-width="2" stroke-linecap="round"><animateTransform attributeName="transform" type="rotate" from="0 ${AX} ${AY}" to="-360 ${AX} ${AY}" dur="48s" repeatCount="indefinite"/></circle>
<circle cx="${AX}" cy="${AY}" r="${AR + 13}" fill="none" stroke="url(#ring)" stroke-width="4.5" stroke-linecap="round" stroke-dasharray="250 105" transform="rotate(-40 ${AX} ${AY})"><animateTransform attributeName="transform" type="rotate" from="-40 ${AX} ${AY}" to="320 ${AX} ${AY}" dur="10s" repeatCount="indefinite"/></circle>
${face}<circle cx="${AX}" cy="${AY}" r="${AR}" fill="none" stroke="${C.bg1}" stroke-width="4"/><circle cx="${AX}" cy="${AY}" r="${AR + 2.5}" fill="none" stroke="${tint(C.ink, 0.35)}" stroke-width="1"/>
<g transform="translate(790 226) scale(.92)">${robot('rb')}</g>
`;
  await out('banner.svg', svg(W, H, 'Richa Jha. Flutter Developer, Mobile App Developer, FastAPI Backends, Kotlin Android, Computer Science Student. Final-year CSE at Arya College, Jaipur', body, BOBCSS + `.blink{animation:blink 1s steps(1) infinite}@keyframes blink{50%{opacity:0}}`));
  Object.assign(C, KEEP); MUTE = KEEPMUTE; GLOW = 0.5; CHIP = 0.08;
}

/* ================= DIVIDER ================= */
await out('divider.svg', svg(1200, 12, 'divider', `
<defs><linearGradient id="mv" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="400" y2="0" spreadMethod="repeat"><stop offset="0" stop-color="${PAL.violet}" stop-opacity=".1"/><stop offset=".25" stop-color="${PAL.royal}"/><stop offset=".5" stop-color="${PAL.cyan}"/><stop offset=".75" stop-color="${PAL.pink}"/><stop offset="1" stop-color="${PAL.violet}" stop-opacity=".1"/><animateTransform attributeName="gradientTransform" type="translate" from="0 0" to="400 0" dur="5s" repeatCount="indefinite"/></linearGradient></defs>
<rect y="5" width="1200" height="2" rx="1" fill="url(#mv)"/>`));

/* ================= DATA ================= */
const SKILLS = [
  ['Mobile', C.cyan, ['Flutter', 'Kotlin (Android)', 'iOS', 'Android', 'Material Design']],
  ['Languages', C.amber, ['Python', 'Dart', 'Java', 'Kotlin', 'C', 'SQL']],
  ['Backend', C.pink, ['FastAPI', 'SQLAlchemy', 'Alembic', 'Pydantic', 'JWT auth', 'Uvicorn']],
  ['Data and cloud', C.green, ['PostgreSQL', 'MySQL', 'DBeaver', 'Firebase Auth', 'Cloud Firestore', 'Firebase Storage']],
  ['Tools', C.purple, ['Git', 'GitHub', 'VS Code', 'Android Studio', 'Xcode', 'Postman', 'Swagger']],
  ['Deployment', C.blue, ['Google Play Store', 'Apple App Store']],
  ['AI and automation', C.cyan, ['AI automation workflows', 'LLM automations']],
  ['Fundamentals', C.amber, ['Data Structures and Algorithms', 'OOP', 'DBMS', 'Operating Systems']],
];
// link: shown in the corner of the card (README.md makes the card itself clickable)
const PROJECTS = [
  { n: '01', accent: C.amber, tag: 'Marketplace', title: 'RayZoKart', sub: 'Multi-vendor automotive spare parts', desc: 'A marketplace with dedicated Buyer, Wholesale Buyer, Seller, Admin and Courier modules.', pts: ['Secure authentication with JWT', 'Order management and inventory tracking', 'GST-compliant invoicing, weight-based shipping'], tech: ['Flutter', 'FastAPI', 'PostgreSQL', 'Firebase', 'JWT'], file: 'project-raymart.svg' },
  { n: '02', accent: C.purple, tag: 'Internship', title: 'Influence Nexus', sub: 'Creator-economy product', desc: 'Responsive Flutter screens for Android and iOS. An office project, so only non-confidential details are shown.', pts: ['FastAPI backend services', 'Firebase and authentication', 'Worked with web and backend teams'], tech: ['Flutter', 'FastAPI', 'Firebase'], file: 'project-influence-nexus.svg' },
  { n: '03', accent: C.green, tag: 'Mobile app', title: 'Online Voting System', sub: 'Secure voting on a phone', desc: 'Authenticated users cast votes and see real-time vote tracking.', pts: ['Firebase Authentication sign-in', 'Real-time vote tracking', 'Duplicate-vote prevention'], tech: ['Flutter', 'Firebase Auth', 'Cloud Firestore'], link: 'Repository', file: 'project-voting-system.svg' },
  { n: '04', accent: C.cyan, tag: 'Flutter', title: 'Simple Calculator', sub: 'Clean, responsive arithmetic', desc: 'A responsive calculator for standard arithmetic operations with a clean, reusable widget-based UI.', pts: ['Standard arithmetic operations', 'Reusable widgets', 'Responsive layout'], tech: ['Flutter', 'Dart'], link: 'Repository', file: 'project-calculator.svg' },
  { n: '05', accent: C.pink, tag: 'Live web game', title: 'The Haunted Resume', sub: 'A playable 3D horror portfolio', desc: 'My resume as a haunted mansion: read a memory in each room, break 7 seals and rescue me. Play it at haunted-resume.vercel.app', pts: ['Third-person 3D with a flying ghost', 'Hints, map and auto-walk', 'Professional Mode for a plain view'], tech: ['React', 'Three.js', 'TypeScript', 'Vite'], link: 'Play it', file: 'project-haunted-resume.svg' },
];

/* ================= ABOUT ================= */
{
  const W = 1200, tx0 = 44, tileX = 770, tileW = 186, tileH = 112, gap = 14;
  const lines = wrapN("I'm in my final year of CSE at Arya College in Jaipur. I mostly build Flutter apps, usually with FastAPI or Firebase behind them. Right now I'm interning at Tech Pro Solutions, working on a native Android app in Kotlin. Outside of code you'll find me at hackathons, college fests and dance practice.", 78);
  const tiles = [['9.8', 'CGPA', C.green], ['4', 'internships', C.pink], ['3', 'years at Smart India Hackathon', C.amber], ['5', 'featured projects', C.cyan]];
  const cy2 = 142 + (lines.length - 1) * 28 + 30, H = Math.max(44 + 2 * tileH + gap + 44, cy2 + 36 + 40);
  let body = card(W, H, 24, glow(1080, 40, 150, C.purple, 0.26) + glow(120, H, 140, C.cyan, 0.14, 'drift2'));
  body += txt(tx0, 84, 34, 800, C.ink, "Hi, I'm Richa");
  body += `<rect x="${tx0}" y="100" width="64" height="3" rx="1.5" fill="url(#aurora)"/>`;
  lines.forEach((l, i) => { body += txt(tx0, 142 + i * 28, 18, 400, C.ink, l, `class="rise" style="animation-delay:${(0.15 + i * 0.1).toFixed(2)}s"`); });
  const open = 'Open to full-time SDE and mobile developer roles', cw = tw(open, 15, 0.55) + 52;
  body += `<g class="pop" style="animation-delay:.9s"><rect x="${tx0}" y="${cy2}" width="${cw}" height="36" rx="18" fill="${tint(C.green, 0.12)}" stroke="${tint(C.green, 0.7)}"/><circle cx="${tx0 + 20}" cy="${cy2 + 18}" r="5" fill="${C.green}"><animate attributeName="opacity" values="1;.25;1" dur="1.8s" repeatCount="indefinite"/></circle>${txt(tx0 + 36, cy2 + 23, 15, 600, C.ink, open)}</g>`;
  tiles.forEach(([big, small, a], i) => {
    const x = tileX + (i % 2) * (tileW + gap), y = 44 + Math.floor(i / 2) * (tileH + gap);
    body += `<g class="pop" style="animation-delay:${(0.4 + i * 0.1).toFixed(2)}s">${panel(x, y, tileW, tileH, a)}${txt(x + 20, y + 52, 40, 800, a, big)}${wrapN(small, 20).map((l, j) => txt(x + 20, y + 78 + j * 17, 14, 500, MUTE, l)).join('')}</g>`;
  });
  await out('about.svg', svg(W, H, 'About Richa: final-year CSE student and Flutter developer, CGPA 9.8, four internships, three Smart India Hackathons, five featured projects', body));
}

/* ================= SKILLS ================= */
{
  const W = 1200, padX = 40, labelW = 200, right = W - 40, rowGap = 14;
  let y = 30, body = '', kk = 0;
  const rows = [];
  for (const [label, accent, items] of SKILLS) {
    let x = padX + labelW, line = 0; const placed = [];
    for (const it of items) { const w = tw(it, 15) + 30; if (x + w > right) { x = padX + labelW; line++; } placed.push({ it, x, line, w }); x += w + 10; }
    rows.push({ label, accent, placed, lines: line + 1 });
  }
  for (const r of rows) {
    body += `<rect x="${padX}" y="${y + 9}" width="4" height="18" rx="2" fill="${r.accent}"/><text x="${padX + 16}" y="${y + 23}" font-size="16" font-weight="700" fill="${C.ink}">${esc(r.label)}</text>`;
    for (const p of r.placed) body += chip(p.x, y + p.line * 44, p.it, r.accent, 15, 34, (kk++) * 0.04).svg;
    y += r.lines * 44 + rowGap;
    if (r !== rows[rows.length - 1]) body += `<line x1="${padX}" x2="${right}" y1="${y - rowGap / 2 - 5}" y2="${y - rowGap / 2 - 5}" stroke="${tint(C.ink, 0.09)}"/>`;
  }
  const H = y + 8;
  await out('skills.svg', svg(W, H, 'Technical skills: mobile, languages, backend, data and cloud, tools, deployment, AI and automation, fundamentals', card(W, H, 24, glow(1100, 0, 150, C.blue, 0.26) + glow(80, H, 130, C.purple, 0.16, 'drift2')) + body));
}

/* ================= PROJECT CARDS ================= */
for (const p of PROJECTS) {
  const W = 590, H = 358, a = p.accent;
  const descLines = wrapN(p.desc, 66);
  const tagW = tw(p.tag, 13) + 26;
  let body = `<defs><linearGradient id="sh" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".5" stop-color="#fff" stop-opacity=".07"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient><linearGradient id="pe" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${a}" stop-opacity=".85"/><stop offset=".5" stop-color="${C.blue}" stop-opacity=".3"/><stop offset="1" stop-color="${a}" stop-opacity=".5"/></linearGradient></defs>`;
  body += card(W, H, 22, `<circle cx="${W - 40}" cy="30" r="120" fill="${a}" opacity=".2" filter="url(#blur)"/><rect class="shine" x="-200" y="-20" width="140" height="${H + 40}" fill="url(#sh)" transform="skewX(-18)"/>`, 'url(#pe)');
  body += txt(32, 50, 15, 700, a, p.n, 'class="m"');
  body += `<rect x="${W - 30 - tagW}" y="28" width="${tagW}" height="30" rx="15" fill="${tint(a, 0.14)}" stroke="${tint(a, 0.6)}"/><text x="${W - 30 - tagW / 2}" y="48" font-size="13" font-weight="600" fill="${C.ink}" text-anchor="middle">${esc(p.tag)}</text>`;
  body += `<text x="32" y="100" font-size="30" font-weight="800" fill="${C.ink}">${esc(p.title)}</text><text x="32" y="126" font-size="16" font-weight="600" fill="${a}">${esc(p.sub)}</text>`;
  descLines.forEach((l, i) => { body += `<text x="32" y="${156 + i * 22}" font-size="15" fill="${MUTE}">${esc(l)}</text>`; });
  const py = 156 + descLines.length * 22 + 10;
  p.pts.forEach((t, i) => { body += `<g class="rise" style="animation-delay:${(i * 0.15).toFixed(2)}s"><circle cx="38" cy="${py + i * 22 - 5}" r="3.2" fill="${a}"/><text x="52" y="${py + i * 22}" font-size="14.5" fill="${C.ink}">${esc(t)}</text></g>`; });
  let cx = 32; p.tech.forEach((t) => { const c = chip(cx, H - 56, t, a, 13, 30); cx += c.w + 8; body += c.svg; });
  if (p.link) body += `${txt(W - 52, H - 36, 14, 700, a, p.link, 'text-anchor="end"')}<path d="M${W - 45},${H - 35} l10,-10 m-7,0 h7 v7" fill="none" stroke="${a}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>`;
  await out(p.file, svg(W, H, `${p.title}: ${p.sub}`, body, `.shine{animation:shine 7s ease-in-out infinite}@keyframes shine{0%{transform:translateX(0) skewX(-18deg)}55%,100%{transform:translateX(900px) skewX(-18deg)}}`));
}

/* ================= BUTTONS ================= */
const BTN = [
  ['btn-portfolio.svg', 'My portfolio', C.cyan, true], ['btn-haunted.svg', 'The Haunted Resume', C.pink, true],
  ['btn-email.svg', 'Email', C.purple], ['btn-linkedin.svg', 'LinkedIn', C.blue], ['btn-leetcode.svg', 'LeetCode', C.amber], ['btn-resume.svg', 'Resume', C.green],
];
for (const [file, label, a, primary] of BTN) {
  const w = tw(label, 15, 0.56) + 62, h = 46;
  await out(file, svg(w, h, label, primary
    ? `<defs><linearGradient id="bb" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${a === C.pink ? '#FF6EC2' : '#FFB15C'}"/><stop offset="1" stop-color="${a === C.pink ? '#C2187A' : '#F07A12'}"/></linearGradient></defs><rect x="1" y="1" width="${w - 2}" height="${h - 2}" rx="22" fill="url(#bb)"/><circle cx="25" cy="23" r="4.5" fill="${a === C.pink ? '#FFFFFF' : GLASS}"><animate attributeName="opacity" values="1;.4;1" dur="2.4s" repeatCount="indefinite"/></circle><text x="${w / 2 + 9}" y="28" font-size="15" font-weight="700" fill="${a === C.pink ? '#FFFFFF' : GLASS}" text-anchor="middle">${esc(label)}</text>`
    : `<rect x="1" y="1" width="${w - 2}" height="${h - 2}" rx="22" fill="#061821" stroke="${a}" stroke-width="1.5"/><circle cx="25" cy="23" r="4.5" fill="${a}"><animate attributeName="opacity" values="1;.4;1" dur="2.4s" repeatCount="indefinite"/></circle><text x="${w / 2 + 9}" y="28" font-size="15" font-weight="600" fill="${C.ink}" text-anchor="middle">${esc(label)}</text>`));
}

const HEAD2 = {};
/* ---- section headings (a gradient bar with white type: it reads well on a white or a dark GitHub page) ---- */
for (const [file, label, sub, a] of [
  ['h-skills.svg', 'Technical skills', '', C.cyan], ['h-projects.svg', 'Featured projects', '', C.pink], ['h-experience.svg', 'Experience', '', C.purple],
  ['h-world.svg', 'Contribution world', 'my last 12 months on GitHub, in 3D', C.green], ['h-stats.svg', 'GitHub statistics', 'real numbers, refreshed every day', C.blue],
  ['h-achievements.svg', 'Achievements and training', '', C.amber], ['h-learning.svg', 'Right now', '', C.cyan],
]) {
  const W = 1200, H = 72, lw = tw(label, 30, 0.54), sx = 66 + lw + 18, lx = sub ? sx + tw(sub, 16, 0.5) + 24 : sx + 6;
  await out(file, svg(W, H, sub ? `${label}: ${sub}` : label, `<defs><linearGradient id="hb" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="${PETROL}"/><stop offset=".55" stop-color="#0F4753"/><stop offset="1" stop-color="${PETROL}"/></linearGradient><linearGradient id="hl" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#fff" stop-opacity=".85"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient><linearGradient id="hv" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#020a0f" stop-opacity=".85"/><stop offset="1" stop-color="#020a0f" stop-opacity="0"/></linearGradient><clipPath id="hc"><rect width="${W}" height="${H}" rx="20"/></clipPath></defs>
<rect width="${W}" height="${H}" rx="20" fill="url(#hb)"/><g clip-path="url(#hc)">${backdrop(W, H, 0.12)}<rect width="${W * 0.6}" height="${H}" fill="url(#hv)"/><circle class="drift" cx="${W - 150}" cy="36" r="90" fill="${ORANGE}" opacity=".18" filter="url(#blur)"/><circle class="drift2" cx="${W - 420}" cy="60" r="70" fill="${CYAN}" opacity=".14" filter="url(#blur)"/></g>
<rect x=".75" y=".75" width="${W - 1.5}" height="${H - 1.5}" rx="19.25" fill="none" stroke="url(#edge)" stroke-width="1.5"/>
<rect x="28" y="27" width="18" height="18" rx="4" fill="${YELLOW}" transform="rotate(45 37 36)"><animate attributeName="opacity" values="1;.55;1" dur="3.2s" repeatCount="indefinite"/></rect><rect x="32" y="31" width="10" height="10" rx="2" fill="${PETROL}" transform="rotate(45 37 36)"/>
${txt(66, 46, 30, 800, PAL.white, label)}${sub ? txt(sx, 45, 16, 500, SAND, sub) : ''}
<rect x="${lx}" y="35" width="${W - 40 - lx}" height="2" rx="1" fill="url(#hl)" opacity=".7"/>`));
}

/* ---- EXPERIENCE + EDUCATION timeline ---- */
{
  const W = 1200, rowH = 128, items = [
    { a: C.green, now: true, role: 'Software Development Intern', org: 'Tech Pro Solutions, Jaipur (onsite)', when: 'Dec 2026 to now', note: "Native Android app in Kotlin: mapping a web product's features, screens and user flows to plan the app." },
    { a: C.purple, role: 'Flutter (App Developer) Intern', org: 'Influence Nexus, a venture of WIZ4U Group (onsite)', when: 'Jul 2026 · completed', note: 'Responsive Flutter screens for a creator-economy product on Android and iOS, with FastAPI and Firebase backends.' },
    { a: C.cyan, role: 'Software Developer Intern & Trainee', org: 'Corizo (remote)', when: 'Completed', note: 'Structured internship and training: software development fundamentals and project-based learning.' },
    { a: C.pink, role: 'Programming Architect Intern & Trainee', org: 'Salesforce Training Program (remote)', when: 'Completed', note: 'Salesforce platform development, Apex programming and cloud-based application architecture.' },
    { a: C.amber, edu: true, role: 'B.Tech, Computer Science & Engineering', org: 'Arya College of Engineering & IT, Jaipur', when: '2023 to 2027 (expected)', note: 'Current CGPA 9.8.' },
  ];
  const H = 24 + items.length * rowH, nx = 66, cx0 = 124, cw = W - 30 - cx0;
  let body = card(W, H, 24, glow(1080, 80, 150, C.purple, 0.22) + glow(120, H - 40, 140, C.cyan, 0.12, 'drift2'));
  body += `<defs><linearGradient id="spine" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${C.green}"/><stop offset=".3" stop-color="${C.purple}"/><stop offset=".55" stop-color="${C.cyan}"/><stop offset=".8" stop-color="${C.pink}"/><stop offset="1" stop-color="${C.amber}"/></linearGradient></defs><rect x="${nx - 1}" y="60" width="2" height="${H - 136}" rx="1" fill="url(#spine)" opacity=".8"/>`;
  items.forEach((it, i) => {
    const y = 14 + i * rowH, a = it.a, cy = y + rowH / 2 - 6;
    const whenW = tw(it.when, 14, 0.56) + 28;
    body += `<g class="rise" style="animation-delay:${(i * 0.15).toFixed(2)}s">`;
    body += `<circle cx="${nx}" cy="${cy}" r="${it.now ? 13 : 10}" fill="${C.bg1}" stroke="${a}" stroke-width="2.5"/><circle cx="${nx}" cy="${cy}" r="${it.now ? 5.5 : 4}" fill="${a}"/>`;
    if (it.now) body += `<circle cx="${nx}" cy="${cy}" r="13" fill="none" stroke="${a}" stroke-opacity=".6"><animate attributeName="r" values="13;26;13" dur="2.6s" repeatCount="indefinite"/><animate attributeName="stroke-opacity" values=".6;0;.6" dur="2.6s" repeatCount="indefinite"/></circle>`;
    body += panel(cx0, y, cw, rowH - 16, a, 18);
    body += txt(cx0 + 26, y + 38, 21, 700, C.ink, it.role) + txt(cx0 + 26, y + 62, 15.5, 600, a, it.org);
    wrapN(it.note, 118).forEach((l, j) => { body += txt(cx0 + 26, y + 88 + j * 20, 15, 400, MUTE, l); });
    body += `<rect x="${cx0 + cw - whenW - 22}" y="${y + 18}" width="${whenW}" height="30" rx="15" fill="${tint(a, 0.14)}" stroke="${tint(a, 0.6)}"/>${txt(cx0 + cw - whenW / 2 - 22, y + 38, 14, 600, C.ink, it.when, 'text-anchor="middle"')}`;
    if (it.now) body += `<rect x="${cx0 + cw - whenW - 22 - 64}" y="${y + 18}" width="54" height="30" rx="15" fill="${a}"/>${txt(cx0 + cw - whenW - 22 - 37, y + 38, 14, 700, C.bg1, 'Now', 'text-anchor="middle"')}`;
    body += `</g>`;
  });
  await out('timeline.svg', svg(W, H, 'Experience and education: Tech Pro Solutions, Influence Nexus, Corizo, Salesforce Training Program, B.Tech at Arya College', body));
}

/* ================= CONTRIBUTION WORLD =================
   The last 12 months as a field of blocks: one block per day, height from that day's count, GitHub's own greens.
   The avatar walks along the back edge with the robot behind her, and each week lights up as she passes. */
{
  const W = 1200, H = 660, D = GHD.last12.days;
  const WX = 17, WY = 5, DX = 11, DY = 8.5, X0 = 222, Y0 = 196;   // screen step for one week / one day, and where week 0, Sunday sits
  const P = (w, d, h = 0) => [X0 + w * WX - d * DX, Y0 + w * WY + d * DY - h];
  const pts = (...a) => a.map((p) => `${f1(p[0])},${f1(p[1])}`).join(' ');
  const dow0 = new Date(D[0][0] + 'T00:00:00Z').getUTCDay();
  const NW = Math.ceil((D.length + dow0) / 7);
  const height = (n) => (n ? Math.round(4 + Math.min(56, 13 * Math.sqrt(n))) : 0);   // a curve, so one huge day does not flatten the rest
  const LOOP = 30, BACK = -2.1, A = -2.5, B = NW + 1.5, MID = (A + B) / 2;            // she walks from week A to week B along day line BACK
  const lw = Math.hypot(WX, WY), ld = Math.hypot(DX, DY), floor = (p) => `matrix(${(WX / lw).toFixed(3)} ${(WY / lw).toFixed(3)} ${(-DX / ld).toFixed(3)} ${(DY / ld).toFixed(3)} ${f1(p[0])} ${f1(p[1])})`;

  // platform
  const L = -3.6, R = NW + 0.9, T = -3.4, F = 9.9, TH = 12;
  let g = `<defs>
  <linearGradient id="slab" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#0B2530" stop-opacity=".92"/><stop offset="1" stop-color="#04131B" stop-opacity=".92"/></linearGradient>
  <linearGradient id="slabe" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="${PAL.violet}"/><stop offset=".35" stop-color="${PAL.royal}"/><stop offset=".7" stop-color="${PAL.cyan}"/><stop offset="1" stop-color="${PAL.pink}"/></linearGradient>
  <linearGradient id="lane" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="360" y2="0" spreadMethod="repeat"><stop offset="0" stop-color="${PAL.violet}"/><stop offset=".25" stop-color="${PAL.royal}"/><stop offset=".5" stop-color="${PAL.cyan}"/><stop offset=".75" stop-color="${PAL.pink}"/><stop offset="1" stop-color="${PAL.violet}"/><animateTransform attributeName="gradientTransform" type="translate" from="0 0" to="360 0" dur="6s" repeatCount="indefinite"/></linearGradient>
  <radialGradient id="foot"><stop offset="0" stop-color="${C.cyan}" stop-opacity=".7"/><stop offset="1" stop-color="${C.cyan}" stop-opacity="0"/></radialGradient>
  <filter id="soft" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="22"/></filter>
</defs>`;
  const glows = glow(240, 150, 170, C.purple, 0.42) + glow(640, 380, 200, C.cyan, 0.2, 'drift2') + glow(1120, 560, 170, C.pink, 0.34) + glow(1060, 110, 150, C.blue, 0.4, 'drift2') + stars(30, W, H);
  g += card(W, H, 28, glows);
  g += `<polygon points="${pts(P(L, F), P(R, F), P(R, F, -TH), P(L, F, -TH))}" fill="#0A2731"/><polygon points="${pts(P(R, T), P(R, F), P(R, F, -TH), P(R, T, -TH))}" fill="#051821"/>`;
  g += `<polygon points="${pts(P(L, T), P(R, T), P(R, F), P(L, F))}" fill="url(#slab)" stroke="url(#slabe)" stroke-width="1.5" stroke-linejoin="round"/>`;
  g += `<ellipse cx="${f1(P(NW / 2, 3.5)[0])}" cy="${f1(P(NW / 2, 3.5)[1])}" rx="430" ry="70" fill="${C.cyan}" opacity=".10" filter="url(#soft)" transform="rotate(16 ${f1(P(NW / 2, 3.5)[0])} ${f1(P(NW / 2, 3.5)[1])})"/>`;
  // walkway along the back edge
  g += `<polygon points="${pts(P(L + 0.6, BACK - 0.75), P(R - 0.6, BACK - 0.75), P(R - 0.6, BACK + 0.75), P(L + 0.6, BACK + 0.75))}" fill="url(#lane)" opacity=".4"/>`;
  g += `<line class="path" x1="${f1(P(L + 0.6, BACK)[0])}" y1="${f1(P(L + 0.6, BACK)[1])}" x2="${f1(P(R - 0.6, BACK)[0])}" y2="${f1(P(R - 0.6, BACK)[1])}" stroke="${C.cyan}" stroke-opacity=".55" stroke-width="1.5" stroke-dasharray="3 9" stroke-linecap="round"/>`;
  // direction arrows painted on the walkway, lighting up in sequence like a runway
  for (let w = 1, k = 0; w < NW - 1; w += 3, k++) {
    const a = P(w, BACK - 0.42), b = P(w + 0.7, BACK), c = P(w, BACK + 0.42);
    g += `<polyline class="arrow" style="animation-delay:${(k * 0.12).toFixed(2)}s" points="${pts(a, b, c)}" fill="none" stroke="${[ORANGE, CYAN, MAGENTA, CYAN][k % 4]}" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/>`;
  }
  // labels painted on the floor
  let lastM = -1, labelled = false;
  for (let w = 0; w < NW; w++) {
    const i = Math.max(0, w * 7 - dow0), m = Number(D[i][0].slice(5, 7)) - 1;
    const nextM = Number(D[Math.min(D.length - 1, (w + 3) * 7 - dow0)][0].slice(5, 7)) - 1;   // skip a sliver of a month at the start
    if (m !== lastM && w < NW - 2 && nextM === m) { g += `<text transform="${floor(P(w + 0.15, 9.2))}" font-size="15" font-weight="600" fill="${MUTE}">${MON[m]}${m === 0 || !labelled ? ' ' + D[i][0].slice(0, 4) : ''}</text>`; labelled = true; lastM = m; }
  }
  [['Mon', 1], ['Wed', 3], ['Fri', 5]].forEach(([l, d]) => { g += `<text transform="${floor(P(-0.6, d + 0.9))}" font-size="14" font-weight="600" fill="${MUTE}" text-anchor="end">${l}</text>`; });

  // walker and robot (behind the blocks, so a tall Sunday block can pass in front of her feet)
  const start = P(A, BACK), mid = P(MID, BACK), end = P(B, BACK);
  g += `<g transform="translate(${f1(mid[0])} ${f1(mid[1])})"><g class="walk">
  <ellipse cx="0" cy="1" rx="42" ry="12" fill="url(#foot)"/>
  <g transform="translate(-128 -150) scale(.78)">${robot('wr')}</g>
  ${walker(164)}
</g></g>`;

  // blocks, back to front
  const G = 0.09;
  let active = 0;
  for (let w = 0; w < NW; w++) {
    const tAt = ((w - 1 - A) / (B - A)) * LOOP;   // a little ahead of her, so the light sits under her on screen
    g += `<g style="--d:${(tAt - 0.045 * LOOP).toFixed(2)}s">`;
    for (let d = 0; d < 7; d++) {
      const i = w * 7 + d - dow0; if (i < 0 || i >= D.length) continue;
      const [, n, lv] = D[i], h = height(n), level = n ? Math.max(1, Math.min(4, lv)) : 0;
      const a = P(w + G, d + G, h), b = P(w + 1 - G, d + G, h), c = P(w + 1 - G, d + 1 - G, h), e = P(w + G, d + 1 - G, h);
      if (h) { active++; g += `<polygon class="f${level}" points="${pts(e, c, P(w + 1 - G, d + 1 - G), P(w + G, d + 1 - G))}"/><polygon class="r${level}" points="${pts(b, c, P(w + 1 - G, d + 1 - G), P(w + 1 - G, d + G))}"/>`; }
      g += `<polygon class="t${level}" points="${pts(a, b, c, e)}"/><polygon class="lit" points="${pts(a, b, c, e)}"/>`;
    }
    g += `</g>`;
  }

  // caption (bottom left) and a short key (top right)
  const from = D[0][0], to = D[D.length - 1][0], total = GHD.last12.total;
  g += txt(48, H - 118, 44, 800, GH[4], num(total)) + txt(48 + tw(num(total), 44, 0.57) + 8, H - 118, 20, 600, C.ink, total === 1 ? 'contribution' : 'contributions');
  g += txt(48, H - 88, 16, 400, MUTE, `${day(from)} to ${day(to)} · ${active} active ${active === 1 ? 'day' : 'days'}`);
  g += txt(48, H - 44, 14, 500, MUTE, 'Less') + GH.map((c, i) => `<rect x="${88 + i * 22}" y="${H - 57}" width="16" height="16" rx="4" fill="${c}"${i ? '' : ` stroke="${tint(C.ink, 0.16)}"`}/>`).join('') + txt(88 + 5 * 22 + 4, H - 44, 14, 500, MUTE, 'More');
  g += txt(W - 48, 62, 20, 700, C.ink, 'One block for every day', 'text-anchor="end"') + txt(W - 48, 88, 15, 400, MUTE, 'The taller the block, the more I contributed that day.', 'text-anchor="end"') + txt(W - 48, 110, 15, 400, MUTE, 'Colours are GitHub’s own contribution greens.', 'text-anchor="end"');
  g += `<text x="${W - 48}" y="${H - 44}" font-size="15" font-weight="600" fill="${C.cyan}" text-anchor="end">Real data · refreshed every day by a GitHub Action</text>`;

  const css = `${GH.map((c, i) => `.t${i}{fill:${c}}`).join('')}.t0{stroke:${tint(C.ink, 0.1)};stroke-width:.6}
${[1, 2, 3, 4].map((i) => `.f${i}{fill:${shade(GH[i], 0.74)}}.r${i}{fill:${shade(GH[i], 0.5)}}`).join('')}
.lit{fill:#46D7FA;opacity:0;animation:lit ${LOOP}s linear infinite;animation-delay:var(--d,0s)}
@keyframes lit{0%{opacity:0}4.5%{opacity:.45}11%{opacity:0}100%{opacity:0}}
.walk{animation:walk ${LOOP}s linear infinite}
@keyframes walk{0%{transform:translate(${f1(start[0] - mid[0])}px,${f1(start[1] - mid[1])}px);opacity:0}2.5%{opacity:1}97%{opacity:1}100%{transform:translate(${f1(end[0] - mid[0])}px,${f1(end[1] - mid[1])}px);opacity:0}}
.path{animation:dash 1.2s linear infinite}@keyframes dash{to{stroke-dashoffset:-12}}
.arrow{opacity:.18;animation:arrow 2.2s ease-in-out infinite}@keyframes arrow{0%,100%{opacity:.18}18%{opacity:1}40%{opacity:.18}}
${WALKCSS}${BOBCSS}`;
  await out('contribution-world.svg', svg(W, H, `Contribution world: an isometric 3D graph of ${num(total)} GitHub contributions from ${day(from)} to ${day(to)}, with Richa's avatar walking across it and a small robot floating behind her`, g, css));
}

/* ================= GITHUB STATISTICS ================= */
{
  const W = 1200, pad = 32, gap = 16, tw4 = (W - 2 * pad - 3 * gap) / 4;
  let body = '';
  const tile = (i, y, h, a, label, big, unit, sub, delay) => {
    const x = pad + i * (tw4 + gap);
    return `<g class="pop" style="animation-delay:${delay.toFixed(2)}s">${panel(x, y, tw4, h, a)}${txt(x + 22, y + 34, 15, 600, MUTE, label)}<text x="${x + 22}" y="${y + 84}" font-size="44" font-weight="800" fill="${a}">${esc(big)}${unit ? `<tspan font-size="18" font-weight="600" fill="${C.ink}" dx="8">${esc(unit)}</tspan>` : ''}</text>${txt(x + 22, y + 112, 14, 400, MUTE, sub)}</g>`;
  };
  const cs = S.currentStreak, ls = S.longestStreak;
  const yA = pad, hA = 134;
  body += tile(0, yA, hA, C.purple, 'Total contributions', num(S.total), '', `since ${day(S.firstContribution)}`, 0);
  body += tile(1, yA, hA, C.cyan, 'Last 12 months', num(S.last12Months), '', span(GHD.last12.days[0][0], GHD.last12.days[GHD.last12.days.length - 1][0]), 0.08);
  body += tile(2, yA, hA, C.pink, 'Current streak', String(cs.days), cs.days === 1 ? 'day' : 'days', cs.days ? span(cs.from, cs.to) : 'no streak running today', 0.16);
  body += tile(3, yA, hA, C.amber, 'Longest streak', String(ls.days), ls.days === 1 ? 'day' : 'days', ls.days ? span(ls.from, ls.to) : '', 0.24);
  const yB = yA + hA + gap;
  body += tile(0, yB, hA, C.green, 'Busiest day', num(S.bestDay.count), S.bestDay.count === 1 ? 'contribution' : 'contributions', S.bestDay.date ? `on ${day(S.bestDay.date)}` : '', 0.32);
  body += tile(1, yB, hA, C.blue, 'Active days', num(S.activeDays), '', 'days with at least one contribution', 0.4);
  body += tile(2, yB, hA, C.cyan, 'Public repositories', num(GHD.user.publicRepos), '', `github.com/${GHD.user.login}`, 0.48);
  { // contributions per year, as small bars
    const x = pad + 3 * (tw4 + gap), yrs = Object.entries(S.perYear).sort((a, b) => a[0] - b[0]).slice(-4), mx = Math.max(1, ...yrs.map((y) => y[1])), rh = Math.min(24, 84 / yrs.length);
    body += `<g class="pop" style="animation-delay:.56s">${panel(x, yB, tw4, hA, C.purple)}${txt(x + 22, yB + 34, 15, 600, MUTE, 'Contributions per year')}`;
    yrs.forEach(([y, n], i) => { const by = yB + 50 + i * rh, bw = Math.max(3, (n / mx) * (tw4 - 150)); body += `${txt(x + 22, by + 13, 14, 600, C.ink, y)}<rect x="${x + 66}" y="${by + 2}" width="${f1(bw)}" height="12" rx="6" fill="url(#aurora)"/>${txt(x + 74 + bw, by + 13, 14, 700, C.ink, num(n))}`; });
    body += `</g>`;
  }
  const yC = yB + hA + gap, pw = (W - 2 * pad - gap) / 2, MS = GHD.milestones, rowH = 26, hC = Math.max(250, 66 + MS.length * rowH + 16);
  { // languages
    const x = pad, top = GHD.languages.slice(0, 6), rest = GHD.languages.slice(6), other = Math.max(0, Math.round((100 - top.reduce((s, l) => s + l.pct, 0)) * 10) / 10);
    const segs = [...top.map((l) => [l.name, l.color || C.blue, l.pct]), ...(rest.length && other > 0 ? [[`Other (${rest.length})`, '#8b95a7', other]] : [])];
    const bx = x + 24, bw = pw - 48, by = yC + 78;
    body += panel(x, yC, pw, hC, C.blue) + txt(x + 24, yC + 36, 18, 700, C.ink, 'Top languages') + txt(x + 24, yC + 58, 14, 400, MUTE, 'share of code in my public repositories, by size');
    body += `<defs><clipPath id="lb"><rect x="${bx}" y="${by}" width="${bw}" height="14" rx="7"/></clipPath></defs><g clip-path="url(#lb)">`;
    let sx = bx; const sum = segs.reduce((s, l) => s + l[2], 0) || 1;
    segs.forEach(([, col, pct]) => { const w = (pct / sum) * bw; body += `<rect x="${f1(sx)}" y="${by}" width="${f1(w + 0.5)}" height="14" fill="${col}"/>`; sx += w; });
    body += `</g><rect x="${bx}" y="${by}" width="${bw}" height="14" rx="7" fill="none" stroke="${tint(C.ink, 0.25)}"/>`;
    segs.forEach(([name, col, pct], i) => { const lx = bx + (i % 2) * (bw / 2), ly = by + 46 + Math.floor(i / 2) * 30; body += `<circle cx="${lx + 7}" cy="${ly - 5}" r="6" fill="${col}" stroke="${tint(C.ink, 0.35)}"/>${txt(lx + 24, ly, 15, 600, C.ink, name)}${txt(lx + bw / 2 - 24, ly, 15, 400, MUTE, `${pct}%`, 'text-anchor="end"')}`; });
  }
  { // milestones
    const x = pad + pw + gap, col = { total: C.cyan, streak: C.amber, best: C.green };
    body += panel(x, yC, pw, hC, C.amber) + txt(x + 24, yC + 36, 18, 700, C.ink, 'Milestones') + txt(x + pw - 24, yC + 36, 14, 400, MUTE, 'counted from my contribution calendar', 'text-anchor="end"');
    body += `<rect x="${x + 30}" y="${yC + 62}" width="2" height="${(MS.length - 1) * rowH + 4}" fill="${tint(C.ink, 0.14)}"/>`;
    MS.forEach((m, i) => { const y = yC + 70 + i * rowH; body += `<g class="rise" style="animation-delay:${(0.3 + i * 0.07).toFixed(2)}s"><circle cx="${x + 31}" cy="${y - 5}" r="5" fill="${C.bg1}" stroke="${col[m.kind] || C.purple}" stroke-width="2.5"/>${txt(x + 50, y, 15, 600, C.ink, m.label)}${txt(x + pw - 24, y, 14, 400, MUTE, day(m.date), 'text-anchor="end"')}</g>`; });
  }
  const H = yC + hC + pad;
  await out('stats.svg', svg(W, H, `GitHub statistics: ${num(S.total)} contributions since ${day(S.firstContribution)}, ${num(S.last12Months)} in the last 12 months, current streak ${days(cs.days)}, longest streak ${days(ls.days)}, busiest day ${S.bestDay.count}, ${S.activeDays} active days, ${GHD.user.publicRepos} public repositories`, card(W, H, 24, glow(1100, 30, 150, C.blue, 0.28) + glow(80, H - 20, 150, C.purple, 0.2, 'drift2')) + body));
}

/* ---- ACHIEVEMENTS AND TRAINING: gold-accented cards ---- */
{
  const W = 1200, cards = [
    { big: 'SIH', t1: 'Smart India Hackathon', t2: 'Participant in 2023, 2024 and 2025' },
    { big: '3rd', t1: '3rd position, Project Leader', t2: 'Scintillations Tech Fest' },
    { big: '4', t1: 'Hackathons', t2: 'Hosted by UEM, Manipal, Shankara Global and Amity University' },
    { big: '2023', t1: 'Miss Fresher 2023', t2: 'Arya College of Engineering & IT' },
    { done: true, t1: 'Corizo', t2: 'Completed the software development internship and training programme' },
    { done: true, t1: 'Salesforce Training Program', t2: 'Completed: platform development, Apex and cloud application architecture' },
  ];
  const cw = 366, ch = 156, gap = 20, x0 = (W - 3 * cw - 2 * gap) / 2, H = 28 + ch * 2 + gap + 28, a = C.amber;
  let body = card(W, H, 24, glow(200, 30, 140, C.amber, 0.16) + glow(1050, H - 20, 150, C.purple, 0.2, 'drift2'));
  body += `<defs><linearGradient id="gold" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FFEE80"/><stop offset=".5" stop-color="${PAL.gold}"/><stop offset="1" stop-color="#C98A1B"/></linearGradient></defs>`;
  cards.forEach((c, i) => {
    const x = x0 + (i % 3) * (cw + gap), y = 28 + Math.floor(i / 3) * (ch + gap), bx = x + 66, by = y + ch / 2;
    const t1 = wrapN(c.t1, 22), t2 = wrapN(c.t2, 27), ty = y + ch / 2 + 6 - ((t1.length - 1) * 23 + 3 + t2.length * 20) / 2;
    body += `<g class="pop" style="animation-delay:${(i * 0.1).toFixed(2)}s">
      <rect x="${x}" y="${y}" width="${cw}" height="${ch}" rx="18" fill="${tint(a, 0.06)}" stroke="${tint(a, 0.45)}"/>
      <circle cx="${bx}" cy="${by}" r="40" fill="${tint(ORANGE, 0.16)}" stroke="url(#gold)" stroke-width="2"/>
      <circle cx="${bx}" cy="${by}" r="47" fill="none" stroke="${a}" stroke-opacity=".55" stroke-width="1.5" stroke-dasharray="2 8" stroke-linecap="round"><animateTransform attributeName="transform" type="rotate" from="0 ${bx} ${by}" to="360 ${bx} ${by}" dur="${28 + i * 3}s" repeatCount="indefinite"/></circle>
      ${c.done ? `<path d="M${bx - 15},${by + 1} l10,11 l20,-23" fill="none" stroke="${ICE}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>` : txt(bx, by + (c.big.length > 3 ? 8 : 10), c.big.length > 3 ? 22 : 28, 800, ICE, c.big, 'text-anchor="middle"')}
      ${t1.map((l, j) => txt(x + 128, ty + j * 23, 18, 700, C.ink, l)).join('')}${t2.map((l, j) => txt(x + 128, ty + t1.length * 23 + 3 + j * 20, 15, 400, MUTE, l)).join('')}
    </g>`;
  });
  await out('achievements.svg', svg(W, H, 'Achievements and training: Smart India Hackathon participant 2023, 2024 and 2025; 3rd position as Project Leader at Scintillations Tech Fest; hackathons hosted by UEM, Manipal, Shankara Global and Amity University; Miss Fresher 2023 at Arya College of Engineering & IT; completed the Corizo software development internship and training programme; completed the Salesforce Training Program', body));
}

/* ---- LEARNING + GOALS: two panels ---- */
{
  const W = 1200, H = 330, pw = 564;
  const learning = ['Kotlin and native Android', 'Advanced Flutter and clean architecture', 'iOS development with Xcode', 'FastAPI and PostgreSQL', 'Salesforce and Apex', 'Java data structures and algorithms'];
  const goals = ['A full-time SDE or mobile developer role after graduation', 'Finish the Kotlin app from my internship', 'Solve DSA problems every week', 'Push my projects here more often'];
  let body = card(W, H, 24, glow(300, 20, 130, C.cyan, 0.16) + glow(900, 320, 140, C.pink, 0.2, 'drift2'));
  const pan = (x, title, a, items, kind) => {
    let s = panel(x, 28, pw, H - 56, a) + txt(x + 28, 66, 20, 700, C.ink, title) + `<rect x="${x + 28}" y="76" width="36" height="3" rx="1.5" fill="${a}"/>`;
    let y = 112;
    items.forEach((t, i) => {
      const ls = wrapN(t, 50);
      s += `<g class="rise" style="animation-delay:${(i * 0.12).toFixed(2)}s">`;
      s += kind === 'learn'
        ? `<circle cx="${x + 37}" cy="${y - 5}" r="5" fill="${a}"><animate attributeName="opacity" values="1;.3;1" dur="${(2 + i * 0.25).toFixed(2)}s" repeatCount="indefinite"/></circle>`
        : `<rect x="${x + 29}" y="${y - 14}" width="16" height="16" rx="5" fill="none" stroke="${a}" stroke-width="2"/>`;
      ls.forEach((l, j) => { s += txt(x + 58, y + j * 21, 16, 500, C.ink, l); });
      s += `</g>`; y += 33 + (ls.length - 1) * 21;
    });
    return s;
  };
  body += pan(28, 'Learning', C.cyan, learning, 'learn') + pan(W - 28 - pw, 'Next up', C.pink, goals, 'goal');
  await out('learning.svg', svg(W, H, 'Learning: Kotlin, Flutter, Xcode, FastAPI, PostgreSQL, Salesforce, Java DSA. Next up: a full-time SDE or mobile developer role', body));
}

console.log(`github data from ${GHD.fetchedAt}: ${S.total} contributions in all, ${S.last12Months} in the last 12 months, current streak ${S.currentStreak.days}, longest ${S.longestStreak.days}`);
console.log(`avatar art: face = ${facePng ? 'sprites/avatar-face.png' : photoJpg ? 'photo.jpg' : 'initials'}, walker = ${WALK ? `sprites/avatar-walk.png (${WALK.frames} frames)` : 'drawn figure'}`);
console.log('done');

/* ---------- the web page (richa-jha.vercel.app): this README inside a page with the same interface look ---------- */
{
  const RAW = 'https://github.com/Richajha23/Richajha23/raw/main/';
  // the two pictures the daily job redraws are loaded straight from GitHub, so the page stays current between deploys;
  // if that fails, the copy published with the page is shown instead
  const live = (md) => md.replace(/<img src="(assets\/(?:contribution-world|stats)\.svg)"/g, (m, p) => `<img src="${RAW}${p}" onerror="this.onerror=null;this.src='${p}'"`);
  const md = live(await readFile(path.join(root, 'README.md'), 'utf8'));
  const page = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Richa Jha · Mobile app developer</title>
<meta name="description" content="Richa Jha: final-year CSE student at Arya College, Jaipur. Flutter, Kotlin, FastAPI and Firebase. Projects, experience, achievements and live GitHub activity.">
<meta property="og:title" content="Richa Jha · Mobile app developer">
<meta property="og:description" content="Projects, experience, achievements and live GitHub activity.">
<meta property="og:image" content="https://richa-jha.vercel.app/assets/workstation-still.webp">
<link rel="icon" href="assets/photo.jpg">
<style>
  :root { color-scheme: dark; }
  * { box-sizing: border-box; }
  html { background: #030c12; }
  body { margin: 0; color: ${ICE}; font: 16px/1.6 ${SANS}; background: linear-gradient(rgba(2,10,15,.86), rgba(2,10,15,.94)), url(assets/bg/wide-a.jpg) center top / cover fixed #030c12; }
  main { max-width: 980px; margin: 0 auto; padding: 28px 18px 56px; }
  img { max-width: 100%; height: auto; }
  a { color: ${CYAN}; text-decoration: none; }
  a:hover { text-decoration: underline; }
  a img { transition: transform .15s ease, filter .15s ease; }
  a:hover img { transform: translateY(-2px); filter: brightness(1.12); }
  table { width: 100%; border-collapse: collapse; }
  td { padding: 6px; vertical-align: top; }
  p { margin: 14px 0; }
  sub { color: ${MUTE}; font-size: 13px; }
  footer { text-align: center; color: ${MUTE}; font-size: 14px; margin-top: 28px; }
  @media (max-width: 640px) { td { display: block; width: 100% !important; } td img { width: 100% !important; } }
  @media (prefers-reduced-motion: reduce) { a img { transition: none; } }
</style>
</head>
<body>
<main>
${md}
<footer>Also on GitHub: <a href="https://github.com/Richajha23">github.com/Richajha23</a></footer>
</main>
</body>
</html>
`;
  await writeFile(path.join(root, 'index.html'), page);
}

