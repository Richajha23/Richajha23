// Makes every picture used by README.md:  node generate.mjs
// Look (colours): the C part just below. Words (skills, projects): the DATA part further down.
// Your photo: assets/photo.jpg (a square-ish photo; the face should be near the top middle).
// The activity picture uses live numbers when GH_TOKEN is set (the GitHub Action does this)
// and otherwise the saved snapshot in data/calendar.json.
import { mkdir, writeFile, readFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.dirname(fileURLToPath(import.meta.url));
const out = (f, s) => writeFile(path.join(root, 'assets', f), s);
await mkdir(path.join(root, 'assets'), { recursive: true });

/* ---------- look ---------- */
const C = {
  bg1: '#0a1430', bg2: '#1d2b63', ink: '#fbf8ff', mute: '#b9c6e8',
  pink: '#ff7fb5', coral: '#ff8a4c', gold: '#ffb347', mint: '#ffc4de', sky: '#7fd4ff', violet: '#9db4ff',
  line: 'rgba(157,180,255,.34)',
};
const SANS = "'Segoe UI',Roboto,Helvetica,Arial,sans-serif";
const MONO = "ui-monospace,SFMono-Regular,Menlo,Consolas,monospace";
const esc = (s) => String(s).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;');
const tw = (s, size, k = 0.58) => Math.ceil(String(s).length * size * k);   // rough text width
const tint = (hex, a) => { const n = parseInt(hex.slice(1), 16); return `rgba(${n >> 16},${(n >> 8) & 255},${n & 255},${a})`; };

const svg = (w, h, title, body, css = '') => `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" role="img" aria-label="${esc(title)}">
<title>${esc(title)}</title>
<defs>
  <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${C.bg1}"/><stop offset="1" stop-color="${C.bg2}"/></linearGradient>
  <linearGradient id="aurora" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="${C.sky}"/><stop offset=".3" stop-color="${C.violet}"/><stop offset=".62" stop-color="${C.pink}"/><stop offset="1" stop-color="${C.gold}"/></linearGradient>
  <filter id="blur" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="48"/></filter>
</defs>
<style>
text{font-family:${SANS}}
.m{font-family:${MONO}}
${css}
@media (prefers-reduced-motion:reduce){*{animation:none!important}.cell,.pop,.rise,.line,.role.first{opacity:1!important}}
</style>
${body}
</svg>
`;
const card = (w, h, r = 28, stroke = C.line) => `<rect width="${w}" height="${h}" rx="${r}" fill="url(#bg)"/><rect x=".75" y=".75" width="${w - 1.5}" height="${h - 1.5}" rx="${r - 1}" fill="none" stroke="${stroke}" stroke-width="1.5"/>`;
const chip = (x, y, label, accent, size = 15, h = 34, delay = null) => {
  const w = tw(label, size) + 30;
  const a = delay === null ? '' : ` class="pop" style="animation-delay:${delay.toFixed(2)}s"`;
  return { w, svg: `<g${a}><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${h / 2}" fill="${tint(accent, 0.14)}" stroke="${tint(accent, 0.75)}"/><text x="${x + w / 2}" y="${y + h / 2 + size * 0.35}" font-size="${size}" font-weight="600" fill="${C.ink}" text-anchor="middle">${esc(label)}</text></g>` };
};
// deterministic "random" so the pictures only change when you change the code
let seed = 7; const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);

/* ================= BANNER ================= */
{
  const W = 1200, H = 460;
  const photo = await readFile(path.join(root, 'assets', 'photo.jpg')).catch(() => null);
  const AX = 1005, AY = 232, AR = 104;   // avatar centre and radius
  const roles = ['Flutter Developer', 'iOS Developer', 'FastAPI Backends', 'Computer Science Student'];
  const roleColors = [C.sky, C.pink, C.gold, C.mint];
  const tech = [['Flutter', C.sky], ['Kotlin', C.mint], ['FastAPI', C.gold], ['Firebase', C.coral], ['PostgreSQL', C.violet]];
  let cx = 64; const chips = tech.map(([l, a], i) => { const c = chip(cx, 352, l, a, 15, 34, 0.2 + i * 0.15); cx += c.w + 10; return c.svg; }).join('');
  const stars = Array.from({ length: 34 }, () => { const x = 20 + rnd() * (W - 40), y = 14 + rnd() * (H - 28), r = 0.8 + rnd() * 1.8, d = 1.8 + rnd() * 3, b = rnd() * 4; const col = [C.ink, C.sky, C.pink, C.gold][Math.floor(rnd() * 4)]; return `<circle cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" r="${r.toFixed(1)}" fill="${col}"><animate attributeName="opacity" values=".1;.9;.1" dur="${d.toFixed(1)}s" begin="-${b.toFixed(1)}s" repeatCount="indefinite"/></circle>`; }).join('');
  const orbitR = 152, orbit = [['Flutter', C.sky, 200], ['iOS', C.pink, 272], ['FastAPI', C.gold, 344], ['Firebase', C.coral, 56], ['Dart', C.mint, 128]].map(([l, a, deg]) => {
    const rad = (deg * Math.PI) / 180, x = AX + orbitR * Math.cos(rad), y = AY + orbitR * Math.sin(rad), w = tw(l, 13) + 24;
    return `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)})"><g><animateTransform attributeName="transform" type="rotate" from="0" to="-360" dur="26s" repeatCount="indefinite"/><rect x="${-w / 2}" y="-14" width="${w}" height="28" rx="14" fill="${C.bg1}" stroke="${a}" stroke-width="1.6"/><text y="4.5" font-size="13" font-weight="700" fill="${a}" text-anchor="middle">${l}</text></g></g>`;
  }).join('');
  const k = (2 * AR) / 310;   // photo crop: a 310px square starting at (62, 22) of the 420px picture
  const face = photo
    ? `<image href="data:image/jpeg;base64,${photo.toString('base64')}" x="${(AX - AR - 62 * k).toFixed(1)}" y="${(AY - AR - 22 * k).toFixed(1)}" width="${(420 * k).toFixed(1)}" height="${(420 * k).toFixed(1)}" clip-path="url(#face)" preserveAspectRatio="xMidYMid slice"/>`
    : `<circle cx="${AX}" cy="${AY}" r="${AR}" fill="url(#aurora)"/><text x="${AX}" y="${AY + 26}" font-size="76" font-weight="800" fill="${C.bg1}" text-anchor="middle">RJ</text>`;
  const body = `
<defs>
  <clipPath id="face"><circle cx="${AX}" cy="${AY}" r="${AR}"/></clipPath>
  <linearGradient id="ring" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${C.sky}"/><stop offset=".35" stop-color="${C.violet}"/><stop offset=".7" stop-color="${C.pink}"/><stop offset="1" stop-color="${C.gold}"/></linearGradient>
  <linearGradient id="shine" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="520" y2="0" spreadMethod="reflect"><stop offset="0" stop-color="${C.sky}"/><stop offset=".33" stop-color="${C.violet}"/><stop offset=".66" stop-color="${C.pink}"/><stop offset="1" stop-color="${C.gold}"/><animateTransform attributeName="gradientTransform" type="translate" from="0 0" to="520 0" dur="6s" repeatCount="indefinite"/></linearGradient>
</defs>
${card(W, H, 34)}
<circle class="drift" cx="1010" cy="110" r="170" fill="${C.violet}" opacity=".42" filter="url(#blur)"/>
<circle class="drift2" cx="330" cy="470" r="150" fill="${C.pink}" opacity=".28" filter="url(#blur)"/>
<circle class="drift" cx="640" cy="60" r="120" fill="${C.sky}" opacity=".22" filter="url(#blur)"/>
<circle class="drift2" cx="1150" cy="430" r="120" fill="${C.gold}" opacity=".20" filter="url(#blur)"/>
${stars}

<text x="62" y="196" font-size="94" font-weight="800" fill="url(#shine)" letter-spacing="-2">Richa Jha</text>
${roles.map((r, i) => `<text class="role${i ? '' : ' first'}" x="64" y="262" font-size="33" font-weight="700" fill="${roleColors[i]}" style="animation-delay:${i * 3}s">${esc(r)}</text>`).join('\n')}
<text x="64" y="308" font-size="19" fill="${C.mute}">Final-year CSE · Arya College, Jaipur</text>
${chips}



<circle cx="${AX}" cy="${AY}" r="${AR + 26}" fill="none" stroke="${C.violet}" stroke-opacity=".5" stroke-dasharray="3 9" stroke-width="2.5" stroke-linecap="round"><animateTransform attributeName="transform" type="rotate" from="0 ${AX} ${AY}" to="-360 ${AX} ${AY}" dur="40s" repeatCount="indefinite"/></circle>
<circle cx="${AX}" cy="${AY}" r="${AR + 14}" fill="none" stroke="url(#ring)" stroke-width="5" stroke-linecap="round" stroke-dasharray="240 120"><animateTransform attributeName="transform" type="rotate" from="0 ${AX} ${AY}" to="360 ${AX} ${AY}" dur="9s" repeatCount="indefinite"/></circle>
<circle cx="${AX}" cy="${AY}" r="${AR + 8}" fill="none" stroke="${C.pink}" stroke-opacity=".5" stroke-width="2"><animate attributeName="r" values="${AR + 8};${AR + 30};${AR + 8}" dur="3.6s" repeatCount="indefinite"/><animate attributeName="stroke-opacity" values=".55;0;.55" dur="3.6s" repeatCount="indefinite"/></circle>
<g class="float3">${face}<circle cx="${AX}" cy="${AY}" r="${AR}" fill="none" stroke="${C.bg1}" stroke-width="4"/></g>
<g><animateTransform attributeName="transform" type="rotate" from="0 ${AX} ${AY}" to="360 ${AX} ${AY}" dur="26s" repeatCount="indefinite"/>${orbit}</g>
`;
  await out('banner.svg', svg(W, H, 'Richa Jha, Flutter and iOS developer', body, `
.float2{animation:float 7s ease-in-out infinite;animation-delay:-2s}
.float3{animation:float 5.5s ease-in-out infinite}
@keyframes float{0%,100%{transform:translateY(0)}50%{transform:translateY(-9px)}}
.drift{animation:drift 9s ease-in-out infinite alternate}.drift2{animation:drift 12s ease-in-out infinite alternate-reverse}
@keyframes drift{from{transform:translate(0,0)}to{transform:translate(-60px,34px)}}
.role{opacity:0;animation:role 12s infinite}
@keyframes role{0%{opacity:0;transform:translateY(12px)}4%{opacity:1;transform:none}22%{opacity:1;transform:none}26%{opacity:0;transform:translateY(-12px)}100%{opacity:0}}
.line{opacity:0;animation:fadein .5s forwards}
@keyframes fadein{from{opacity:0;transform:translateX(-8px)}to{opacity:1;transform:none}}
.pop{opacity:0;animation:pop .5s ease-out forwards}@keyframes pop{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}
`));
}

