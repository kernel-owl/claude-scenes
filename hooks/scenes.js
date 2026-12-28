// The scenes behind the chat. Each is one SVG document, animated with CSS alone.
// All are stylised drawings made by this code. None shows real data.
// The page colors are the two bg-assistant-message colors in register.tsx.

const COMMON = `.page { fill: #efe7d5 }
.line { fill: none; stroke: #94702c; stroke-linecap: round; stroke-linejoin: round }
.hot { fill: none; stroke: #94702c; stroke-linecap: round }
.gold { fill: #94702c }
.pale { fill: #7d5c1f }
.haze { stop-color: #94702c }
.mote { fill: #94702c; opacity: 0.22 }
@media (prefers-color-scheme: dark) {
.page { fill: #0e2a22 }
.line { stroke: #c9a45c }
.hot { stroke: #f0dca4 }
.gold { fill: #c9a45c }
.pale { fill: #f0dca4 }
.haze { stop-color: #e8cf8f }
.mote { fill: #e8cf8f }
}
.m1 { animation: rise 46s ease-in-out infinite alternate }
.m2 { animation: rise 61s ease-in-out infinite alternate-reverse }
@keyframes rise { from { transform: translate(0px, 40px) } to { transform: translate(18px, -60px) } }`

const MOTES = `<g class="m1"><circle class="mote" cx="520" cy="560" r="1.8"/><circle class="mote" cx="618" cy="250" r="1.6"/><circle class="mote" cx="1702" cy="330" r="1.8"/><circle class="mote" cx="1872" cy="210" r="1.6"/></g>
<g class="m2"><circle class="mote" cx="446" cy="420" r="1.6"/><circle class="mote" cx="610" cy="800" r="1.8"/><circle class="mote" cx="1690" cy="180" r="1.6"/><circle class="mote" cx="470" cy="180" r="1.6"/></g>`

// Pinned to the bottom right, so the drawing stays in its corner in any window.
const scene = (css, body) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1920 1080" preserveAspectRatio="xMaxYMax slice">
<style>
${COMMON}
${css}
</style>
<rect class="page" width="1920" height="1080"/>
${MOTES}
${body}
</svg>`

const STAR = 'M0 -11 Q1.3 -1.3 11 0 Q1.3 1.3 0 11 Q-1.3 1.3 -11 0 Q-1.3 -1.3 0 -11 Z'

// The ceiba logo is not under the MIT license: see LOGO.md.
// The ceiba: a kernel for its crown, a beam for its trunk, a detector line, tracks for roots, a spark.
const CROWN =
  'M123 190.3L130.3 188L137.6 185.4L144.8 182.3L152.1 178.7L159.4 174.4L166.7 169.3L174 163L181.2 155.4L188.5 146.1L195.8 135.4L203.1 124.7L208.5 118.7L214 116.4L219.5 118.7L224.9 124.7L232.2 135.4L239.5 146.1L246.8 155.4L254 163L261.3 169.3L268.6 174.4L275.9 178.7L283.2 182.3L290.4 185.4L297.7 188L305 190.3'
const LEAVES = [
  [150, 176, -34, 0], [172, 160, -26, 5], [192, 138, -20, 11], [208, 124, -8, 3],
  [222, 126, 10, 8], [238, 142, 18, 14], [258, 162, 26, 2], [280, 178, 30, 9],
]
const tree = scene(
  `.leaf { opacity: 0; animation: drift 17s ease-out infinite backwards }
.star { animation: breathe 9s ease-in-out infinite alternate }
.crown { animation: breathe 13s ease-in-out infinite alternate }
${LEAVES.map(([, , dx, delay], i) => `.l${i} { animation-name: drift${i}; animation-delay: ${delay}s }
@keyframes drift${i} { 0% { opacity: 0; transform: translate(0px, 0px) } 12% { opacity: 0.9 } 70% { opacity: 0.35 } 100% { opacity: 0; transform: translate(${dx}px, -92px) } }`).join('\n')}
@keyframes breathe { from { opacity: 0.7 } to { opacity: 1 } }`,
  `<defs><radialGradient id="glow"><stop class="haze" offset="0" stop-opacity="0.7"/><stop class="haze" offset="1" stop-opacity="0"/></radialGradient></defs>
<g transform="translate(1528 507) scale(1.2)">
<g class="crown"><path class="gold" opacity="0.14" d="${CROWN}Z"/><path class="line" stroke-width="2.6" d="${CROWN}"/></g>
<path class="line" stroke-width="2.8" d="M214 119V290.6"/>
<path class="line" stroke-width="2.6" d="M151.6 290.6H276.4"/>
<path class="line" stroke-width="1.7" opacity="0.6" d="M214 290.6V340M214 303.6L195.8 327M214 303.6L232.2 327M195.8 327L185.4 345.2M195.8 327L201 347.8M232.2 327L242.6 345.2M232.2 327L227 347.8"/>
${LEAVES.map(([x, y], i) => `<circle class="pale leaf l${i}" cx="${x}" cy="${y}" r="${i % 2 ? 1.3 : 1.8}"/>`).join('')}
<g class="star"><circle cx="214" cy="114.4" r="17" fill="url(#glow)"/><path class="pale" transform="translate(214 114.4)" d="${STAR}"/></g>
</g>`,
)

// A pencil beam lands and its scatter spreads out as it fades.
const pool = (x, y, side) =>
  `<g transform="translate(${x} ${y})">
<path class="line" stroke-width="1" opacity="0.16" d="M0 -${y}V0"/>
<path class="hot beam ${side}" stroke-width="2.4" pathLength="100" d="M0 -${y}V0"/>
<ellipse class="glow ${side}" rx="112" ry="40" fill="url(#pool)"/>
<ellipse class="line ring r1 ${side}" rx="118" ry="42" stroke-width="1.6"/>
<ellipse class="line ring r2 ${side}" rx="118" ry="42" stroke-width="1.3"/>
<ellipse class="line ring r3 ${side}" rx="118" ry="42" stroke-width="1"/>
<circle class="pale" r="3" opacity="0.8"/>
</g>`
const ripples = scene(
  `.beam { opacity: 0.85; stroke-dasharray: 9 300; stroke-dashoffset: 12 }
.glow { opacity: 0.3 }
.ring { opacity: 0.25 }
.r1 { transform: scale(0.35) }
.r2 { transform: scale(0.65) }
.left.beam { animation: land 15s ease-in infinite backwards }
.left.glow { animation: glow 15s ease-out 2.2s infinite backwards }
.left.r1 { animation: ring 15s ease-out 2.2s infinite backwards }
.left.r2 { animation: ring 15s ease-out 3.6s infinite backwards }
.left.r3 { animation: ring 15s ease-out 5s infinite backwards }
.right.beam { animation: land 19s ease-in 6s infinite backwards }
.right.glow { animation: glow 19s ease-out 8.8s infinite backwards }
.right.r1 { animation: ring 19s ease-out 8.8s infinite backwards }
.right.r2 { animation: ring 19s ease-out 10.2s infinite backwards }
.right.r3 { animation: ring 19s ease-out 11.6s infinite backwards }
@keyframes land { 0% { stroke-dashoffset: 12 } 15% { stroke-dashoffset: -101 } 100% { stroke-dashoffset: -101 } }
@keyframes glow { 0% { opacity: 0.12 } 8% { opacity: 0.6 } 70% { opacity: 0.12 } 100% { opacity: 0.12 } }
@keyframes ring { 0% { opacity: 0; transform: scale(0.04) } 6% { opacity: 0.75 } 55% { opacity: 0; transform: scale(1) } 100% { opacity: 0; transform: scale(1) } }`,
  `<defs><radialGradient id="pool"><stop class="haze" offset="0" stop-opacity="0.75"/><stop class="haze" offset="0.3" stop-opacity="0.22"/><stop class="haze" offset="1" stop-opacity="0"/></radialGradient></defs>
${pool(541, 690, 'left')}
${pool(1787, 520, 'right')}`,
)

// A source and a flat detector circle a simple head outline.
const orbit = scene(
  `.turn { transform: rotate(35deg); animation: turn 60s linear infinite }
@keyframes turn { from { transform: rotate(0deg) } to { transform: rotate(360deg) } }`,
  `<g transform="translate(1787 720)">
<circle class="line" r="112" stroke-width="1" stroke-dasharray="2 9" opacity="0.5"/>
<path class="line" stroke-width="2" opacity="0.8" d="M0 -56C5 -56 7 -50 14 -47C36 -38 43 -14 42 8C41 36 24 54 0 54C-24 54 -41 36 -42 8C-43 -14 -36 -38 -14 -47C-7 -50 -5 -56 0 -56Z"/>
<path class="line" stroke-width="1.2" opacity="0.4" d="M0 -36C22 -34 33 -14 32 8C31 30 18 44 0 44C-18 44 -31 30 -32 8C-33 -14 -22 -34 0 -36ZM0 -30V38"/>
<g class="turn">
<path class="gold" opacity="0.13" d="M0 -112L50 100H-50Z"/>
<path class="line" stroke-width="1" opacity="0.5" d="M0 -112L50 100M0 -112L-50 100"/>
<circle class="gold" cy="-112" r="11" opacity="0.2"/>
<circle class="pale" cy="-112" r="5"/>
<rect class="gold" x="-54" y="100" width="108" height="6" rx="2"/>
</g>
</g>`,
)

// Sine bands, as a point in the object draws when projections are stacked by angle.
const PERIOD = 720
const band = (x, amp, phase, width, opacity) => {
  const points = []
  for (let y = 0; y <= 1080 + PERIOD; y += 24) {
    points.push(`${(x + amp * Math.sin((2 * Math.PI * y) / PERIOD + phase)).toFixed(1)} ${y}`)
  }

  return `<path class="line" stroke-width="${width}" opacity="${opacity}" d="M${points.join('L')}"/>`
}
const BANDS = [
  [104, 0.4, 2, 0.5], [88, 1.9, 9, 0.12], [72, 3.1, 1.4, 0.4], [60, 5.2, 14, 0.1],
  [44, 0.9, 1.4, 0.45], [30, 2.6, 6, 0.16], [14, 4.2, 1.2, 0.4],
]
const sinogram = scene(
  `.slow { animation: slide 80s linear infinite }
.slower { animation: slide 110s linear infinite }
@keyframes slide { from { transform: translateY(-${PERIOD}px) } to { transform: translateY(0px) } }`,
  `<g class="slow">${BANDS.map(([a, p, w, o]) => band(541, a, p, w, o)).join('')}</g>
<g class="slower">${BANDS.map(([a, p, w, o]) => band(1787, a, p + 1.3, w, o)).join('')}</g>`,
)

// A slice hidden by haze clears, then clouds over again.
const INSERTS = [[62, 0, 0.75], [31, 54, 0.12], [-31, 54, 0.5], [-62, 0, 0.2], [-31, -54, 0.9], [31, -54, 0.35]]
const clean = scene(
  `.sharp { opacity: 0.85; animation: clear 15s ease-in-out infinite alternate }
.veil { opacity: 0.2; animation: lift 15s ease-in-out infinite alternate }
@keyframes clear { 0% { opacity: 0.12 } 15% { opacity: 0.12 } 80% { opacity: 1 } 100% { opacity: 1 } }
@keyframes lift { 0% { opacity: 1 } 15% { opacity: 1 } 80% { opacity: 0 } 100% { opacity: 0 } }`,
  `<defs><radialGradient id="veil"><stop class="haze" offset="0" stop-opacity="0.55"/><stop class="haze" offset="0.6" stop-opacity="0.3"/><stop class="haze" offset="1" stop-opacity="0"/></radialGradient></defs>
