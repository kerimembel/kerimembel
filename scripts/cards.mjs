import {readFile, writeFile, mkdir} from 'node:fs/promises';

export const SHIPS = [
  {id: 'cutiecure', name: 'CutieCure', kind: 'AI nail art studio', tagline: 'Try your next nail look.', url: 'https://www.cutiecure.app', colors: {bg: '#14040D', accent: '#D96A9B', glow: '#F9C2D8', ink: '#FBF1EE'}},
  {id: 'cheffeye', name: 'CheffEye', kind: 'AI recipe assistant', tagline: 'Snap a dish. Get the recipe.', url: 'https://cheffeye.com/en/', colors: {bg: '#15060A', accent: '#E63A50', glow: '#FF7A8C', ink: '#F5EFE8'}},
  {id: 'pawnce', name: 'Pawnce', kind: 'Real-world pet collecting', tagline: 'Every cat and dog has a story.', url: 'https://pawnce.app/', colors: {bg: '#160A05', accent: '#FF7A45', glow: '#FFB98A', ink: '#F7F4F2'}},
  {id: 'viralslides', name: 'ViralSlides', kind: 'AI marketing engine', tagline: 'Paste your app link. Wake up to slideshows.', url: 'https://www.viralslides.app', colors: {bg: '#07140f', accent: '#2fae7a', glow: '#c6f36a', ink: '#f2f0e8'}},
  {id: 'dampi', name: 'Dampi', kind: 'Cozy drink tracker', tagline: 'Drink less, your way.', url: 'https://dampi.rimabel.com', colors: {bg: '#061314', accent: '#4CADA8', glow: '#a9e0db', ink: '#f1f4f0'}},
  {id: 'broadside', name: 'Broadside', kind: 'Live 1v1 pirate battles', tagline: 'Sink their ship before they sink yours.', url: 'https://broadside.rimabel.com', colors: {bg: '#070d1c', accent: '#3f78de', glow: '#F4B143', ink: '#f3ecdc'}},
];

export const MORE = [
  {id: 'galeri', name: 'Hayırlı Olsun', kind: 'Car dealer game', url: 'https://galeri.rimabel.com', colors: {bg: '#160807', accent: '#c8643a', glow: '#ED9057', ink: '#f6ece4'}},
  {id: 'colander', name: 'Colander', kind: 'SMS spam filter', url: 'https://colander.rimabel.com/en', colors: {bg: '#051310', accent: '#2f9c88', glow: '#a8d8cc', ink: '#eef3f0'}},
  {id: 'berber', name: 'Sıhhatler Olsun', kind: 'Barbershop game', url: 'https://berber.rimabel.com', colors: {bg: '#170606', accent: '#c2463b', glow: '#EC9460', ink: '#f6ece4'}},
  {id: 'caper', name: 'Caper', kind: 'Couple missions', url: 'https://caper.rimabel.com', colors: {bg: '#0a0c1e', accent: '#F24F8E', glow: '#8fe3da', ink: '#f4eef4'}},
  {id: 'dreamly', name: 'Rüya Tabiri', kind: 'Dream journal', url: 'https://dreamly.rimabel.com', colors: {bg: '#150619', accent: '#c77fb9', glow: '#FDAEC9', ink: '#f6eef4'}},
  {id: 'stampworks', name: 'Stampworks', kind: 'Stamp camera', url: 'https://stampworks.rimabel.com', colors: {bg: '#04130e', accent: '#3f8f70', glow: '#EA924D', ink: '#f3ecdc'}},
  {id: 'pocketframe', name: 'Pocketframe', kind: 'Osmo Pocket on Mac', url: 'https://pocketframe.rimabel.com', colors: {bg: '#120707', accent: '#f2462f', glow: '#ff8f74', ink: '#f4f2ee'}},
  {id: 'spy', name: 'SPY', kind: 'Party word game', url: 'https://spy.rimabel.com', colors: {bg: '#0b0b0b', accent: '#E43E33', glow: '#f08a82', ink: '#F2EEE4'}},
  {id: 'salon', name: 'CutieCure Salon', kind: 'Salon booking SaaS', url: 'https://salon.cutiecure.app', colors: {bg: '#14040C', accent: '#E8BE63', glow: '#F8DE9C', ink: '#F6EEF1'}},
  {id: 'snapwall', name: 'Snapwall', kind: 'Event photos', url: 'https://snapwall.rimabel.com', colors: {bg: '#14100a', accent: '#EB6B5D', glow: '#F4C260', ink: '#F6F1E3'}},
];