/* ================= DIVIDER ================= */
await out('divider.svg', svg(1200, 12, 'divider', `
<defs><linearGradient id="mv" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="400" y2="0" spreadMethod="repeat"><stop offset="0" stop-color="${C.sky}" stop-opacity=".15"/><stop offset=".25" stop-color="${C.violet}"/><stop offset=".5" stop-color="${C.pink}"/><stop offset=".75" stop-color="${C.gold}"/><stop offset="1" stop-color="${C.sky}" stop-opacity=".15"/><animateTransform attributeName="gradientTransform" type="translate" from="0 0" to="400 0" dur="4s" repeatCount="indefinite"/></linearGradient></defs>
<rect y="4" width="1200" height="4" rx="2" fill="url(#mv)"/>`));

/* ================= DATA ================= */
const SKILLS = [
  ['Mobile', C.sky, ['Flutter', 'Kotlin (Android)', 'iOS', 'Android', 'Material Design']],
  ['Languages', C.gold, ['Python', 'Dart', 'Java', 'Kotlin', 'C', 'SQL']],
  ['Backend', C.pink, ['FastAPI', 'SQLAlchemy', 'Alembic', 'Pydantic', 'JWT auth', 'Uvicorn']],
  ['Data and cloud', C.mint, ['PostgreSQL', 'MySQL', 'DBeaver', 'Firebase Auth', 'Cloud Firestore', 'Firebase Storage']],
  ['Tools', C.violet, ['Git', 'GitHub', 'VS Code', 'Android Studio', 'Xcode', 'Postman', 'Swagger']],
  ['Deployment', C.coral, ['Google Play Store', 'Apple App Store']],
  ['Fundamentals', C.sky, ['Data Structures and Algorithms', 'OOP', 'DBMS', 'Operating Systems']],
];
const PROJECTS = [
  { n: '01', accent: C.coral, tag: 'Marketplace', title: 'RayZoKart', sub: 'Multi-vendor automotive spare parts', desc: 'A marketplace with dedicated Buyer, Wholesale Buyer, Seller, Admin and Courier modules.', pts: ['Secure authentication with JWT', 'Order management and inventory tracking', 'GST-compliant invoicing, weight-based shipping'], tech: ['Flutter', 'FastAPI', 'PostgreSQL', 'Firebase', 'JWT'], file: 'project-raymart.svg' },
  { n: '02', accent: C.violet, tag: 'Internship', title: 'Influence Nexus', sub: 'Creator-economy product', desc: 'Responsive Flutter screens for Android and iOS. An office project, so only non-confidential details are shown.', pts: ['FastAPI backend services', 'Firebase and authentication', 'Worked with web and backend teams'], tech: ['Flutter', 'FastAPI', 'Firebase'], file: 'project-influence-nexus.svg' },
  { n: '03', accent: C.mint, tag: 'Mobile app', title: 'Online Voting System', sub: 'Secure voting on a phone', desc: 'Authenticated users cast votes and see real-time vote tracking.', pts: ['Firebase Authentication sign-in', 'Real-time vote tracking', 'Duplicate-vote prevention'], tech: ['Flutter', 'Firebase Auth', 'Cloud Firestore'], file: 'project-voting-system.svg' },
  { n: '04', accent: C.sky, tag: 'Flutter', title: 'Simple Calculator', sub: 'Clean, responsive arithmetic', desc: 'A responsive calculator for standard arithmetic operations with a clean, reusable widget-based UI.', pts: ['Standard arithmetic operations', 'Reusable widgets', 'Responsive layout'], tech: ['Flutter', 'Dart'], file: 'project-calculator.svg' },
  { n: '05', accent: C.pink, tag: 'Live web game', title: 'The Haunted Resume', sub: 'A playable 3D horror portfolio', desc: 'My resume as a haunted mansion: read a memory in each room, break 7 seals and rescue me. Play it at haunted-resume.vercel.app', pts: ['Third-person 3D with a flying ghost', 'Hints, map and auto-walk', 'Professional Mode for a plain view'], tech: ['React', 'Three.js', 'TypeScript', 'Vite'], file: 'project-haunted-resume.svg' },
];

/* ================= SKILLS ================= */
{
  const W = 1200, padX = 40, labelW = 190, right = W - 40, rowGap = 14;
  let y = 60, body = '', kk = 0;
  const rows = [];
  for (const [label, accent, items] of SKILLS) {
    let x = padX + labelW, line = 0; const placed = [];
    for (const it of items) { const w = tw(it, 15) + 30; if (x + w > right) { x = padX + labelW; line++; } placed.push({ it, x, line, w }); x += w + 10; }
    rows.push({ label, accent, placed, lines: line + 1 });
  }
  body += `<text x="${padX}" y="38" font-size="13" font-weight="700" letter-spacing="3" fill="${C.ink}">TOOLBOX</text><rect x="${padX + 96}" y="31" width="60" height="4" rx="2" fill="url(#aurora)"/>`;
  for (const r of rows) {
    body += `<circle cx="${padX + 6}" cy="${y + 17}" r="5" fill="${r.accent}"><animate attributeName="opacity" values="1;.35;1" dur="${(2 + kk * 0.13).toFixed(1)}s" repeatCount="indefinite"/></circle><text x="${padX + 22}" y="${y + 22}" font-size="16" font-weight="700" fill="${r.accent}">${esc(r.label)}</text>`;
    for (const p of r.placed) body += chip(p.x, y + p.line * 44, p.it, r.accent, 15, 34, (kk++) * 0.05).svg;
    y += r.lines * 44 + rowGap;
    if (r !== rows[rows.length - 1]) body += `<line x1="${padX}" x2="${right}" y1="${y - rowGap / 2 - 2}" y2="${y - rowGap / 2 - 2}" stroke="${C.line}" stroke-opacity=".5"/>`;
  }
  const H = y + 14;
  await out('skills.svg', svg(W, H, 'Skills: mobile, languages, backend, data and cloud, tools, fundamentals', card(W, H) + body, `.pop{opacity:0;animation:pop .45s ease-out forwards}@keyframes pop{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}`));
}