<g transform="translate(1787 740)">
<circle class="gold" r="104" opacity="0.1"/>
<g class="sharp"><circle class="line" r="104" stroke-width="2"/>
${INSERTS.map(([x, y, o]) => `<circle class="gold" cx="${x}" cy="${y}" r="17" opacity="${o}"/><circle class="line" cx="${x}" cy="${y}" r="17" stroke-width="1"/>`).join('')}
<circle class="line" r="20" stroke-width="1.4"/><path class="line" stroke-width="1" d="M-8 0H8M0 -8V8"/></g>
<circle class="veil" r="132" fill="url(#veil)"/>
</g>`,
)

// The animals, in the line style of the ceiba. Each stands in a box of 240 by 280.
const GLOW = `<defs><radialGradient id="glow"><stop class="haze" offset="0" stop-opacity="0.7"/><stop class="haze" offset="1" stop-opacity="0"/></radialGradient></defs>`
const MASCOT = `.shine { animation: shine 5s ease-in-out infinite alternate }
.hover { animation: hover 4.5s ease-in-out infinite alternate }
@keyframes shine { from { opacity: 0.6 } to { opacity: 1 } }
@keyframes hover { from { transform: translateY(3px) } to { transform: translateY(-4px) } }`
const corner = body => `${GLOW}\n<g transform="translate(1667 640)">\n${body}\n</g>`
const mirrored = half => `${half}<g transform="translate(240 0) scale(-1 1)">${half}</g>`
const spark = (x, y, size) =>
  `<g class="shine"><circle cx="${x}" cy="${y}" r="${18 * size}" fill="url(#glow)"/><path class="pale" transform="translate(${x} ${y}) scale(${size})" d="${STAR}"/></g>`

// Feathers for the two textured birds. They are built once, as this module loads.
const n1 = value => String(Math.round(value * 10) / 10)
let seed = 7
const random = () => {
  seed = (seed * 16807) % 2147483647

  return seed / 2147483647
}
const jitter = size => (random() - 0.5) * 2 * size
const gradient = (id, stops, axis = 'x1="0" y1="0" x2="1" y2="0"') =>
  `<linearGradient id="${id}" ${axis}>${stops.map(([at, color, alpha = 1]) => `<stop offset="${at}" stop-color="${color}" stop-opacity="${alpha}"/>`).join('')}</linearGradient>`
const ball = (id, stops, at = '') =>
  `<radialGradient id="${id}" ${at}>${stops.map(([where, color, alpha = 1]) => `<stop offset="${where}" stop-color="${color}" stop-opacity="${alpha}"/>`).join('')}</radialGradient>`

// One long feather along +x from its root: vane, shaft and barbs.
const plume = ({ x, y, turn, length, width, bend = 0, fill, barbs = 12 }) => {
  const shaft = at => [length * at, bend * at * at]
  let hairs = ''
  for (let i = 1; i <= barbs; i += 1) {
    const at = 0.04 + (0.84 * i) / barbs
    const [px, py] = shaft(at)
    const reach = width * 1.9 * at * (1 - at)
    const lean = length * 0.06
    hairs += `M${n1(px)} ${n1(py)}l${n1(lean)} ${n1(-reach)}M${n1(px)} ${n1(py)}l${n1(lean)} ${n1(reach)}`
  }

  return `<g transform="translate(${n1(x)} ${n1(y)}) rotate(${n1(turn)})"><path class="vane" fill="url(#${fill})" d="M0 0C${n1(length * 0.2)} ${n1(-width)} ${n1(length * 0.74)} ${n1(bend * 0.5 - width)} ${n1(length)} ${n1(bend)}C${n1(length * 0.78)} ${n1(bend * 0.62 + width)} ${n1(length * 0.26)} ${n1(width)} 0 0Z"/><path class="barb" d="${hairs}"/><path class="shaft" d="M0 0Q${n1(length * 0.5)} 0 ${n1(length * 0.97)} ${n1(bend * 0.95)}"/></g>`
}

// One small body feather, pointing along +x.
const scale = (x, y, turn, size, kind, mark = '') =>
  `<g transform="translate(${n1(x)} ${n1(y)}) rotate(${n1(turn)}) scale(${(size / 10).toFixed(2)})"><path class="vane" fill="url(#${kind})" d="M-3 0C-1-6 8-6 11 0C8 6-1 6-3 0Z"/>${mark}</g>`
const FEATHER_CSS = `.vane { stroke: #1d160b; stroke-width: 0.5; stroke-opacity: 0.45 }
.barb { fill: none; stroke: #fff3d0; stroke-width: 0.4; opacity: 0.26 }
.shaft { fill: none; stroke: #f3dda6; stroke-width: 0.9; opacity: 0.85 }
.scatter { fill: #fff0c4 }
.mark { fill: none; stroke: #5b3d1a; stroke-width: 1.2; stroke-linecap: round; opacity: 0.65 }`

const spine = at => {
  const back = 1 - at
  const bezier = (a, b, c, e) => back ** 3 * a + 3 * back * back * at * b + 3 * back * at * at * c + at ** 3 * e

  return [bezier(86, 108, 128, 141), bezier(80, 92, 136, 197)]
}
const girth = at => (at < 0.4 ? 22 + 22 * at : 30.8 * (1 - ((at - 0.4) / 0.62) ** 2) ** 0.6)
const birdBody = () => {
  let out = ''
  for (let row = 25; row >= -3; row -= 1) {
    const at = row / 25.5
    const [x, y] = spine(at)
    const [x2, y2] = spine(at + 0.02)
    const turn = (Math.atan2(y2 - y, x2 - x) * 180) / Math.PI
    const rad = (turn * Math.PI) / 180
    const count = Math.max(3, Math.round(girth(at) / 3.1))
    for (let i = 0; i < count; i += 1) {
      // side runs from -1, the back, to 1, the throat and belly
      const side = -1 + (2 * (i + (row % 2 ? 0.75 : 0.25))) / count
      const reach = girth(at) * Math.min(1.02, side)
      const px = x - Math.sin(rad) * reach
      const py = y + Math.cos(rad) * reach
      const throat = at > 0.06 && at < 0.4 && side > 0.15
      const kind = throat ? (random() < 0.45 ? 'ruby' : 'ember') : side > 0.3 ? 'cream' : side > -0.25 ? 'moss' : random() < 0.4 ? 'jade' : 'leaf'
      out += scale(px, py, turn + jitter(7) + side * 9, 8.4 - 1.2 * Math.abs(side) - (at < 0.12 ? 1.8 : 0), kind)
    }
  }

  return out
}
const PRIMARIES = Array.from({ length: 10 }, (_, i) => ({
  x: 122 + i * 0.7, y: 110 + i * 0.5, turn: -84 + i * 10, length: 106 - Math.abs(i - 3.4) * 4.4, width: 13, bend: 9, fill: 'wing', barbs: 16,
}))
// The scatter on each wing feather's track, over the vanes so none is hidden.
const scatterDot = ({ x, y, turn, length, bend }, i) => {
  const at = 0.6 + 0.07 * Math.sin(i * 2.1)

  return `<circle class="scatter" transform="translate(${n1(x)} ${n1(y)}) rotate(${n1(turn)})" cx="${n1(length * at)}" cy="${n1(bend * at * at)}" r="1.7"/>`
}
const BIRD = 'M70 86C69 68 88 56 105 67C128 82 154 112 156 142C157 166 149 182 141 199C120 186 101 164 92 136C80 124 71 106 70 86Z'
const hummingbird = scene(
  `${MASCOT}
${FEATHER_CSS}
.wing { transform-origin: 122px 112px; animation: beat 2.2s ease-in-out infinite alternate }
.far { transform-origin: 110px 102px; animation: beat 2.2s ease-in-out infinite alternate-reverse }
@keyframes beat { from { transform: rotate(-8deg) } to { transform: rotate(9deg) } }`,
  corner(`<defs>${gradient('wing', [[0, '#16372b'], [0.35, '#2f6a50', 0.96], [0.72, '#8f8a4a', 0.88], [1, '#e8cf8f', 0.72]])}
${gradient('tail', [[0, '#123528'], [0.6, '#1f5a45'], [0.84, '#1a3a2d'], [1, '#f0dfb4']])}
${gradient('leaf', [[0, '#0f3a2c'], [0.6, '#2b8060'], [1, '#8fd6a4']])}${gradient('jade', [[0, '#12463a'], [0.6, '#3a9c86'], [1, '#c5e8a8']])}
${gradient('moss', [[0, '#2c4a2c'], [0.6, '#7d8f4a'], [1, '#d9cf88']])}${gradient('cream', [[0, '#a38a5c'], [0.55, '#e6d4a6'], [1, '#fff7de']])}
${gradient('ruby', [[0, '#5d1420'], [0.55, '#c2402f'], [1, '#ffb05c']])}${gradient('ember', [[0, '#7c2a12'], [0.55, '#e08a2c'], [1, '#ffe08a']])}
${gradient('bill', [[0, '#8c7442'], [0.45, '#2a2114'], [1, '#100c07']], 'x1="0" y1="0" x2="0" y2="1"')}
${ball('light', [[0, '#fffbe6', 0.26], [0.5, '#fffbe6', 0.05], [1, '#fffbe6', 0]], 'cx="0.5" cy="0.24" r="0.5"')}${gradient('shade', [[0, '#06140f', 0.55], [0.35, '#06140f', 0.08], [0.75, '#06140f', 0], [1, '#06140f', 0.4]], 'x1="0.1" y1="0.75" x2="0.85" y2="0.35"')}
<clipPath id="bird"><path d="${BIRD}"/></clipPath></defs>
<g class="hover">
<g class="far" opacity="0.5">${[0, 1, 2, 3, 4, 5].map(i => plume({ x: 108 - i, y: 100, turn: -90 - i * 9, length: 92 - i * 6, width: 12, bend: -7, fill: 'wing', barbs: 10 })).join('')}</g>
${[112, 101, 90, 79, 68, 57].map((turn, i) => plume({ x: 140, y: 186, turn: turn - 14, length: 66 - Math.abs(i - 2.5) * 3, width: 9, bend: -4, fill: 'tail', barbs: 10 })).join('')}
<path fill="url(#bill)" d="M76 79C54 75 32 70 10 65C32 74 54 82 75 88Z"/><path fill="none" stroke="#d9bf86" stroke-width="0.6" opacity="0.7" d="M74 81C54 77 34 72 14 66.500"/>
<g clip-path="url(#bird)"><path fill="#2a5a42" d="${BIRD}"/>${birdBody()}<path fill="url(#shade)" d="${BIRD}"/><path fill="url(#light)" d="${BIRD}"/></g>
<ellipse cx="88" cy="82" rx="6.600" ry="6.200" fill="#0b2219"/><circle cx="88" cy="82" r="4.700" fill="#060504"/><path fill="none" stroke="#7a5a2a" stroke-width="0.8" d="M84 84.500Q88 88.500 92 84.500"/><circle cx="86.400" cy="80.200" r="1.500" fill="#ffffff"/><circle cx="90" cy="84" r="0.700" fill="#ffffff" opacity="0.6"/>
<path fill="#fff7de" opacity="0.85" d="M95 79Q99 80 100 84Q96 84 94.500 82Z"/>
<g class="wing">${PRIMARIES.slice().reverse().map(plume).join('')}${PRIMARIES.map(scatterDot).join('')}
${Array.from({ length: 9 }, (_, i) => plume({ x: 120, y: 110, turn: -82 + i * 11, length: 46, width: 9.5, bend: 4, fill: 'leaf', barbs: 7 })).join('')}
${Array.from({ length: 8 }, (_, i) => scale(120 + 13 * Math.cos(((-78 + i * 12) * Math.PI) / 180), 110 + 13 * Math.sin(((-78 + i * 12) * Math.PI) / 180), -78 + i * 12, 11, i % 2 ? 'jade' : 'leaf')).join('')}
${Array.from({ length: 6 }, (_, i) => scale(119 + 3 * Math.cos(((-70 + i * 16) * Math.PI) / 180), 110 + 3 * Math.sin(((-70 + i * 16) * Math.PI) / 180), -70 + i * 16, 10, i % 2 ? 'leaf' : 'jade')).join('')}</g>
</g>
${spark(5, 63, 0.8)}`),
)
// A spot is a kernel seen from above: a bright center and the ring around it.
const spot = (x, y, r, opacity = 0.85) =>
  `<g opacity="${opacity}"><circle class="line" cx="${x}" cy="${y}" r="${r}" stroke-width="1.5" stroke-dasharray="${(r * 1.6).toFixed(1)} ${(r * 0.49).toFixed(1)}"/><circle class="gold" cx="${x}" cy="${y}" r="${(r * 0.3).toFixed(1)}"/></g>`
const HEAD = 'M120 34C106 33 94 37 85 44C80 28 60 26 56 40C53 52 60 62 67 68C61 82 63 98 73 109C80 124 98 134 120 134'
const BODY = 'M82 122C62 148 48 190 48 226C48 250 58 264 76 264H110'
const jaguar = scene(
  `${MASCOT}
.tail { transform-origin: 186px 254px; animation: tail 7s ease-in-out infinite alternate }
.lids { transform-origin: 120px 84px; animation: lids 9s linear infinite }
@keyframes tail { from { transform: rotate(-5deg) } to { transform: rotate(7deg) } }
@keyframes lids { 0% { transform: scaleY(0.87) } 92% { transform: scaleY(0.87) } 95% { transform: scaleY(0.12) } 98% { transform: scaleY(0.87) } 100% { transform: scaleY(0.87) } }`,
  corner(`<path class="line tail" stroke-width="2.2" d="M184 256C216 260 234 234 222 210C214 194 196 200 202 214"/>
${mirrored(`<path class="gold" opacity="0.1" d="${BODY}V134Z"/><path class="gold" opacity="0.14" d="${HEAD}Z"/>
<path class="line" stroke-width="2.2" d="${BODY}M110 264C112 236 110 206 102 178"/>
<path class="line" stroke-width="1.4" opacity="0.7" d="M78 264C76 254 82 248 90 248M88 264V257M99 264V257M120 168V196"/>
<path class="line" stroke-width="2.2" d="${HEAD}"/>
<path class="line" stroke-width="1.3" opacity="0.7" d="M66 56C61 46 66 38 75 44"/>
<path class="line" stroke-width="1.5" d="M120 108V114Q112 123 101 117"/>
<path class="line" stroke-width="1" opacity="0.55" d="M92 110L62 106M92 115L64 120"/>
${spot(72, 186, 9)}${spot(64, 216, 9.5)}${spot(84, 212, 7.5)}${spot(74, 242, 8)}${spot(88, 156, 7.5)}${spot(101, 52, 4.5, 0.7)}${spot(82, 64, 3.8, 0.6)}`)}
<path class="gold" opacity="0.1" d="M110 134H130V254H110Z"/>${spot(120, 146, 6.5)}${spot(120, 62, 5, 0.8)}
<path class="gold" d="M109 99Q120 95 131 99Q127 108 120 109Q113 108 109 99Z"/>
<g class="lids">${mirrored(`<path class="pale" d="M79 82Q90 73 105 88Q90 93 79 82Z"/><path class="page" d="M92 78.500Q95.500 84 92 90Q88.500 84 92 78.500Z"/>`)}</g>`),
)

// A barn owl flying in, wings raised. Its wing feathers are photon tracks with their
// scatter, detector elements edge its heart-shaped face, and it glides over the detector.
const ARM = [[104, 152], [82, 120], [63, 82]]
const onArm = at => {
  const [from, to, part] = at < 0.5 ? [ARM[0], ARM[1], at * 2] : [ARM[1], ARM[2], at * 2 - 1]

  return [from[0] + (to[0] - from[0]) * part, from[1] + (to[1] - from[1]) * part]
}
const FLIGHT = Array.from({ length: 10 }, (_, i) => ({
  x: 62 + i * 0.5, y: 85 - i * 0.6, turn: 163 + i * 9.8, length: 68 + i * 3.1 - (i > 7 ? (i - 7) * 4 : 0), width: 9.5, bend: -6, fill: 'flight', barbs: 13,
}))
const owlHand = FLIGHT.map(plume).join('') + FLIGHT.map(scatterDot).join('') +
  Array.from({ length: 9 }, (_, i) => plume({ x: 63, y: 84, turn: 160 + i * 11, length: 35, width: 7.5, bend: -2, fill: 'snow', barbs: 5 })).join('')
const owlArm = Array.from({ length: 9 }, (_, i) => {
  const at = 0.04 + i * 0.115
  const [x, y] = onArm(at)

  return plume({ x, y, turn: 104 + 56 * at, length: 48 + 18 * at, width: 9.5, bend: -4, fill: 'flight', barbs: 9 })
}).join('') +
  [3, 2, 1, 0].map(row => Array.from({ length: 10 }, (_, i) => {
    const at = Math.min(1, (i + (row % 2) / 2) / 9.2)
    const [x, y] = onArm(at)
    const turn = 112 + 58 * at
    const reach = row * 7.5 - 4

    return scale(x + reach * Math.cos((turn * Math.PI) / 180), y + reach * Math.sin((turn * Math.PI) / 180), turn + jitter(6), row === 0 ? 10 : 13, row === 0 ? 'amber' : row === 1 && i % 2 ? 'honey' : 'snow')
  }).join('')).join('')
const owlWing = `<g class="wing"><g class="hand">${owlHand}</g>${owlArm}</g>`
const BREAST = 'M120 140C98 140 88 158 92 176C96 196 108 212 120 218C132 212 144 196 148 176C152 158 142 140 120 140Z'
const breast = () => {
  let out = ''
  for (let row = 8; row >= 0; row -= 1) {
    const y = 138 + row * 8.6
    const half = row < 4 ? 27 : 27 - (row - 3) * 4
    const count = Math.max(3, Math.round(half / 4))
    for (let i = 0; i <= count; i += 1) {
      const x = -half + (2 * half * (i + (row % 2 ? 0.25 : -0.25))) / count
      const mark = (i * 2 + row) % 5 === 0 ? '<circle cx="7" cy="0" r="1" fill="#a8742f"/><path class="mark" stroke-width="0.600" d="M3-4C5-2 7-1.500 9.500 0C7 1.500 5 2 3 4"/>' : ''
      out += scale(120 + x, y, 90 - x * 0.5 + jitter(5), 13, Math.abs(x) > 20 ? 'honey' : 'snow', mark)
    }
  }

  return out
}
const HEART = 'M120 107C114 93 90 93 88 116C87 137 106 151 120 161C134 151 153 137 152 116C150 93 126 93 120 107Z'
const heartEdge = at => {
  const bezier = (a, b, c, e, p) => (1 - p) ** 3 * a + 3 * (1 - p) ** 2 * p * b + 3 * (1 - p) * p * p * c + p ** 3 * e

  return at < 0.5
    ? [bezier(120, 114, 90, 88, at * 2), bezier(107, 93, 93, 116, at * 2)]
    : [bezier(88, 87, 106, 120, at * 2 - 1), bezier(116, 137, 151, 161, at * 2 - 1)]
}
const crownFeathers = () => {
  let out = ''
  for (let ring = 4; ring >= 0; ring -= 1) {
    const count = 20 + ring * 4
    for (let i = 0; i < count; i += 1) {
      const turn = (2 * Math.PI * (i + (ring % 2) / 2)) / count
      const reach = 0.62 + ring * 0.085
      const fleck = ring > 0 && i % 3 === 0 ? '<circle cx="7.500" cy="0" r="1.100" fill="#fffaf0"/>' : ''
      out += scale(120 + 39 * reach * Math.cos(turn), 122 + 36 * reach * Math.sin(turn), (turn * 180) / Math.PI + jitter(6), 9, Math.sin(turn) < -0.55 && (i + ring) % 3 === 0 ? 'ash' : 'amber', fleck)
    }
  }

  return out
}
const ruffHalf = Array.from({ length: 19 }, (_, i) => {
  const at = 0.05 + (i * 0.93) / 18
  const [x, y] = heartEdge(at)
  const [x2, y2] = heartEdge(at + 0.01)

  return scale(x, y, (Math.atan2(y2 - y, x2 - x) * 180) / Math.PI + 90 + 12, 6.5, i % 2 ? 'ember' : 'amber')
}).join('')
const faceRays = (() => {
  let out = ''
  for (const ex of [106, 134]) {
    for (let i = 0; i < 64; i += 1) {
      const angle = (i * Math.PI) / 32 + jitter(0.03)
      out += `M${n1(ex + 11 * Math.cos(angle))} ${n1(122 + 11 * Math.sin(angle))}L${n1(ex + (21 + jitter(3)) * Math.cos(angle))} ${n1(122 + (24 + jitter(3)) * Math.sin(angle))}`
    }
  }

  return out
})()
const owlEye = (x, tilt) => `<g transform="translate(${x} 122) rotate(${tilt})"><ellipse rx="12" ry="11" fill="url(#socket)"/><ellipse rx="8" ry="8.600" fill="#1c0f08"/><circle r="7" fill="url(#iris)"/><g transform="rotate(${-tilt})"><circle cx="-2.400" cy="-3" r="2.300" fill="#ffffff"/><circle cx="2.600" cy="2.600" r="1" fill="#ffffff" opacity="0.8"/></g><ellipse class="lid" rx="8.600" ry="9.200" fill="#f1dfba"/></g>`
const leg = `${plume({ x: 111, y: 200, turn: 98, length: 36, width: 8, fill: 'snow', barbs: 6 })}${[-5, 5, 0].map(dx => `<path fill="none" stroke="#c99a6a" stroke-width="2.600" stroke-linecap="round" d="M106 232Q${n1(106 + dx * 0.8)} 236 ${n1(106 + dx)} 241"/><path fill="none" stroke="#1c120a" stroke-width="1.500" stroke-linecap="round" d="M${n1(106 + dx)} 241.500Q${n1(107 + dx)} 244 ${n1(108.5 + dx)} 245"/>`).join('')}`
const barn = scene(
  `${MASCOT}
${FEATHER_CSS}
.scatter { fill: #b8741c }
.mark { stroke: #9a6a30; stroke-width: 0.7 }
.glide { animation: glide 5s ease-in-out infinite alternate }
.wing { transform-origin: 104px 152px; animation: flap 5s ease-in-out infinite alternate }
.hand { transform-origin: 63px 84px; animation: hand 5s ease-in-out 0.5s infinite alternate }
.lid { transform-origin: 0px -9px; transform: scaleY(0); animation: lid 9s linear infinite }
@keyframes glide { from { transform: translateY(-5px) } to { transform: translateY(6px) } }
@keyframes flap { from { transform: rotate(-9deg) } to { transform: rotate(5deg) } }
@keyframes hand { from { transform: rotate(-5deg) } to { transform: rotate(5deg) } }
@keyframes lid { 0% { transform: scaleY(0) } 93% { transform: scaleY(0) } 95.5% { transform: scaleY(0.87) } 96.5% { transform: scaleY(0.87) } 99% { transform: scaleY(0) } 100% { transform: scaleY(0) } }`,
  corner(`<defs>${gradient('flight', [[0, '#fffaf0'], [0.3, '#f6e8c8'], [0.36, '#d9b980'], [0.42, '#f6e8c8'], [0.56, '#f0dcb0'], [0.62, '#c99f5e'], [0.68, '#eed9ab'], [0.82, '#e6c88c'], [0.88, '#a87a3c'], [1, '#dcb877']])}
${gradient('snow', [[0, '#d9c49a'], [0.5, '#f8eed8'], [1, '#ffffff']])}${gradient('honey', [[0, '#b98b4a'], [0.55, '#ecd09a'], [1, '#fff3d6']])}${gradient('amber', [[0, '#8a5a22'], [0.55, '#cf9a4a'], [1, '#f0cd88']])}${gradient('ember', [[0, '#6b3f16'], [1, '#b87a34']])}${gradient('ash', [[0, '#5e564c'], [0.6, '#9a8f7e'], [1, '#d3c9b4']])}
${ball('face', [[0, '#ffffff'], [0.7, '#fff8ea'], [1, '#ecd6ab']], 'cx="0.5" cy="0.42" r="0.62"')}${ball('socket', [[0, '#8a5a2c', 0.85], [0.7, '#c79a62', 0.45], [1, '#e8cfa0', 0]])}${ball('iris', [[0, '#050302'], [0.62, '#120a05'], [1, '#5a3618']])}
${gradient('beak', [[0, '#f7e6cf'], [0.6, '#e0b894'], [1, '#a87a5a']], 'x1="0" y1="0" x2="0" y2="1"')}${gradient('bar', [[0, '#f0dca4'], [0.3, '#c9a45c'], [1, '#4a3317']], 'x1="0" y1="0" x2="0" y2="1"')}
${ball('under', [[0, '#3a220c', 0.42], [0.6, '#3a220c', 0.2], [1, '#3a220c', 0]])}
<clipPath id="heart"><path d="${HEART}"/></clipPath></defs>
<g transform="translate(19 30) scale(0.84)"><ellipse class="shine" cx="120" cy="272" rx="70" ry="13" fill="url(#glow)"/><rect x="48" y="270" width="144" height="4" rx="2" fill="url(#bar)"/>
<g class="glide">
${[118, 62, 109, 71, 100, 80, 90].map(turn => plume({ x: 120 + (90 - turn) * 0.15, y: 196, turn, length: 52, width: 8.5, fill: 'flight', barbs: 8 })).join('')}
${mirrored(owlWing)}${mirrored(leg)}
<path fill="#e6cf9f" d="${BREAST}"/>${breast()}<ellipse cx="120" cy="156" rx="34" ry="17" fill="url(#under)"/>
<ellipse cx="120" cy="122" rx="36" ry="34" fill="#b88040"/>${crownFeathers()}${mirrored(ruffHalf)}
<path fill="url(#face)" d="${HEART}"/><g clip-path="url(#heart)"><path fill="none" stroke="#c9a268" stroke-width="0.450" opacity="0.55" d="${faceRays}"/></g>
<path fill="none" stroke="#a8691c" stroke-width="1.800" stroke-dasharray="2 1.300" d="${HEART}"/>
${owlEye(106, 14)}${owlEye(134, -14)}
<path fill="#fffaf0" stroke="#dcc08c" stroke-width="0.400" d="M120 106C123 114 125 124 124.500 133Q120 137 115.500 133C115 124 117 114 120 106Z"/><path fill="url(#beak)" stroke="#8a5f40" stroke-width="0.500" d="M120 129C124 130 124.500 135 123.500 139C122.500 143 121 144 120 147C119 144 117.500 143 116.500 139C115.500 135 116 130 120 129Z"/>
${spark(120, 46, 0.9)}</g></g>`),
)
const rays = (from, to, count) => {
  let out = ''
  for (let i = 0; i < count; i += 1) {
    const angle = (2 * Math.PI * i) / count + jitter(0.03)
    const end = to + jitter(1)
    out += `M${n1(from * Math.cos(angle))} ${n1(from * Math.sin(angle))}L${n1(end * Math.cos(angle))} ${n1(end * Math.sin(angle))}`
  }

  return out
}
const foot = x => [-7, 7, 0].map(dx => `<path fill="#17110a" d="M${n1(x + dx - 2)} 256Q${n1(x + dx - 1.5)} 262 ${n1(x + dx + 0.5)} 264Q${n1(x + dx + 2)} 261 ${n1(x + dx + 2)} 256Z"/><ellipse fill="url(#toe)" stroke="#2a1b0a" stroke-width="0.400" cx="${n1(x + dx)}" cy="251" rx="4" ry="7.500"/>`).join('')
// Kernel, a wise owl with a book. Detector elements stud its glasses, the
// ceiba logo (see LOGO.md) is on the cover, and it has two moods: looking up at you, and reading.
const fur = (cx, cy, rx, ry, count, depth) => {
  let out = ''
  const step = (2 * Math.PI) / count
  for (let i = 0; i < count; i += 1) {
    const angle = i * step
    const lean = Math.cos(angle) > 0 ? 0.95 : 0.05
    const tip = angle + step * lean
    const out1 = 1 + (depth * (0.7 + 0.6 * random())) / rx
    out += `${i === 0 ? 'M' : 'L'}${n1(cx + rx * Math.cos(angle))} ${n1(cy + ry * Math.sin(angle))}Q${n1(cx + rx * 1.03 * Math.cos(angle + step * 0.5))} ${n1(cy + ry * 1.03 * Math.sin(angle + step * 0.5))} ${n1(cx + rx * out1 * Math.cos(tip))} ${n1(cy + ry * out1 * Math.sin(tip))}`
  }

  return `${out}Z`
}
const DOWN = Math.PI / 2
// Fine hairs that lie over a shape, flowing away from a point.
const hairs = (count, color, width, opacity, place) => {
  let out = ''
  for (let i = 0; i < count; i += 1) {
    const [x, y, turn, length] = place(i)
    out += `M${n1(x)} ${n1(y)}l${n1(length * Math.cos(turn))} ${n1(length * Math.sin(turn))}`
  }

  return `<path fill="none" stroke="${color}" stroke-width="${width}" stroke-linecap="round" opacity="${opacity}" d="${out}"/>`
}
const LENS = [[88, 95], [152, 95]]
const headHair = (count, color, opacity) =>
  hairs(count, color, 0.8, opacity, () => {
    const turn = Math.PI * (1.02 + 0.96 * random())
    const reach = 0.55 + 0.4 * random()

    return [120 + 78 * reach * Math.cos(turn), 92 + 62 * reach * Math.sin(turn), Math.atan2(62 * Math.sin(turn), 78 * Math.cos(turn)) + jitter(0.25), 5 + random() * 5]
  })
const flecks = [[0, 40], [-13, 43], [13, 43], [-26, 47], [26, 47], [-7, 53], [7, 53], [-19, 57], [19, 57], [0, 66]]
  .map(([x, y]) => `<path fill="#f6e3bb" opacity="0.85" transform="translate(${120 + x} ${y}) rotate(${n1(x * 0.9)})" d="M0-5C2.200-2 2.200 2 0 4C-2.200 2-2.200-2 0-5Z"/>`).join('')
const owlTuft = `<path fill="url(#tuft)" d="M104 42C84 34 58 24 33 3C32 14 34 22 39 30C35 29 32 28 29 26C32 38 40 47 48 53C45 54 42 54 39 53C46 64 58 70 72 70Z"/><path fill="#b3a062" opacity="0.8" d="M92 47C74 40 56 30 42 17C48 34 60 50 78 58Z"/>${hairs(16, '#1a3026', 0.9, 0.55, i => [88 - i * 2.6, 50 - i * 1.9 + jitter(5), Math.atan2(-24, -34) + jitter(0.12), 11])}`
const maskHair = ([ex, ey]) =>
  hairs(90, '#a8985c', 0.6, 0.5, i => {
    const turn = (i * Math.PI) / 45 + jitter(0.04)

    return [ex + 25 * Math.cos(turn), ey + 24 * Math.sin(turn), turn, 9 + random() * 6]
  })
const profEye = ([x, y], side) => `<g transform="translate(${x} ${y})"><circle r="22.500" fill="#1a3026"/><circle r="20.800" fill="url(#iris)"/><path fill="none" stroke="#7d5c1f" stroke-width="0.600" opacity="0.45" d="${rays(12, 20, 60)}"/>
<g class="gaze"><circle r="14.200" fill="#080504"/><path fill="#8f7434" opacity="0.5" d="M-9.500 6Q0 10.500 9.500 6Q6 12.500 0 12.500Q-6 12.500-9.500 6Z"/><circle cx="-4.800" cy="-5.400" r="4.800" fill="#ffffff"/><circle cx="4.800" cy="3.600" r="1.800" fill="#ffffff" opacity="0.9"/></g>
<g clip-path="url(#eyeball)"><path class="lid" fill="url(#lid)" stroke="#1a3026" stroke-width="1.600" d="M-26-76H26V${side < 0 ? '-24' : '-23'}Q0-19-26${side < 0 ? '-23' : '-24'}Z"/></g></g>`
const glass = ([x, y]) => `<g transform="translate(${x} ${y})"><circle r="29.500" fill="none" stroke="#0a1d16" stroke-width="5.400"/><circle r="29.500" fill="none" stroke="#e8cf8f" stroke-width="2.300" stroke-dasharray="3.100 1.534"/></g>`
const profChest = [0, 1, 2, 3, 4, 5, 6].map(row => [-3, -2, -1, 0, 1, 2, 3].map(i => {
  const x = (i + (row % 2 ? 0.5 : 0)) * 12
  if (Math.abs(x) > 42) {
    return ''
  }

  return `<path fill="#4a5a3c" opacity="0.8" transform="translate(${n1(120 + x + jitter(1.5))} ${n1(156 + row * 14 + jitter(2))}) rotate(${n1(-x * 0.3)})" d="M0-6C2.200-2 2.400 3 0 8C-2.400 3-2.200-2 0-6Z"/>`
}).join('')).join('')
const profWing = `<path fill="url(#wingfill)" stroke="#1a3026" stroke-width="0.800" d="M70 148C42 152 24 178 25 208C26 228 36 242 50 240C62 238 70 226 72 210Z"/>
${[4, 3, 2, 1, 0].map(row => [0, 1, 2, 3].map(i => scale(62 - i * 10 - (row % 2) * 4 + row * 0.5, 156 + row * 10 + i * 5.5, 108 - i * 5 + jitter(5), 14, (i + row) % 2 ? 'feather' : 'umber', (i + row) % 3 === 0 ? '<circle cx="7.500" cy="0" r="1.300" fill="#f6e3bb" opacity="0.8"/>' : '')).join('')).join('')}`
const profHand = [4, 3, 2, 1, 0].map(i => plume({ x: 33 + i * 1.2, y: 190 + i * 9, turn: 12 - i * 7, length: 37 - Math.abs(i - 1.5) * 3, width: 8, bend: -3, fill: 'finger', barbs: 8 })).join('')
const PAGE = 'M120 179C136 160 164 150 188 152L190 205L120 214Z'
const book = `<g>${mirrored(`<path fill="url(#page)" stroke="#a98a58" stroke-width="0.700" d="${PAGE}"/><path fill="none" stroke="#b99b69" stroke-width="0.600" opacity="0.8" d="M121 182C137 163 164 153.500 188 155M121 185C138 166 165 157 188 158.500"/>`)}
<path class="leaf" fill="url(#leaf)" stroke="#8a6a3a" stroke-width="1" d="${PAGE}"/>
${mirrored('<path fill="url(#cover)" stroke="#0a1d16" stroke-width="1" d="M120 181L51 164Q46 163 46 168L49 226Q49.500 230 54 231L120 246Z"/><path fill="none" stroke="#e3b860" stroke-width="1" opacity="0.9" d="M112 185L55 171L57.500 225L112 237.500Z"/>')}
<path fill="url(#spine)" d="M115 180Q120 183 125 180L125 245Q120 248 115 245Z"/><path fill="none" stroke="#e3b860" stroke-width="1" d="M115 190Q120 193 125 190M115 235Q120 238 125 235"/>
<g transform="translate(155 203) skewY(-12) scale(0.2) translate(-214 -228)" fill="none" stroke="#f0cd7c" stroke-linecap="round" stroke-linejoin="round"><path stroke-width="8" d="${CROWN}"/><path stroke-width="8" d="M214 119V290.600M151.600 290.600H276.400"/><path stroke-width="5.500" d="M214 290.600V340M214 303.600L195.800 327M214 303.600L232.200 327"/></g>
<path fill="#f0cd7c" transform="translate(85 203) skewY(12) scale(0.8)" d="${STAR}"/></g>`
const PROF_CSS = `.prof { transform-origin: 120px 150px }
.leaf { transform-origin: 120px 182px }
.photon { opacity: 0 }
`
// Looking up at you: a blink, a curious tilt, then a short look at the page.
const AT_YOU = `.prof { animation: tilt 22s ease-in-out infinite }
.gaze { animation: look 22s ease-in-out infinite }
.lid { animation: lids 22s ease-in-out infinite }
.leaf { animation: leaf 22s ease-in-out infinite }
@keyframes tilt { 0% { transform: rotate(0deg) } 18% { transform: rotate(0deg) } 25% { transform: rotate(-7deg) } 44% { transform: rotate(-7deg) } 52% { transform: translateY(4px) rotate(2deg) } 82% { transform: translateY(4px) rotate(2deg) } 90% { transform: rotate(0deg) } 100% { transform: rotate(0deg) } }
@keyframes look { 0% { transform: translate(0px, 0px) } 46% { transform: translate(0px, 0px) } 52% { transform: translate(-4px, 6px) } 62% { transform: translate(4px, 6px) } 66% { transform: translate(-4px, 7px) } 78% { transform: translate(4px, 7px) } 86% { transform: translate(0px, 0px) } 100% { transform: translate(0px, 0px) } }
@keyframes lids { 0% { transform: translateY(0px) } 11% { transform: translateY(0px) } 12.2% { transform: translateY(46px) } 13.6% { transform: translateY(0px) } 47% { transform: translateY(0px) } 52% { transform: translateY(5px) } 80% { transform: translateY(5px) } 83% { transform: translateY(46px) } 86% { transform: translateY(0px) } 100% { transform: translateY(0px) } }
@keyframes leaf { 0% { transform: scale(1, 1) } 68% { transform: scale(1, 1) } 72% { transform: scale(0.08, 1.55) } 76% { transform: scale(-1, 1) } 100% { transform: scale(-1, 1) } }`
// Reading: the eyes follow three lines, then the page turns.
const READING = `.prof { transform: translateY(5px); animation: nod 10s ease-in-out infinite }
.gaze { transform: translate(-4px, 5px); animation: lines 10s ease-in-out infinite }
.lid { transform: translateY(5px); animation: drowse 10s ease-in-out infinite }
.leaf { animation: leaf 10s ease-in-out infinite }
.p0 { animation: lift 7s ease-out infinite }
.p1 { animation: lift 9s ease-out 2s infinite }
.p2 { animation: lift 8s ease-out 4s infinite }
@keyframes nod { 0% { transform: translateY(5px) rotate(-2deg) } 24% { transform: translateY(5px) rotate(2deg) } 30% { transform: translateY(5px) rotate(-2deg) } 72% { transform: translateY(7px) rotate(2deg) } 88% { transform: translateY(4px) rotate(3deg) } 100% { transform: translateY(5px) rotate(-2deg) } }
@keyframes lines { 0% { transform: translate(-5px, 5px) } 22% { transform: translate(5px, 5px) } 27% { transform: translate(-5px, 6px) } 47% { transform: translate(5px, 6px) } 52% { transform: translate(-5px, 7px) } 74% { transform: translate(5px, 7px) } 100% { transform: translate(-5px, 5px) } }
@keyframes drowse { 0% { transform: translateY(5px) } 88% { transform: translateY(6px) } 91% { transform: translateY(46px) } 94% { transform: translateY(5px) } 100% { transform: translateY(5px) } }
@keyframes leaf { 0% { transform: scale(1, 1) } 76% { transform: scale(1, 1) } 83% { transform: scale(0.08, 1.55) } 90% { transform: scale(-1, 1) } 100% { transform: scale(-1, 1) } }
@keyframes lift { 0% { opacity: 0; transform: translate(0px, 0px) } 20% { opacity: 0.9 } 100% { opacity: 0; transform: translate(-14px, -46px) } }`
const profHead = `<g class="prof">${mirrored(`<g transform="translate(17 13) scale(0.82)">${owlTuft}</g>`)}<path fill="url(#headfill)" d="${fur(120, 92, 79, 63, 58, 6)}"/>${headHair(150, '#2a3f30', 0.5)}${headHair(150, '#bba96b', 0.6)}${flecks}
<path fill="#e2d9bf" d="${fur(120, 134, 44, 21, 30, 5)}"/>${LENS.map(([x, y]) => `<path fill="url(#mask)" d="${fur(x, y, 38, 37, 40, 5)}"/>${maskHair([x, y])}`).join('')}
<path fill="url(#headfill)" d="M101 56C112 66 118 84 120 106C122 84 128 66 139 56C128 48 112 48 101 56Z"/>${hairs(46, '#bba96b', 0.8, 0.6, () => { const y = 50 + random() * 40; const x = jitter((104 - y) * 0.34); return [120 + x, y, -DOWN + x * 0.045 + jitter(0.15), 7 + random() * 4] })}${hairs(34, '#2a3f30', 0.8, 0.5, () => { const y = 50 + random() * 46; const x = jitter((106 - y) * 0.34); return [120 + x, y, -DOWN + x * 0.045 + jitter(0.15), 6 + random() * 4] })}${hairs(60, '#c9ba84', 0.7, 0.65, () => { const x = jitter(36); return [120 + x, 136 + random() * 12 - Math.abs(x) * 0.15, DOWN - x * 0.018 + jitter(0.15), 5 + random() * 4] })}
${mirrored(`<path fill="#e2d9bf" d="M118 106C115 82 102 63 78 57C66 54 54 56 45 63C50 62 55 62 59 63C56 64 54 66 52 68C66 64 88 68 100 78C109 86 114 96 118 106Z"/>${hairs(14, '#c9ba84', 0.7, 0.7, i => [114 - i * 3.6, 92 - 30 * Math.sin((i * Math.PI) / 30), -2.4 - i * 0.04 + jitter(0.1), 8])}`)}
${profEye(LENS[0], -1)}${profEye(LENS[1], 1)}
<path fill="url(#horn)" stroke="#4a3a14" stroke-width="0.700" d="M120 106C127 107 129.500 113 128 120C126 127 123 130 120 136C117 130 114 127 112 120C110.500 113 113 107 120 106Z"/><path fill="none" stroke="#fff0c4" stroke-width="1.600" stroke-linecap="round" opacity="0.25" d="M116.500 111Q114.500 116 116 121"/>
<g class="specs"><path fill="none" stroke="#0a1d16" stroke-width="5" stroke-linecap="round" d="M114.500 88Q120 82 125.500 88M59 88L42 82M181 88L198 82"/>${glass(LENS[0])}${glass(LENS[1])}</g></g>`
const PROF_DEFS = `${gradient('umber', [[0, '#2c4032'], [0.6, '#8d7e4c'], [1, '#b3a062']])}${gradient('feather', [[0, '#22362a'], [0.55, '#676a44'], [1, '#b7a566']])}${gradient('finger', [[0, '#3d4f38'], [0.5, '#938450'], [0.85, '#ad9959'], [1, '#c6b377']])}${gradient('back', [[0, '#2c4032'], [0.5, '#847a4a'], [1, '#2c4032']])}${gradient('quill', [[0, '#2c4032'], [0.4, '#938450'], [0.5, '#3a4c36'], [0.8, '#bba865'], [1, '#c6b377']])}
${ball('headfill', [[0, '#9c8749'], [0.7, '#928046'], [1, '#7c7143']], 'cx="0.5" cy="0.28" r="0.75"')}${ball('mask', [[0, '#d8c690'], [0.55, '#d9cda9'], [1, '#e2d9bf']])}${ball('chest', [[0, '#e2d9bf'], [0.7, '#cdc096'], [1, '#a39a5f']])}${gradient('tuft', [[0, '#4d5f42'], [1, '#938450']])}
${gradient('wingfill', [[0, '#2c4032'], [1, '#8d7e4c']])}${ball('iris', [[0, '#a87722'], [0.6, '#d9a93f'], [0.86, '#f4dc92'], [1, '#b48a38']])}${gradient('lid', [[0, '#8d7e4c'], [0.75, '#bda767'], [1, '#d8c690']], 'x1="0" y1="0" x2="0" y2="1"')}
${gradient('horn', [[0, '#cfae64'], [1, '#b08f4a']], 'x1="0.2" y1="0" x2="0.7" y2="1"')}${gradient('page', [[0, '#d8c08e'], [0.2, '#ddd2b2'], [1, '#e2d9bf']])}${gradient('leaf', [[0, '#c9ab72'], [0.35, '#d6c9a2'], [1, '#e2d9bf']])}${gradient('cover', [[0, '#205844'], [1, '#205844']])}${gradient('spine', [[0, '#19493a'], [1, '#19493a']])}
${gradient('toe', [[0, '#c2a35c'], [1, '#a98c4b']], 'x1="0" y1="0" x2="1" y2="1"')}${gradient('bar', [[0, '#b0935a'], [1, '#94793f']], 'x1="0" y1="0" x2="0" y2="1"')}${ball('under', [[0, '#06140f', 0.55], [0.6, '#06140f', 0.3], [1, '#06140f', 0]])}
<clipPath id="eyeball"><circle r="22.500"/></clipPath>`
const PERCH = '<rect x="30" y="256" width="180" height="7" rx="3.500" fill="url(#bar)"/>'
// Sitting, from the shoulders down.
const SEATED = `${[102, 78, 96, 84, 90].map(turn => plume({ x: 120 + (90 - turn), y: 226, turn, length: 50, width: 9, fill: 'quill', barbs: 8 })).join('')}
<path fill="url(#back)" d="${fur(120, 180, 84, 44, 50, 5)}"/><path fill="url(#chest)" d="${fur(120, 196, 60, 54, 40, 5)}"/>${profChest}${mirrored(profWing)}
${PERCH}<g transform="translate(0 6)">${foot(100)}${foot(140)}</g>
<ellipse cx="120" cy="158" rx="66" ry="14" fill="url(#under)"/>`
// Kernel's size, 1 being full size. He shrinks toward the bottom right end of his perch.
const KERNEL_SIZE = 0.775
const kernelCorner = body =>
  corner(`<g transform="translate(${n1(210 * (1 - KERNEL_SIZE))} ${n1(263 * (1 - KERNEL_SIZE))}) scale(${KERNEL_SIZE})">\n${body}\n</g>`)
const professor = kernelCorner(`<defs>${PROF_DEFS}</defs>
${PERCH}<g>${SEATED}
${profHead}
${book}${mirrored(profHand)}
<circle class="photon p0" cx="104" cy="160" r="2.300" fill="#c9a45c"/><circle class="photon p1" cx="140" cy="158" r="2.300" fill="#c9a45c"/><circle class="photon p2" cx="122" cy="168" r="2.300" fill="#c9a45c"/></g>`)
const owl = scene(`${FEATHER_CSS}\n${PROF_CSS}${AT_YOU}`, professor)
const owlReading = scene(`${FEATHER_CSS}\n${PROF_CSS}${READING}`, professor)
// A smooth path through stops of x, y, lean and size, as keyframes from one percent to another.
const path = (stops, from, to) => {
  const frames = []
  const steps = (stops.length - 1) * 3
  const stop = n => stops[Math.max(0, Math.min(stops.length - 1, n))]
  for (let i = 0; i <= steps; i += 1) {
    const k = Math.min(Math.floor(i / 3), stops.length - 2)
    const p = i / 3 - k
    const [a, b, c, e] = [stop(k - 1), stop(k), stop(k + 1), stop(k + 2)]
    const [x, y, lean, size] = b.map((_, j) => 0.5 * (2 * b[j] + (c[j] - a[j]) * p + (2 * a[j] - 5 * b[j] + 4 * c[j] - e[j]) * p * p + (3 * b[j] - a[j] - 3 * c[j] + e[j]) * p ** 3))
    frames.push(`${n1(from + ((to - from) * i) / steps)}% { transform: translate(${n1(x)}px, ${n1(y)}px) rotate(${n1(lean)}deg) scale(${Math.max(0.03, size).toFixed(3)}) }`)
  }

  return frames.join(' ')
}
// The barn owl's wings in this owl's colors, without the finest barbs.
const plain = markup => markup.replace(/<path class="barb"[^>]*\/>/g, '')
const FLYING_CSS = `.scatter { fill: #e8cf8f }
.mark { stroke: #6f6a3c; stroke-width: 0.7 }
.fly, .sit, .tome { transform-origin: 120px 200px }
.wing { transform-origin: 104px 152px; animation: flap 0.8s ease-in-out infinite alternate }
.hand { transform-origin: 63px 84px; animation: hand 0.8s ease-in-out 0.14s infinite alternate }
@keyframes flap { from { transform: rotate(-26deg) } to { transform: rotate(10deg) } }
@keyframes hand { from { transform: rotate(-9deg) } to { transform: rotate(8deg) } }`
const flyingBody = `${[118, 62, 109, 71, 100, 80, 90].map(turn => plain(plume({ x: 120 + (90 - turn) * 0.15, y: 196, turn, length: 52, width: 8.5, fill: 'flight' }))).join('')}
${plain(mirrored(owlWing))}${plain(mirrored(leg)).replaceAll('#c99a6a', '#b0935a')}<path fill="url(#trunk)" d="${BREAST}"/>${breast().replaceAll('#a8742f', '#6f6a3c')}`
// How small the head is on the flying body.
const IN_FLIGHT = 'translate(43.2px, 58px) scale(0.64)'
const SMALL_HEAD = '.headFly { transform-origin: 0px 0px }'

// Leaving, 5.6 s, once: the book goes under a wing, the owl turns its back, opens its
// wings, sinks a little and soars away until it is gone.
const backOfHead = `<g class="headFly">${mirrored(`<g transform="translate(17 13) scale(0.82)">${owlTuft}</g>`)}<path fill="url(#headfill)" d="${fur(120, 92, 79, 63, 58, 6)}"/>${headHair(110, '#2a3f30', 0.5)}${headHair(110, '#bba96b', 0.6)}${flecks}
${hairs(90, '#2a3f30', 0.8, 0.5, () => { const x = jitter(62); return [120 + x, 90 + random() * 44 - Math.abs(x) * 0.25, DOWN - x * 0.012 + jitter(0.2), 6 + random() * 5] })}${hairs(90, '#bba96b', 0.8, 0.6, () => { const x = jitter(62); return [120 + x, 84 + random() * 50 - Math.abs(x) * 0.3, DOWN - x * 0.012 + jitter(0.2), 6 + random() * 5] })}</g>`
const owlAway = scene(
  `${FEATHER_CSS}
${PROF_CSS}${FLYING_CSS}
${SMALL_HEAD}
.back { opacity: 0 }
.tome { animation: tuck 5.6s ease-in-out both }
.sit { animation: turn 5.6s linear both }
.fly { animation: soar 5.6s linear both }
.back { animation: face 5.6s linear both }
.headFly { transform: ${IN_FLIGHT}; animation: shrink 5.6s ease-in-out both }
@keyframes tuck { 0% { transform: translate(0px, 0px) scale(1, 1) } 12% { transform: translate(52px, 6px) rotate(12deg) scale(0.12, 0.8); opacity: 1 } 14% { transform: translate(60px, 8px) rotate(14deg) scale(0.05, 0.7); opacity: 0 } 100% { transform: translate(60px, 8px) rotate(14deg) scale(0.05, 0.7); opacity: 0 } }
@keyframes turn { 0% { transform: scaleX(1); opacity: 1 } 14% { transform: scaleX(1) } 20% { transform: scaleX(0.05); opacity: 1 } 20.1% { transform: scaleX(0.05); opacity: 0 } 100% { transform: scaleX(0.05); opacity: 0 } }
@keyframes face { 0% { opacity: 0 } 20% { opacity: 0 } 20.1% { opacity: 1 } 92% { opacity: 1 } 100% { opacity: 0 } }
@keyframes shrink { 0% { transform: translate(0px, 0px) scale(1) } 20% { transform: translate(0px, 0px) scale(1) } 31% { transform: ${IN_FLIGHT} } 100% { transform: ${IN_FLIGHT} } }
@keyframes soar { 0% { transform: scale(0.05, 1) } 20% { transform: scale(0.05, 1) } 27% { transform: scale(1, 1) } 32% { transform: translate(0px, 9px) scale(1.02, 0.93) } ${path([[0, 4, 0, 1], [6, -60, 2, 0.95], [8, -190, 3, 0.8], [-34, -325, -5, 0.58], [-125, -440, -12, 0.37], [-240, -535, -13, 0.21], [-345, -600, -11, 0.11], [-430, -645, -9, 0.05]], 36, 100)} }`,
  kernelCorner(`<defs>${PROF_DEFS}${gradient('trunk', [[0, '#5f6240'], [0.5, '#847a4a'], [1, '#5f6240']])}${gradient('flight', [[0, '#8d7e4c'], [0.3, '#a08c4c'], [0.36, '#41543b'], [0.42, '#938450'], [0.56, '#a08c4c'], [0.62, '#3a4c36'], [0.68, '#938450'], [0.82, '#b3a062'], [0.88, '#3a4c36'], [1, '#938450']])}
${gradient('snow', [[0, '#3d4f38'], [0.6, '#7c7143'], [1, '#a99a5c']])}${gradient('honey', [[0, '#2c4032'], [0.55, '#676a44'], [1, '#938450']])}${gradient('amber', [[0, '#22362a'], [0.55, '#676a44'], [1, '#a39a5f']])}</defs>
${PERCH}<g class="sit">${SEATED.replace(PERCH, '')}${profHead}${mirrored(profHand)}</g><g class="tome">${book}</g>
<g class="back"><g class="fly">${flyingBody}${backOfHead}</g></g>`),
)

// Coming home, 8 s, once: a dot that grows, a soft landing that jolts the glasses, the
// book out from under a wing, and the other wing pushes the glasses back up.
const HOME = `.sit { animation: seat 8s ease-in-out both }
.fly { animation: glide 8s linear both }
.seen { animation: appear 8s linear both }
.flyBody { opacity: 0; transform-origin: 120px 190px; animation: fold 8s ease-in-out both }
.headFly { animation: grow 8s ease-in-out both }
.tome { animation: pull 8s ease-in-out both }
.specs { animation: slip 8s ease-in-out both }
.fingers { animation: rest 8s linear both }
.push { transform-origin: 32px 206px; animation: push 8s ease-in-out both }
.prof, .gaze, .lid, .leaf, .photon { animation-delay: 8s }
@keyframes appear { 0% { opacity: 0 } 6% { opacity: 1 } 100% { opacity: 1 } }
@keyframes glide { ${path([[-430, -645, 9, 0.04], [-350, -600, 10, 0.09], [-250, -530, 11, 0.18], [-150, -430, 10, 0.34], [-62, -300, 7, 0.56], [-12, -165, 3, 0.8], [2, -62, 1, 0.95], [0, -14, 0, 1], [0, 0, 0, 1]], 0, 50)} 100% { transform: translate(0px, 0px) rotate(0deg) scale(1) } }
@keyframes fold { 0% { opacity: 1; transform: scale(1) } 47% { opacity: 1; transform: scale(1) } 51% { opacity: 0; transform: scale(0.55, 0.9) } 100% { opacity: 0; transform: scale(0.62, 0.9) } }
@keyframes seat { 0% { opacity: 0; transform: scale(0.8, 0.9) } 46.5% { opacity: 0; transform: scale(0.8, 0.9) } 49% { opacity: 1 } 51% { transform: scale(1.03, 0.95) } 56% { transform: scale(1, 1) } 100% { opacity: 1; transform: scale(1, 1) } }
@keyframes grow { 0% { transform: ${IN_FLIGHT} } 44% { transform: ${IN_FLIGHT} } 51% { transform: translate(0px, 7px) scale(1) } 56% { transform: translate(0px, 0px) scale(1) } 100% { transform: translate(0px, 0px) scale(1) } }
@keyframes rest { 0% { opacity: 0 } 48% { opacity: 0 } 53% { opacity: 1 } 100% { opacity: 1 } }
@keyframes pull { 0% { opacity: 0; transform: translate(60px, 8px) rotate(14deg) scale(0.05, 0.7) } 58% { opacity: 0; transform: translate(60px, 8px) rotate(14deg) scale(0.05, 0.7) } 59% { opacity: 1 } 64% { transform: translate(44px, 2px) rotate(10deg) scale(0.1, 0.9) } 71% { opacity: 1; transform: translate(0px, 0px) rotate(0deg) scale(1, 1) } 100% { opacity: 1; transform: translate(0px, 0px) rotate(0deg) scale(1, 1) } }
@keyframes slip { 0% { transform: translateY(0px) } 49% { transform: translateY(0px) } 53% { transform: translateY(8px) rotate(1deg) } 83% { transform: translateY(8px) rotate(1deg) } 87% { transform: translateY(-2px) rotate(0deg) } 90% { transform: translateY(0px) } 100% { transform: translateY(0px) } }
@keyframes push { 0% { transform: rotate(0deg) scale(1, 1) } 74% { transform: rotate(0deg) scale(1, 1) } 81% { transform: translate(4px, -16px) rotate(-62deg) scale(2.1, 1.25) } 83% { transform: translate(4px, -16px) rotate(-62deg) scale(2.1, 1.25) } 87% { transform: translate(4px, -26px) rotate(-64deg) scale(2.1, 1.25) } 90% { transform: translate(4px, -26px) rotate(-64deg) scale(2.1, 1.25) } 97% { transform: rotate(0deg) scale(1, 1) } 100% { transform: rotate(0deg) scale(1, 1) } }`
const photons = [[104, 160], [140, 158], [122, 168]].map(([x, y], i) => `<circle class="photon p${i}" cx="${x}" cy="${y}" r="2.300" fill="#c9a45c"/>`).join('')
const homecoming = kernelCorner(`<defs>${PROF_DEFS}${gradient('trunk', [[0, '#b3a062'], [1, '#b3a062']])}${gradient('flight', [[0, '#d9cda9'], [0.3, '#cdbf90'], [0.36, '#7d7346'], [0.42, '#c6b57f'], [0.56, '#bda767'], [0.62, '#5f6240'], [0.68, '#b3a062'], [0.82, '#a08c4c'], [0.88, '#41543b'], [1, '#8d7e4c']])}
${gradient('snow', [[0, '#a39a5f'], [0.5, '#d2c69c'], [1, '#e2d9bf']])}${gradient('honey', [[0, '#7c7143'], [0.55, '#b3a062'], [1, '#d2c69c']])}${gradient('amber', [[0, '#3d4f38'], [0.55, '#847a4a'], [1, '#b3a062']])}</defs>
${PERCH}<g class="sit">${SEATED.replace(PERCH, '')}</g>
<g class="seen"><g class="fly"><g class="flyBody">${flyingBody}</g><g class="headFly">${profHead}</g></g></g>
<g class="tome">${book}</g><g class="fingers"><g class="push">${profHand}</g><g transform="translate(240 0) scale(-1 1)">${profHand}</g></g>${photons}`)
const owlBack = scene(`${FEATHER_CSS}\n${PROF_CSS}${FLYING_CSS}\n${SMALL_HEAD}\n${AT_YOU}\n${HOME}`, homecoming)
const owlReadingBack = scene(`${FEATHER_CSS}\n${PROF_CSS}${FLYING_CSS}\n${SMALL_HEAD}\n${READING}\n${HOME}`, homecoming)
const tracks = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1920 1080" preserveAspectRatio="none">
<style>
.page { fill: #efe7d5 }
.path { fill: none; stroke: #94702c; stroke-width: 1.4; opacity: 0.28 }
.side { stroke-width: 1; opacity: 0.2 }
.halo, .core { fill: none; stroke: #94702c; stroke-linecap: round; stroke-linejoin: round; stroke-dasharray: 5 300 }
.halo { stroke-width: 7; opacity: 0.16 }
.core { stroke-width: 2.2; opacity: 0.85 }
.kick { stroke-width: 1.6; opacity: 0.6; stroke-dasharray: 30 300 }
.dot { fill: #94702c; opacity: 0.45 }
.mote { fill: #94702c; opacity: 0.22 }
@media (prefers-color-scheme: dark) {
.page { fill: #0e2a22 }
.path { stroke: #c9a45c }
.halo, .core { stroke: #f0dca4 }
.dot { fill: #e8cf8f }
.mote { fill: #e8cf8f }
}
.left { stroke-dashoffset: -32; animation: fly 18s linear infinite backwards }
.right { stroke-dashoffset: -70; animation: fly 22s linear 7s infinite backwards }
.kick { stroke-dashoffset: 40 }
.k1 { animation: kick 18s ease-out 6.2s infinite backwards }
.k2 { animation: kick 22s ease-out 12.3s infinite backwards }
.k3 { animation: kick 22s ease-out 16.6s infinite backwards }
.d1 { animation: spark 18s ease-out 3s infinite backwards }
.d2 { animation: spark 18s ease-out 6.2s infinite backwards }
.d3 { animation: spark 18s ease-out 9.6s infinite backwards }
.d4 { animation: spark 18s ease-out 12s infinite backwards }
.d5 { animation: spark 22s ease-out 12.3s infinite backwards }
.d6 { animation: spark 22s ease-out 16.6s infinite backwards }
.d7 { animation: spark 22s ease-out 21.7s infinite backwards }
.m1 { animation: rise 46s ease-in-out infinite alternate }
.m2 { animation: rise 61s ease-in-out infinite alternate-reverse }
@keyframes fly { 0% { stroke-dashoffset: 9 } 70% { stroke-dashoffset: -104 } 100% { stroke-dashoffset: -104 } }
@keyframes kick { 0% { stroke-dashoffset: 40 } 10% { stroke-dashoffset: -110 } 100% { stroke-dashoffset: -110 } }
@keyframes spark { 0% { opacity: 0.45 } 3% { opacity: 1 } 18% { opacity: 0.45 } 100% { opacity: 0.45 } }
@keyframes rise { from { transform: translate(0px, 40px) } to { transform: translate(18px, -60px) } }
</style>
<rect class="page" width="1920" height="1080"/>
<g class="m1"><circle class="mote" cx="520" cy="560" r="1.8"/><circle class="mote" cx="618" cy="250" r="1.4"/><circle class="mote" cx="1702" cy="690" r="1.8"/><circle class="mote" cx="1872" cy="210" r="1.4"/></g>
<g class="m2"><circle class="mote" cx="446" cy="420" r="1.4"/><circle class="mote" cx="610" cy="800" r="1.8"/><circle class="mote" cx="1690" cy="180" r="1.6"/><circle class="mote" cx="1880" cy="800" r="1.4"/></g>
<path class="path" d="M480 0L443 233L563 450L473 698L518 878"/>
<path class="path side" d="M563 450L623 593"/>
<path class="path" d="M1808 0L1748 315L1853 548L1770 840"/>
<path class="path side" d="M1748 315L1680 428"/>
<path class="path side" d="M1853 548L1920 645"/>
<path class="halo left" pathLength="100" d="M480 0L443 233L563 450L473 698L518 878"/>
<path class="core left" pathLength="100" d="M480 0L443 233L563 450L473 698L518 878"/>
<path class="halo right" pathLength="100" d="M1808 0L1748 315L1853 548L1770 840"/>
<path class="core right" pathLength="100" d="M1808 0L1748 315L1853 548L1770 840"/>
<path class="core kick k1" pathLength="100" d="M563 450L623 593"/>
<path class="core kick k2" pathLength="100" d="M1748 315L1680 428"/>
<path class="core kick k3" pathLength="100" d="M1853 548L1920 645"/>
<circle class="dot d1" cx="443" cy="233" r="4"/>
<circle class="dot d2" cx="563" cy="450" r="4.6"/>
<circle class="dot d3" cx="473" cy="698" r="4"/>
<circle class="dot d4" cx="518" cy="878" r="3"/>
<circle class="dot d5" cx="1748" cy="315" r="4.6"/>
<circle class="dot d6" cx="1853" cy="548" r="4"/>
<circle class="dot d7" cx="1770" cy="840" r="3"/>
</svg>`

// Scatter, a tabby who plots: it scribbles at a drafting desk, then holds up the plan of a
// cone-beam scan and peeks over the top.
const CAT_LOOP = 16
const catSteps = (from, to, pose) => Array.from({ length: 15 }, (_, i) => `${n1(from + ((to - from) * i) / 14)}% { transform: ${pose(i)} }`).join(' ')
const CAT_CSS = `.fur { fill: url(#tabby) }
.stripe { fill: none; stroke: #6b5426; stroke-linecap: round }
.cream { fill: #efe4c6 }
.ink { fill: none; stroke: #efe4c6; stroke-linecap: round; stroke-linejoin: round }
.tail { transform-origin: 188px 214px; animation: swish 5s ease-in-out infinite alternate }
.plan { transform-origin: 120px 214px }
.lamp { transform-origin: 120px -90px; animation: sway 9s ease-in-out infinite alternate }
.lid { transform-origin: 120px 92px }
@keyframes swish { from { transform: rotate(-7deg) } to { transform: rotate(12deg) } }
@keyframes sway { from { transform: rotate(-1.2deg) } to { transform: rotate(1.2deg) } }
`
const SCRIBBLE = i => `translate(${[0, 7, 2, 11, 5, 14, 8, 1, 10, 4, 13, 6, 12, 3, 0][i]}px, ${[0, 3, -1, 2, 4, 0, 3, 1, -1, 3, 1, 4, 0, 2, 0][i]}px)`
// At rest, and for anyone with reduced motion, the plan is up.
const CAT_PLOTS = `.grip { transform: translateY(-71px); animation: grip ${CAT_LOOP}s ease-in-out infinite }
.plan { transform: scaleY(0.87); animation: plan ${CAT_LOOP}s ease-in-out infinite }
.pen { animation: pen ${CAT_LOOP}s ease-in-out infinite }
.held { opacity: 0; animation: held ${CAT_LOOP}s linear infinite }
.tucked { animation: tucked ${CAT_LOOP}s linear infinite }
.gaze { animation: peek ${CAT_LOOP}s ease-in-out infinite }
.brow { animation: brow ${CAT_LOOP}s ease-in-out infinite }
.catHead { animation: nod ${CAT_LOOP}s ease-in-out infinite }
@keyframes plan { 0% { transform: scaleY(0.07) } 44% { transform: scaleY(0.07) } 52% { transform: scaleY(0.87) } 93% { transform: scaleY(0.87) } 100% { transform: scaleY(0.07) } }
@keyframes grip { 0% { transform: translateY(0px) } 44% { transform: translateY(0px) } 52% { transform: translateY(-71px) } 93% { transform: translateY(-71px) } 100% { transform: translateY(0px) } }
@keyframes pen { ${catSteps(0, 40, SCRIBBLE)} 100% { transform: translate(0px, 0px) } }
@keyframes held { 0% { opacity: 1 } 42% { opacity: 1 } 44% { opacity: 0 } 97% { opacity: 0 } 100% { opacity: 1 } }
@keyframes tucked { 0% { opacity: 0 } 42% { opacity: 0 } 44% { opacity: 1 } 97% { opacity: 1 } 100% { opacity: 0 } }
@keyframes peek { 0% { transform: translate(-3px, 6px) } 42% { transform: translate(-1px, 6px) } 52% { transform: translate(0px, 0px) } 58% { transform: translate(-5px, 0px) } 66% { transform: translate(-5px, 0px) } 71% { transform: translate(5px, 0px) } 79% { transform: translate(5px, 0px) } 84% { transform: translate(0px, 1px) } 93% { transform: translate(0px, 1px) } 100% { transform: translate(-3px, 6px) } }
@keyframes brow { 0% { transform: translateY(2px) } 52% { transform: translateY(0px) } 83% { transform: translateY(0px) } 85% { transform: translateY(-6px) } 87% { transform: translateY(0px) } 89% { transform: translateY(-6px) } 91% { transform: translateY(0px) } 100% { transform: translateY(2px) } }
@keyframes nod { 0% { transform: translateY(10px) } 44% { transform: translateY(10px) } 52% { transform: translateY(0px) } 93% { transform: translateY(0px) } 100% { transform: translateY(10px) } }`
// While Claude works it only scribbles.
const CAT_SCRIBBLES = `.plan { transform: scaleY(0.07) }
.catHead { transform: translateY(10px) }
.gaze { transform: translate(-2px, 6px); animation: follow 6s ease-in-out infinite }
.pen { animation: pen 6s ease-in-out infinite }
.tucked { opacity: 0 }
@keyframes pen { ${catSteps(0, 100, SCRIBBLE)} }
@keyframes follow { 0% { transform: translate(-4px, 6px) } 50% { transform: translate(1px, 6px) } 100% { transform: translate(-4px, 6px) } }`
const pencil = '<path fill="#c9a45c" d="M-3 -34H3V0L0 8L-3 0Z"/><path fill="#efe4c6" d="M-3 0H3L0 8Z"/><path fill="#1a3227" d="M-1.200 5H1.200L0 8Z"/><rect x="-3" y="-38" width="6" height="5" rx="1.500" fill="#a3564a"/>'
const catPaw = x => `<path class="fur" d="M${x - 15} 214C${x - 17} 198 ${x - 11} 191 ${x} 191C${x + 11} 191 ${x + 17} 198 ${x + 15} 214Z"/><ellipse class="cream" cx="${x}" cy="208" rx="15" ry="9"/><path class="stripe" stroke-width="1.200" d="M${x - 5} 204V211M${x + 5} 204V211"/>`
// Both pupils sit in one group, not mirrored, so they look the same way.
const catPupil = x => `<circle cx="${x}" cy="109" r="9.500" fill="#5f8f4e"/><ellipse cx="${x}" cy="109" rx="4.200" ry="8" fill="#0a1d16"/><circle cx="${x - 3}" cy="105" r="2.200" fill="#fffbf3"/>`
const catLid = `<path class="fur" d="M76 103C80 90 104 88 110 101C100 97 87 98 76 103Z"/><path fill="none" stroke="#3f3118" stroke-width="2.600" stroke-linecap="round" d="M76 104C87 98 100 97 110 102"/>`
const catHead = `<g class="catHead">${mirrored(`<path class="fur" d="M66 92C56 66 54 48 58 34C74 42 88 54 98 68Z"/><path fill="#a9755c" d="M69 80C63 64 62 54 63 46C73 52 81 59 87 68Z"/>`)}
<path class="fur" d="${fur(120, 112, 62, 49, 64, 5)}"/>${hairs(120, '#6b5426', 0.8, 0.4, () => { const x = jitter(54); return [120 + x, 80 + random() * 56, DOWN - x * 0.014 + jitter(0.2), 5 + random() * 5] })}
<path class="stripe" stroke-width="5" opacity="0.8" d="M120 66V84M108 68L111 82M132 68L129 82"/>${mirrored('<path class="stripe" stroke-width="4" opacity="0.7" d="M61 112L74 115M62 124L75 124"/>')}
<path class="cream" d="M120 116C128 116 133 121 138 126C148 130 148 148 134 151C128 153 123 151 120 149C117 151 112 153 106 151C92 148 92 130 102 126C107 121 112 116 120 116Z"/>
${mirrored('<ellipse cx="93" cy="108" rx="15" ry="14" fill="#f4edd2"/>')}<g class="gaze">${catPupil(94)}${catPupil(146)}</g>${mirrored(catLid)}<g class="brow">${mirrored('<path class="stripe" stroke-width="3.600" d="M80 88C88 81 98 81 106 88"/>')}</g>
<path fill="#8a4f45" d="M113 124H127C127 130 123 133 120 133C117 133 113 130 113 124Z"/><path fill="none" stroke="#3f3118" stroke-width="2.200" stroke-linecap="round" d="M120 133V138C116 144 107 143 103 139M120 138C125 146 138 144 143 133"/>
${mirrored('<path fill="none" stroke="#efe4c6" stroke-width="1.100" stroke-linecap="round" opacity="0.8" d="M99 134C84 130 66 130 46 134M99 139C84 139 68 143 52 150"/>')}
<g class="tucked" transform="translate(178 86) rotate(62)">${pencil}</g></g>`
const blueprint = `<g class="plan"><rect x="50" y="128" width="140" height="86" rx="3" fill="#1f5a63"/><rect x="54" y="132" width="132" height="78" rx="1.500" fill="none" stroke="#efe4c6" stroke-width="0.800" opacity="0.6"/>
<circle class="cream" cx="74" cy="171" r="3.500"/><path class="ink" stroke-width="1.300" d="M74 171L146 146M74 171L146 196M146 142V200M151 142V200"/><circle class="ink" cx="113" cy="171" r="12" stroke-width="1.600"/><path class="ink" stroke-width="1" stroke-dasharray="3 3" d="M74 171H146M113 149A22 22 0 0 1 135 171M113 193A22 22 0 0 1 91 171"/><path class="ink" stroke-width="1.400" d="M160 146C172 152 172 160 166 166S160 182 172 190M62 143H86M62 149H78M62 199H82"/><path class="ink" stroke-width="2" stroke="#c9a45c" d="M163 197L173 205M173 197L163 205"/></g>`
const catScene = mood => scene(`${CAT_CSS}${mood}`, corner(`<defs><linearGradient id="tabby" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#b48a42"/><stop offset="1" stop-color="#d0ad68"/></linearGradient><linearGradient id="cone" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e8cf8f" stop-opacity="0.2"/><stop offset="1" stop-color="#e8cf8f" stop-opacity="0.03"/></linearGradient></defs>
<g class="lamp"><path fill="url(#cone)" d="M92 -4H148L226 214H14Z"/><path fill="none" stroke="#7d5c1f" stroke-width="2" d="M120 -90V-34"/><path fill="#2f6b50" d="M110 -36H130L154 -6C142 0 98 0 86 -6Z"/><ellipse cx="120" cy="-5" rx="30" ry="5" fill="#f0dca4"/></g>
<g class="tail"><path fill="none" stroke="#bf9850" stroke-width="15" stroke-linecap="round" d="M180 212C214 206 224 180 214 156C208 142 216 130 226 128"/><path fill="none" stroke="#6b5426" stroke-width="15" stroke-dasharray="4 13" opacity="0.6" d="M196 207C214 200 222 180 214 156"/><path fill="none" stroke="#efe4c6" stroke-width="15" stroke-linecap="round" d="M220 131L226 128"/></g>
<path class="fur" d="M66 214C64 176 84 150 120 150C156 150 176 176 174 214Z"/><path class="cream" d="M98 214C96 186 104 160 120 160C136 160 144 186 142 214Z"/>
${catHead}
<rect x="2" y="214" width="236" height="9" rx="3" fill="#94702c"/><path fill="#7d5c1f" d="M18 223H30L26 276H18ZM210 223H222V276H214Z"/><path fill="none" stroke="#7d5c1f" stroke-width="4" d="M24 254H216"/>
<rect x="146" y="264" width="58" height="11" rx="2" fill="#2f6b50"/><rect x="152" y="254" width="48" height="10" rx="2" fill="#a3564a"/><path fill="#efe4c6" opacity="0.85" d="M46 276L42 266L50 260L60 262L64 271L58 277ZM72 277L70 270L77 266L84 271L82 277Z"/>
${blueprint}<g class="grip"><g class="pen">${catPaw(76)}<g class="held" transform="translate(66 206) rotate(28)">${pencil}</g></g>${catPaw(164)}</g>`))
const catPlots = () => withSinogram(catScene(CAT_PLOTS))
const catWorks = () => withSinogram(catScene(CAT_SCRIBBLES))
// Scatter's routine, 14 s: it chalks a plan to take the owl's book with a beam, rubs its
// paws, and the photon scatters off the plan and bonks it on the head.
const during = (name, from, to) => `.${name} { animation: ${name} 14s linear infinite }
@keyframes ${name} { ${from > 0 ? `0% { opacity: 0 } ${from - 0.4}% { opacity: 0 } ` : '0% { opacity: 1 } '}${from}% { opacity: 1 } ${to}% { opacity: 1 } ${to + 0.4}% { opacity: 0 } ${from > 0 ? '100% { opacity: 0 }' : '99.6% { opacity: 0 } 100% { opacity: 1 }'} }
`
const chalked = (name, from, to) => `.${name} { animation: ${name} 14s linear infinite }
@keyframes ${name} { 0% { stroke-dashoffset: 101 } ${from}% { stroke-dashoffset: 101 } ${to}% { stroke-dashoffset: 0 } 100% { stroke-dashoffset: 0 } }
`
const CHALKING = Array.from({ length: 21 }, (_, i) => `${i * 2}% { transform: rotate(${n1(9 * Math.sin(i * 2.4) + 5 * Math.sin(i * 0.5))}deg) }`).join(' ')
const ROUTINE_CSS = `.coat { fill: #c98a3c }
.arm { fill: none; stroke: #c98a3c; stroke-width: 13; stroke-linecap: round; stroke-linejoin: round }
.far { stroke: #a56d2b }
.bar { fill: none; stroke: #7c4a1c; stroke-linecap: round }
.cream { fill: #efe4c6 }
.chalk { fill: none; stroke: #efe4c6; stroke-width: 2; stroke-linecap: round; stroke-linejoin: round }
.c1, .c2, .c3, .c4 { stroke-dasharray: 101 101; stroke-dashoffset: 0 }
.drawing, .limp, .dizzy, .stars, .photon { opacity: 0 }
.cat { transform-origin: 178px 262px; animation: cat 14s ease-in-out infinite }
.head { transform-origin: 176px 122px; animation: head 14s ease-in-out infinite }
.tail { transform-origin: 200px 238px; animation: tail 2.4s ease-in-out infinite alternate }
.reach { transform-origin: 166px 150px; animation: reach 14s ease-in-out infinite }
.left { animation: rub 0.9s ease-in-out infinite alternate }
.right { animation: rub 0.9s ease-in-out infinite alternate-reverse }
.ring { animation: spin 2.4s linear infinite }
.wiped { animation: wiped 14s linear infinite }
.spot { animation: spot 14s linear infinite }
.brow { animation: brow 14s ease-in-out infinite }
${during('drawing', 0, 42)}${during('rubbing', 42.5, 73)}${during('limp', 73.5, 99)}${during('sly', 0, 73)}${during('dizzy', 73.5, 99)}${during('stars', 75, 97)}${during('photon', 64, 73.5)}${chalked('c1', 3, 12)}${chalked('c2', 13, 21)}${chalked('c3', 22, 31)}${chalked('c4', 32, 41)}
@keyframes wiped { 0% { opacity: 1 } 95% { opacity: 1 } 98% { opacity: 0 } 100% { opacity: 0 } }
@keyframes reach { ${CHALKING} 100% { transform: rotate(0deg) } }
@keyframes rub { from { transform: translate(0px, -3px) } to { transform: translate(-2px, 4px) } }
@keyframes spot { 0% { transform: translate(24px, 100px) } 64% { transform: translate(24px, 100px) } 68% { transform: translate(52px, 130px) } 73% { transform: translate(166px, 70px) } 100% { transform: translate(166px, 70px) } }
@keyframes cat { 0% { transform: rotate(-2deg) } 42% { transform: rotate(-2deg) } 46% { transform: translateX(6px) rotate(3deg) } 50% { transform: translateX(6px) scale(1, 0.97) } 56% { transform: translateX(6px) scale(1, 1.02) } 62% { transform: translateX(6px) scale(1, 0.97) } 73% { transform: translateX(6px) scale(1, 1.02) } 74.5% { transform: translateX(8px) scale(1.16, 0.74) } 77% { transform: translateX(7px) scale(0.95, 1.07) } 79% { transform: translateX(6px) rotate(5deg) } 84% { transform: translateX(6px) rotate(-5deg) } 89% { transform: translateX(6px) rotate(4deg) } 94% { transform: translateX(6px) rotate(-3deg) } 100% { transform: rotate(-2deg) } }
@keyframes head { 0% { transform: rotate(-4deg) } 20% { transform: rotate(3deg) } 42% { transform: rotate(-4deg) } 48% { transform: rotate(5deg) } 60% { transform: rotate(-3deg) } 73% { transform: rotate(4deg) } 75% { transform: rotate(14deg) } 82% { transform: rotate(-8deg) } 90% { transform: rotate(8deg) } 100% { transform: rotate(-4deg) } }
@keyframes tail { from { transform: rotate(-9deg) } to { transform: rotate(11deg) } }
@keyframes brow { 0% { transform: translateY(0px) } 50% { transform: translateY(0px) } 52% { transform: translateY(-6px) } 54% { transform: translateY(0px) } 56% { transform: translateY(-6px) } 58% { transform: translateY(0px) } 100% { transform: translateY(0px) } }
@keyframes spin { ${Array.from({ length: 13 }, (_, i) => `${n1((i * 100) / 12)}% { transform: translate(${n1(46 * Math.cos((i * Math.PI) / 6))}px, ${n1(12 * Math.sin((i * Math.PI) / 6))}px) scale(0.75) }`).join(' ')} }`
const limb = (d, x, y, far = '') => `<path class="arm ${far}" d="${d}"/><ellipse class="cream" cx="${x}" cy="${y}" rx="9" ry="8"/>`
const swirl = x => `<circle cx="${x}" cy="-9" r="10" fill="#fbf6e4"/><path fill="none" stroke="#3f2a14" stroke-width="1.800" stroke-linecap="round" d="M${x} -9c2 -3 5 0 3 3s-8 2 -8 -3s6 -9 10 -5"/>`
const catFace = `<g class="head"><g transform="translate(174 92) scale(1.08)">
<path class="coat" d="M10 -22L34 -54L36 -8Z"/><path fill="#8f5a44" d="M17 -24L31 -43L31 -16Z"/>
<path class="coat" d="${fur(4, 0, 35, 30, 34, 4)}"/>
<path class="coat" d="M-20 -18L-12 -58L14 -27Z"/><path fill="#8f5a44" d="M-13 -24L-9 -46L6 -28Z"/>
<path class="bar" stroke-width="4" d="M37 -8L27 -5M38 1L28 2"/>
<path class="coat" d="M30 8L47 15L34 17L42 27L24 22Z"/><path class="cream" d="M-13 3C-19 -1 -30 3 -33 10C-37 19 -29 27 -20 26C-12 30 4 27 7 18C9 8 -4 1 -13 3Z"/>
<g class="sly"><ellipse cx="-17" cy="-9" rx="9" ry="11" fill="#fbf6e4"/><ellipse cx="3" cy="-9" rx="10" ry="12" fill="#fbf6e4"/><ellipse cx="-21" cy="-7" rx="3.600" ry="6.500" fill="#23402f"/><ellipse cx="-2" cy="-7" rx="4" ry="7" fill="#23402f"/><path class="coat" d="M-28 -10L-28 -23H15V-13L-7 -10L-9 -8Z"/><path fill="none" stroke="#7c4a1c" stroke-width="2.400" stroke-linecap="round" d="M-27 -15L-9 -8M-6 -8L14 -14"/><path fill="#5a2a22" d="M-30 14C-22 18 -8 18 5 7C6 19 -6 27 -18 24C-25 22 -29 18 -30 14Z"/><path fill="#fffbf3" d="M-28 15C-20 19 -8 18 4 9L3 13C-7 20 -19 21 -26 18Z"/></g>
<g class="dizzy">${swirl(-17)}${swirl(4)}<ellipse cx="-13" cy="18" rx="6" ry="5" fill="#5a2a22"/><path fill="#c9776a" d="M-17 19C-18 29 -9 29 -9 19Z"/></g>
<g class="brow"><path class="bar" stroke-width="3.600" d="M-29 -24L-12 -19M-4 -20L14 -27"/></g>
<path fill="#8a4f45" d="M-29 2C-26 0 -20 0 -17 2C-18 7 -21 9 -23 9C-25 9 -28 7 -29 2Z"/><path fill="none" stroke="#5a2a22" stroke-width="1.500" stroke-linecap="round" d="M-23 9V14"/><path fill="none" stroke="#efe4c6" stroke-width="1.100" stroke-linecap="round" d="M0 12L27 4M1 16L29 15M0 20L25 26M-30 12L-46 8M-31 16L-46 18"/>
</g></g>`
const twinkle = i => `<path class="pale ring" style="animation-delay:-${n1(i * 0.8)}s" d="${STAR}"/>`
const routine = scene(ROUTINE_CSS, corner(`<path fill="none" stroke="#7d5c1f" stroke-width="5" stroke-linecap="round" d="M22 186L10 262M92 186L104 262M57 60V74"/>
<rect x="2" y="72" width="110" height="118" rx="4" fill="#94702c"/><rect x="8" y="78" width="98" height="106" rx="2" fill="#1d4a3b"/><rect x="18" y="188" width="78" height="6" rx="2" fill="#7d5c1f"/>
<g class="wiped"><path class="chalk c1" pathLength="100" d="M18 94H30V106H18ZM24 100L46 122"/><path class="chalk c2" pathLength="100" d="M64 130A12 12 0 1 1 40 130A12 12 0 1 1 64 130"/><path class="chalk c3" pathLength="100" d="M60 139L74 153M74 144V153H65"/><path class="chalk c4" pathLength="100" d="M66 160C72 157 77 158 82 162C87 158 92 157 98 160V175C92 172 87 173 82 177C77 173 72 172 66 175ZM82 162V177"/></g>
<g class="cat"><g class="tail"><path fill="none" stroke="#c98a3c" stroke-width="13" stroke-linecap="round" d="M198 238C230 240 230 208 220 190C212 174 222 160 232 162"/><path fill="none" stroke="#7c4a1c" stroke-width="13" stroke-dasharray="4 14" d="M214 236C230 226 226 204 220 190"/><path fill="none" stroke="#efe4c6" stroke-width="13" stroke-linecap="round" d="M226 163L232 162"/></g>
<g class="limp">${limb('M188 150L204 188', 205, 192, 'far')}</g><g class="drawing">${limb('M188 152L206 170L192 186', 190, 187, 'far')}</g><g class="rubbing"><g class="right">${limb('M184 152L158 178L138 160', 134, 157, 'far')}</g></g>
<path class="arm far" d="M190 236V254"/><ellipse class="cream" cx="184" cy="257" rx="14" ry="6"/>
<path class="coat" d="M152 244C148 210 152 172 160 142C164 124 188 124 194 142C206 174 210 214 204 244C196 254 160 254 152 244Z"/><path class="cream" d="M154 238C151 206 155 174 163 146C172 154 174 204 168 244C162 246 156 244 154 238Z"/><path class="bar" stroke-width="4.500" d="M203 176L190 178M206 194L191 195M207 212L192 212"/>
<path class="arm" d="M164 238V254"/><ellipse class="cream" cx="157" cy="257" rx="15" ry="6.500"/>
<path fill="#2f7a58" d="M156 126C168 134 186 134 198 124L197 136C186 143 168 143 158 137ZM164 136L156 160L178 141Z"/>
${catFace}
<g class="drawing"><g class="reach">${limb('M166 152L136 160L108 136', 105, 133)}<path stroke="#fffbf3" stroke-width="5" stroke-linecap="round" d="M98 129L90 124"/></g></g>
<g class="rubbing"><g class="left">${limb('M166 154L148 182L130 166', 127, 163)}</g></g><g class="limp">${limb('M164 152L152 192', 151, 196)}</g>
<g class="stars"><g transform="translate(176 36)">${[0, 1, 2].map(twinkle).join('')}</g></g></g>
<g class="photon"><g class="spot"><circle r="13" fill="#e8cf8f" opacity="0.28"/><circle r="5.500" fill="#f0dca4"/></g></g>`))
// The sinogram's left band beside another drawing. register.tsx writes the time into
// SINO_DELAY, so the band moves on without a jump when the drawing is swapped.
export const SINO_DELAY = '-0.001s'
const SINO = `<g class="sino">${BANDS.map(([a, p, w, o]) => band(541, a, p, w, o)).join('')}</g>`
const withSinogram = svg =>
  svg
    .replace('</style>', `.sino { opacity: 0.65; animation: slide 80s linear ${SINO_DELAY} infinite }
@keyframes slide { from { transform: translateY(-${PERIOD}px) } to { transform: translateY(0px) } }
</style>`)
    .replace('</svg>', `${SINO}</svg>`)
const CAT_AT_WORK = catWorks()
// Pixel, a young penguin on an ice shelf. He looks at you and waves, fishes for photons while
// Claude works, slides off on his belly to search, and waddles home. The shelf runs off the
// right edge, so he leaves and returns on solid ice. Same moods and timings as Kernel.
const PIXEL_DEFS = () => `<defs>${ball('pcoat', [[0, '#5c8f7d'], [0.6, '#45776a'], [1, '#335e54']], 'cx="0.42" cy="0.25" r="0.85"')}${ball('pbelly', [[0, '#f1e8d0'], [0.7, '#e6dbbd'], [1, '#cdc096']], 'cx="0.5" cy="0.35" r="0.7"')}
${gradient('pflip', [[0, '#4d8273'], [1, '#335e54']], 'x1="0" y1="0" x2="0" y2="1"')}${gradient('pbeak', [[0, '#e0ae55'], [1, '#bf8a38']], 'x1="0" y1="0" x2="0" y2="1"')}${gradient('pice', [[0, '#c9dccd'], [0.3, '#9dbfae'], [1, '#4f7f6f']], 'x1="0" y1="0" x2="0" y2="1"')}
${ball('pshade', [[0, '#0a1d16', 0.4], [1, '#0a1d16', 0]])}${ball('pglow', [[0, '#f0dca4', 0.8], [1, '#e8cf8f', 0]])}</defs>`
const PIXEL_ICE = `<path fill="url(#pice)" d="M2 254C6 246 22 243 44 243H300V284H214C206 284 204 277 194 277C182 277 180 288 166 288C152 288 150 278 136 278C120 278 118 285 102 285C86 285 84 274 66 274C48 274 44 279 32 277C16 274 -2 264 2 254Z"/>
<path fill="#dfeadb" d="M2 254C6 246 22 243 44 243H300V258H60C36 258 14 262 2 254Z"/><path fill="none" stroke="#9dbfae" stroke-width="1.600" stroke-linecap="round" d="M84 252H104M196 250H222M206 254H214"/>
<ellipse cx="38" cy="251" rx="21" ry="4.500" fill="#86ab9b"/><ellipse cx="38" cy="252" rx="18" ry="3.400" fill="#16443a"/>`
const pixelEye = x => `<g class="peye"><circle cx="${x}" cy="93" r="8.500" fill="#142b24"/><g class="pgaze"><circle cx="${x - 2.6}" cy="89.800" r="3" fill="#fffaf0"/><circle cx="${x + 2.8}" cy="96" r="1.400" fill="#fffaf0" opacity="0.8"/></g></g>`
const pixelFoot = x => `<path fill="url(#pbeak)" d="M${x - 15} 251C${x - 14} 243 ${x - 6} 239 ${x} 239C${x + 6} 239 ${x + 14} 243 ${x + 15} 251C${x + 12} 254 ${x + 8} 253 ${x + 5} 250C${x + 3} 254 ${x - 3} 254 ${x - 5} 250C${x - 8} 253 ${x - 12} 254 ${x - 15} 251Z"/>`
const FLIPPER = 'M88 142C74 148 62 172 62 194C62 204 68 207 74 201C84 190 94 172 98 154Z'
// Everything but the near flipper, which waves or holds the rod.
const pixelBody = () => `${pixelFoot(118)}${pixelFoot(162)}
<g class="pfar"><path fill="url(#pflip)" transform="translate(280 0) scale(-1 1)" d="${FLIPPER}"/></g>
<path fill="url(#pcoat)" d="${fur(140, 188, 58, 59, 46, 4)}"/><path fill="url(#pbelly)" d="${fur(140, 198, 42, 46, 38, 3)}"/>
${hairs(34, '#b9ab7c', 0.8, 0.5, () => { const x = jitter(30); return [140 + x, 172 + random() * 58, DOWN - x * 0.01 + jitter(0.25), 5 + random() * 3] })}`
const pixelHead = () => `<g class="phead"><path fill="none" stroke="#45776a" stroke-width="4" stroke-linecap="round" d="M138 48C134 40 136 34 130 29M141 48C141 39 146 35 145 27M144 49C149 43 154 43 157 37"/>
<path fill="url(#pcoat)" d="${fur(140, 92, 54, 47, 44, 4)}"/>${hairs(40, '#7fae9b', 0.8, 0.5, () => { const x = jitter(34); return [140 + x, 54 + random() * 12 + x * x * 0.012, -DOWN + x * 0.025 + jitter(0.2), 5 + random() * 3] })}
<path fill="url(#pbelly)" d="M140 79C130 63 96 64 96 94C96 119 118 131 140 131C162 131 184 119 184 94C184 64 150 63 140 79Z"/>
<ellipse cx="107" cy="109" rx="8.500" ry="5.500" fill="#d9926c" opacity="0.5"/><ellipse cx="173" cy="109" rx="8.500" ry="5.500" fill="#d9926c" opacity="0.5"/>
${pixelEye(119)}${pixelEye(161)}
<path fill="#a8762c" d="M132 106C134 114 146 114 148 106Z"/><path fill="url(#pbeak)" d="M129 103C132 97 148 97 151 103C149 109 143 110 140 110C137 110 131 109 129 103Z"/></g>`
const PIXEL_SCARF = `<path fill="#b08f4a" d="M160 136L178 141L184 178L175 175L170 181L165 175Z"/><path fill="none" stroke="#e8cf8f" stroke-width="2.400" opacity="0.8" d="M166 160L181 157M168 167L182 165"/>
<path fill="#c9a45c" d="M95 127C108 141 172 141 185 127C191 132 190 141 183 145C164 155 116 155 97 145C90 141 89 132 95 127Z"/><path fill="none" stroke="#f0dca4" stroke-width="2.400" stroke-linecap="round" opacity="0.7" d="M110 138L108 148M125 141L124 151M140 142V152M155 141L156 151M170 138L172 148"/>`
const PIXEL_WAVER = `<g class="pwave"><path fill="url(#pflip)" d="${FLIPPER}"/></g>`
// The flipper, the rod and the line. The line hangs straight into the hole.
const PIXEL_ROD = `<g class="prod"><path fill="none" stroke="#7d5c1f" stroke-width="3.600" stroke-linecap="round" d="M92 190L62 150"/><path fill="none" stroke="#a98c4b" stroke-width="2" stroke-linecap="round" d="M62 150C52 136 44 130 38 128"/><circle cx="83" cy="178" r="4.500" fill="#c9a45c"/></g>
<g class="pline"><path fill="none" stroke="#b39a5e" stroke-width="1" d="M38 128V244"/><g class="pbob"><circle cx="38" cy="247" r="4.600" fill="#f1e8d0"/><path fill="#c2603f" d="M33.400 247A4.600 4.600 0 0 1 42.600 247Z"/></g></g>`
const PIXEL_HOLD = `<path fill="url(#pflip)" d="M92 144C80 150 72 168 74 182C76 192 86 194 92 187C99 178 102 164 102 152Z"/>`
const PIXEL_CATCH = `<g class="pcatch"><circle cx="38" cy="246" r="13" fill="url(#pglow)"/><circle cx="38" cy="246" r="4" fill="#f0dca4"/></g>`
const PIXEL_SHADE = '<ellipse class="pshadow" cx="140" cy="252" rx="62" ry="5" fill="url(#pshade)"/>'
const PIXEL_CSS = `.psway, .ptrip { transform-origin: 140px 250px }
.phead { transform-origin: 140px 128px }
.peye { transform-origin: 140px 93px }
.pwave { transform-origin: 92px 148px }
.pfar { transform-origin: 188px 148px }
.prod { transform-origin: 88px 186px }
.pcatch { opacity: 0 }
.peye { animation: pblink 5.5s linear infinite }
@keyframes pblink { 0% { transform: scale(1, 1) } 93% { transform: scale(1, 1) } 95.5% { transform: scale(1, 0.08) } 98% { transform: scale(1, 1) } 100% { transform: scale(1, 1) } }
`
const PIXEL_IDLE = `.psway { animation: psway 4.6s ease-in-out infinite alternate }
.phead { animation: pnod 16s ease-in-out infinite }
.pwave { animation: pwave 16s ease-in-out infinite }
.pfar { animation: pfar 4.6s ease-in-out infinite alternate }
@keyframes psway { from { transform: rotate(-1.6deg) } to { transform: rotate(1.6deg) } }
@keyframes pnod { 0% { transform: rotate(0deg) } 10% { transform: rotate(0deg) } 16% { transform: rotate(7deg) } 36% { transform: rotate(7deg) } 43% { transform: rotate(0deg) } 64% { transform: rotate(0deg) } 70% { transform: rotate(-6deg) } 84% { transform: rotate(-6deg) } 91% { transform: rotate(0deg) } 100% { transform: rotate(0deg) } }
@keyframes pwave { 0% { transform: rotate(0deg) } 13% { transform: rotate(0deg) } 18% { transform: rotate(98deg) } 21% { transform: rotate(72deg) } 24% { transform: rotate(100deg) } 27% { transform: rotate(72deg) } 30% { transform: rotate(98deg) } 36% { transform: rotate(0deg) } 100% { transform: rotate(0deg) } }
@keyframes pfar { from { transform: rotate(0deg) } to { transform: rotate(-9deg) } }
`
// One bite every 9 s: the float dips, the rod lifts, a photon leaps out and he watches it go.
const PIXEL_FISHING = `.psway { animation: pbreathe 3.6s ease-in-out infinite alternate }
.phead { transform: rotate(-5deg); animation: pwatch 9s ease-in-out infinite }
.pgaze { transform: translate(-2px, 2px); animation: pgaze 9s ease-in-out infinite }
.prod { animation: prod 9s ease-in-out infinite }
.pline { animation: pline 9s ease-in-out infinite }
.pbob { animation: pbob 9s ease-in-out infinite }
.pcatch { animation: pcatch 9s linear infinite }
@keyframes pbreathe { from { transform: scale(1, 1) } to { transform: scale(1.012, 0.985) } }
@keyframes pwatch { 0% { transform: rotate(-5deg) } 60% { transform: rotate(-5deg) } 70% { transform: rotate(-8deg) } 78% { transform: rotate(5deg) } 90% { transform: rotate(5deg) } 100% { transform: rotate(-5deg) } }
@keyframes pgaze { 0% { transform: translate(-2px, 2px) } 68% { transform: translate(-2px, 2px) } 76% { transform: translate(0px, -2px) } 90% { transform: translate(1px, -2px) } 100% { transform: translate(-2px, 2px) } }
@keyframes prod { 0% { transform: rotate(0deg) } 66% { transform: rotate(0deg) } 70% { transform: rotate(9deg) } 80% { transform: rotate(7deg) } 92% { transform: rotate(0deg) } 100% { transform: rotate(0deg) } }
@keyframes pline { 0% { transform: translate(0px, 0px) } 66% { transform: translate(0px, 0px) } 70% { transform: translate(8px, -14px) } 80% { transform: translate(6px, -11px) } 92% { transform: translate(0px, 0px) } 100% { transform: translate(0px, 0px) } }
@keyframes pbob { 0% { transform: translateY(0px) } 15% { transform: translateY(1.5px) } 30% { transform: translateY(0px) } 45% { transform: translateY(1.5px) } 56% { transform: translateY(0px) } 59% { transform: translateY(4px) } 61% { transform: translateY(0px) } 64% { transform: translateY(5px) } 68% { transform: translateY(0px) } 100% { transform: translateY(0px) } }
@keyframes pcatch { 0% { opacity: 0; transform: translate(0px, 0px) } 66% { opacity: 0; transform: translate(0px, 0px) } 68% { opacity: 1; transform: translate(0px, -24px) } 74% { opacity: 1; transform: translate(14px, -120px) } 80% { opacity: 1; transform: translate(42px, -188px) } 86% { opacity: 1; transform: translate(78px, -222px) } 94% { opacity: 0; transform: translate(124px, -240px) } 100% { opacity: 0; transform: translate(124px, -240px) } }
`
// Pixel from the side, flat on his belly, beak first, with his scarf streaming behind.
const pixelProne = () => `<g class="pprone"><path fill="url(#pbeak)" d="M78 226C62 222 46 224 38 231C44 234 50 234 54 234C48 237 44 241 43 245C56 247 72 244 82 238Z"/><path fill="#335e54" d="M74 200L46 194L66 220Z"/>
<path fill="url(#pcoat)" d="${fur(130, 217, 67, 33, 46, 4)}"/><path fill="url(#pbelly)" d="M72 232C92 222 150 224 190 214C198 226 190 246 160 250C128 254 88 250 72 232Z"/>
<path fill="url(#pcoat)" d="${fur(204, 186, 44, 40, 42, 4)}"/><path fill="none" stroke="#45776a" stroke-width="4" stroke-linecap="round" d="M196 149C190 142 184 142 178 138M200 148C194 139 190 137 186 131M205 147C202 140 199 136 198 130"/>
<path fill="url(#pbelly)" d="M222 164C206 164 198 176 200 192C202 210 216 220 230 216C242 212 248 200 246 186C244 172 234 164 222 164Z"/><ellipse cx="217" cy="203" rx="7.500" ry="5" fill="#d9926c" opacity="0.5"/>
<path fill="#a8762c" d="M240 199C248 206 256 205 260 201Z"/><path fill="url(#pbeak)" d="M239 189C250 187 260 193 266 200C256 203 246 203 239 201Z"/>
<circle cx="225" cy="185" r="8.500" fill="#142b24"/><circle cx="228" cy="181.800" r="3" fill="#fffaf0"/><circle cx="222.500" cy="188.500" r="1.400" fill="#fffaf0" opacity="0.8"/>
<g class="pstream"><path fill="#b08f4a" d="M174 184C160 174 146 182 130 172L122 178L127 183L120 189C140 196 156 190 172 198Z"/><path fill="none" stroke="#e8cf8f" stroke-width="2.400" opacity="0.8" d="M138 177L135 190M145 179L143 192"/></g>
<path fill="#c9a45c" d="M168 174C176 170 182 174 183 182C186 198 192 210 200 220C202 227 196 233 189 230C176 218 168 200 164 184C163 179 165 176 168 174Z"/><path fill="none" stroke="#f0dca4" stroke-width="2.400" stroke-linecap="round" opacity="0.7" d="M169 184L179 181M173 197L183 193M180 210L189 205"/>
<path fill="url(#pflip)" d="M158 206C146 198 118 196 98 204C90 208 91 215 99 217C118 221 146 222 158 216Z"/></g>
<g transform="translate(-30 0)"><g class="ppuff" fill="#dfeadb"><circle cx="84" cy="246" r="5"/><circle cx="70" cy="241" r="3.500"/><circle cx="206" cy="246" r="5"/><circle cx="220" cy="241" r="3.500"/><circle cx="58" cy="246" r="2.500"/></g></g>`
// Leaving, 5.6 s, once: the rod goes down, he crouches, hops, turns in the air, lands on his
// belly and slides away.
const PIXEL_LEAVING = `.pgear { opacity: 0; animation: pdrop 5.6s linear both }
.pprone, .ppuff { opacity: 0; transform-origin: 140px 250px }
.pstream { transform-origin: 174px 190px; animation: pstream 0.5s ease-in-out infinite alternate }
.ptrip { animation: phop 5.6s ease-in-out both }
.pprone { animation: pglide 5.6s linear both }
.ppuff { animation: ppuff 5.6s ease-out both }
.pshadow { animation: pgone 5.6s linear both }
.pwave { animation: pback 5.6s ease-in-out both }
.pfar { animation: pbackfar 5.6s ease-in-out both }
@keyframes pdrop { 0% { opacity: 1 } 6% { opacity: 1 } 14% { opacity: 0 } 100% { opacity: 0 } }
@keyframes phop { 0% { opacity: 1; transform: translate(0px, 0px) scale(1, 1) } 14% { transform: translate(0px, 0px) scale(1, 1) } 21% { transform: translate(0px, 0px) scale(1.07, 0.88) } 27% { transform: translate(0px, -40px) scale(0.97, 1.05) } 30% { opacity: 1; transform: translate(0px, -52px) scale(0.1, 1) } 30.1% { opacity: 0; transform: translate(0px, -52px) scale(0.1, 1) } 100% { opacity: 0; transform: translate(0px, -52px) scale(0.1, 1) } }
@keyframes pglide { 0% { opacity: 0; transform: translate(34px, -118px) scale(0.1, 1) rotate(-70deg) } 30% { opacity: 0; transform: translate(34px, -118px) scale(0.1, 1) rotate(-70deg) } 30.1% { opacity: 1; transform: translate(34px, -118px) scale(0.1, 1) rotate(-70deg) } 33% { transform: translate(26px, -112px) scale(1, 1) rotate(-60deg) } 37% { transform: translate(-4px, -66px) scale(1, 1) rotate(-22deg) } 41% { transform: translate(-30px, 0px) scale(1.06, 0.88) rotate(0deg) } 45% { transform: translate(-21px, 0px) scale(0.99, 1.03) rotate(0deg) } 50% { transform: translate(2px, 0px) scale(1, 1) rotate(0deg) } 60% { transform: translate(72px, 0px) scale(1, 1) rotate(0deg) } 75% { transform: translate(220px, 0px) scale(1, 1) rotate(0deg) } 90% { transform: translate(400px, 0px) scale(1, 1) rotate(0deg) } 100% { opacity: 1; transform: translate(510px, 0px) scale(1, 1) rotate(0deg) } }
@keyframes ppuff { 0% { opacity: 0; transform: scale(0.8, 0.8) } 40% { opacity: 0; transform: scale(0.8, 0.8) } 42% { opacity: 0.9; transform: scale(1, 1) } 52% { opacity: 0; transform: scale(1.25, 1.3) } 100% { opacity: 0; transform: scale(1.25, 1.3) } }
@keyframes pstream { from { transform: rotate(-5deg) } to { transform: rotate(6deg) } }
@keyframes pgone { 0% { opacity: 1 } 22% { opacity: 1 } 30% { opacity: 0.4 } 40% { opacity: 0.8 } 46% { opacity: 0 } 100% { opacity: 0 } }
@keyframes pback { 0% { transform: rotate(0deg) } 20% { transform: rotate(0deg) } 28% { transform: rotate(60deg) } 100% { transform: rotate(60deg) } }
@keyframes pbackfar { 0% { transform: rotate(0deg) } 20% { transform: rotate(0deg) } 28% { transform: rotate(-60deg) } 100% { transform: rotate(-60deg) } }
`
// Coming home, 8 s, once: a waddle in from the right, then a happy hop. His usual moves wait.
const WADDLE = Array.from({ length: 12 }, (_, i) => `${n1(i * 5)}% { transform: translate(${n1(230 * (1 - i / 12))}px, ${i % 2 ? -5 : 0}px) rotate(${i % 2 ? 0 : i % 4 ? 8 : -8}deg) }`).join(' ')
const PIXEL_HOME = `.ptrip, .pshadow { animation: pwaddle 8s ease-in-out both }
.pshadow { animation-name: pfollow; animation-timing-function: linear }
.pgear { animation: pready 8s linear both }
.psway, .phead, .pwave, .pfar, .pgaze, .prod, .pline, .pbob, .pcatch { animation-delay: 8s }
@keyframes pwaddle { ${WADDLE} 60% { transform: translate(0px, 0px) rotate(0deg) } 66% { transform: translate(0px, 0px) scale(1.06, 0.92) } 71% { transform: translate(0px, -20px) scale(0.97, 1.04) } 76% { transform: translate(0px, 0px) scale(1.05, 0.93) } 81% { transform: translate(0px, 0px) scale(1, 1) } 100% { transform: translate(0px, 0px) scale(1, 1) } }
@keyframes pfollow { 0% { transform: translateX(230px) } 60% { transform: translateX(0px) } 100% { transform: translateX(0px) } }
@keyframes pready { 0% { opacity: 0 } 82% { opacity: 0 } 90% { opacity: 1 } 100% { opacity: 1 } }
`
const makePixel = () => {
  const body = pixelBody()
  const head = pixelHead()
  const defs = PIXEL_DEFS()
  const draw = (css, flipper, gear) => withSinogram(scene(`${PIXEL_CSS}${css}`, kernelCorner(`${defs}${PIXEL_ICE}${PIXEL_SHADE}
<g class="ptrip"><g class="psway">${body}${PIXEL_SCARF}${head}${flipper === PIXEL_WAVER ? flipper : ''}</g></g>
${css === PIXEL_LEAVING ? pixelProne() : ''}${gear ? `<g class="pgear">${PIXEL_ROD}${PIXEL_CATCH}</g>` : ''}${flipper === PIXEL_HOLD ? `<g class="ptrip">${flipper}</g>` : ''}`)))

  return {
    svg: draw(PIXEL_IDLE, PIXEL_WAVER, false),
    working: draw(PIXEL_FISHING, PIXEL_HOLD, true),
    away: draw(PIXEL_LEAVING, PIXEL_WAVER, true),
    back: draw(`${PIXEL_IDLE}${PIXEL_HOME}`, PIXEL_WAVER, false),
    workingBack: draw(`${PIXEL_FISHING}${PIXEL_HOME}`, PIXEL_HOLD, true),
  }
}
// Gluon, a white Himalayan yak on a mountain meadow below snowy peaks and prayer flags, shaggy
// to the ground, with a woven blanket. She chews a daisy and looks at you, grazes while Claude
// works, trots off with a magnifying glass to search, and carries home a scroll.
const QUARK_DEFS = () => `<defs>${ball('qcoat', [[0, '#fbf7ec'], [0.6, '#ede5d2'], [1, '#d3c7aa']], 'cx="0.45" cy="0.25" r="0.85"')}${ball('qface', [[0, '#fdfaf2'], [1, '#e4dac3']], 'cx="0.5" cy="0.3" r="0.8"')}${ball('qnose', [[0, '#ebc3b2'], [1, '#cf9f8c']], 'cx="0.45" cy="0.3" r="0.8"')}
${gradient('qhorn', [[0, '#e9ddc2'], [0.55, '#a8957a'], [1, '#4a3d31']], 'x1="0" y1="1" x2="0" y2="0"')}${gradient('qmeadow', [[0, '#6f9f5c'], [0.35, '#4c7d4b'], [1, '#2c5540']], 'x1="0" y1="0" x2="0" y2="1"')}${ball('qshade', [[0, '#0a1d16', 0.4], [1, '#0a1d16', 0]])}${ball('qglow', [[0, '#f0dca4', 0.8], [1, '#e8cf8f', 0]])}</defs>`
const QUARK_MEADOW = `<path fill="url(#qmeadow)" d="M4 256C14 247 40 245 70 246C130 243 220 246 300 244V284H222C208 288 200 279 186 280C170 281 164 291 148 289C132 287 128 279 112 280C96 281 90 289 74 287C58 285 54 277 38 275C18 272 -6 266 4 256Z"/>`
// Blades of grass from x1 to x2, rooted near y.
const blades = (count, color, x1, x2, y, tall) => `<path fill="${color}" d="${Array.from({ length: count }, (_, i) => {
  const x = x1 + ((x2 - x1) * (i + 0.5)) / count + jitter(3)
  const top = tall * (0.6 + 0.6 * random())
  const lean = jitter(6)
  const root = y + jitter(2)

  return `M${n1(x - 2)} ${n1(root)}Q${n1(x - 1 + lean * 0.2)} ${n1(root - top * 0.6)} ${n1(x + lean)} ${n1(root - top)}Q${n1(x + 2 + lean * 0.2)} ${n1(root - top * 0.5)} ${n1(x + 2)} ${n1(root)}Z`
}).join('')}"/>`
const daisy = (x, y, size) => `<g transform="translate(${x} ${y}) scale(${size})"><g fill="#f5edd8">${[0, 60, 120, 180, 240, 300].map(turn => `<ellipse cx="0" cy="-5" rx="2.600" ry="4.200" transform="rotate(${turn})"/>`).join('')}</g><circle r="2.800" fill="#d9a93f"/></g>`
const stalk = (x, y, top) => `<path fill="none" stroke="#5d8f52" stroke-width="1.800" d="M${x} ${y}V${top}"/>${daisy(x, top, 1)}`
const quarkLeg = (x, beat, far) => `<g class="qleg ${beat}" style="transform-origin: ${x}px 206px"><path fill="${far ? '#c2b391' : '#e2d7be'}" d="M${x - 10} 208C${x - 10} 192 ${x + 10} 192 ${x + 10} 208L${x + 8} 246H${x - 8}Z"/><path fill="${far ? '#3a2f25' : '#4a3d31'}" d="M${x - 8} 242H${x + 8}L${x + 9} 252H${x - 9}Z"/></g>`
// Long hair that hangs from a curve down to near the ground.
const fringe = (count, color, x1, x2, top, bottom, width) => hairs(count, color, width, 0.9, i => {
  const x = x1 + ((x2 - x1) * (i + 0.5)) / count + jitter(2)
  const y = top(x) + jitter(3)

  return [x, y, DOWN + jitter(0.12), bottom - y + jitter(4)]
})
const belly = x => 196 + 14 * Math.sin(((x - 100) / 114) * Math.PI)
const quarkBody = () => `<g class="qtail"><path fill="none" stroke="#e2d7be" stroke-width="5" stroke-linecap="round" d="M208 170C220 176 224 190 222 204"/><path fill="#cdbf9f" d="M222 196C234 204 236 224 226 238C214 228 212 210 222 196Z"/>${hairs(9, '#f4eddd', 1.4, 0.8, i => [218 + i, 202 + i, DOWN + jitter(0.2), 24 + jitter(5)])}</g>
${quarkLeg(128, 'qb', true)}${quarkLeg(174, 'qa', true)}
<path fill="url(#qcoat)" stroke="#bcae8c" stroke-width="1.300" d="${fur(156, 186, 60, 34, 40, 7)}"/><path fill="url(#qcoat)" stroke="#bcae8c" stroke-width="1.300" d="${fur(126, 162, 34, 24, 26, 6)}"/>
${fringe(48, '#cdbf9f', 98, 214, belly, 238, 4.5)}${fringe(40, '#e3d9c3', 100, 212, x => belly(x) - 6, 234, 3.4)}${fringe(26, '#f7f1e3', 104, 208, x => belly(x) - 10, 226, 2)}
${hairs(40, '#d6c9ab', 1.2, 0.55, () => { const x = 104 + random() * 104; return [x, 156 + random() * 40, DOWN - 0.25 + jitter(0.2), 6 + random() * 5] })}
<path fill="#2f6b50" d="M140 150C156 145 178 146 192 152L196 190C180 196 158 196 144 190Z"/><path fill="none" stroke="#c9a45c" stroke-width="2.600" d="M141 158C156 153 178 154 193 160M144 182C158 187 180 187 195 182"/><path fill="none" stroke="#e8cf8f" stroke-width="2" stroke-linejoin="round" d="M146 170L152 164L158 170L164 164L170 170L176 164L182 170L188 164L193 170"/>
${[148, 158, 168, 178, 188].map(x => `<path fill="#c9a45c" d="M${x - 2} 191H${x + 2}L${x + 3} 201H${x - 3}Z"/>`).join('')}
${quarkLeg(112, 'qa', false)}${quarkLeg(192, 'qb', false)}
${fringe(16, '#cdbf9f', 100, 206, x => belly(x) - 4, 236, 3)}`
const QUARK_NECK = `<g class="qneck"><path fill="none" stroke="#ebe3d0" stroke-width="44" stroke-linecap="round" d="M122 172L96 154"/></g>`
const QUARK_BELL = `<path fill="none" stroke="#2f6b50" stroke-width="7" stroke-linecap="round" d="M134 153C130 172 124 184 110 192"/><g class="qbell"><path fill="#c9a45c" d="M113 190C121 190 122 198 124 206H102C104 198 105 190 113 190Z"/><path fill="#e8cf8f" d="M100 205H126V209H100Z"/><circle cx="113" cy="211" r="3" fill="#8a6a2c"/></g>`
const quarkEye = x => `<g class="qeye"><circle cx="${x}" cy="131" r="8" fill="#1f140c"/><circle cx="${x - 2.500}" cy="128" r="2.900" fill="#fffaf0"/><circle cx="${x + 2.600}" cy="133" r="1.300" fill="#fffaf0" opacity="0.8"/></g>`
const quarkEar = `<path fill="#e2d7be" d="M52 128C42 124 32 126 26 132C32 140 44 140 52 136Z"/><path fill="#b48f78" d="M49 130C42 128 36 129 32 133C37 137 44 137 49 135Z"/>`
const quarkHorn = '<path fill="url(#qhorn)" d="M60 108C44 106 30 96 28 80C27 72 32 66 38 66C35 74 38 84 48 90C54 93 60 96 66 98Z"/>'
const flipHead = half => `<g transform="translate(168 0) scale(-1 1)">${half}</g>`
const quarkHead = mouthful => `<g class="qhead"><g class="qtilt"><g class="qear">${quarkEar}</g>${flipHead(`<g class="qear2">${quarkEar}</g>`)}
${quarkHorn}${flipHead(quarkHorn)}
<path fill="url(#qface)" stroke="#bcae8c" stroke-width="1.300" d="${fur(84, 134, 37, 38, 30, 6)}"/>${fringe(18, '#cdbf9f', 52, 116, x => 150 + Math.abs(x - 84) * 0.3, 180, 3)}
<path fill="#ffffff" opacity="0.55" d="M84 106C92 106 96 116 95 128C94 138 92 146 84 148C76 146 74 138 73 128C72 116 76 106 84 106Z"/>
<g class="qpom"><circle cx="84" cy="98" r="9" fill="#b0574a"/>${hairs(14, '#d27a68', 1.4, 0.8, i => [84, 98, (i * Math.PI) / 7, 9])}<circle cx="81" cy="95" r="3" fill="#d98a76"/></g>
${quarkEye(68)}${quarkEye(100)}<ellipse cx="57" cy="144" rx="6" ry="4" fill="#d9926c" opacity="0.45"/><ellipse cx="111" cy="144" rx="6" ry="4" fill="#d9926c" opacity="0.45"/>
${hairs(30, '#c2b391', 2.6, 0.95, () => { const x = 60 + random() * 48; return [x, 96 + random() * 6, DOWN + (x - 84) * 0.012 + jitter(0.15), 20 + random() * 8 - Math.abs(x - 84) * 0.25] })}${hairs(20, '#f4eddd', 1.6, 0.9, () => { const x = 62 + random() * 44; return [x, 98 + random() * 6, DOWN + (x - 84) * 0.012 + jitter(0.15), 17 + random() * 7 - Math.abs(x - 84) * 0.25] })}
<g class="qchew"><path fill="url(#qnose)" d="M84 145C102 145 112 151 112 161C112 172 100 177 84 177C68 177 56 172 56 161C56 151 66 145 84 145Z"/><ellipse cx="74" cy="157" rx="3.200" ry="4" fill="#5a4030"/><ellipse cx="94" cy="157" rx="3.200" ry="4" fill="#5a4030"/><path fill="none" stroke="#5a4030" stroke-width="1.900" stroke-linecap="round" d="M72 167C77 171 91 171 96 167"/>${mouthful === 'daisy' ? `<path fill="none" stroke="#5d8f52" stroke-width="2" stroke-linecap="round" d="M72 168C60 172 50 170 42 163"/>${daisy(40, 161, 1.150)}` : ''}</g>
${mouthful === 'lens' ? QUARK_LENS : ''}${mouthful === 'scroll' ? QUARK_SCROLL : ''}</g></g>`
// Held in her mouth, over one eye, which it makes huge.
const QUARK_LENS = `<g class="qlens"><path stroke="#7d5c1f" stroke-width="6" stroke-linecap="round" d="M103 149L98 171"/><circle cx="104" cy="129" r="20" fill="#dfe9d8"/><circle cx="103" cy="130" r="13" fill="#3a2f25"/><circle cx="99" cy="125" r="4.600" fill="#fffaf0"/><circle cx="107.500" cy="135" r="2.200" fill="#fffaf0" opacity="0.8"/><circle cx="104" cy="129" r="20" fill="none" stroke="#c9a45c" stroke-width="4.500"/><path fill="none" stroke="#fffaf0" stroke-width="2" stroke-linecap="round" opacity="0.7" d="M91 121C93 117 96 115 100 114"/></g>`
const QUARK_SCROLL = `<g class="qscroll"><rect x="36" y="165" width="96" height="15" rx="7" fill="#f1e8d0" stroke="#a8925c" stroke-width="1.400"/><path fill="none" stroke="#b9a878" stroke-width="1.500" d="M44 176H124"/><ellipse cx="38" cy="172.500" rx="4.500" ry="7.500" fill="#cdbb8a"/><ellipse cx="38" cy="172.500" rx="1.800" ry="3.600" fill="#94793f"/><ellipse cx="130" cy="172.500" rx="4.500" ry="7.500" fill="#cdbb8a"/><path fill="#2f6b50" d="M114 164H120V181H114Z"/></g>`
const QUARK_SPARKS = [[58, 0], [34, 1], [92, 2]].map(([x, i]) => `<g class="qspark q${i}"><circle cx="${x}" cy="244" r="9" fill="url(#qglow)"/><circle cx="${x}" cy="244" r="2.600" fill="#f0dca4"/></g>`).join('')
const QUARK_CSS = `.qtrip, .qturn { transform-origin: 145px 252px }
.qneck { transform-origin: 122px 174px }
.qtilt { transform-origin: 96px 160px }
.qeye { transform-origin: 84px 130px; animation: qblink 5.2s linear infinite }
.qear { transform-origin: 52px 121px; animation: qear 7s ease-in-out infinite }
.qear2 { transform-origin: 52px 121px; animation: qear 9s ease-in-out 2s infinite }
.qtail { transform-origin: 206px 172px; animation: qtail 2.6s ease-in-out infinite alternate }
.qchew { transform-origin: 84px 150px; animation: qchew 1.1s ease-in-out infinite alternate }
.qbell { transform-origin: 112px 190px; animation: qbell 2.6s ease-in-out infinite alternate }
.qblade { transform-origin: 150px 256px; animation: qblade 4s ease-in-out infinite alternate }
.qspark { opacity: 0 }
.qflag { animation: qflag 3.2s ease-in-out infinite alternate }
.qpom { transform-origin: 84px 98px; animation: qbell 2.6s ease-in-out infinite alternate }
@keyframes qflag { from { transform: skewX(-6deg) } to { transform: skewX(8deg) } }
@keyframes qblink { 0% { transform: scale(1, 1) } 93% { transform: scale(1, 1) } 95.5% { transform: scale(1, 0.08) } 98% { transform: scale(1, 1) } 100% { transform: scale(1, 1) } }
@keyframes qear { 0% { transform: rotate(0deg) } 80% { transform: rotate(0deg) } 84% { transform: rotate(-16deg) } 88% { transform: rotate(6deg) } 92% { transform: rotate(-12deg) } 96% { transform: rotate(0deg) } 100% { transform: rotate(0deg) } }
@keyframes qtail { from { transform: rotate(-14deg) } to { transform: rotate(16deg) } }
@keyframes qchew { from { transform: translate(-1.2px, 0px) scale(1, 1) } to { transform: translate(1.4px, 1px) scale(1.02, 0.95) } }
@keyframes qbell { from { transform: rotate(-6deg) } to { transform: rotate(6deg) } }
@keyframes qblade { from { transform: skewX(-3deg) } to { transform: skewX(4deg) } }
`
const QUARK_IDLE = `.qtilt { animation: qtilt 15s ease-in-out infinite }
@keyframes qtilt { 0% { transform: rotate(0deg) } 14% { transform: rotate(0deg) } 21% { transform: rotate(-8deg) } 42% { transform: rotate(-8deg) } 50% { transform: rotate(0deg) } 66% { transform: rotate(0deg) } 73% { transform: rotate(7deg) } 88% { transform: rotate(7deg) } 95% { transform: rotate(0deg) } 100% { transform: rotate(0deg) } }
`
const HEAD_DOWN = 'translate(-14px, 64px) rotate(0deg)'
const NECK_DOWN = 'rotate(-80deg)'
// Head down in the grass for most of 11 s, then up for a look at you while she chews.
const QUARK_GRAZING = `.qhead { transform-origin: 84px 130px; transform: ${HEAD_DOWN}; animation: qgraze 11s ease-in-out infinite }
.qneck { transform: ${NECK_DOWN}; animation: qstretch 11s ease-in-out infinite }
.qspark { animation: qspark 6s ease-out infinite }
.q1 { animation-delay: 2.1s }
.q2 { animation-delay: 4.2s }
@keyframes qgraze { 0% { transform: ${HEAD_DOWN} } 12% { transform: translate(-19px, 61px) rotate(-5deg) } 24% { transform: ${HEAD_DOWN} } 36% { transform: translate(-8px, 61px) rotate(5deg) } 48% { transform: ${HEAD_DOWN} } 56% { transform: ${HEAD_DOWN} } 66% { transform: translate(0px, 0px) rotate(0deg) } 88% { transform: translate(0px, 0px) rotate(0deg) } 100% { transform: ${HEAD_DOWN} } }
@keyframes qstretch { 0% { transform: ${NECK_DOWN} } 56% { transform: ${NECK_DOWN} } 66% { transform: rotate(0deg) } 88% { transform: rotate(0deg) } 100% { transform: ${NECK_DOWN} } }
@keyframes qspark { 0% { opacity: 0; transform: translate(0px, 0px) } 15% { opacity: 0.9; transform: translate(-3px, -14px) } 60% { opacity: 0.7; transform: translate(7px, -70px) } 100% { opacity: 0; transform: translate(-4px, -130px) } }
`
const QUARK_STEPS = '@keyframes qstep { 0% { transform: rotate(0deg) } 25% { transform: rotate(19deg) } 75% { transform: rotate(-19deg) } 100% { transform: rotate(0deg) } }\n'
// Leaving, 5.6 s, once: her head comes up, out comes the magnifying glass, and she turns and
// trots off to find out.
const QUARK_LEAVING = `${QUARK_STEPS}.qhead { animation: qlift 5.6s ease-in-out both }
.qneck { animation: qneckup 5.6s ease-in-out both }
.qlens { transform-origin: 98px 171px; animation: qlens 5.6s ease-out both }
.qturn { animation: qturn 5.6s ease-in-out both }
.qtrip, .qshadow { animation: qleave 5.6s linear both }
.qa { animation: qstep 0.7s linear 1.8s infinite }
.qb { animation: qstep 0.7s linear 1.8s infinite reverse }
@keyframes qlift { 0% { transform: ${HEAD_DOWN} } 10% { transform: translate(0px, -3px) rotate(0deg) } 13% { transform: translate(0px, 0px) rotate(0deg) } 100% { transform: translate(0px, 0px) rotate(0deg) } }
@keyframes qneckup { 0% { transform: ${NECK_DOWN} } 10% { transform: rotate(0deg) } 100% { transform: rotate(0deg) } }
@keyframes qlens { 0% { opacity: 0; transform: rotate(-70deg) scale(0.1) } 12% { opacity: 0; transform: rotate(-70deg) scale(0.1) } 13% { opacity: 1 } 18% { transform: rotate(8deg) scale(1.08) } 21% { transform: rotate(0deg) scale(1) } 100% { opacity: 1; transform: rotate(0deg) scale(1) } }
@keyframes qturn { 0% { transform: scale(1, 1) } 27% { transform: scale(1, 1) } 34% { transform: scale(-1, 1) } 100% { transform: scale(-1, 1) } }
@keyframes qleave { 0% { transform: translate(0px, 0px) } 33% { transform: translate(0px, 0px) } ${Array.from({ length: 13 }, (_, i) => `${n1(34 + i * 5)}% { transform: translate(${n1((255 * i) / 12)}px, ${i % 2 ? -3 : 0}px) }`).join(' ')} 100% { transform: translate(290px, 0px) } }
`
// Coming home, 8 s, once: she walks in with a scroll, lays it in the grass and hops.
const quarkHome = isGrazing => `${QUARK_STEPS}.qtrip, .qshadow { animation: qhome 8s linear both }
.qhead { animation: qlay 8s ease-in-out both${isGrazing ? ', qgraze 11s ease-in-out 8s infinite' : ''} }
.qneck { animation: qbow 8s ease-in-out both${isGrazing ? ', qstretch 11s ease-in-out 8s infinite' : ''} }
.qscroll { animation: qscroll 8s linear both }
.qa { animation: qstep 0.8s linear 6 }
.qb { animation: qstep 0.8s linear 6 reverse }
.qtilt { animation-delay: 8s }
.q0 { animation-delay: 8s }
.q1 { animation-delay: 10.1s }
.q2 { animation-delay: 12.2s }
@keyframes qhome { ${Array.from({ length: 13 }, (_, i) => `${i * 5}% { transform: translate(${n1(250 * (1 - i / 12))}px, ${i % 2 ? -3 : 0}px) }`).join(' ')} 80% { transform: translate(0px, 0px) } 83% { transform: translate(0px, -13px) } 86% { transform: translate(0px, 0px) } 89% { transform: translate(0px, -8px) } 92% { transform: translate(0px, 0px) } 100% { transform: translate(0px, 0px) } }
@keyframes qlay { 0% { transform: translate(0px, 0px) rotate(0deg) } 61% { transform: translate(0px, 0px) rotate(0deg) } 69% { transform: ${HEAD_DOWN} } 72% { transform: ${HEAD_DOWN} } 79% { transform: translate(0px, 0px) rotate(0deg) } 92% { transform: translate(0px, 0px) rotate(0deg) } 100% { transform: ${isGrazing ? HEAD_DOWN : 'translate(0px, 0px) rotate(0deg)'} } }
@keyframes qbow { 0% { transform: rotate(0deg) } 61% { transform: rotate(0deg) } 69% { transform: ${NECK_DOWN} } 72% { transform: ${NECK_DOWN} } 79% { transform: rotate(0deg) } 92% { transform: rotate(0deg) } 100% { transform: ${isGrazing ? NECK_DOWN : 'rotate(0deg)'} } }
@keyframes qscroll { 0% { opacity: 1 } 69% { opacity: 1 } 72% { opacity: 0 } 100% { opacity: 0 } }
`
const FLAG_COLORS = ['#5b7fa6', '#efe8d8', '#b0574a', '#4e8a5c', '#d9a93f']
const QUARK_PEAKS = `<linearGradient id="qfar" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7d9890" stop-opacity="0.32"/><stop offset="1" stop-color="#7d9890" stop-opacity="0"/></linearGradient><linearGradient id="qnear" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5f7f76" stop-opacity="0.5"/><stop offset="0.75" stop-color="#5f7f76" stop-opacity="0.22"/><stop offset="1" stop-color="#5f7f76" stop-opacity="0"/></linearGradient><linearGradient id="qsnow" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f2f5ee" stop-opacity="0.7"/><stop offset="1" stop-color="#f2f5ee" stop-opacity="0"/></linearGradient>
<path fill="url(#qfar)" d="M-10 250C20 210 44 176 74 160C88 153 98 156 110 166C126 146 150 112 172 106C190 101 206 118 226 140C248 122 266 118 300 136V250Z"/>
<path fill="url(#qnear)" d="M-10 252C18 226 40 196 60 182C70 175 78 177 88 186C110 158 130 128 146 124C160 121 172 136 186 156C198 146 212 144 230 158C256 178 278 206 300 222V252Z"/>
<path fill="url(#qsnow)" d="M128 140C136 130 141 125 146 124C152 123 158 130 165 140C158 138 154 143 148 141C142 146 136 139 128 140Z"/><path fill="url(#qsnow)" d="M50 192C54 187 57 184 60 182C64 180 68 181 74 185C70 185 67 189 62 187C58 191 55 189 50 192Z"/><path fill="url(#qsnow)" d="M196 150C201 147 206 145 211 146C216 147 221 150 226 155C220 154 216 158 211 155C206 159 201 154 196 150Z"/>`
const QUARK_FLAGS = `<g class="qflags"><path fill="none" stroke="#b39a5e" stroke-width="1.200" d="M-10 40Q120 82 300 34"/>${Array.from({ length: 13 }, (_, i) => {
  const x = 4 + i * 22
  const t = (x + 10) / 310
  const y = (1 - t) * (1 - t) * 40 + 2 * (1 - t) * t * 82 + t * t * 34

  return `<path class="qflag" style="transform-origin: ${n1(x)}px ${n1(y)}px; animation-delay: -${n1(i * 0.37)}s" fill="${FLAG_COLORS[i % 5]}" opacity="0.85" d="M${n1(x - 6)} ${n1(y)}H${n1(x + 6)}V${n1(y + 15)}H${n1(x - 6)}Z"/>`
}).join('')}</g>`
const makeQuark = () => {
  const defs = QUARK_DEFS()
  const body = quarkBody()
  const behind = `<g class="qblade">${blades(46, '#4c7d4b', 12, 296, 249, 15)}${stalk(24, 250, 226)}</g>`
  const front = `<g class="qblade" style="animation-delay: -2s">${blades(52, '#6f9f5c', 8, 298, 258, 13)}${blades(30, '#8bb56c', 12, 296, 264, 11)}${stalk(150, 262, 242)}${stalk(236, 262, 236)}${stalk(48, 264, 246)}</g>`
  const draw = (css, mouthful, sparks = '') => withSinogram(scene(`${QUARK_CSS}${css}`, kernelCorner(`${defs}${QUARK_PEAKS}${QUARK_FLAGS}${behind}${QUARK_MEADOW}
<ellipse class="qshadow" cx="150" cy="252" rx="72" ry="5" fill="url(#qshade)"/>
<g class="qtrip"><g class="qturn">${body}${QUARK_NECK}${QUARK_BELL}${quarkHead(mouthful)}</g></g>${front}${sparks}`)))

  return {
    svg: draw(QUARK_IDLE, 'daisy'),
    working: draw(QUARK_GRAZING, '', QUARK_SPARKS),
    away: draw(QUARK_LEAVING, 'lens'),
    back: draw(`${QUARK_IDLE}${quarkHome(false)}`, 'scroll'),
    workingBack: draw(`${QUARK_GRAZING}${quarkHome(true)}`, 'scroll', QUARK_SPARKS),
  }
}
const KERNEL = { svg: owl, working: owlReading, away: owlAway, back: owlBack, workingBack: owlReadingBack }

/** Every scene by the name `/scene` takes, with the line the list shows. */
export const SCENES = {
  tree: { about: 'a ceiba whose crown is a scatter kernel, with sparks leaving it', svg: tree },
  ripples: { about: 'pencil beams landing and spreading', svg: ripples },
  orbit: { about: 'a source and detector circling a head', svg: orbit },
  sinogram: { about: 'slow sine bands', svg: sinogram },
  clean: { about: 'a hazy slice that clears', svg: clean },
  tracks: { about: 'photons scattering down both sides', svg: tracks },
  hummingbird: { about: 'a hummingbird whose wing feathers are photon tracks', svg: hummingbird },
  jaguar: { about: 'a seated jaguar with kernel spots', svg: jaguar },
  barn: { about: 'a barn owl in flight, with photon tracks in its wings', svg: barn },
  owl: {
    about: 'Kernel, who reads while Claude works and flies off to search, beside a sinogram',
    ...Object.fromEntries(Object.entries(KERNEL).map(([mood, svg]) => [mood, withSinogram(svg)])),
  },
  cat: { about: 'Scatter, whose plan to take Kernel\'s book always backfires, beside a sinogram', svg: withSinogram(routine) },
  'cat-desk': { about: 'Scatter at a drafting desk, peeking over a plan, beside a sinogram', svg: catPlots(), working: CAT_AT_WORK, away: CAT_AT_WORK, workingBack: CAT_AT_WORK },
  'owl-plain': { about: 'Kernel without the sinogram', ...KERNEL },
  penguin: { about: 'Pixel, who fishes for photons while Claude works and belly-slides off to search, beside a sinogram', ...makePixel() },
  yak: { about: 'Gluon, a white Himalayan yak who grazes while Claude works and trots off with a magnifying glass to search, beside a sinogram', ...makeQuark() },
}