export const REACH = [
  {id: 'mail', mark: '✉', label: 'kerim@rimabel.com', url: 'mailto:kerim@rimabel.com'},
  {id: 'linkedin', mark: '↗', label: 'linkedin.com/in/kerim-embel', url: 'https://www.linkedin.com/in/kerim-embel/'},
  {id: 'x', mark: '↗', label: 'x.com/kerimmembel', url: 'https://x.com/kerimmembel'},
];

export const PROMPTS = [
  {id: 'ships', command: 'ls ~/ships'},
  {id: 'more', command: 'ls ~/ships/more'},
  {id: 'reach', command: 'cat reach'},
];

const MONO = "'JetBrains Mono','SF Mono',ui-monospace,Menlo,Consolas,monospace";
const SERIF = "'Instrument Serif','Iowan Old Style',Georgia,serif";
const esc = (s) => s.replace(/[&<>"]/g, (c) => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;'})[c]);

export function wrap(text, max) {
  const lines = [''];
  for (const word of text.split(' ')) {
    const line = lines.at(-1);
    if (line && (line + ' ' + word).length > max) lines.push(word);
    else lines[lines.length - 1] = line ? `${line} ${word}` : word;
  }
  return lines;
}

export function card(ship, icon) {
  const W = 280;
  const H = 172;
  const {bg, accent, glow, ink} = ship.colors;
  const tagline = wrap(ship.tagline, 27)
    .map((line, i) => `<text x="20" y="${102 + i * 21}" class="tag">${esc(line)}</text>`)
    .join('');
  const arrow = ship.url ? `<text x="${W - 20}" y="${H - 18}" text-anchor="end" class="go">↗</text>` : '';
  return `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(`${ship.name}: ${ship.kind}. ${ship.tagline}`)}">
  <style>
    .name{font-family:${SERIF};font-weight:400;fill:${ink}}
    .tag{font:italic 17px ${SERIF};fill:${glow}}
    .kind{font:11px ${MONO};fill:${ink};fill-opacity:.62;letter-spacing:.4px}
    .go{font:15px ${MONO};fill:${glow}}
  </style>
  <defs>
    <radialGradient id="g" cx="100%" cy="0%" r="120%">
      <stop offset="0" stop-color="${accent}" stop-opacity=".34"/>
      <stop offset=".62" stop-color="${accent}" stop-opacity="0"/>
    </radialGradient>
    <clipPath id="i"><rect x="20" y="20" width="48" height="48" rx="11"/></clipPath>
  </defs>
  <rect width="${W}" height="${H}" rx="12" fill="${bg}"/>
  <rect width="${W}" height="${H}" rx="12" fill="url(#g)"/>
  <rect x=".5" y=".5" width="${W - 1}" height="${H - 1}" rx="11.5" fill="none" stroke="${accent}" stroke-opacity=".38"/>
  <image x="20" y="20" width="48" height="48" clip-path="url(#i)" xlink:href="data:image/png;base64,${icon}"/>
  <text x="82" y="53" class="name" font-size="${Math.min(27, Math.floor(178 / (ship.name.length * 0.5)))}">${esc(ship.name)}</text>
  ${tagline}
  <text x="20" y="${H - 18}" class="kind">${esc(ship.kind.toUpperCase())}</text>
  ${arrow}
</svg>
`;
}

export function tile(ship, icon) {
  const W = 168;
  const H = 122;
  const {bg, accent, glow, ink} = ship.colors;
  return `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(`${ship.name}: ${ship.kind}`)}">
  <defs>
    <radialGradient id="g" cx="100%" cy="0%" r="120%">
      <stop offset="0" stop-color="${accent}" stop-opacity=".34"/>
      <stop offset=".62" stop-color="${accent}" stop-opacity="0"/>
    </radialGradient>
    <clipPath id="i"><rect x="14" y="14" width="40" height="40" rx="9"/></clipPath>
  </defs>
  <rect width="${W}" height="${H}" rx="10" fill="${bg}"/>
  <rect width="${W}" height="${H}" rx="10" fill="url(#g)"/>
  <rect x=".5" y=".5" width="${W - 1}" height="${H - 1}" rx="9.5" fill="none" stroke="${accent}" stroke-opacity=".38"/>
  <image x="14" y="14" width="40" height="40" clip-path="url(#i)" xlink:href="data:image/png;base64,${icon}"/>
  <text x="14" y="83" font-family="${SERIF.replaceAll('"', '')}" font-size="${Math.min(21, Math.floor(136 / (ship.name.length * 0.52)))}" fill="${ink}">${esc(ship.name)}</text>
  <text x="14" y="104" font-family="${MONO}" font-size="11" fill="${ink}" fill-opacity=".66">${esc(ship.kind)}</text>
  <text x="${W - 14}" y="30" text-anchor="end" font-family="${MONO}" font-size="13" fill="${glow}">↗</text>
</svg>
`;
}

export function chip({mark, label}) {
  const CW = 7.8;
  const W = Math.round((mark.length + 1 + label.length) * CW + 34);
  const H = 34;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(label)}">
  <style>text{font:13px ${MONO};white-space:pre}</style>
  <rect x=".5" y=".5" width="${W - 1}" height="${H - 1}" rx="8" fill="#0a0a0a" stroke="#302c25"/>
  <text x="17" y="22" textLength="${((mark.length + 1 + label.length) * CW).toFixed(1)}" lengthAdjust="spacing"><tspan fill="#eaa06b">${esc(mark)}</tspan> <tspan fill="#e7e3da">${esc(label)}</tspan></text>
</svg>
`;
}

export function prompt({command}) {
  const CW = 7.8;
  const head = 'kerim@antalya ~ ❯ ';
  const W = Math.round((head.length + command.length + 1) * CW + 34);
  const H = 34;
  const x = 17 + head.length * CW;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(command)}">
  <style>
    text{font:13px ${MONO};white-space:pre}
    .cover{fill:#0a0a0a;animation:type ${(command.length * 0.06).toFixed(2)}s steps(${command.length}) .4s both}
    .caret{fill:#eaa06b;animation:blink 1.1s steps(1) infinite}
    @keyframes type{to{transform:translateX(${(command.length * CW).toFixed(1)}px)}}
    @keyframes blink{50%{opacity:0}}
    @media (prefers-reduced-motion:reduce){.cover{display:none}.caret{animation:none}}
  </style>
  <rect x=".5" y=".5" width="${W - 1}" height="${H - 1}" rx="8" fill="#0a0a0a" stroke="#302c25"/>
  <text x="17" y="22" textLength="${((head.length + command.length) * CW).toFixed(1)}" lengthAdjust="spacing"><tspan fill="#e7e3da">kerim@antalya</tspan> <tspan fill="#a09a8d">~</tspan> <tspan fill="#eaa06b">❯</tspan> <tspan fill="#e7e3da">${esc(command)}</tspan></text>
  <rect class="cover" x="${x.toFixed(1)}" y="8" width="${(command.length * CW + 2).toFixed(1)}" height="19"/>
  <rect class="caret" x="${(x + command.length * CW + 1).toFixed(1)}" y="9" width="${CW.toFixed(1)}" height="16"/>
</svg>
`;
}

export function markdown() {
  const link = (width) => (s) => `<a href="${s.url}"><img src="assets/ships/${s.id}.svg" width="${width}" alt="${esc(`${s.name}: ${s.kind}`)}"></a>`;
  const rows = (items, size) => Array.from({length: Math.ceil(items.length / size)}, (_, i) => `<p>\n${items.slice(i * size, (i + 1) * size).join('\n')}\n</p>`).join('\n');
  const chips = REACH.map((r) => `<a href="${r.url}"><img src="assets/reach/${r.id}.svg" height="34" alt="${esc(r.label)}"></a>`);
  const head = (id, command) => `<img src="assets/prompts/${id}.svg" height="34" alt="kerim@antalya ~ ❯ ${command}">`;
  return [
    head('ships', 'ls ~/ships'),
    rows(SHIPS.map(link('32%')), 3),
    head('more', 'ls ~/ships/more'),
    rows(MORE.map(link('19%')), 5),
    head('reach', 'cat reach'),
    `<p>\n${chips.join('\n')}\n</p>`,
  ].join('\n\n') + '\n';
}

async function main() {
  const root = new URL('../', import.meta.url);
  await mkdir(new URL('assets/ships/', root), {recursive: true});
  await mkdir(new URL('assets/reach/', root), {recursive: true});
  for (const [ships, draw] of [[SHIPS, card], [MORE, tile]]) {
    for (const ship of ships) {
      const icon = (await readFile(new URL(`assets/icons/${ship.id}.png`, root))).toString('base64');
      await writeFile(new URL(`assets/ships/${ship.id}.svg`, root), draw(ship, icon));
    }
  }
  for (const r of REACH) await writeFile(new URL(`assets/reach/${r.id}.svg`, root), chip(r));
  await mkdir(new URL('assets/prompts/', root), {recursive: true});
  for (const p of PROMPTS) await writeFile(new URL(`assets/prompts/${p.id}.svg`, root), prompt(p));
  console.log(markdown());
}

if (import.meta.url === `file://${process.argv[1]}`) await main();