/* ================= PROJECT CARDS ================= */
const wrap = (s, n) => { const o = []; let cur = ''; for (const w of s.split(' ')) { if ((cur + ' ' + w).trim().length > n) { o.push(cur); cur = w; } else cur = (cur + ' ' + w).trim(); } if (cur) o.push(cur); return o; };
for (const p of PROJECTS) {
  const W = 590, H = 358, a = p.accent;
  const descLines = wrap(p.desc, 58);
  const nW = tw(p.n, 15, 0.7) + 28, tagW = tw(p.tag, 13) + 26;
  let body = `<defs><clipPath id="cc"><rect width="${W}" height="${H}" rx="26"/></clipPath><linearGradient id="sh" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".5" stop-color="#fff" stop-opacity=".10"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient></defs>`;
  body += card(W, H, 26, tint(a, 0.55));
  body += `<g clip-path="url(#cc)"><circle cx="${W - 40}" cy="40" r="130" fill="${a}" opacity=".20" filter="url(#blur)"/><rect x="0" y="0" width="6" height="${H}" fill="${a}"/><rect class="shine" x="-200" y="-20" width="140" height="${H + 40}" fill="url(#sh)" transform="skewX(-18)"/></g>`;
  body += `<rect x="32" y="28" width="${nW}" height="30" rx="15" fill="${a}"/><text x="${32 + nW / 2}" y="48" font-size="15" font-weight="800" fill="${C.bg1}" text-anchor="middle">${p.n}</text>`;
  body += `<rect x="${W - 30 - tagW}" y="28" width="${tagW}" height="30" rx="15" fill="${tint(a, 0.18)}" stroke="${tint(a, 0.8)}"/><text x="${W - 30 - tagW / 2}" y="48" font-size="13" font-weight="700" fill="${C.ink}" text-anchor="middle">${esc(p.tag)}</text>`;
  body += `<text x="32" y="100" font-size="30" font-weight="800" fill="${C.ink}">${esc(p.title)}</text><text x="32" y="126" font-size="16" font-weight="700" fill="${a}">${esc(p.sub)}</text>`;
  descLines.forEach((l, i) => { body += `<text x="32" y="${156 + i * 22}" font-size="15" fill="${C.mute}">${esc(l)}</text>`; });
  const py = 156 + descLines.length * 22 + 10;
  p.pts.forEach((t, i) => { body += `<g class="rise" style="animation-delay:${(i * 0.15).toFixed(2)}s"><circle cx="40" cy="${py + i * 22 - 4}" r="3.8" fill="${a}"/><text x="54" y="${py + i * 22}" font-size="14.5" fill="${C.ink}">${esc(t)}</text></g>`; });
  let cx = 32; p.tech.forEach((t) => { const c = chip(cx, H - 56, t, a, 13, 30); cx += c.w + 8; body += c.svg; });
  await out(p.file, svg(W, H, `${p.title}: ${p.sub}`, body, `.rise{opacity:0;animation:rise .6s ease-out forwards}@keyframes rise{from{opacity:0;transform:translateX(-10px)}to{opacity:1;transform:none}}.shine{animation:shine 5.5s ease-in-out infinite}@keyframes shine{0%{transform:translateX(0) skewX(-18deg)}55%,100%{transform:translateX(900px) skewX(-18deg)}}`));
}

/* ================= BUTTONS ================= */
const BTN = [['btn-email.svg', 'Email me', C.pink], ['btn-resume.svg', 'View resume', C.gold], ['btn-linkedin.svg', 'LinkedIn', C.mint], ['btn-github.svg', 'GitHub: Richajha23', C.sky]];
for (const [file, label, a] of BTN) {
  const w = tw(label, 15, 0.6) + 60, h = 46;
  await out(file, svg(w, h, label, `<defs><linearGradient id="bb" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="${tint(a, 0.28)}"/><stop offset="1" stop-color="${tint(C.violet, 0.28)}"/></linearGradient></defs><rect x="1" y="1" width="${w - 2}" height="${h - 2}" rx="23" fill="url(#bg)"/><rect x="1" y="1" width="${w - 2}" height="${h - 2}" rx="23" fill="url(#bb)" stroke="${a}" stroke-width="2"/><circle cx="24" cy="23" r="4.5" fill="${a}"><animate attributeName="r" values="4;6;4" dur="2s" repeatCount="indefinite"/></circle><text x="${w / 2 + 8}" y="28" font-size="15" font-weight="700" fill="${C.ink}" text-anchor="middle">${esc(label)}</text>`));
}

/* ================= CARTOON AVATAR (drawn from your photo: long dark wavy hair, striped shirt, lanyard) ================= */
const SKIN = '#f2c8a6', SKIN2 = '#dca67f', HAIR = '#171014', HAIR2 = '#3d3250', NAVY = '#1f2c55', NAVY2 = '#2c3d74', TROUSER = '#17224a', BLOUSE = '#c4e7ff';
// Full-body cartoon of Richa (long dark wavy hair in two front locks, winged liner, coral lips, hands on hips), dressed for work:
// navy blazer, light-blue blouse, tailored trousers, black flats. Drawn in a 320 x 640 box.
/* ---- avatar: her real Snapchat Bitmoji face (assets/bitmoji-head.png) on a drawn formal outfit.
   The right hand waves, the left rests on the hip, the head tilts, the eyes blink. Box: 320 x 640. ---- */
const HEAD = 'data:image/png;base64,' + (await import('node:fs')).readFileSync(new URL('./assets/bitmoji-head.png', import.meta.url)).toString('base64');
const HS = 0.95, HX = 46, HY = 3; // where the 240 x 280 head picture sits
/* Eyelids for the blink, in the head picture's own pixels. The Bitmoji's head is tilted, so the left eye
   (centre 85,138) sits lower than the right one (154,124); each lid is tilted to match. Skin tones come from the picture. */
const EYES = [[85, 138], [154, 124]], EYE_TILT = -11.5;
const lids = (id) => `<defs><linearGradient id="lidg-${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f0c39c"/><stop offset=".6" stop-color="#f7cfa0"/><stop offset="1" stop-color="#fad6a8"/></linearGradient></defs>` +
  EYES.map(([x, y], i) => `<g transform="rotate(${EYE_TILT} ${x} ${y})"><g class="av-lid"><ellipse cx="${x + (i ? 3 : -3)}" cy="${y - 1.5}" rx="26" ry="13" fill="url(#lidg-${id})"/><path d="M${x - 18},${y + 3} Q${x},${y + 10} ${x + 18},${y + 3}" stroke="#3b2622" stroke-width="1.8" fill="none" stroke-linecap="round" opacity=".8"/></g></g>`).join('');
const avatar = (id = 'av') => `
<g class="av-float">
  <g transform="translate(160 0) scale(1.1 1) translate(-160 0)">
    <!-- trousers and shoes -->
    <path d="M102,404 C98,470 96,540 92,606 L152,606 C154,540 158,470 160,404 Z" fill="${TROUSER}"/>
    <path d="M160,404 C162,470 166,540 168,606 L228,606 C224,540 222,470 218,404 Z" fill="${TROUSER}"/>
    <path d="M160,408 L160,606" stroke="#0e1634" stroke-width="2.5"/>
    <path d="M126,420 C124,480 122,540 120,600 M194,420 C196,480 198,540 200,600" stroke="${NAVY2}" stroke-width="2" fill="none" opacity=".7"/>
    <path d="M90,606 L154,606 C158,620 150,634 128,634 C106,634 88,630 86,620 Z M166,606 L230,606 C234,620 226,634 204,634 C182,634 164,630 162,620 Z" fill="#14101a"/>
    <path d="M94,612 L150,612 M170,612 L226,612" stroke="#3a3350" stroke-width="2" opacity=".8"/>
  </g>
  <!-- head: her Bitmoji, tilting gently -->
  <g><animateTransform attributeName="transform" type="rotate" values="-2 160 250;2 160 250;-2 160 250" dur="6s" repeatCount="indefinite"/>
    <g transform="translate(${HX} ${HY}) scale(${HS})"><image href="${HEAD}" width="240" height="280"/>${lids(id)}</g>
  </g>
  <g transform="translate(160 0) scale(1.1 1) translate(-160 0)">
    <!-- light-blue blouse under a navy blazer -->
    <path d="M100,252 C92,300 98,360 104,408 L216,408 C222,360 228,300 220,252 Z" fill="${BLOUSE}"/>
    <path d="M136,250 L160,300 L184,250 Z" fill="#a8d6f5"/>
    <path d="M98,252 C80,300 84,362 92,412 L142,412 L148,300 L130,252 Z" fill="${NAVY}"/>
    <path d="M222,252 C240,300 236,362 228,412 L178,412 L172,300 L190,252 Z" fill="${NAVY}"/>
    <path d="M118,252 L152,318 L136,262 L126,252 Z M202,252 L168,318 L184,262 L194,252 Z" fill="${NAVY2}"/>
    <path d="M130,252 L150,300 M190,252 L170,300" stroke="#0f1838" stroke-width="2" fill="none"/>
    <path d="M98,254 C110,246 126,244 136,248 M222,254 C210,246 194,244 184,248" stroke="${NAVY}" stroke-width="12" stroke-linecap="round" fill="none"/>
    <circle cx="146" cy="372" r="3.5" fill="#c9d6ff"/><circle cx="148" cy="392" r="3.5" fill="#c9d6ff"/>
    <path d="M196,280 l14,0 l-2,10 l-10,0 Z" fill="${C.pink}" opacity=".9"/>
    <!-- left arm: hand on the hip, breathing a little -->
    <g><animateTransform attributeName="transform" type="rotate" values="0 104 262;3 104 262;0 104 262" dur="4.8s" repeatCount="indefinite"/>
      <path d="M104,262 L68,332 L100,392" stroke="#101a3c" stroke-width="40" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
      <path d="M104,262 L68,332 L100,392" stroke="${NAVY2}" stroke-width="35" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
      <path d="M95,383 L101,394" stroke="${BLOUSE}" stroke-width="30"/>
      <ellipse cx="106" cy="404" rx="14" ry="12" fill="${SKIN}"/>
    </g>
    <!-- right arm: raised, waving hello -->
    <g><animateTransform attributeName="transform" type="rotate" values="0 216 262;-4 216 262;0 216 262" dur="4s" repeatCount="indefinite"/>
      <path d="M216,262 L262,318" stroke="#101a3c" stroke-width="40" stroke-linecap="round" fill="none"/>
      <path d="M216,262 L262,318" stroke="${NAVY2}" stroke-width="35" stroke-linecap="round" fill="none"/>
      <g><animateTransform attributeName="transform" type="rotate" values="0 262 318;-16 262 318;14 262 318;-16 262 318;14 262 318;0 262 318;0 262 318" keyTimes="0;.1;.2;.3;.4;.5;1" dur="3.6s" repeatCount="indefinite"/>
        <path d="M262,318 L270,232" stroke="#101a3c" stroke-width="38" stroke-linecap="round" fill="none"/>
        <path d="M262,318 L270,232" stroke="${NAVY2}" stroke-width="33" stroke-linecap="round" fill="none"/>
        <path d="M262,246 L278,247" stroke="${BLOUSE}" stroke-width="10" stroke-linecap="round"/>
        <path d="M258,232 C254,214 258,196 264,190 C266,186 272,188 272,194 L272,204 C274,190 284,190 284,198 L282,214 C290,204 296,210 292,218 L286,232 C282,242 262,244 258,232 Z" fill="${SKIN}"/>
        <path d="M264,194 L266,210 M273,196 L273,210" stroke="${SKIN2}" stroke-width="2" stroke-linecap="round"/>
      </g>
    </g>
  </g>
</g>`;
const AVCSS = `.av-float{animation:avfloat 4.8s ease-in-out infinite}@keyframes avfloat{0%,100%{transform:translateY(0)}50%{transform:translateY(-5px)}}
.av-lid{transform-box:fill-box;transform-origin:center top;transform:scaleY(0);animation:lid 4.2s infinite}@keyframes lid{0%,92%,100%{transform:scaleY(0)}94.5%,95.5%{transform:scaleY(1)}}`;
const txt = (x, y, size, weight, fill, s, extra = '') => `<text x="${x}" y="${y}" font-size="${size}" font-weight="${weight}" fill="${fill}" ${extra}>${esc(s)}</text>`;
const wrapN = (s, n) => { const o = []; let cur = ''; for (const w of s.split(' ')) { if ((cur + ' ' + w).trim().length > n) { o.push(cur); cur = w; } else cur = (cur + ' ' + w).trim(); } if (cur) o.push(cur); return o; };
const glow = (cx, cy, r, col, o = 0.3, cls = 'drift') => `<circle class="${cls}" cx="${cx}" cy="${cy}" r="${r}" fill="${col}" opacity="${o}" filter="url(#blur)"/>`;
const DRIFT = `.drift{animation:drift 9s ease-in-out infinite alternate}.drift2{animation:drift 12s ease-in-out infinite alternate-reverse}@keyframes drift{from{transform:translate(0,0)}to{transform:translate(-50px,26px)}}
.pop{opacity:0;animation:pop .5s ease-out forwards}@keyframes pop{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}
.rise{opacity:0;animation:rise .6s ease-out forwards}@keyframes rise{from{opacity:0;transform:translateX(-14px)}to{opacity:1;transform:none}}`;

/* ---- avatar on its own (a round badge for a profile picture) ---- */
await out('avatar.svg', svg(400, 400, "Richa's Bitmoji in a navy blazer, waving", `
<defs><clipPath id="avclip"><circle cx="200" cy="200" r="196"/></clipPath><linearGradient id="avbg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${C.sky}"/><stop offset=".55" stop-color="${C.pink}"/><stop offset="1" stop-color="${C.coral}"/></linearGradient></defs>
<circle cx="200" cy="200" r="196" fill="url(#avbg)"/><g clip-path="url(#avclip)"><g><g transform="translate(-16 14) scale(1.35)">${avatar('avs')}</g></g></g>
<circle cx="200" cy="200" r="196" fill="none" stroke="${C.bg1}" stroke-width="6"/>`, AVCSS));

/* ---- ABOUT: full-body avatar on a bokeh stage (like a Snap), speech bubble, summary, four true numbers ---- */
{
  const W = 1200, H = 520, PX = 30, PY = 30, PW = 280, PH = 460, k = 0.68;
  const lines = wrapN("I'm in my final year of CSE at Arya College in Jaipur. I mostly build Flutter apps, usually with FastAPI or Firebase behind them. Right now I'm interning at Tech Pro Solutions, working on a native Android app in Kotlin. Outside of code you'll find me at hackathons, college fests and dance practice.", 80);
  const tiles = [['9.8', 'CGPA', C.mint], ['4', 'internships', C.pink], ['3', 'years at Smart India Hackathon', C.gold], ['5', 'featured projects', C.sky]];
  const tx0 = 350, tW = (W - 40 - tx0 - 3 * 14) / 4, oy = 28;
  let body = card(W, H) + glow(220, 460, 160, C.sky, 0.3) + glow(1100, 60, 140, C.pink, 0.24, 'drift2');
  body += `<defs><clipPath id="stage"><rect x="${PX}" y="${PY}" width="${PW}" height="${PH}" rx="30"/></clipPath><linearGradient id="stagebg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#16224f"/><stop offset="1" stop-color="#0a1230"/></linearGradient></defs>`;
  body += `<rect x="${PX}" y="${PY}" width="${PW}" height="${PH}" rx="30" fill="url(#stagebg)"/><g clip-path="url(#stage)">`;
  const bokeh = [[90, 110, 38, C.gold], [300, 90, 30, C.pink], [70, 260, 26, C.sky], [320, 250, 44, C.coral], [120, 400, 34, C.pink], [310, 400, 28, C.gold], [210, 70, 22, C.sky], [48, 70, 20, C.coral], [350, 170, 22, C.sky]];
  bokeh.forEach(([x, y, r, col], i) => { body += `<circle class="${i % 2 ? 'drift' : 'drift2'}" cx="${PX + x}" cy="${PY + y}" r="${r}" fill="${col}" opacity=".5" filter="url(#soft)"><animate attributeName="opacity" values=".25;.6;.25" dur="${(3 + i * 0.7).toFixed(1)}s" repeatCount="indefinite"/></circle>`; });
  body += `<ellipse cx="${PX + PW / 2}" cy="${PY + PH - 20}" rx="90" ry="12" fill="#000" opacity=".35"/>`;
  body += `<g transform="translate(${PX + PW / 2 - 160 * k} ${PY + 8}) scale(${k})">${avatar('ab')}</g></g>`;
  body += `<rect x="${PX}" y="${PY}" width="${PW}" height="${PH}" rx="30" fill="none" stroke="url(#aurora)" stroke-width="3"/>`;
  body += `<defs><filter id="soft" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="7"/></filter></defs>`;
  body += `<g class="bubble"><path d="M${tx0},${56 + oy} h232 a18,18 0 0 1 18,18 v28 a18,18 0 0 1 -18,18 h-196 l-20,18 l4,-18 h-18 a18,18 0 0 1 -18,-18 v-28 a18,18 0 0 1 18,-18 z" fill="${C.sky}" fill-opacity=".2" stroke="${C.sky}" stroke-width="2"/>${txt(tx0 + 22, 98 + oy, 26, 800, C.ink, "Hi, I'm Richa!")}</g>`;
    lines.forEach((l, i) => { body += txt(tx0, 168 + oy + i * 27, 18, 500, C.ink, l, `class="rise" style="animation-delay:${(0.3 + i * 0.12).toFixed(2)}s"`); });
  const ty = 168 + oy + lines.length * 27 + 22;
  tiles.forEach(([big, small, a], i) => { const x = tx0 + i * (tW + 14); body += `<g class="pop" style="animation-delay:${(0.8 + i * 0.12).toFixed(2)}s"><rect x="${x}" y="${ty}" width="${tW}" height="88" rx="20" fill="${tint(a, 0.12)}" stroke="${tint(a, 0.65)}"/>${txt(x + 20, ty + 44, 36, 800, a, big)}${wrapN(small, 20).map((l, j) => txt(x + 20, ty + 66 + j * 15, 13, 500, C.mute, l)).join('')}</g>`; });
  const cy2 = ty + 88 + 22, cw = tw('Open to full-time SDE and mobile developer roles', 15) + 56;
  body += `<g class="pop" style="animation-delay:1.4s"><rect x="${tx0}" y="${cy2}" width="${cw}" height="34" rx="17" fill="${tint(C.mint, 0.14)}" stroke="${tint(C.mint, 0.8)}"/><circle cx="${tx0 + 20}" cy="${cy2 + 17}" r="5" fill="${C.mint}"><animate attributeName="opacity" values="1;.2;1" dur="1.6s" repeatCount="indefinite"/></circle>${txt(tx0 + 36, cy2 + 22, 15, 700, C.ink, 'Open to full-time SDE and mobile developer roles')}</g>`;
  await out('about.svg', svg(W, H, "About Richa: final-year CSE student and Flutter developer, CGPA 9.8, four internships, three Smart India Hackathons, five featured projects", body, AVCSS + DRIFT + `.bubble{animation:bub 3.4s ease-in-out infinite;transform-box:fill-box;transform-origin:left bottom}@keyframes bub{0%,100%{transform:rotate(0)}50%{transform:rotate(-1.6deg) translateY(-3px)}}`));
}
/* ---- section headings (a dark bar, so they read well on a white or a dark GitHub page) ---- */
for (const [file, label, sub, a] of [['h-projects.svg', 'Projects', '', C.coral], ['h-experience.svg', 'Experience', '', C.violet], ['h-achievements.svg', 'Achievements', '', C.gold], ['h-learning.svg', 'Right now', '', C.mint]]) {
  const W = 1200, H = 84;
  await out(file, svg(W, H, label, `${card(W, H, 26, tint(a, 0.55))}${glow(W - 120, 40, 90, a, 0.28)}<g clip-path="url(#hc)"><rect class="sweep" x="0" y="${H - 5}" width="180" height="5" fill="${a}"/></g>
<defs><clipPath id="hc"><rect width="${W}" height="${H}" rx="26"/></clipPath></defs>
<rect x="26" y="20" width="8" height="44" rx="4" fill="${a}"><animate attributeName="height" values="16;44;16" dur="3s" repeatCount="indefinite"/><animate attributeName="y" values="34;20;34" dur="3s" repeatCount="indefinite"/></rect>
${txt(54, 52, 36, 800, C.ink, label)}${txt(54 + tw(label, 36, 0.56) + 24, 51, 18, 500, a, sub)}`, `.drift{animation:drift 9s ease-in-out infinite alternate}@keyframes drift{from{transform:translate(0,0)}to{transform:translate(-40px,14px)}}.sweep{animation:sw 3.6s ease-in-out infinite}@keyframes sw{0%{transform:translateX(-190px)}100%{transform:translateX(1210px)}}`));
}

/* ---- EXPERIENCE + EDUCATION timeline ---- */
{
  const W = 1200, rowH = 128, items = [
    { a: C.mint, now: true, role: 'Software Development Intern', org: 'Tech Pro Solutions, Jaipur (onsite)', when: 'Dec 2026 to now', note: "Native Android app in Kotlin: mapping a web product's features, screens and user flows to plan the app." },
    { a: C.violet, role: 'Flutter (App Developer) Intern', org: 'Influence Nexus, a venture of WIZ4U Group (onsite)', when: 'Jul 2026 · completed', note: 'Responsive Flutter screens for a creator-economy product on Android and iOS, with FastAPI and Firebase backends.' },
    { a: C.sky, role: 'Software Developer Intern & Trainee', org: 'Corizo (remote)', when: 'Completed', note: 'Structured internship and training: software development fundamentals and project-based learning.' },
    { a: C.coral, role: 'Programming Architect Intern & Trainee', org: 'Salesforce Training Program (remote)', when: 'Completed', note: 'Salesforce platform development, Apex programming and cloud-based application architecture.' },
    { a: C.gold, edu: true, role: 'B.Tech, Computer Science & Engineering', org: 'Arya College of Engineering & IT, Jaipur', when: '2023 to 2027 (expected)', note: 'Current CGPA 9.8.' },
  ];
  const H = 24 + items.length * rowH, nx = 70, cx0 = 130, cw = W - 30 - cx0;
  let body = card(W, H) + glow(1080, 80, 150, C.violet, 0.22) + glow(120, H - 40, 140, C.mint, 0.16, 'drift2');
  body += `<defs><linearGradient id="spine" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${C.mint}"/><stop offset=".33" stop-color="${C.violet}"/><stop offset=".66" stop-color="${C.coral}"/><stop offset="1" stop-color="${C.gold}"/></linearGradient></defs><rect x="${nx - 2}" y="46" width="4" height="${H - 92}" rx="2" fill="url(#spine)" opacity=".7"/>`;
  items.forEach((it, i) => {
    const y = 14 + i * rowH, a = it.a, cy = y + rowH / 2 - 6;
    const whenW = tw(it.when, 14, 0.58) + 28;
    body += `<g class="rise" style="animation-delay:${(i * 0.18).toFixed(2)}s">`;
    body += `<circle cx="${nx}" cy="${cy}" r="${it.now ? 17 : 13}" fill="${C.bg1}" stroke="${a}" stroke-width="4"/><circle cx="${nx}" cy="${cy}" r="${it.now ? 7 : 5}" fill="${a}">${it.now ? '<animate attributeName="r" values="5;9;5" dur="1.8s" repeatCount="indefinite"/>' : ''}</circle>`;
    if (it.now) body += `<circle cx="${nx}" cy="${cy}" r="17" fill="none" stroke="${a}" stroke-opacity=".6"><animate attributeName="r" values="17;32;17" dur="2.4s" repeatCount="indefinite"/><animate attributeName="stroke-opacity" values=".6;0;.6" dur="2.4s" repeatCount="indefinite"/></circle>`;
    body += `<rect x="${cx0}" y="${y}" width="${cw}" height="${rowH - 16}" rx="22" fill="${tint(a, 0.10)}" stroke="${tint(a, 0.55)}"/><rect x="${cx0}" y="${y + 18}" width="5" height="${rowH - 52}" rx="2.5" fill="${a}"/>`;
    body += txt(cx0 + 26, y + 36, 22, 800, C.ink, it.role) + txt(cx0 + 26, y + 60, 15.5, 700, a, it.org);
    wrapN(it.note, 118).forEach((l, j) => { body += txt(cx0 + 26, y + 86 + j * 20, 15, 500, C.mute, l); });
    body += `<rect x="${cx0 + cw - whenW - 22}" y="${y + 16}" width="${whenW}" height="30" rx="15" fill="${tint(a, 0.2)}" stroke="${tint(a, 0.8)}"/>${txt(cx0 + cw - whenW / 2 - 22, y + 36, 14, 700, C.ink, it.when, 'text-anchor="middle"')}`;
    if (it.now) body += `<g><rect x="${cx0 + cw - whenW - 22 - 66}" y="${y + 16}" width="54" height="30" rx="15" fill="${a}"><animate attributeName="opacity" values="1;.55;1" dur="1.8s" repeatCount="indefinite"/></rect>${txt(cx0 + cw - whenW - 22 - 39, y + 36, 13, 800, C.bg1, 'NOW')}</g>`;
    body += `</g>`;
  });
  await out('timeline.svg', svg(W, H, 'Experience and education: Tech Pro Solutions, Influence Nexus, Corizo, Salesforce Training Program, B.Tech at Arya College', body, DRIFT));
}

/* ---- ACHIEVEMENTS: floating badge cards ---- */
{
  const W = 1200, cards = [
    { a: C.gold, big: 'SIH', t1: 'Smart India Hackathon', t2: 'Participant in 2023, 2024 and 2025' },
    { a: C.coral, big: '3rd', t1: 'Project Leader', t2: 'Scintillations Tech Fest' },
    { a: C.sky, big: '4', t1: 'Hackathon hosts', t2: 'UEM, Manipal, Shankara Global, Amity University' },
    { a: C.pink, big: '2023', t1: 'Miss Fresher', t2: 'Arya College of Engineering & IT' },
    { a: C.violet, big: 'Stage', t1: 'Inter-college dance', t2: 'Competitions and cultural events' },
  ];
  const cw = 372, ch = 150, gx0 = 30, gap = 22, H = 24 + ch * 2 + gap + 24;
  let body = card(W, H) + glow(200, 40, 140, C.gold, 0.18) + glow(1050, H - 30, 150, C.pink, 0.2, 'drift2');
  cards.forEach((c, i) => {
    const row = i < 3 ? 0 : 1, col = i < 3 ? i : i - 3, rowCount = i < 3 ? 3 : 2;
    const offset = row ? (W - (rowCount * cw + (rowCount - 1) * gap)) / 2 : gx0 + (W - 2 * gx0 - (3 * cw + 2 * gap)) / 2;
    const x = offset + col * (cw + gap), y = 24 + row * (ch + gap);
    body += `<g class="bob" style="animation-delay:${(-i * 0.9).toFixed(1)}s"><g class="pop" style="animation-delay:${(i * 0.15).toFixed(2)}s">
      <rect x="${x}" y="${y}" width="${cw}" height="${ch}" rx="26" fill="${tint(c.a, 0.12)}" stroke="${tint(c.a, 0.65)}" stroke-width="1.6"/>
      <circle cx="${x + 78}" cy="${y + ch / 2}" r="52" fill="${tint(c.a, 0.2)}" stroke="${c.a}" stroke-width="3" stroke-dasharray="6 7"><animateTransform attributeName="transform" type="rotate" from="0 ${x + 78} ${y + ch / 2}" to="360 ${x + 78} ${y + ch / 2}" dur="${18 + i * 3}s" repeatCount="indefinite"/></circle>
      ${txt(x + 78, y + ch / 2 + 11, c.big.length > 3 ? 26 : 34, 800, c.a, c.big, 'text-anchor="middle"')}
      ${txt(x + 152, y + 62, 19, 800, C.ink, c.t1)}${wrapN(c.t2, 28).map((l, j) => txt(x + 152, y + 88 + j * 20, 15, 500, C.mute, l)).join('')}
    </g></g>`;
  });
  await out('achievements.svg', svg(W, H, 'Achievements: Smart India Hackathon 2023 to 2025, 3rd position at Scintillations Tech Fest, hackathons at UEM, Manipal, Shankara Global and Amity, Miss Fresher 2023, inter-college dance', body, DRIFT + `.bob{animation:bob 5s ease-in-out infinite}@keyframes bob{0%,100%{transform:translateY(0)}50%{transform:translateY(-6px)}}`));
}

/* ---- LEARNING + GOALS: two panels ---- */
{
  const W = 1200, H = 330, pw = 570;
  const learning = ['Kotlin and native Android', 'Advanced Flutter and clean architecture', 'iOS development with Xcode', 'FastAPI and PostgreSQL', 'Salesforce and Apex', 'Java data structures and algorithms'];
  const goals = ['A full-time SDE or mobile developer role after graduation', 'Finish the Kotlin app from my internship', 'Solve DSA problems every week', 'Push my projects here more often'];
  let body = card(W, H) + glow(300, 40, 130, C.mint, 0.18) + glow(900, 300, 140, C.violet, 0.28, 'drift2');
  const panel = (x, title, a, items, kind) => {
    let s = `<rect x="${x}" y="24" width="${pw}" height="${H - 48}" rx="24" fill="${tint(a, 0.08)}" stroke="${tint(a, 0.5)}"/>${txt(x + 28, 62, 22, 800, a, title)}`;
    let y = 100;
    items.forEach((t, i) => {
      const ls = wrapN(t, 44);
      s += `<g class="rise" style="animation-delay:${(i * 0.14).toFixed(2)}s">`;
      s += kind === 'learn'
        ? `<circle cx="${x + 38}" cy="${y - 5}" r="6" fill="${a}"><animate attributeName="opacity" values="1;.25;1" dur="${(1.8 + i * 0.25).toFixed(2)}s" repeatCount="indefinite"/></circle>`
        : `<rect x="${x + 29}" y="${y - 16}" width="18" height="18" rx="5" fill="none" stroke="${a}" stroke-width="2.4"/>`;
      ls.forEach((l, j) => { s += txt(x + 62, y + j * 21, 17, 600, C.ink, l); });
      s += `</g>`; y += 36 + (ls.length - 1) * 21;
    });
    return s;
  };
  body += panel(24, 'Learning', C.mint, learning, 'learn') + panel(W - 24 - pw, 'Next up', C.pink, goals, 'goal');
  await out('learning.svg', svg(W, H, 'Learning: Kotlin, Flutter, Xcode, FastAPI, PostgreSQL, Salesforce, Java DSA. Next up: a full-time SDE or mobile developer role', body, DRIFT));
}

/* ================= ACTIVITY (live or snapshot) ================= */
async function loadDays() {
  const token = process.env.GH_TOKEN, user = process.env.GH_USERNAME || 'Richajha23';
  if (token) {
    const to = new Date(), from = new Date(to); from.setUTCFullYear(from.getUTCFullYear() - 1);
    const query = `query($login:String!,$from:DateTime!,$to:DateTime!){user(login:$login){contributionsCollection(from:$from,to:$to){contributionCalendar{weeks{contributionDays{contributionCount date}}}}}}`;
    const res = await fetch('https://api.github.com/graphql', { method: 'POST', headers: { authorization: `Bearer ${token}`, 'content-type': 'application/json', 'user-agent': `${user}-profile` }, body: JSON.stringify({ query, variables: { login: user, from: from.toISOString(), to: to.toISOString() } }) });
    const j = await res.json();
    if (!res.ok || j.errors) throw new Error('GitHub request failed: ' + JSON.stringify(j.errors || j));
    const days = {};
    for (const w of j.data.user.contributionsCollection.contributionCalendar.weeks) for (const d of w.contributionDays) if (d.contributionCount) days[d.date] = d.contributionCount;
    return { days, today: to.toISOString().slice(0, 10), live: true };
  }
  const snap = JSON.parse(await readFile(path.join(root, 'data', 'calendar.json'), 'utf8'));
  return { days: snap.days, today: snap.to, live: false };
}
{
  const { days, today, live } = await loadDays();
  const iso = (d) => d.toISOString().slice(0, 10);
  const MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const nice = (s) => { const d = new Date(s + 'T00:00:00Z'); return `${d.getUTCDate()} ${MON[d.getUTCMonth()]}`; };
  const end = new Date(today + 'T00:00:00Z');
  const lastSunday = new Date(end); lastSunday.setUTCDate(end.getUTCDate() - end.getUTCDay());
  const start = new Date(lastSunday); start.setUTCDate(lastSunday.getUTCDate() - 52 * 7);
  const all = []; for (let d = new Date(start); d <= end; d.setUTCDate(d.getUTCDate() + 1)) all.push([iso(d), days[iso(d)] || 0]);
  const total = all.reduce((s, x) => s + x[1], 0), active = all.filter((x) => x[1] > 0).length;
  // longest streak (with its dates) and the current one (today or yesterday still counts)
  let best = 0, bestFrom = '', bestTo = '', run = 0, runFrom = '';
  for (const [d, n] of all) { if (n) { if (!run) runFrom = d; run++; if (run > best) { best = run; bestFrom = runFrom; bestTo = d; } } else run = 0; }
  let cur = 0; for (let i = all.length - 1; i >= 0; i--) { if (all[i][1]) cur++; else if (i === all.length - 1) continue; else break; }
  const busiest = all.reduce((m, x) => (x[1] > m[1] ? x : m), ['', 0]);
  // contributions per week, for the chart
  const weeks = []; for (let i = 0; i < all.length; i += 7) weeks.push({ from: all[i][0], n: all.slice(i, i + 7).reduce((s, x) => s + x[1], 0) });
  const W = 1200, H = 800, T_SHOW = 11; // seconds until everything is shown
  const T_FOG = 4.5; // the smoke stays thick until about here // seconds until the graph is fully drawn
  let body = card(W, H) + `<circle class="drift" cx="1060" cy="80" r="140" fill="${C.violet}" opacity=".28" filter="url(#blur)"/><circle class="drift2" cx="160" cy="520" r="140" fill="${C.pink}" opacity=".18" filter="url(#blur)"/>`;
  body += `<defs>
  <linearGradient id="flame" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="${C.coral}"/><stop offset=".6" stop-color="${C.gold}"/><stop offset="1" stop-color="#ffe7a3"/></linearGradient>
  <linearGradient id="ringg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${C.gold}"/><stop offset=".5" stop-color="${C.coral}"/><stop offset="1" stop-color="${C.pink}"/></linearGradient>
  <linearGradient id="area" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${C.pink}" stop-opacity=".55"/><stop offset=".6" stop-color="${C.violet}" stop-opacity=".15"/><stop offset="1" stop-color="${C.violet}" stop-opacity="0"/></linearGradient>
  <clipPath id="reveal"><rect x="0" y="0" width="${W}" height="${H}"><animate attributeName="width" values="0;0;${W}" keyTimes="0;${((T_FOG + 2.5) / T_SHOW).toFixed(3)};1" dur="${T_SHOW}s" fill="freeze"/></rect></clipPath>
</defs>`;
  body += '<!--content-->';
  body += txt(40, 52, 24, 800, C.ink, 'My GitHub activity') + txt(W - 40, 50, 13, 500, C.mute, live ? 'updates every day' : `as of ${nice(today)} ${today.slice(0, 4)}`, 'text-anchor="end"');
  // three stat columns, streak ring in the middle
  const colX = [220, W / 2, W - 220], sy = 170;
  body += `<line x1="${W / 3 + 20}" x2="${W / 3 + 20}" y1="${sy - 70}" y2="${sy + 70}" stroke="${C.line}"/><line x1="${(2 * W) / 3 - 20}" x2="${(2 * W) / 3 - 20}" y1="${sy - 70}" y2="${sy + 70}" stroke="${C.line}"/>`;
  body += `<g class="pop">${txt(colX[0], sy + 4, 54, 800, C.sky, total.toLocaleString('en-US'), 'text-anchor="middle"')}${txt(colX[0], sy + 38, 17, 700, C.ink, 'contributions', 'text-anchor="middle"')}${txt(colX[0], sy + 62, 14, 500, C.mute, `${nice(all[0][0])} ${all[0][0].slice(0, 4)} to ${nice(today)} ${today.slice(0, 4)}`, 'text-anchor="middle"')}</g>`;
  const R = 66, cx = colX[1], cy = sy - 8;
  body += `<circle cx="${cx}" cy="${cy}" r="${R}" fill="${tint(C.coral, 0.08)}" stroke="${tint(C.gold, 0.18)}" stroke-width="12"/>`;
  body += `<circle cx="${cx}" cy="${cy}" r="${R}" fill="none" stroke="url(#ringg)" stroke-width="12" stroke-linecap="round" pathLength="100" stroke-dasharray="100" transform="rotate(-90 ${cx} ${cy})"><animate attributeName="stroke-dashoffset" values="100;100;0" keyTimes="0;${((T_FOG + 0.8) / (T_FOG + 3)).toFixed(3)};1" dur="${T_FOG + 3}s" fill="freeze"/></circle>`;
  body += `<circle cx="${cx}" cy="${cy}" r="${R + 16}" fill="none" stroke="${C.gold}" stroke-opacity=".35" stroke-width="1.5" stroke-dasharray="2 8"><animateTransform attributeName="transform" type="rotate" from="0 ${cx} ${cy}" to="360 ${cx} ${cy}" dur="30s" repeatCount="indefinite"/></circle>`;
  body += `<g transform="translate(${cx} ${cy - R - 4})"><circle r="17" fill="${C.bg1}"/><g class="flick"><path d="M0,-16 C9,-6 12,1 9,8 C7,14 -7,14 -9,8 C-12,0 -6,-5 -3,-11 C-2,-5 2,-3 0,-16 Z" fill="url(#flame)"/><path d="M0,-2 C4,2 5,6 3,9 C1,11 -2,11 -3,9 C-5,6 -2,3 0,-2 Z" fill="#fff3c4"/></g></g>`;
  body += txt(cx, cy + 14, 46, 800, C.gold, String(best), 'text-anchor="middle"') + txt(cx, cy + 36, 13, 700, C.ink, best === 1 ? 'DAY' : 'DAYS', 'text-anchor="middle" letter-spacing="2"');
  body += txt(cx, sy + 92, 17, 700, C.ink, 'Longest streak', 'text-anchor="middle"') + (best ? txt(cx, sy + 114, 14, 500, C.mute, `${nice(bestFrom)} to ${nice(bestTo)} ${bestTo.slice(0, 4)}`, 'text-anchor="middle"') : '');
  body += `<g class="pop" style="animation-delay:.3s">${txt(colX[2], sy + 4, 54, 800, C.pink, String(active), 'text-anchor="middle"')}${txt(colX[2], sy + 38, 17, 700, C.ink, 'active days', 'text-anchor="middle"')}${txt(colX[2], sy + 62, 14, 500, C.mute, cur ? `current streak: ${cur} ${cur === 1 ? 'day' : 'days'}` : `busiest day: ${busiest[1]} on ${nice(busiest[0])}`, 'text-anchor="middle"')}</g>`;
  // contribution calendar, laid out like GitHub's (weeks across, Sun..Sat down), in light blue -> pink -> orange
  {
    const cs = 16, cg = 4, cx0 = 92, cy0 = 352;
    const shade = (n) => (n === 0 ? 'rgba(157,180,255,.10)' : n <= 2 ? '#7fd4ff' : n <= 4 ? '#9db4ff' : n <= 7 ? '#ff7fb5' : '#ffb347');
    let lastM2 = -1;
    for (let c = 0; c < 53; c++) {
      const delay = (T_FOG + 0.3 + c * 0.085).toFixed(2);
      for (let r = 0; r < 7; r++) {
        const d = new Date(start); d.setUTCDate(start.getUTCDate() + c * 7 + r); if (d > end) continue;
        const n = days[iso(d)] || 0;
        body += `<rect class="cell${n >= 8 ? ' hot' : ''}" style="animation-delay:${delay}s" x="${cx0 + c * (cs + cg)}" y="${cy0 + r * (cs + cg)}" width="${cs}" height="${cs}" rx="4" fill="${shade(n)}"${n ? '' : ` stroke="rgba(157,180,255,.08)"`}><title>${n} contribution${n === 1 ? '' : 's'} on ${iso(d)}</title></rect>`;
      }
      const m = new Date(start.getTime() + c * 7 * 864e5).getUTCMonth();
      if (m !== lastM2 && c < 51) { body += txt(cx0 + c * (cs + cg), cy0 - 12, 14, 600, C.mute, MON[m]); lastM2 = m; }
    }
    [['Mon', 1], ['Wed', 3], ['Fri', 5]].forEach(([l, r]) => { body += txt(cx0 - 12, cy0 + r * (cs + cg) + 13, 13, 600, C.mute, l, 'text-anchor="end"'); });
    const ly = cy0 + 7 * (cs + cg) + 22, lx = W - 60 - 5 * 20 - 40;
    body += txt(lx - 10, ly + 13, 13, 500, C.mute, 'Less', 'text-anchor="end"') + [0, 1, 3, 5, 8].map((n, i) => `<rect x="${lx + i * 20}" y="${ly}" width="16" height="16" rx="4" fill="${shade(n)}"/>`).join('') + txt(lx + 5 * 20 + 6, ly + 13, 13, 500, C.mute, 'More');
    body += txt(cx0 - 52, ly + 13, 13, 500, C.mute, `${total} contributions in the last year`);
  }
  // weekly chart
  const gx = 60, gw = W - 120, gy = 600, gh = 120, max = Math.max(4, ...weeks.map((w) => w.n));
  const top = Math.ceil(max / 5) * 5, px = (i) => gx + (i * gw) / (weeks.length - 1), py = (n) => gy + gh - (n / top) * gh;
  for (let k = 0; k <= 2; k++) { const v = (top * k) / 2, y = py(v); body += `<line x1="${gx}" x2="${gx + gw}" y1="${y}" y2="${y}" stroke="${C.line}" stroke-opacity="${k ? 0.6 : 1}" ${k ? 'stroke-dasharray="3 6"' : ''}/>${k ? txt(gx - 10, y + 4, 12, 500, C.mute, String(v), 'text-anchor="end"') : ''}`; }
  // the longest streak, shaded
  const si = weeks.findIndex((w, i) => bestFrom >= w.from && (!weeks[i + 1] || bestFrom < weeks[i + 1].from));
  const ei = weeks.findIndex((w, i) => bestTo >= w.from && (!weeks[i + 1] || bestTo < weeks[i + 1].from));
  if (best > 1 && si >= 0 && ei >= 0) { const x1 = px(si) - 6, x2 = px(ei) + 6; body += `<rect x="${x1}" y="${gy - 14}" width="${x2 - x1}" height="${gh + 14}" rx="8" fill="${tint(C.gold, 0.1)}" stroke="${tint(C.gold, 0.45)}" stroke-dasharray="4 4"/>${txt((x1 + x2) / 2, gy - 22, 12, 700, C.gold, `${best}-day streak`, 'text-anchor="middle"')}`; }
  // smooth line through the weeks
  const pts = weeks.map((w, i) => [px(i), py(w.n)]);
  let d = `M${pts[0][0].toFixed(1)},${pts[0][1].toFixed(1)}`;
  for (let i = 1; i < pts.length; i++) { const [x0, y0] = pts[i - 1], [x1, y1] = pts[i], mx = (x0 + x1) / 2; d += ` C${mx.toFixed(1)},${y0.toFixed(1)} ${mx.toFixed(1)},${y1.toFixed(1)} ${x1.toFixed(1)},${y1.toFixed(1)}`; }
  body += `<g clip-path="url(#reveal)"><path d="${d} L${gx + gw},${gy + gh} L${gx},${gy + gh} Z" fill="url(#area)"/><path d="${d}" fill="none" stroke="url(#aurora)" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round"/>`;
  const peaks = weeks.map((w, i) => [w.n, i]).sort((a, b) => b[0] - a[0]).slice(0, 3).filter((p) => p[0] > 0);
  peaks.forEach(([n, i], k) => { const [x, y] = pts[i]; body += `<circle cx="${x}" cy="${y}" r="6" fill="${C.bg1}" stroke="${[C.pink, C.sky, C.gold][k]}" stroke-width="3"/><circle cx="${x}" cy="${y}" r="6" fill="none" stroke="${[C.pink, C.sky, C.gold][k]}"><animate attributeName="r" values="6;16;6" dur="2.4s" begin="${T_SHOW + 1 + k * 0.4}s" repeatCount="indefinite"/><animate attributeName="stroke-opacity" values="1;0;1" dur="2.4s" begin="${T_SHOW + 1 + k * 0.4}s" repeatCount="indefinite"/></circle>${txt(x, y - 14, 12, 800, C.ink, String(n), 'text-anchor="middle"')}`; });
  body += `</g>`;
  let lastM = -1; weeks.forEach((w, i) => { const m = new Date(w.from + 'T00:00:00Z').getUTCMonth(); if (m !== lastM && i < weeks.length - 2) { body += txt(px(i), gy + gh + 26, 13, 500, C.mute, MON[m]); lastM = m; } });
  body += txt(gx, H - 22, 13, 500, C.mute, 'contributions per week');
  const [head, content] = body.split('<!--content-->');
  const mistDefs = `<defs>
  <filter id="smoke" x="-10%" y="-30%" width="120%" height="160%">
    <feTurbulence type="fractalNoise" baseFrequency="0.006 0.018" numOctaves="4" seed="11" result="noise"><animate attributeName="seed" values="11;12;13;14;15;16" dur="6s" calcMode="discrete" repeatCount="indefinite"/></feTurbulence>
    <feColorMatrix in="noise" type="matrix" values="0 0 0 0 .88  0 0 0 0 .84  0 0 0 0 1  0 0 0 3.2 -.62" result="wisps"/>
    <feComposite in="wisps" in2="SourceGraphic" operator="in" result="shaped"/>
    <feGaussianBlur in="shaped" stdDeviation="2.5"/>
  </filter>
  <filter id="smoke2" x="-10%" y="-30%" width="120%" height="160%">
    <feTurbulence type="fractalNoise" baseFrequency="0.01 0.024" numOctaves="4" seed="29" result="noise"><animate attributeName="seed" values="29;30;31;32;33" dur="5s" calcMode="discrete" repeatCount="indefinite"/></feTurbulence>
    <feColorMatrix in="noise" type="matrix" values="0 0 0 0 .97  0 0 0 0 .93  0 0 0 0 1  0 0 0 3 -.6" result="wisps"/>
    <feComposite in="wisps" in2="SourceGraphic" operator="in" result="shaped"/>
    <feGaussianBlur in="shaped" stdDeviation="3.5"/>
  </filter>
  <radialGradient id="puff"><stop offset="0" stop-color="#fff"/><stop offset=".55" stop-color="#fff" stop-opacity=".8"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>
  <linearGradient id="haze" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#b7b9ee" stop-opacity=".9"/><stop offset=".5" stop-color="#d2c6f0" stop-opacity=".95"/><stop offset="1" stop-color="#e7c3dc" stop-opacity=".9"/></linearGradient>
</defs>`;
  const puffs = [[120, 230, 260, 150], [380, 380, 300, 170], [650, 220, 320, 160], [900, 400, 300, 170], [1120, 260, 260, 150], [520, 470, 280, 120], [240, 470, 240, 120], [820, 120, 260, 120], [200, 640, 300, 160], [560, 700, 320, 150], [920, 650, 320, 170], [1140, 560, 240, 150]]
    .map(([x, y, rx, ry], i) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="url(#puff)"><animateTransform attributeName="transform" type="translate" values="${-120 - i * 20} 0;${60 + i * 6} ${i % 2 ? -12 : 12}" dur="${T_SHOW + 2}s" fill="freeze"/></ellipse>`).join('');
  const puffs2 = [[200, 150, 340, 170], [600, 300, 380, 190], [1000, 180, 340, 170], [300, 520, 360, 180], [800, 560, 380, 190], [1100, 720, 300, 160], [450, 760, 340, 150]]
    .map(([x, y, rx, ry], i) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="url(#puff)"><animateTransform attributeName="transform" type="translate" values="${140 + i * 15} 0;${-90 - i * 8} ${i % 2 ? 14 : -14}" dur="${T_SHOW + 3}s" fill="freeze"/></ellipse>`).join('');
  const wisps = [[300, 300, 340, 90], [850, 430, 380, 100], [500, 660, 380, 100]].map(([x, y, rx, ry], i) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="url(#puff)"><animateTransform attributeName="transform" type="translate" values="0 0;${i ? -90 : 90} ${i ? 10 : -10};0 0" dur="${16 + i * 5}s" repeatCount="indefinite"/></ellipse>`).join('');
  // first the mist rolls in and covers the card, then it thins out to a faint drifting haze
  const mist = `<g clip-path="url(#cardclip)" pointer-events="none">
  <rect width="${W}" height="${H}" fill="url(#haze)" opacity="0"><animate attributeName="opacity" values="0;.92;.92;0" keyTimes="0;${(1.4 / (T_SHOW - 1)).toFixed(3)};${(T_FOG / (T_SHOW - 1)).toFixed(3)};1" dur="${T_SHOW - 1}s" fill="freeze"/></rect>
  <g filter="url(#smoke)" opacity="0"><animate attributeName="opacity" values="0;1;1;0" keyTimes="0;${(1.2 / (T_SHOW + 1)).toFixed(3)};${((T_FOG + 0.8) / (T_SHOW + 1)).toFixed(3)};1" dur="${T_SHOW + 1}s" fill="freeze"/>${puffs}</g>
  <g filter="url(#smoke2)" opacity="0"><animate attributeName="opacity" values="0;1;1;0" keyTimes="0;${(1 / (T_SHOW + 2)).toFixed(3)};${((T_FOG + 1.5) / (T_SHOW + 2)).toFixed(3)};1" dur="${T_SHOW + 2}s" fill="freeze"/>${puffs2}</g>
  <g filter="url(#smoke)" opacity="0"><animate attributeName="opacity" values="0;0;.3" keyTimes="0;.75;1" dur="${T_SHOW + 3}s" fill="freeze"/>${wisps}</g>
</g><defs><clipPath id="cardclip"><rect width="${W}" height="${H}" rx="28"/></clipPath></defs>`;
  body = head + mistDefs + `<g><animate attributeName="opacity" values="0;0;1" keyTimes="0;${(T_FOG / (T_SHOW - 2)).toFixed(3)};1" dur="${T_SHOW - 2}s" fill="freeze"/>` + content + '</g>' + mist;
  await out('activity.svg', svg(W, H, `GitHub activity: ${total} contributions in the last 12 months, longest streak ${best} days, ${active} active days`, body, DRIFT + `.cell{opacity:0;animation:cellin .6s ease-out forwards;transform-box:fill-box;transform-origin:center}@keyframes cellin{from{opacity:0;transform:scale(.3)}to{opacity:1;transform:none}}.hot{animation:cellin .6s ease-out forwards,hot 2.4s ease-in-out 11s infinite}@keyframes hot{0%,100%{filter:none}50%{filter:brightness(1.4) drop-shadow(0 0 4px #ffb347)}}.flick{transform-box:fill-box;transform-origin:center bottom;animation:flick 1.1s ease-in-out infinite alternate}@keyframes flick{from{transform:scale(1,1) rotate(-3deg)}to{transform:scale(.92,1.08) rotate(3deg)}}`));
  console.log(`activity: ${total} contributions, ${active} active days, longest streak ${best} (${bestFrom} to ${bestTo}), current ${cur}, busiest ${busiest.join(' = ')} (${live ? 'live' : 'snapshot'})`);
}

/* ================= WEBSITE (index.html, for Vercel) =================
   The same profile as README.md, as a web page: richa's README inside a dark GitHub-like page. */
{
  const readme = await readFile(path.join(root, 'README.md'), 'utf8');
  const html = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Richa Jha · Flutter and Android developer</title>
<meta name="description" content="Richa Jha: final-year CSE student at Arya College, Jaipur. Flutter, Kotlin, FastAPI and Firebase. Projects, experience, achievements and GitHub activity.">
<meta property="og:title" content="Richa Jha · Flutter and Android developer">
<meta property="og:description" content="Projects, experience, achievements and GitHub activity.">
<link rel="icon" href="assets/avatar.svg" type="image/svg+xml">
<style>
  :root { color-scheme: dark; }
  * { box-sizing: border-box; }
  body { margin: 0; background: #0d1117; color: #e6edf3; font: 16px/1.6 -apple-system, "Segoe UI", Roboto, Helvetica, Arial, sans-serif; }
  main { max-width: 980px; margin: 0 auto; padding: 32px 20px 56px; }
  img { max-width: 100%; height: auto; }
  a { color: #7fd4ff; text-decoration: none; }
  a:hover { text-decoration: underline; }
  table { width: 100%; border-collapse: collapse; }
  td { padding: 6px; vertical-align: top; }
  p { margin: 14px 0; }
  footer { text-align: center; color: #8b95a7; font-size: 14px; margin-top: 28px; }
  @media (max-width: 640px) { td { display: block; width: 100% !important; } }
</style>
</head>
<body>
<main>
${readme}
<footer>Also on GitHub: <a href="https://github.com/Richajha23">github.com/Richajha23</a></footer>
</main>
</body>
</html>
`;
  await writeFile(path.join(root, 'index.html'), html);
}
console.log('done');
