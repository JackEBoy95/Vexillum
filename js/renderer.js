// ============================================================
// VEXILLUM — SVG Renderer
// All flag layers are rendered as SVG elements
// ============================================================

let CANVAS_W = 480;
let CANVAS_H = 320;

// ---- Overlay shape renderers ----
// Each returns an SVG path/shape string that fills the flag canvas.
// All shapes accept: color, color2, opacity, params

// ---- Design versioning ----
// v2: every overlay "thickness" is a % of the SHORTER canvas side, so the same slider
// value gives the same visual thickness on every overlay. v1 designs are converted on load.
const DESIGN_VER = 2;
function _u() { return Math.min(CANVAS_W, CANVAS_H) / 100; }

const _V1_DEFAULTS = { cross: 20, nordic: 30, saltire: 15, hband: 20, vband: 20, wavyh: 15, zigzagh: 15, chevron: 30 };

function migrateDesign(d) {
  if (!d || (d.ver || 1) >= DESIGN_VER) return d;
  const sh = FLAG_SHAPES[d.flagShape || 'rect32'] || FLAG_SHAPES.rect32;
  const W = sh.w, H = sh.h, m = Math.min(W, H);
  const r1 = v => Math.round(v * 10) / 10;
  (d.layers || []).forEach(l => {
    if (l.type !== 'overlay') return;
    if (!l.params) l.params = {};
    const p = l.params;
    switch (l.shape) {
      case 'cross': case 'nordic': case 'saltire':
        p.thickness = r1((p.thickness ?? _V1_DEFAULTS[l.shape]) / m * 100); break;
      case 'hband': case 'wavyh': case 'zigzagh':
        p.thickness = r1((p.thickness ?? _V1_DEFAULTS[l.shape]) * H / m); break;
      case 'vband':
        p.thickness = r1((p.thickness ?? _V1_DEFAULTS.vband) * W / m); break;
      case 'chevron': {
        const dir = Math.round(p.direction ?? 0);
        p.thickness = r1((p.thickness ?? _V1_DEFAULTS.chevron) * (dir < 2 ? W : H) / m); break;
      }
      case 'dstripes': {
        const ref = Math.max(W, H);
        p.band    = r1((p.band    ?? 12) * ref / m);
        p.spacing = r1((p.spacing ?? 25) * ref / m);
        break;
      }
    }
  });
  d.ver = DESIGN_VER;
  return d;
}

// ---- Basic draggable shapes (used by shape-type emblems) ----
// All paths use viewBox 0 0 100 100.  fill is inherited from the parent <svg>.
const BASIC_SHAPES = {
  star5:      { label: 'Star 5pt',    path: '<polygon points="50,5 62,34 95,36 70,57 77,88 50,71 23,88 30,57 5,36 38,34"/>' },
  star6:      { label: 'Star 6pt',    path: '<g fill-rule="evenodd"><polygon points="50,6 92,72 8,72"/><polygon points="50,94 8,28 92,28"/></g>' },
  star8:      { label: 'Star 8pt',    path: '<polygon points="50,5 57,32 82,18 68,43 95,50 68,57 82,82 57,68 50,95 43,68 18,82 32,57 5,50 32,43 18,18 43,32"/>' },
  diamond:    { label: 'Diamond',     path: '<polygon points="50,4 96,50 50,96 4,50"/>' },
  circle:     { label: 'Circle',      path: '<circle cx="50" cy="50" r="46"/>' },
  moon:       { label: 'Crescent',    path: '<path fill-rule="evenodd" d="M50,8 A42,42 0 1,0 50,92 A42,42 0 1,0 50,8 M60,16 A34,34 0 1,1 60,84 A34,34 0 1,1 60,16"/>' },
  triangle:   { label: 'Triangle ▲',  path: '<polygon points="50,5 95,90 5,90"/>' },
  tridown:    { label: 'Triangle ▼',  path: '<polygon points="50,95 5,10 95,10"/>' },
  trileft:    { label: 'Triangle ◀',  path: '<polygon points="5,50 90,5 90,95"/>' },
  triright:   { label: 'Triangle ▶',  path: '<polygon points="95,50 10,5 10,95"/>' },
  square:     { label: 'Square',      path: '<rect x="6" y="6" width="88" height="88"/>' },
  cross:      { label: 'Cross',       path: '<path d="M42,5 L58,5 58,42 95,42 95,58 58,58 58,95 42,95 42,58 5,58 5,42 42,42 Z"/>' },
  crossbold:  { label: 'Bold Cross',  path: '<path d="M32,5 L68,5 68,32 95,32 95,68 68,68 68,95 32,95 32,68 5,68 5,32 32,32 Z"/>' },
  saltire:    { label: 'Saltire ✕',   path: '<path d="M0,0 L20,0 L50,30 L80,0 L100,0 L100,20 L70,50 L100,80 L100,100 L80,100 L50,70 L20,100 L0,100 L0,80 L30,50 L0,20 Z"/>' },
  chevron:    { label: 'Chevron',     path: '<path d="M20,5 L65,50 20,95 35,95 80,50 35,5 Z"/>' },
  arrowr:     { label: 'Arrow →',     path: '<path d="M5,37 L65,37 L65,18 L95,50 L65,82 L65,63 L5,63 Z"/>' },
  arrowl:     { label: 'Arrow ←',     path: '<path d="M95,37 L35,37 L35,18 L5,50 L35,82 L35,63 L95,63 Z"/>' },
  pentagon:   { label: 'Pentagon',    path: '<polygon points="50,5 95,38 77,92 23,92 5,38"/>' },
  hexagon:    { label: 'Hexagon',     path: '<polygon points="50,5 91,27 91,73 50,95 9,73 9,27"/>' },
  octagon:    { label: 'Octagon',     path: '<polygon points="30,4 70,4 96,30 96,70 70,96 30,96 4,70 4,30"/>' },
  ring:       { label: 'Ring',        path: '<path fill-rule="evenodd" d="M50,6 A44,44 0 1,0 50,94 A44,44 0 1,0 50,6 M50,24 A26,26 0 1,1 50,76 A26,26 0 1,1 50,24"/>' },
  semicircle: { label: 'Semicircle',  path: '<path d="M5,52 A45,45 0 0,1 95,52 Z"/>' },
  heart:      { label: 'Heart',        path: '<path d="M50,80 C30,70 5,55 5,38 C5,18 20,8 35,8 C45,8 50,15 50,22 C50,15 55,8 65,8 C80,8 95,18 95,38 C95,55 70,70 50,80 Z"/>' },
  oval:       { label: 'Oval',         path: '<ellipse cx="50" cy="50" rx="46" ry="30"/>' },
  wideoval:   { label: 'Wide Oval',    path: '<ellipse cx="50" cy="50" rx="46" ry="20"/>' },
  cloud:      { label: 'Cloud',        path: '<path d="M18,72 Q5,72 5,58 Q5,46 16,44 Q14,28 26,22 Q37,15 46,25 Q50,12 60,12 Q74,10 78,24 Q87,20 92,30 Q98,30 98,42 Q98,56 84,56 Q88,66 80,70 Q72,76 62,70 Q56,80 42,78 Q26,78 18,72 Z"/>' },
  starburst4: { label: '4pt Star',     path: '<polygon points="50,2 57,43 98,50 57,57 50,98 43,57 2,50 43,43"/>' },
  crown:      { label: 'Crown',        path: '<path d="M5,80 L5,62 L25,30 L40,52 L50,15 L60,52 L75,30 L95,62 L95,80 Z"/>' },
  teardrop:   { label: 'Teardrop',     path: '<path d="M50,5 C72,5 88,25 88,45 C88,68 65,88 50,95 C35,88 12,68 12,45 C12,25 28,5 50,5 Z"/>' },
  lightning:  { label: 'Lightning ⚡',  path: '<polygon points="60,4 28,52 50,52 40,96 74,44 50,44"/>' },
  arrowup:    { label: 'Arrow ↑',      path: '<path d="M37,95 L37,38 L18,38 L50,5 L82,38 L63,38 L63,95 Z"/>' },
  arrowdown:  { label: 'Arrow ↓',      path: '<path d="M37,5 L37,62 L18,62 L50,95 L82,62 L63,62 L63,5 Z"/>' },
  mapleleaf:  { label: 'Maple Leaf',  path: '<polygon points="50,2 59,20 69,15 64,46 78,32 81,40 96,37 91,56 98,60 72,79 75,88 52,84 53,99 47,99 48,84 25,88 28,79 2,60 9,56 4,37 19,40 22,32 36,46 31,15 41,20"/>' },
  moonrays:   { label: 'Rayed Crescent', path: '<path d="M4,42 A46,46 0 0 0 96,42 C88,68 69,75 50,75 C31,75 12,68 4,42 Z"/><polygon points="31.0,70.0 18.6,63.8 32.4,62.7 23.4,52.2 36.6,56.6 32.2,43.4 42.7,52.4 43.8,38.6 50.0,51.0 56.2,38.6 57.3,52.4 67.8,43.4 63.4,56.6 76.6,52.2 67.6,62.7 81.4,63.8 69.0,70.0"/>' },
  sun12:      { label: 'Sun (12 rays)', path: '<polygon points="50.0,2.0 57.5,22.0 74.0,8.4 70.5,29.5 91.6,26.0 78.0,42.5 98.0,50.0 78.0,57.5 91.6,74.0 70.5,70.5 74.0,91.6 57.5,78.0 50.0,98.0 42.5,78.0 26.0,91.6 29.5,70.5 8.4,74.0 22.0,57.5 2.0,50.0 22.0,42.5 8.4,26.0 29.5,29.5 26.0,8.4 42.5,22.0"/>' },
  shieldemb:  { label: 'Shield',       path: '<path d="M10,8 L90,8 L90,58 C90,82 70,94 50,97 C30,94 10,82 10,58 Z"/>' },
  diamondthin:{ label: 'Tall Diamond', path: '<polygon points="50,3 72,50 50,97 28,50"/>' },
  wavyband:   { label: 'Wavy Band',    path: '<path d="M0,50 Q6.25,20 12.5,50 Q18.75,80 25,50 Q31.25,20 37.5,50 Q43.75,80 50,50 Q56.25,20 62.5,50 Q68.75,80 75,50 Q81.25,20 87.5,50 Q93.75,80 100,50 L100,65 Q93.75,95 87.5,65 Q81.25,35 75,65 Q68.75,95 62.5,65 Q56.25,35 50,65 Q43.75,95 37.5,65 Q31.25,35 25,65 Q18.75,95 12.5,65 Q6.25,35 0,65 Z"/>', defaultScaleX: 5, defaultScaleY: 0.6 },
  zigzagband: { label: 'Zigzag Band',  path: '<polygon points="0,42 10,22 20,42 30,22 40,42 50,22 60,42 70,22 80,42 90,22 100,42 100,58 90,78 80,58 70,78 60,58 50,78 40,58 30,78 20,58 10,78 0,58"/>', defaultScaleX: 5, defaultScaleY: 0.6 },
  rect:       { label: 'Rectangle',   path: '<rect x="5" y="22" width="90" height="56"/>' },
  ringthin:   { label: 'Thin Ring',   path: '<path fill-rule="evenodd" d="M50,6 A44,44 0 1,0 50,94 A44,44 0 1,0 50,6 M50,12 A38,38 0 1,1 50,88 A38,38 0 1,1 50,12"/>' },
  ringdouble: { label: 'Double Ring', path: '<path fill-rule="evenodd" d="M50,4 A46,46 0 1,0 50,96 A46,46 0 1,0 50,4 M50,10 A40,40 0 1,1 50,90 A40,40 0 1,1 50,10 M50,20 A30,30 0 1,0 50,80 A30,30 0 1,0 50,20 M50,26 A24,24 0 1,1 50,74 A24,24 0 1,1 50,26"/>' },
  halfdisc:   { label: 'Half Disc',   path: '<path d="M50,6 A44,44 0 0,0 50,94 Z"/>' },
  sunrays8: { label: 'Sun (8 rays)', path: '<circle cx="50" cy="50" r="20"/><g><polygon points="50,2 54.5,27 45.5,27" transform="rotate(0.0 50 50)"/><polygon points="50,2 54.5,27 45.5,27" transform="rotate(45.0 50 50)"/><polygon points="50,2 54.5,27 45.5,27" transform="rotate(90.0 50 50)"/><polygon points="50,2 54.5,27 45.5,27" transform="rotate(135.0 50 50)"/><polygon points="50,2 54.5,27 45.5,27" transform="rotate(180.0 50 50)"/><polygon points="50,2 54.5,27 45.5,27" transform="rotate(225.0 50 50)"/><polygon points="50,2 54.5,27 45.5,27" transform="rotate(270.0 50 50)"/><polygon points="50,2 54.5,27 45.5,27" transform="rotate(315.0 50 50)"/></g>' },
  sunrays16: { label: 'Sun (16 rays)', path: '<circle cx="50" cy="50" r="22"/><g><polygon points="50,2 54.5,26 45.5,26" transform="rotate(0.0 50 50)"/><polygon points="50,2 54.5,26 45.5,26" transform="rotate(22.5 50 50)"/><polygon points="50,2 54.5,26 45.5,26" transform="rotate(45.0 50 50)"/><polygon points="50,2 54.5,26 45.5,26" transform="rotate(67.5 50 50)"/><polygon points="50,2 54.5,26 45.5,26" transform="rotate(90.0 50 50)"/><polygon points="50,2 54.5,26 45.5,26" transform="rotate(112.5 50 50)"/><polygon points="50,2 54.5,26 45.5,26" transform="rotate(135.0 50 50)"/><polygon points="50,2 54.5,26 45.5,26" transform="rotate(157.5 50 50)"/><polygon points="50,2 54.5,26 45.5,26" transform="rotate(180.0 50 50)"/><polygon points="50,2 54.5,26 45.5,26" transform="rotate(202.5 50 50)"/><polygon points="50,2 54.5,26 45.5,26" transform="rotate(225.0 50 50)"/><polygon points="50,2 54.5,26 45.5,26" transform="rotate(247.5 50 50)"/><polygon points="50,2 54.5,26 45.5,26" transform="rotate(270.0 50 50)"/><polygon points="50,2 54.5,26 45.5,26" transform="rotate(292.5 50 50)"/><polygon points="50,2 54.5,26 45.5,26" transform="rotate(315.0 50 50)"/><polygon points="50,2 54.5,26 45.5,26" transform="rotate(337.5 50 50)"/></g>' },
  starring:   { label: 'Star Ring',   path: '<path fill-rule="evenodd" d="M50,4 L59,32 88,32 65,50 74,78 50,60 26,78 35,50 12,32 41,32 Z M50,20 L56,38 74,38 61,48 66,64 50,54 34,64 39,48 26,38 44,38 Z"/>' },
};

// ---- Flag shape definitions ----
// Each shape defines coordinate space (w × h), an optional SVG clip polygon,
// and display dimensions (kept to max ~480px wide / ~380px tall).
const FLAG_SHAPES = {
  rect32: {
    label: 'Rectangle\n3:2', w: 480, h: 320, dispW: 480, dispH: 320,
    clip: null,
    icon: `<rect x="1" y="5" width="38" height="26" rx="1"/>`,
  },
  rect21: {
    label: 'Wide\n2:1', w: 480, h: 240, dispW: 480, dispH: 240,
    clip: null,
    icon: `<rect x="1" y="8" width="38" height="18" rx="1"/>`,
  },
  square: {
    label: 'Square\n1:1', w: 360, h: 360, dispW: 360, dispH: 360,
    clip: null,
    icon: `<rect x="5" y="5" width="30" height="30" rx="1"/>`,
  },
  pennant: {
    label: 'Pennant', w: 480, h: 300, dispW: 480, dispH: 300,
    clip: '0,0 480,150 0,300',
    icon: `<polygon points="0,5 40,20 0,35"/>`,
  },
  swallowtail: {
    label: 'Swallowtail', w: 480, h: 320, dispW: 480, dispH: 320,
    clip: '0,0 480,0 340,160 480,320 0,320',
    icon: `<polygon points="0,5 40,5 28,20 40,35 0,35"/>`,
  },
  shield: {
    label: 'Shield', w: 480, h: 380, dispW: 444, dispH: 352,
    clip: '0,0 480,0 480,240 240,380 0,240',
    icon: `<polygon points="2,5 38,5 38,25 20,38 2,25"/>`,
  },
  nepal: {
    label: 'Nepal\n(approx)', w: 300, h: 380, dispW: 300, dispH: 380,
    clip: '0,0 270,180 100,180 290,380 0,380',
    icon: `<polygon points="0,0 20,10 0,20 28,38 0,38"/>`,
  },
  battle: {
    label: 'Battle\nStandard', w: 360, h: 360, dispW: 360, dispH: 360,
    clip: null,
    icon: `<rect x="5" y="5" width="30" height="30" rx="1"/>`,
  },
  birdsmouth: {
    label: "Bird's\nMouth", w: 480, h: 320, dispW: 480, dispH: 320,
    clip: '0,0 480,0 480,320 0,320 60,160',
    icon: `<polygon points="0,5 40,5 40,35 0,35 5,20"/>`,
  },
  dovetail: {
    label: 'Dovetail', w: 480, h: 320, dispW: 480, dispH: 320,
    clip: '0,0 480,0 400,160 480,320 0,320',
    icon: `<polygon points="0,5 40,5 33,20 40,35 0,35"/>`,
  },
  oriflamme: {
    label: 'Oriflamme', w: 480, h: 320, dispW: 480, dispH: 320,
    clip: '0,0 440,0 480,80 440,160 480,240 440,320 0,320',
    icon: `<polygon points="0,5 36,5 40,12 36,20 40,28 36,35 0,35"/>`,
  },
  banner: {
    label: 'Banner\n(Tall)', w: 300, h: 480, dispW: 300, dispH: 480,
    clip: null,
    icon: `<rect x="8" y="2" width="24" height="36" rx="1"/>`,
  },
  lozenge: {
    label: 'Lozenge', w: 480, h: 480, dispW: 360, dispH: 360,
    clip: '240,0 480,240 240,480 0,240',
    icon: `<polygon points="20,5 35,20 20,35 5,20"/>`,
  },
  longpennant: {
    label: 'Long\nPennant', w: 600, h: 180, dispW: 480, dispH: 144,
    clip: '0,0 600,90 0,180',
    icon: `<polygon points="0,5 40,20 0,35"/>`,
  },
  curvedshield: {
    label: 'Curved\nShield', w: 480, h: 440, dispW: 444, dispH: 408,
    clipD: 'M 0,0 L 480,0 L 480,260 Q 480,420 240,440 Q 0,420 0,260 Z',
    icon: `<path d="M2,5 L38,5 L38,22 Q38,38 20,40 Q2,38 2,22 Z"/>`,
  },
  heater: {
    label: 'Heater\nShield', w: 480, h: 460, dispW: 430, dispH: 414,
    clipD: 'M 0,0 L 480,0 L 480,220 C 480,360 310,430 240,460 C 170,430 0,360 0,220 Z',
    icon: `<path d="M2,5 L38,5 L38,18 C38,30 25,37 20,39 C15,37 2,30 2,18 Z"/>`,
  },
};

// ---- Extra shapes (flag-type chart: pennons, burgees, gonfalons, bunting, banners...) ----
// Defined as a polygon ('pts') or path ('d') on a w x h canvas; display size and picker icon are derived.
(function () {
  const teeth = (n, w, h, depth) => { // zamora: sawtooth right edge
    const pts = ['0,0']; const step = h / n;
    for (let i = 0; i < n; i++) { pts.push(`${w},${(i * step).toFixed(1)}`, `${w - depth},${((i + 0.5) * step).toFixed(1)}`); }
    pts.push(`${w},${h}`, `0,${h}`); return pts.join(' ');
  };
  const S = [
    ['arc',          'Arc',               480, 320, { d: 'M0,0 Q240,40 480,10 L480,290 Q240,300 0,320 Z' }],
    ['burgee',       'Burgee',            480, 300, { pts: '0,0 480,60 240,150 480,240 0,300' }],
    ['curvy',        'Curvy',             480, 320, { d: 'M0,0 L300,0 Q480,20 480,320 L0,320 Z' }],
    ['curvyarc',     'Curvy\nArc',        480, 320, { d: 'M0,0 C150,0 380,60 480,320 L0,320 Z' }],
    ['vimpel',       'Vimpel',            240, 480, { pts: '0,0 240,0 120,480' }],
    ['windsock',     'Wind\nsock',        480, 260, { d: 'M0,0 L470,60 Q490,130 470,200 L0,260 Z' }],
    ['bunting',      'Bunting',           480, 280, { d: 'M0,0 L160,0 L80,280 Z M160,0 L320,0 L240,280 Z M320,0 L480,0 L400,280 Z' }],
    ['halfbunting',  'Half-circle\nBunting', 480, 160, { d: 'M0,0 L480,0 A80,160 0 0 1 320,0 A80,160 0 0 1 160,0 A80,160 0 0 1 0,0 Z' }],
    ['swallowtongue','Swallow-tail\n+ tongue', 480, 320, { pts: '0,0 480,0 280,106 480,160 280,214 480,320 0,320' }],
    ['swallow2tongue','Swallow-tail\n+ 2 tongues', 480, 320, { pts: '0,0 480,0 300,64 480,107 300,160 480,213 300,256 480,320 0,320' }],
    ['baronet',      'Scottish\nBaronet',  600, 200, { d: 'M0,0 L590,40 Q610,100 590,160 L0,200 Z' }],
    ['slanted',      'Slanted',           480, 320, { pts: '0,0 480,30 440,320 0,320' }],
    ['ribbon',       'Ribbon',            600, 60,  { pts: '0,0 600,0 600,60 0,60' }],
    ['vertical',     'Vertical',          240, 480, { pts: '0,0 240,0 240,480 0,480' }],
    ['curvedvertical','Curved\nVertical', 240, 480, { d: 'M0,480 L0,80 C0,20 60,0 120,0 C200,0 240,60 240,150 L240,480 Z' }],
    ['feathervertical','Feather\nVertical', 300, 480, { d: 'M0,480 C0,200 120,40 300,0 C300,200 200,420 0,480 Z' }],
    ['slantedvertical','Slanted\nVertical', 240, 480, { pts: '0,60 240,0 240,480 0,480' }],
    ['flatvertical', 'Flat\nVertical',    240, 480, { d: 'M0,480 L0,40 Q0,0 40,0 L200,0 Q240,0 240,40 L240,480 Z' }],
    ['teutonic',     'Teutonic',          480, 320, { pts: '0,0 480,0 480,100 220,120 480,140 480,180 220,200 480,220 480,320 0,320' }],
    ['mamluk',       'Mamluk',            480, 320, { pts: '0,0 480,0 480,70 300,70 300,250 480,250 480,320 0,320' }],
    ['dshape',       'D-Shape',           480, 320, { d: 'M0,0 L240,0 C400,0 480,80 480,160 C480,240 400,320 240,320 L0,320 Z' }],
    ['streamer',     'Streamer',          480, 320, { d: 'M0,0 H480 V90 H200 V130 H480 V190 H200 V230 H480 V320 H0 Z' }],
    ['roundcorners', 'Round\nCorners',    480, 320, { d: 'M0,0 L400,0 Q480,0 480,80 L480,240 Q480,320 400,320 L0,320 Z' }],
    ['raven',        'Raven\nBanner',     480, 320, { d: 'M0,0 C300,0 480,100 480,170 C400,260 200,320 0,320 Z' }],
    ['pennon',       'Pennon',            480, 300, { pts: '0,0 480,300 0,300' }],
    ['upsidepennon', 'Upside-down\nPennon', 480, 300, { pts: '0,0 480,0 0,300' }],
    ['doublepennon', 'Double\nPennon',    480, 320, { pts: '0,0 480,140 300,170 480,320 0,320' }],
    ['schwenkel',    'Schwenkel',         600, 200, { pts: '0,0 600,0 600,24 320,24 320,200 0,200' }],
    ['abnormalpennon','Abnormal\nPennon', 480, 150, { pts: '0,0 480,70 260,95 480,115 0,150' }],
    ['tampo',        'Tampo',             480, 160, { pts: '0,0 450,20 480,60 440,110 480,150 0,160' }],
    ['fanion',       'Fanion',            480, 220, { pts: '0,0 480,110 0,220' }],
    ['swing',        'Swing',             480, 320, { d: 'M0,0 L200,0 C380,0 480,120 480,320 L320,320 C320,230 250,170 0,160 Z' }],
    ['earlybanner',  'Early\nBanner',     480, 260, { pts: '0,0 480,0 480,60 320,60 320,100 480,100 480,160 320,160 320,200 480,200 480,260 0,260' }],
    ['guidon',       'Guidon',            480, 320, { pts: '0,0 480,0 480,110 380,160 480,210 480,320 0,320' }],
    ['hole',         'Flag with\na hole', 480, 320, { d: 'M0,0 H480 V320 H0 Z M240,90 A70,70 0 1 0 240,230 A70,70 0 1 0 240,90 Z' }],
    ['zamora',       'Zamora',            480, 320, { pts: teeth(8, 480, 320, 40) }],
    ['gonfalon',     'Horizontal\nGonfalon', 480, 260, { pts: '0,0 380,0 480,130 380,260 0,260' }],
  ];
  S.forEach(([id, label, w, h, g]) => {
    const k = Math.min(1, 480 / w, 480 / h);
    const ic = Math.min(34 / w, 34 / h), ox = (40 - w * ic) / 2, oy = (40 - h * ic) / 2;
    const shape = g.pts ? `<polygon points="${g.pts}"/>` : `<path d="${g.d}"/>`;
    FLAG_SHAPES[id] = {
      label, w, h, dispW: Math.round(w * k), dispH: Math.round(h * k),
      clip: g.pts || null, clipD: g.d || undefined,
      icon: `<g transform="translate(${ox.toFixed(1)},${oy.toFixed(1)}) scale(${ic.toFixed(4)})">${shape}</g>`,
    };
  });
})();

// ---- Geometry helpers for overlays ----
// Angles are degrees, 0 = straight up, increasing clockwise.
function _pol(cx, cy, r, deg) {
  const a = deg * Math.PI / 180;
  return [cx + r * Math.sin(a), cy - r * Math.cos(a)];
}
const _f = n => (Math.round(n * 100) / 100);

// Annular sector (ring segment). inner radius r<=0 gives a pie slice / disc.
function _annulusPath(cx, cy, R, r, startDeg, sweepDeg) {
  if (sweepDeg >= 359.5) {
    let d = `M ${_f(cx - R)},${_f(cy)} A ${_f(R)},${_f(R)} 0 1,0 ${_f(cx + R)},${_f(cy)} A ${_f(R)},${_f(R)} 0 1,0 ${_f(cx - R)},${_f(cy)} Z`;
    if (r > 0.01) d += ` M ${_f(cx - r)},${_f(cy)} A ${_f(r)},${_f(r)} 0 1,0 ${_f(cx + r)},${_f(cy)} A ${_f(r)},${_f(r)} 0 1,0 ${_f(cx - r)},${_f(cy)} Z`;
    return d;
  }
  const large = sweepDeg > 180 ? 1 : 0;
  const [x0, y0] = _pol(cx, cy, R, startDeg);
  const [x1, y1] = _pol(cx, cy, R, startDeg + sweepDeg);
  if (r <= 0.01) return `M ${_f(cx)},${_f(cy)} L ${_f(x0)},${_f(y0)} A ${_f(R)},${_f(R)} 0 ${large},1 ${_f(x1)},${_f(y1)} Z`;
  const [ix0, iy0] = _pol(cx, cy, r, startDeg);
  const [ix1, iy1] = _pol(cx, cy, r, startDeg + sweepDeg);
  return `M ${_f(x0)},${_f(y0)} A ${_f(R)},${_f(R)} 0 ${large},1 ${_f(x1)},${_f(y1)} L ${_f(ix1)},${_f(iy1)} A ${_f(r)},${_f(r)} 0 ${large},0 ${_f(ix0)},${_f(iy0)} Z`;
}

// Straight-edged wedge from (cx,cy) that safely covers the canvas for any span.
function _wedgePoints(cx, cy, a0, a1, reach) {
  const span = a1 - a0;
  const steps = Math.max(1, Math.ceil(span / 30));
  const each = span / steps;
  const rr = reach / Math.cos(Math.min(each, 80) * Math.PI / 360);
  let pts = `${_f(cx)},${_f(cy)}`;
  for (let i = 0; i <= steps; i++) {
    const [x, y] = _pol(cx, cy, rr, a0 + each * i);
    pts += ` ${_f(x)},${_f(y)}`;
  }
  return pts;
}

// Row of semicircular scallops along a horizontal edge, left→right (bulging up) or
// right→left (bulging down) so a closed clockwise path stays consistent.
function _scallopRow(x0, x1, y, n, up) {
  const step = (x1 - x0) / n, r = step / 2;
  let d = '';
  for (let i = 0; i < n; i++) {
    if (up) d += ` A ${_f(r)},${_f(r)} 0 0,1 ${_f(x0 + step * (i + 1))},${_f(y)}`;
    else    d += ` A ${_f(r)},${_f(r)} 0 0,1 ${_f(x1 - step * (i + 1))},${_f(y)}`;
  }
  return d;
}

const SHAPES = {
  cross: {
    label: 'Cross',
    params: { thickness: { label: 'Thickness %', min: 1, max: 40, default: 6, step: 0.5 } },
    render(c, p) {
      const t = (p.thickness ?? 6) * _u();
      const hw = CANVAS_W / 2, hh = CANVAS_H / 2;
      return `
        <rect x="${hw - t/2}" y="0" width="${t}" height="${CANVAS_H}" fill="${c.color}" opacity="${c.opacity/100}"/>
        <rect x="0" y="${hh - t/2}" width="${CANVAS_W}" height="${t}" fill="${c.color}" opacity="${c.opacity/100}"/>`;
    }
  },
  nordic: {
    label: 'Nordic Cross',
    params: {
      thickness: { label: 'Thickness %', min: 1, max: 40, default: 9, step: 0.5 },
      offset:    { label: 'Offset %',    min: 10, max: 70, default: 35 },
    },
    render(c, p) {
      const t = (p.thickness ?? 9) * _u();
      const off = (p.offset ?? 35) / 100 * CANVAS_W;
      const hh = CANVAS_H / 2;
      return `
        <rect x="${off - t/2}" y="0" width="${t}" height="${CANVAS_H}" fill="${c.color}" opacity="${c.opacity/100}"/>
        <rect x="0" y="${hh - t/2}" width="${CANVAS_W}" height="${t}" fill="${c.color}" opacity="${c.opacity/100}"/>`;
    }
  },
  saltire: {
    label: 'Saltire (X)',
    params: { thickness: { label: 'Thickness %', min: 1, max: 40, default: 5, step: 0.5 } },
    render(c, p) {
      const t = (p.thickness ?? 5) * _u();
      const diag = Math.sqrt(CANVAS_W * CANVAS_W + CANVAS_H * CANVAS_H);
      const angle1 = Math.atan2(CANVAS_W, CANVAS_H) * 180 / Math.PI;
      return `
        <g opacity="${c.opacity/100}">
          <rect x="${CANVAS_W/2 - t/2}" y="${CANVAS_H/2 - diag/2}"
                width="${t}" height="${diag}"
                transform="rotate(${angle1} ${CANVAS_W/2} ${CANVAS_H/2})"
                fill="${c.color}"/>
          <rect x="${CANVAS_W/2 - t/2}" y="${CANVAS_H/2 - diag/2}"
                width="${t}" height="${diag}"
                transform="rotate(${-angle1} ${CANVAS_W/2} ${CANVAS_H/2})"
                fill="${c.color}"/>
        </g>`;
    }
  },
  // Cross of Burgundy: a saltire made of knotted branches.
  raggedsaltire: {
    label: 'Ragged Saltire',
    params: {
      thickness: { label: 'Thickness %',  min: 1, max: 30, default: 6, step: 0.5 },
      knots:     { label: 'Knots per arm', min: 1, max: 6,  default: 3, step: 1 },
      knotSize:  { label: 'Knot length %', min: 8, max: 60, default: 24 },
    },
    render(c, p) {
      const W = CANVAS_W, H = CANVAS_H, u = _u();
      const t = (p.thickness ?? 6) * u;
      const n = Math.max(1, Math.round(p.knots ?? 3));
      const L = (p.knotSize ?? 24) * u;
      const cx = W / 2, cy = H / 2, diag = Math.hypot(W, H);
      const angle1 = Math.atan2(W, H) * 180 / Math.PI;
      let out = `<g opacity="${c.opacity/100}" fill="${c.color}">
        <rect x="${_f(cx - t/2)}" y="${_f(cy - diag/2)}" width="${_f(t)}" height="${_f(diag)}" transform="rotate(${angle1} ${cx} ${cy})"/>
        <rect x="${_f(cx - t/2)}" y="${_f(cy - diag/2)}" width="${_f(t)}" height="${_f(diag)}" transform="rotate(${-angle1} ${cx} ${cy})"/>`;
      [[1, 1], [-1, 1], [1, -1], [-1, -1]].forEach(([sx, sy]) => {
        const len = Math.hypot(W * sx, H * sy);
        const ux = W * sx / len, uy = H * sy / len;
        const armAngle = Math.atan2(uy, ux) * 180 / Math.PI;
        for (let i = 0; i < n; i++) {
          const s = (diag / 2) * (0.18 + 0.74 * (i + 0.5) / n);
          const px = cx + ux * s, py = cy + uy * s;
          const a = armAngle + (i % 2 === 0 ? 48 : -48);
          out += `<rect x="${_f(px)}" y="${_f(py - t * 0.4)}" width="${_f(L)}" height="${_f(t * 0.8)}" transform="rotate(${_f(a)} ${_f(px)} ${_f(py)})"/>`;
        }
      });
      return out + '</g>';
    }
  },
  triangle: {
    label: 'Triangle',
    params: {
      depth:  { label: 'Depth %',       min: 5,  max: 100, default: 50 },
      side:   { label: 'Side (0=L,1=R,2=T,3=B)', min: 0, max: 3, default: 0, step: 1 },
      span:   { label: 'Base size %',   min: 5,  max: 100, default: 100 },
      offset: { label: 'Base shift %',  min: -50, max: 50, default: 0 },
    },
    render(c, p) {
      const d = (p.depth ?? 50) / 100;
      const s = (p.span ?? 100) / 100;
      const sh = (p.offset ?? 0) / 100;
      const side = Math.round(p.side ?? 0);
      const W = CANVAS_W, H = CANVAS_H;
      const cy = H / 2 + sh * H, cx = W / 2 + sh * W;
      let points;
      if (side === 0)      points = `0,${cy - s*H/2} ${W*d},${cy} 0,${cy + s*H/2}`;
      else if (side === 1) points = `${W},${cy - s*H/2} ${W*(1-d)},${cy} ${W},${cy + s*H/2}`;
      else if (side === 2) points = `${cx - s*W/2},0 ${cx + s*W/2},0 ${cx},${H*d}`;
      else                 points = `${cx - s*W/2},${H} ${cx + s*W/2},${H} ${cx},${H*(1-d)}`;
      return `<polygon points="${points}" fill="${c.color}" opacity="${c.opacity/100}"/>`;
    }
  },
  chevron: {
    label: 'Chevron',
    params: {
      depth:     { label: 'Depth %',     min: 5,  max: 80,  default: 40 },
      thickness: { label: 'Thickness %', min: 1,  max: 100, default: 45 },
      direction: { label: 'Dir (0=→ 1=← 2=↓ 3=↑)', min: 0, max: 3, default: 0, step: 1 },
    },
    render(c, p) {
      const W = CANVAS_W, H = CANVAS_H;
      const dir = Math.round(p.direction ?? 0);
      const t = (p.thickness ?? 45) * _u();
      let points;
      if (dir === 0) {
        const d = (p.depth ?? 40) / 100 * W;
        points = `0,0 ${d},${H/2} 0,${H} ${t},${H} ${d+t},${H/2} ${t},0`;
      } else if (dir === 1) {
        const d = (p.depth ?? 40) / 100 * W;
        points = `${W},0 ${W-d},${H/2} ${W},${H} ${W-t},${H} ${W-d-t},${H/2} ${W-t},0`;
      } else if (dir === 2) {
        const d = (p.depth ?? 40) / 100 * H;
        points = `0,0 ${W/2},${d} ${W},0 ${W},${t} ${W/2},${d+t} 0,${t}`;
      } else {
        const d = (p.depth ?? 40) / 100 * H;
        points = `0,${H} ${W/2},${H-d} ${W},${H} ${W},${H-t} ${W/2},${H-d-t} 0,${H-t}`;
      }
      return `<polygon points="${points}" fill="${c.color}" opacity="${c.opacity/100}"/>`;
    }
  },
  canton: {
    label: 'Canton',
    params: {
      width:    { label: 'Width %',   min: 10, max: 60, default: 33 },
      height:   { label: 'Height %',  min: 10, max: 60, default: 50 },
      quadrant: { label: 'Corner (0=TL 1=TR 2=BL 3=BR)', min: 0, max: 3, default: 0, step: 1 },
    },
    render(c, p) {
      const W = CANVAS_W, H = CANVAS_H;
      const w = (p.width ?? 33) / 100 * W;
      const h = (p.height ?? 50) / 100 * H;
      const q = Math.round(p.quadrant ?? 0);
      const x = (q === 1 || q === 3) ? W - w : 0;
      const y = (q === 2 || q === 3) ? H - h : 0;
      return `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c.color}" opacity="${c.opacity/100}"/>`;
    }
  },
  diagonal: {
    label: 'Diagonal',
    params: {
      side: { label: 'Side (0=BL,1=BR,2=TL,3=TR)', min: 0, max: 3, default: 0, step: 1 },
    },
    render(c, p) {
      const side = Math.round(p.side ?? 0);
      const W = CANVAS_W, H = CANVAS_H;
      let points;
      if (side === 0)      points = `0,0 ${W},${H} 0,${H}`;
      else if (side === 1) points = `0,${H} ${W},0 ${W},${H}`;
      else if (side === 2) points = `0,0 ${W},0 0,${H}`;
      else                 points = `0,0 ${W},0 ${W},${H}`;
      return `<polygon points="${points}" fill="${c.color}" opacity="${c.opacity/100}"/>`;
    }
  },
  quarter: {
    label: 'Quarter',
    params: {
      position: { label: 'Quadrant (0-3)', min: 0, max: 3, default: 0, step: 1 },
    },
    render(c, p) {
      const pos = Math.round(p.position ?? 0);
      const W = CANVAS_W, H = CANVAS_H;
      const hw = W / 2, hh = H / 2;
      let x = 0, y = 0;
      if (pos === 1) x = hw;
      if (pos === 2) y = hh;
      if (pos === 3) { x = hw; y = hh; }
      return `<rect x="${x}" y="${y}" width="${hw}" height="${hh}" fill="${c.color}" opacity="${c.opacity/100}"/>`;
    }
  },

  hband: {
    label: 'H Band',
    params: {
      position:  { label: 'Position %',  min: 0, max: 95,  default: 40 },
      thickness: { label: 'Thickness %', min: 1, max: 100, default: 20, step: 0.5 },
    },
    render(c, p) {
      const y = (p.position ?? 40) / 100 * CANVAS_H;
      const h = (p.thickness ?? 20) * _u();
      return `<rect x="0" y="${y}" width="${CANVAS_W}" height="${h}" fill="${c.color}" opacity="${c.opacity/100}"/>`;
    }
  },
  vband: {
    label: 'V Band',
    params: {
      position:  { label: 'Position %',  min: 0, max: 95,  default: 40 },
      thickness: { label: 'Thickness %', min: 1, max: 100, default: 20, step: 0.5 },
    },
    render(c, p) {
      const x = (p.position ?? 40) / 100 * CANVAS_W;
      const w = (p.thickness ?? 20) * _u();
      return `<rect x="${x}" y="0" width="${w}" height="${CANVAS_H}" fill="${c.color}" opacity="${c.opacity/100}"/>`;
    }
  },
  border: {
    label: 'Border',
    params: {
      thickness: { label: 'Thickness %', min: 1, max: 40, default: 6, step: 0.5 },
      inset:     { label: 'Inset %',     min: 0, max: 40, default: 0, step: 0.5 },
    },
    render(c, p) {
      const u = _u();
      const t = (p.thickness ?? 6) * u;
      const i = (p.inset ?? 0) * u;
      const W = CANVAS_W, H = CANVAS_H, op = c.opacity / 100;
      return `
        <rect x="${i}" y="${i}" width="${W - 2*i}" height="${t}" fill="${c.color}" opacity="${op}"/>
        <rect x="${i}" y="${H - i - t}" width="${W - 2*i}" height="${t}" fill="${c.color}" opacity="${op}"/>
        <rect x="${i}" y="${i + t}" width="${t}" height="${H - 2*i - 2*t}" fill="${c.color}" opacity="${op}"/>
        <rect x="${W - i - t}" y="${i + t}" width="${t}" height="${H - 2*i - 2*t}" fill="${c.color}" opacity="${op}"/>`;
    }
  },
  box: {
    label: 'Box',
    params: {
      width:   { label: 'Width %',     min: 2, max: 100, default: 50 },
      height:  { label: 'Height %',    min: 2, max: 100, default: 50 },
      offsetX: { label: 'Position X',  min: -50, max: 50, default: 0 },
      offsetY: { label: 'Position Y',  min: -50, max: 50, default: 0 },
      radius:  { label: 'Corner radius %', min: 0, max: 50, default: 0 },
    },
    render(c, p) {
      const W = CANVAS_W, H = CANVAS_H;
      const w = (p.width ?? 50) / 100 * W, h = (p.height ?? 50) / 100 * H;
      const x = W / 2 + (p.offsetX ?? 0) / 100 * W - w / 2;
      const y = H / 2 + (p.offsetY ?? 0) / 100 * H - h / 2;
      const r = Math.min((p.radius ?? 0) * _u(), w / 2, h / 2);
      return `<rect x="${_f(x)}" y="${_f(y)}" width="${_f(w)}" height="${_f(h)}" rx="${_f(r)}" fill="${c.color}" opacity="${c.opacity/100}"/>`;
    }
  },
  polygon: {
    label: 'Polygon',
    params: {
      x1: { label: 'Point 1 X %', min: -20, max: 120, default: 20 }, y1: { label: 'Point 1 Y %', min: -20, max: 120, default: 20 },
      x2: { label: 'Point 2 X %', min: -20, max: 120, default: 80 }, y2: { label: 'Point 2 Y %', min: -20, max: 120, default: 20 },
      x3: { label: 'Point 3 X %', min: -20, max: 120, default: 80 }, y3: { label: 'Point 3 Y %', min: -20, max: 120, default: 80 },
      x4: { label: 'Point 4 X % (same as 3 = triangle)', min: -20, max: 120, default: 20 },
      y4: { label: 'Point 4 Y %', min: -20, max: 120, default: 80 },
    },
    render(c, p) {
      const W = CANVAS_W, H = CANVAS_H, g = (k, d) => p[k] ?? d;
      const pts = [[g('x1',20), g('y1',20)], [g('x2',80), g('y2',20)], [g('x3',80), g('y3',80)], [g('x4',20), g('y4',80)]]
        .map(([x, y]) => `${_f(x / 100 * W)},${_f(y / 100 * H)}`).join(' ');
      return `<polygon points="${pts}" fill="${c.color}" opacity="${c.opacity/100}"/>`;
    }
  },
  // Ring, disc, half ring, rainbow arc — one shape, set sweep to 360 for a full ring.
  arc: {
    label: 'Ring / Arc',
    params: {
      radius:    { label: 'Radius %',    min: 2, max: 100, default: 30 },
      thickness: { label: 'Thickness %', min: 0.5, max: 100, default: 6, step: 0.5 },
      start:     { label: 'Start angle °', min: 0, max: 359, default: 0 },
      sweep:     { label: 'Sweep °',     min: 5, max: 360, default: 360 },
      offsetX:   { label: 'Position X',  min: -50, max: 50, default: 0 },
      offsetY:   { label: 'Position Y',  min: -50, max: 50, default: 0 },
    },
    render(c, p) {
      const W = CANVAS_W, H = CANVAS_H, u = _u();
      const R = (p.radius ?? 30) * u;
      const r = Math.max(0, R - (p.thickness ?? 6) * u);
      const cx = W / 2 + (p.offsetX ?? 0) / 100 * W;
      const cy = H / 2 + (p.offsetY ?? 0) / 100 * H;
      const d = _annulusPath(cx, cy, R, r, p.start ?? 0, p.sweep ?? 360);
      return `<path d="${d}" fill="${c.color}" fill-rule="evenodd" opacity="${c.opacity/100}"/>`;
    }
  },

  wavyh: {
    label: 'Wavy Band',
    params: {
      position:  { label: 'Position %',  min: 0, max: 95, default: 40 },
      thickness: { label: 'Thickness %', min: 1, max: 60, default: 15, step: 0.5 },
      waves:     { label: 'Waves',       min: 2, max: 12, default: 5, step: 1 },
    },
    render(c, p) {
      const cy  = (p.position  ?? 40) / 100 * CANVAS_H;
      const t   = (p.thickness ?? 15) * _u();
      const n   = Math.max(2, Math.round(p.waves ?? 5));
      const step = CANVAS_W / (n * 2);
      const amp  = t * 0.55;
      let top = `M 0,${cy}`;
      for (let i = 0; i < n * 2; i++) {
        const dir = i % 2 === 0 ? -1 : 1;
        const xm = (i + 0.5) * step;
        const xe = (i + 1)   * step;
        top += ` Q ${xm},${cy + dir * amp} ${xe},${cy}`;
      }
      let bot = `L ${CANVAS_W},${cy + t}`;
      for (let i = n * 2 - 1; i >= 0; i--) {
        const dir = i % 2 === 0 ? -1 : 1;
        const xm = (i + 0.5) * step;
        const xs = i * step;
        bot += ` Q ${xm},${cy + t + dir * amp} ${xs},${cy + t}`;
      }
      return `<path d="${top} ${bot} Z" fill="${c.color}" opacity="${c.opacity/100}"/>`;
    }
  },
  zigzagh: {
    label: 'Zigzag Band',
    params: {
      position:  { label: 'Position %',  min: 0, max: 95, default: 40 },
      thickness: { label: 'Thickness %', min: 1, max: 60, default: 15, step: 0.5 },
      teeth:     { label: 'Teeth',       min: 2, max: 16, default: 6, step: 1 },
    },
    render(c, p) {
      const cy  = (p.position  ?? 40) / 100 * CANVAS_H;
      const t   = (p.thickness ?? 15) * _u();
      const n   = Math.max(2, Math.round(p.teeth ?? 6));
      const step = CANVAS_W / n;
      const amp  = t * 0.45;
      let pts = `0,${cy}`;
      for (let i = 0; i < n; i++) {
        pts += ` ${(i + 0.5) * step},${cy - amp} ${(i + 1) * step},${cy}`;
      }
      pts += ` ${CANVAS_W},${cy + t}`;
      for (let i = n - 1; i >= 0; i--) {
        pts += ` ${(i + 0.5) * step},${cy + t + amp} ${i * step},${cy + t}`;
      }
      return `<polygon points="${pts}" fill="${c.color}" opacity="${c.opacity/100}"/>`;
    }
  },
  // Band edged with semicircular scallops (horizontal or vertical).
  scallop: {
    label: 'Scallop Band',
    params: {
      position:  { label: 'Position %',  min: 0, max: 95, default: 40 },
      thickness: { label: 'Thickness %', min: 1, max: 80, default: 14, step: 0.5 },
      count:     { label: 'Scallops',    min: 2, max: 40, default: 10, step: 1 },
      edge:      { label: 'Edge (0=lower 1=upper 2=both)', min: 0, max: 2, default: 0, step: 1 },
      vertical:  { label: 'Vertical (0/1)', min: 0, max: 1, default: 0, step: 1 },
    },
    render(c, p) {
      const W = CANVAS_W, H = CANVAS_H;
      const vert = Math.round(p.vertical ?? 0) === 1;
      const L = vert ? H : W;
      const y = (p.position ?? 40) / 100 * (vert ? W : H);
      const t = (p.thickness ?? 14) * _u();
      const n = Math.max(2, Math.round(p.count ?? 10));
      const edge = Math.round(p.edge ?? 0);
      const upper = edge === 1 || edge === 2, lower = edge === 0 || edge === 2;
      let d = `M 0,${_f(y)}`;
      d += upper ? _scallopRow(0, L, y, n, true) : ` L ${_f(L)},${_f(y)}`;
      d += ` L ${_f(L)},${_f(y + t)}`;
      d += lower ? _scallopRow(0, L, y + t, n, false) : ` L 0,${_f(y + t)}`;
      d += ' Z';
      const path = `<path d="${d}" fill="${c.color}" opacity="${c.opacity/100}"/>`;
      return vert ? `<g transform="matrix(0 1 1 0 0 0)">${path}</g>` : path;
    }
  },

  rhombus: {
    label: 'Rhombus',
    params: {
      width:   { label: 'Width %',    min: 20, max: 95, default: 60 },
      height:  { label: 'Height %',   min: 20, max: 95, default: 80 },
      offsetX: { label: 'Shift X',    min: -40, max: 40, default: 0 },
      offsetY: { label: 'Shift Y',    min: -40, max: 40, default: 0 },
    },
    render(c, p) {
      const W = CANVAS_W, H = CANVAS_H;
      const w  = (p.width   ?? 60) / 100 * W;
      const h  = (p.height  ?? 80) / 100 * H;
      const cx = W / 2 + (p.offsetX ?? 0) / 100 * W;
      const cy = H / 2 + (p.offsetY ?? 0) / 100 * H;
      const pts = `${cx},${cy - h/2} ${cx + w/2},${cy} ${cx},${cy + h/2} ${cx - w/2},${cy}`;
      return `<polygon points="${pts}" fill="${c.color}" opacity="${c.opacity/100}"/>`;
    }
  },
  crescent: {
    label: 'Crescent',
    params: {
      size:    { label: 'Size %',      min: 10, max: 55, default: 28 },
      gap:     { label: 'Gap',         min: 5,  max: 95, default: 60 },
      rotate:  { label: 'Rotation °',  min: 0,  max: 359, default: 0 },
      offsetX: { label: 'Position X',  min: -40, max: 40, default: 0 },
      offsetY: { label: 'Position Y',  min: -40, max: 40, default: 0 },
    },
    render(c, p) {
      const W = CANVAS_W, H = CANVAS_H;
      const R      = (p.size ?? 28) / 100 * Math.min(W, H) / 2;
      const gap    = (p.gap  ?? 60) / 100;
      const rot    = (p.rotate ?? 0) * Math.PI / 180;
      const cx     = W / 2 + (p.offsetX ?? 0) / 100 * W;
      const cy     = H / 2 + (p.offsetY ?? 0) / 100 * H;
      const innerR = R * 0.92;
      const d      = R * gap * 1.05;
      const ix     = cx + d * Math.cos(rot);
      const iy     = cy + d * Math.sin(rot);
      const mid    = `cm-${c.id || 'x'}`;
      return `<defs><mask id="${mid}"><circle cx="${cx}" cy="${cy}" r="${R}" fill="white"/><circle cx="${ix.toFixed(2)}" cy="${iy.toFixed(2)}" r="${innerR.toFixed(2)}" fill="black"/></mask></defs><circle cx="${cx}" cy="${cy}" r="${R.toFixed(2)}" fill="${c.color}" opacity="${c.opacity/100}" mask="url(#${mid})"/>`;
    }
  },
  sash: {
    label: 'Sash',
    params: {
      thickness: { label: 'Thickness %',   min: 1, max: 60, default: 20, step: 0.5 },
      direction: { label: 'Dir (0=↘ 1=↗)', min: 0, max: 1,  default: 0, step: 1 },
    },
    render(c, p) {
      const W = CANVAS_W, H = CANVAS_H;
      const t   = (p.thickness ?? 20) * _u();
      const dir = Math.round(p.direction ?? 0);
      const diag = Math.sqrt(W * W + H * H);
      const angleDeg = Math.atan2(H, W) * 180 / Math.PI * (dir === 0 ? 1 : -1);
      const cx = W / 2, cy = H / 2;
      return `<rect x="${(cx - diag / 2).toFixed(2)}" y="${(cy - t / 2).toFixed(2)}" width="${diag.toFixed(2)}" height="${t.toFixed(2)}"
                transform="rotate(${angleDeg.toFixed(3)} ${cx} ${cy})"
                fill="${c.color}" opacity="${c.opacity / 100}"/>`;
    }
  },
  dstripes: {
    label: 'Diag Stripes',
    params: {
      angle:   { label: 'Angle °',      min: -89, max: 89, default: 45 },
      band:    { label: 'Thickness %',  min: 1, max: 60,  default: 18, step: 0.5 },
      spacing: { label: 'Spacing %',    min: 4, max: 100, default: 37.5, step: 0.5 },
    },
    render(c, p) {
      const W = CANVAS_W, H = CANVAS_H, u = _u();
      const angle   = p.angle ?? 45;
      const bandW   = (p.band    ?? 18)   * u;
      const spacing = Math.max(bandW + 1, (p.spacing ?? 37.5) * u);
      const pid = `ds_${c.id || 'x'}_${angle}`;
      return `<defs>
        <pattern id="${pid}" patternUnits="userSpaceOnUse" width="${spacing.toFixed(2)}" height="${spacing.toFixed(2)}"
                 patternTransform="rotate(${angle} ${W / 2} ${H / 2})">
          <rect width="${bandW.toFixed(2)}" height="${spacing.toFixed(2)}" fill="${c.color}"/>
        </pattern>
      </defs>
      <rect x="0" y="0" width="${W}" height="${H}" fill="url(#${pid})" opacity="${c.opacity / 100}"/>`;
    }
  },
  star: {
    label: 'Star',
    params: {
      points:  { label: 'Points',        min: 4,  max: 12, default: 5, step: 1 },
      size:    { label: 'Size %',        min: 5,  max: 70, default: 25 },
      inner:   { label: 'Inner radius %', min: 15, max: 75, default: 40 },
      offsetX: { label: 'Position X',    min: -40, max: 40, default: 0 },
      offsetY: { label: 'Position Y',    min: -40, max: 40, default: 0 },
    },
    render(c, p) {
      const W = CANVAS_W, H = CANVAS_H;
      const n      = Math.max(4, Math.round(p.points ?? 5));
      const outerR = (p.size  ?? 25) / 100 * Math.min(W, H) / 2;
      const innerR = outerR * (p.inner ?? 40) / 100;
      const cx     = W / 2 + (p.offsetX ?? 0) / 100 * W;
      const cy     = H / 2 + (p.offsetY ?? 0) / 100 * H;
      let pts = '';
      for (let i = 0; i < n * 2; i++) {
        const r     = i % 2 === 0 ? outerR : innerR;
        const angle = (i * Math.PI / n) - Math.PI / 2;
        pts += `${(cx + r * Math.cos(angle)).toFixed(2)},${(cy + r * Math.sin(angle)).toFixed(2)} `;
      }
      return `<polygon points="${pts.trim()}" fill="${c.color}" opacity="${c.opacity/100}"/>`;
    }
  },
};

// ---- Main render function ----
// Writes into an existing <svg> element.
// emblems: array of Emblem objects (rendered by emblem layer separately)

function renderFlag(svgEl, design, selectedEmblemId = null, multiSelectIds = null) {
  migrateDesign(design);
  // Determine active flag shape
  const shapeId = design.flagShape || 'rect32';
  const shape = FLAG_SHAPES[shapeId] || FLAG_SHAPES.rect32;
  CANVAS_W = shape.w;
  CANVAS_H = shape.h;

  // Update SVG element dimensions (inline style overrides CSS fixed dimensions)
  svgEl.setAttribute('viewBox', `0 0 ${shape.w} ${shape.h}`);
  svgEl.setAttribute('width',  shape.dispW);
  svgEl.setAttribute('height', shape.dispH);
  svgEl.style.width  = shape.dispW + 'px';
  svgEl.style.height = shape.dispH + 'px';
  // Resize the canvas-center wrapper to match flag width
  const ccEl = document.getElementById('canvas-center');
  if (ccEl) ccEl.style.width = shape.dispW + 'px';

  // Clear previous rendered content (layers, emblems, clip group)
  const existing = svgEl.querySelectorAll('.render-layer, .render-emblem, .render-group, .render-defs');
  existing.forEach(el => el.remove());

  // Manage defs for clip path
  let defs = svgEl.querySelector('defs');
  if (!defs) {
    defs = document.createElementNS('http://www.w3.org/2000/svg', 'defs');
    svgEl.insertBefore(defs, svgEl.firstChild);
  }
  // Remove old shape clip
  const oldClip = defs.querySelector('#flag-shape-clip');
  if (oldClip) oldClip.remove();

  if (shape.clip) {
    const clipEl = document.createElementNS('http://www.w3.org/2000/svg', 'clipPath');
    clipEl.setAttribute('id', 'flag-shape-clip');
    const poly = document.createElementNS('http://www.w3.org/2000/svg', 'polygon');
    poly.setAttribute('points', shape.clip);
    clipEl.appendChild(poly);
    defs.appendChild(clipEl);
  } else if (shape.clipD) {
    const clipEl = document.createElementNS('http://www.w3.org/2000/svg', 'clipPath');
    clipEl.setAttribute('id', 'flag-shape-clip');
    const pathEl = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    pathEl.setAttribute('d', shape.clipD);
    clipEl.appendChild(pathEl);
    defs.appendChild(clipEl);
  }

  // Create clipped group for all content
  const group = document.createElementNS('http://www.w3.org/2000/svg', 'g');
  group.classList.add('render-group');
  if (shape.clip || shape.clipD) group.setAttribute('clip-path', 'url(#flag-shape-clip)');

  // White base rect
  const base = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
  base.setAttribute('width', shape.w); base.setAttribute('height', shape.h);
  base.setAttribute('fill', 'white');
  group.appendChild(base);

  // Render layers + emblems in unified z-order
  const stackOrder = design.stackOrder || [
    ...design.layers.map(l => l.id),
    ...design.emblems.map(e => e.id),
  ];
  stackOrder.forEach(id => {
    const layer = design.layers.find(l => l.id === id);
    if (layer) {
      if (!layer.visible) return;
      const g = document.createElementNS('http://www.w3.org/2000/svg', 'g');
      g.classList.add('render-layer');
      g.dataset.layerId = layer.id;
      g.innerHTML = renderLayer(layer);
      group.appendChild(g);
      return;
    }
    const emblem = design.emblems.find(e => e.id === id);
    if (emblem) {
      const isSel      = emblem.id === selectedEmblemId;
      const isMultiSel = multiSelectIds ? multiSelectIds.has(emblem.id) : false;
      renderEmblemEl(group, emblem, isSel, isMultiSel);
    }
  });

  svgEl.appendChild(group);
}

function renderLayer(layer) {
  if (layer.type === 'hstripes')  return renderStripes(layer, false);
  if (layer.type === 'vstripes')  return renderStripes(layer, true);
  if (layer.type === 'wstripes')  return renderWaveStripes(layer, false);
  if (layer.type === 'zstripes')  return renderWaveStripes(layer, true);
  if (layer.type === 'vwstripes') return renderVWaveStripes(layer, false);
  if (layer.type === 'vzstripes') return renderVWaveStripes(layer, true);
  if (layer.type === 'sstripes')  return renderWaveStripes(layer, 'scallop');
  if (layer.type === 'vsstripes') return renderVWaveStripes(layer, 'scallop');
  if (layer.type === 'rays')      return renderRays(layer);
  if (layer.type === 'overlay')   return renderOverlay(layer);
  return '';
}

// ---- Radiating bands (sunbursts, fans) ----
// Bands share `sweep` degrees by weight, repeated `repeat` times around the origin.
function _raysOrigin(params) {
  const W = CANVAS_W, H = CANVAS_H;
  switch (Math.round(params.origin ?? 0)) {
    case 1: return [0, 0];
    case 2: return [W, 0];
    case 3: return [0, H];
    case 4: return [W, H];
    case 5: return [(params.originX ?? 50) / 100 * W, (params.originY ?? 50) / 100 * H];
    default: return [W / 2, H / 2];
  }
}

function renderRays(layer) {
  const bands = layer.bands || [];
  if (!bands.length) return '';
  const p = layer.params || {};
  const [cx, cy] = _raysOrigin(p);
  const start  = p.start ?? 0;
  const sweep  = Math.min(360, Math.max(1, p.sweep ?? 360));
  const repeat = Math.max(1, Math.round(p.repeat ?? 1));
  const gap    = Math.max(0, p.gap ?? 0);
  const total  = bands.reduce((s, b) => s + (b.weight || 1), 0);
  const reach  = Math.hypot(CANVAS_W, CANVAS_H) * 1.6;
  const cycle  = sweep / repeat;
  let out = '';
  for (let r = 0; r < repeat; r++) {
    let a = start + r * cycle;
    bands.forEach(band => {
      const span = cycle * (band.weight || 1) / total;
      const a0 = a + gap / 2, a1 = a + span - gap / 2;
      if (a1 > a0) {
        out += `<polygon points="${_wedgePoints(cx, cy, a0, a1, reach)}" fill="${band.color}" opacity="${(band.opacity ?? 100) / 100}"/>`;
      }
      a += span;
    });
  }
  return out;
}

// Returns path segments (Q or L) for a wave/zigzag boundary line.
// forward=true: left→right; forward=false: right→left
function _scallopSegH(pos, W, H, n, amp, forward) {
  const cy = pos * H, step = W / n;
  let s = '';
  if (forward) {
    for (let i = 0; i < n; i++) s += ` A ${(step / 2).toFixed(2)},${amp.toFixed(2)} 0 0,0 ${((i + 1) * step).toFixed(2)},${cy.toFixed(2)}`;
  } else {
    for (let i = n - 1; i >= 0; i--) s += ` A ${(step / 2).toFixed(2)},${amp.toFixed(2)} 0 0,1 ${(i * step).toFixed(2)},${cy.toFixed(2)}`;
  }
  return s;
}

function _scallopSegV(pos, W, H, n, amp, forward) {
  const cx = pos * W, step = H / n;
  let s = '';
  if (forward) {
    for (let i = 0; i < n; i++) s += ` A ${amp.toFixed(2)},${(step / 2).toFixed(2)} 0 0,1 ${cx.toFixed(2)},${((i + 1) * step).toFixed(2)}`;
  } else {
    for (let i = n - 1; i >= 0; i--) s += ` A ${amp.toFixed(2)},${(step / 2).toFixed(2)} 0 0,0 ${cx.toFixed(2)},${(i * step).toFixed(2)}`;
  }
  return s;
}

function _waveSeg(pos, W, H, n, amp, zigzag, forward) {
  if (zigzag === 'scallop') return _scallopSegH(pos, W, H, n * 2, amp, forward);
  const cy = pos * H;
  const step = W / (n * 2);
  let s = '';
  if (forward) {
    for (let i = 0; i < n * 2; i++) {
      const dir = i % 2 === 0 ? -1 : 1;
      const xm = ((i + 0.5) * step).toFixed(2);
      const xe = ((i + 1) * step).toFixed(2);
      const ym = (cy + dir * amp).toFixed(2);
      s += zigzag ? ` L ${xm},${ym} L ${xe},${cy.toFixed(2)}` : ` Q ${xm},${ym} ${xe},${cy.toFixed(2)}`;
    }
  } else {
    for (let i = n * 2 - 1; i >= 0; i--) {
      const dir = i % 2 === 0 ? -1 : 1;
      const xm = ((i + 0.5) * step).toFixed(2);
      const xs = (i * step).toFixed(2);
      const ym = (cy + dir * amp).toFixed(2);
      s += zigzag ? ` L ${xm},${ym} L ${xs},${cy.toFixed(2)}` : ` Q ${xm},${ym} ${xs},${cy.toFixed(2)}`;
    }
  }
  return s;
}

function renderWaveStripes(layer, zigzag) {
  const bands = layer.bands || [];
  if (!bands.length) return '';
  const W = CANVAS_W, H = CANVAS_H;
  const n   = Math.max(2, Math.round(layer.params?.waves ?? 4));
  const amp = (layer.params?.amplitude ?? 8) / 100 * H;
  const total = bands.reduce((s, b) => s + (b.weight || 1), 0);

  const bounds = [0];
  let pos = 0;
  bands.forEach(b => { pos += (b.weight || 1) / total; bounds.push(pos); });

  let out = '';
  bands.forEach((band, i) => {
    const top = bounds[i], bot = bounds[i + 1];
    const topY = (top * H).toFixed(2), botY = (bot * H).toFixed(2);
    let d;
    if (bands.length === 1) {
      d = `M 0,0 L ${W},0 L ${W},${H} L 0,${H} Z`;
    } else if (i === 0) {
      d = `M 0,0 L ${W},0 L ${W},${botY}${_waveSeg(bot, W, H, n, amp, zigzag, false)} Z`;
    } else if (i === bands.length - 1) {
      d = `M 0,${topY}${_waveSeg(top, W, H, n, amp, zigzag, true)} L ${W},${H} L 0,${H} Z`;
    } else {
      d = `M 0,${topY}${_waveSeg(top, W, H, n, amp, zigzag, true)} L ${W},${botY}${_waveSeg(bot, W, H, n, amp, zigzag, false)} Z`;
    }
    out += `<path d="${d}" fill="${band.color}" opacity="${(band.opacity ?? 100) / 100}"/>`;
  });
  return out;
}

// Vertical wave/zigzag boundary: top→bottom (forward=true) or bottom→top (false)
function _waveSegV(pos, W, H, n, amp, zigzag, forward) {
  if (zigzag === 'scallop') return _scallopSegV(pos, W, H, n * 2, amp, forward);
  const cx = pos * W;
  const step = H / (n * 2);
  let s = '';
  if (forward) {
    for (let i = 0; i < n * 2; i++) {
      const dir = i % 2 === 0 ? -1 : 1;
      const ym = ((i + 0.5) * step).toFixed(2), ye = ((i + 1) * step).toFixed(2);
      const xm = (cx + dir * amp).toFixed(2);
      s += zigzag ? ` L ${xm},${ym} L ${cx.toFixed(2)},${ye}` : ` Q ${xm},${ym} ${cx.toFixed(2)},${ye}`;
    }
  } else {
    for (let i = n * 2 - 1; i >= 0; i--) {
      const dir = i % 2 === 0 ? -1 : 1;
      const ym = ((i + 0.5) * step).toFixed(2), ys = (i * step).toFixed(2);
      const xm = (cx + dir * amp).toFixed(2);
      s += zigzag ? ` L ${xm},${ym} L ${cx.toFixed(2)},${ys}` : ` Q ${xm},${ym} ${cx.toFixed(2)},${ys}`;
    }
  }
  return s;
}

function renderVWaveStripes(layer, zigzag) {
  const bands = layer.bands || [];
  if (!bands.length) return '';
  const W = CANVAS_W, H = CANVAS_H;
  const n   = Math.max(2, Math.round(layer.params?.waves ?? 4));
  const amp = (layer.params?.amplitude ?? 8) / 100 * W;
  const total = bands.reduce((s, b) => s + (b.weight || 1), 0);
  const bounds = [0]; let pos = 0;
  bands.forEach(b => { pos += (b.weight || 1) / total; bounds.push(pos); });
  let out = '';
  bands.forEach((band, i) => {
    const lft = bounds[i], rgt = bounds[i + 1];
    const lftX = (lft * W).toFixed(2), rgtX = (rgt * W).toFixed(2);
    let d;
    if (bands.length === 1) {
      d = `M 0,0 L ${W},0 L ${W},${H} L 0,${H} Z`;
    } else if (i === 0) {
      d = `M 0,0 L ${rgtX},0${_waveSegV(rgt, W, H, n, amp, zigzag, true)} L 0,${H} Z`;
    } else if (i === bands.length - 1) {
      d = `M ${lftX},0${_waveSegV(lft, W, H, n, amp, zigzag, true)} L ${W},${H} L ${W},0 Z`;
    } else {
      d = `M ${lftX},0${_waveSegV(lft, W, H, n, amp, zigzag, true)} L ${rgtX},${H}${_waveSegV(rgt, W, H, n, amp, zigzag, false)} Z`;
    }
    out += `<path d="${d}" fill="${band.color}" opacity="${(band.opacity ?? 100) / 100}"/>`;
  });
  return out;
}

function _patternDef(id, type, color, bg) {
  // Returns an SVG <pattern> definition string for hatch/dots/checker fills
  const c = color, b = bg || 'transparent';
  if (type === 'hatch45') return `<pattern id="${id}" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(0)"><rect width="8" height="8" fill="${b}"/><line x1="0" y1="0" x2="8" y2="8" stroke="${c}" stroke-width="2"/></pattern>`;
  if (type === 'hatch-h') return `<pattern id="${id}" width="8" height="8" patternUnits="userSpaceOnUse"><rect width="8" height="8" fill="${b}"/><line x1="0" y1="4" x2="8" y2="4" stroke="${c}" stroke-width="2"/></pattern>`;
  if (type === 'hatch-v') return `<pattern id="${id}" width="8" height="8" patternUnits="userSpaceOnUse"><rect width="8" height="8" fill="${b}"/><line x1="4" y1="0" x2="4" y2="8" stroke="${c}" stroke-width="2"/></pattern>`;
  if (type === 'crosshatch') return `<pattern id="${id}" width="8" height="8" patternUnits="userSpaceOnUse"><rect width="8" height="8" fill="${b}"/><line x1="0" y1="0" x2="8" y2="8" stroke="${c}" stroke-width="1.5"/><line x1="8" y1="0" x2="0" y2="8" stroke="${c}" stroke-width="1.5"/></pattern>`;
  if (type === 'dots')  return `<pattern id="${id}" width="10" height="10" patternUnits="userSpaceOnUse"><rect width="10" height="10" fill="${b}"/><circle cx="5" cy="5" r="2.5" fill="${c}"/></pattern>`;
  if (type === 'checker') return `<pattern id="${id}" width="16" height="16" patternUnits="userSpaceOnUse"><rect width="16" height="16" fill="${b}"/><rect x="0" y="0" width="8" height="8" fill="${c}"/><rect x="8" y="8" width="8" height="8" fill="${c}"/></pattern>`;
  return null;
}

function renderStripes(layer, vertical) {
  const bands = layer.bands || [];
  if (!bands.length) return '';
  const total = bands.reduce((s, b) => s + (b.weight || 1), 0);
  let defs = '';
  let out = '';
  let pos = 0;
  bands.forEach((band, i) => {
    const size = (band.weight || 1) / total;
    let fill = band.color;
    if (band.gradient && band.gradientEnd) {
      const gradId = `stripe-grad-${layer.id}-${i}`;
      const [x1,y1,x2,y2] = vertical ? ['0%','0%','0%','100%'] : ['0%','0%','100%','0%'];
      defs += `<linearGradient id="${gradId}" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}">
        <stop offset="0%" stop-color="${band.color}"/>
        <stop offset="100%" stop-color="${band.gradientEnd}"/>
      </linearGradient>`;
      fill = `url(#${gradId})`;
    } else if (band.pattern && band.pattern !== 'solid') {
      const patId = `stripe-pat-${layer.id}-${i}`;
      const patDef = _patternDef(patId, band.pattern, band.color, band.patternBg || 'transparent');
      if (patDef) { defs += patDef; fill = `url(#${patId})`; }
    }
    const op = (band.opacity ?? 100) / 100;
    if (vertical) {
      const x = pos * CANVAS_W;
      const w = size * CANVAS_W;
      out += `<rect x="${x}" y="0" width="${w}" height="${CANVAS_H}" fill="${fill}" opacity="${op}"/>`;
    } else {
      const y = pos * CANVAS_H;
      const h = size * CANVAS_H;
      out += `<rect x="0" y="${y}" width="${CANVAS_W}" height="${h}" fill="${fill}" opacity="${op}"/>`;
    }
    pos += size;
  });
  return defs ? `<defs>${defs}</defs>${out}` : out;
}

function renderOverlay(layer) {
  const shape = SHAPES[layer.shape];
  if (!shape) return '';
  const content = shape.render(
    { color: layer.color || '#ffffff', color2: layer.color2 || '#000000', opacity: layer.opacity ?? 100, id: layer.id },
    layer.params || {}
  );
  const region = layer.clipRegion;
  if (!region || region === 'full') return content;
  const clipId  = `cr-${layer.id}`;
  const clipDef = _clipRegionPath(region, CANVAS_W, CANVAS_H);
  if (!clipDef) return content;
  return `<defs><clipPath id="${clipId}"><path d="${clipDef}"/></clipPath></defs><g clip-path="url(#${clipId})">${content}</g>`;
}

function _clipRegionPath(region, W, H) {
  const hw = W / 2, hh = H / 2;
  switch (region) {
    case 'top':    return `M0,0 L${W},0 L${W},${hh} L0,${hh} Z`;
    case 'bottom': return `M0,${hh} L${W},${hh} L${W},${H} L0,${H} Z`;
    case 'left':   return `M0,0 L${hw},0 L${hw},${H} L0,${H} Z`;
    case 'right':  return `M${hw},0 L${W},0 L${W},${H} L${hw},${H} Z`;
    case 'tl':     return `M0,0 L${hw},0 L${hw},${hh} L0,${hh} Z`;
    case 'tr':     return `M${hw},0 L${W},0 L${W},${hh} L${hw},${hh} Z`;
    case 'bl':     return `M0,${hh} L${hw},${hh} L${hw},${H} L0,${H} Z`;
    case 'br':     return `M${hw},${hh} L${W},${hh} L${W},${H} L${hw},${H} Z`;
    default:       return null;
  }
}

// ---- Emblem rendering ----
// emblem.x/y are % of canvas; emblem.size is % of canvas width

function renderEmblemEl(svgEl, emblem, selected, multiSelected) {
  if (emblem.hidden) return;
  const copies = typeof repeatPositions === 'function' && emblem.type !== 'group' ? repeatPositions(emblem) : null;
  if (copies) {
    copies.forEach(([x, y]) => renderEmblemEl(svgEl, { ...emblem, x, y, repeat: null }, false, false));
    if (selected || multiSelected) {
      // one outline around the whole grid (resize with the size slider)
      const halfW = emblem.size / 200 * CANVAS_W * (emblem.scaleX || 1), halfH = emblem.size / 200 * CANVAS_W * (emblem.scaleY || 1);
      const xs = copies.map(c => c[0] / 100 * CANVAS_W), ys = copies.map(c => c[1] / 100 * CANVAS_H);
      const box = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
      box.setAttribute('x', Math.min(...xs) - halfW); box.setAttribute('y', Math.min(...ys) - halfH);
      box.setAttribute('width', Math.max(...xs) - Math.min(...xs) + halfW * 2);
      box.setAttribute('height', Math.max(...ys) - Math.min(...ys) + halfH * 2);
      box.setAttribute('fill', 'none'); box.setAttribute('stroke', '#2563EB');
      box.setAttribute('stroke-width', '1.5'); box.setAttribute('stroke-dasharray', '5 3');
      box.classList.add('render-emblem'); box.style.pointerEvents = 'none';
      svgEl.appendChild(box);
    }
    return;
  }
  const g = document.createElementNS('http://www.w3.org/2000/svg', 'g');
  g.classList.add('render-emblem');
  g.dataset.emblemId = emblem.id;
  if (emblem.opacity != null && emblem.opacity < 100) {
    g.setAttribute('opacity', emblem.opacity / 100);
  }

  const px    = emblem.x / 100 * CANVAS_W;
  const py    = emblem.y / 100 * CANVAS_H;
  const sz    = emblem.size / 100 * CANVAS_W;
  const sxm   = emblem.scaleX || 1;   // width multiplier
  const sym   = emblem.scaleY || 1;   // height multiplier
  const w     = sz * sxm;             // actual display width
  const h     = sz * sym;             // actual display height
  const half  = sz / 2;               // kept for backward compat (uniform handles)
  const halfW = w / 2;
  const halfH = h / 2;

  // ---- Group emblem — render children as a unit ----
  if (emblem.type === 'group' && Array.isArray(emblem.children)) {
    emblem.children.forEach(child => _renderGroupChild(g, child));

    // Bounding box for hitbox + selection
    const bounds = emblem.children.filter(c => !c.hidden).map(c => {
      const cx = c.x / 100 * CANVAS_W;
      const cy = c.y / 100 * CANVAS_H;
      const h  = (c.size / 100 * CANVAS_W) / 2;
      return { x1: cx - h, y1: cy - h, x2: cx + h, y2: cy + h };
    });
    if (bounds.length > 0) {
      const bx1 = Math.min(...bounds.map(b => b.x1));
      const by1 = Math.min(...bounds.map(b => b.y1));
      const bx2 = Math.max(...bounds.map(b => b.x2));
      const by2 = Math.max(...bounds.map(b => b.y2));
      const hitbox = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
      hitbox.setAttribute('x', bx1); hitbox.setAttribute('y', by1);
      hitbox.setAttribute('width', bx2 - bx1); hitbox.setAttribute('height', by2 - by1);
      hitbox.setAttribute('fill', 'transparent');
      hitbox.classList.add('emblem-hitbox');
      g.appendChild(hitbox);
      if (selected || multiSelected) {
        const selR = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
        selR.setAttribute('x', bx1 - 2); selR.setAttribute('y', by1 - 2);
        selR.setAttribute('width', bx2 - bx1 + 4); selR.setAttribute('height', by2 - by1 + 4);
        selR.setAttribute('fill', 'none');
        selR.setAttribute('stroke', selected ? '#2563EB' : '#06B6D4');
        selR.setAttribute('stroke-width', '1.5');
        selR.setAttribute('stroke-dasharray', '5 3');
        selR.style.pointerEvents = 'none';
        g.appendChild(selR);
      }
    }
    svgEl.appendChild(g);
    return;
  }

  // Build transform: translate to position, rotate, then flip
  const sx = emblem.flipX ? -1 : 1;
  const sy = emblem.flipY ? -1 : 1;
  g.setAttribute('transform',
    `translate(${px},${py}) rotate(${emblem.rotate || 0}) scale(${sx},${sy})`);

  // Flag-inside-a-flag (e.g. the Union Jack on Australia): a whole design drawn as one symbol
  if (emblem.type === 'design' && emblem.inner) {
    const shape = FLAG_SHAPES[emblem.inner.flagShape] || FLAG_SHAPES.rect32;
    const iw = w, ih = w * shape.h / shape.w * (sym / sxm);
    const inner = { ...emblem.inner, emblems: (emblem.inner.emblems || []).map(e =>
      (!e._svgContent && e.slug && !e.type) ? { ...e, _svgContent: getIconSvg(e.slug) } : e) };
    const nested = makeThumbnail(inner);
    nested.setAttribute('x', -iw / 2); nested.setAttribute('y', -ih / 2);
    nested.setAttribute('width', iw); nested.setAttribute('height', ih);
    nested.setAttribute('preserveAspectRatio', 'none');
    nested.style.pointerEvents = 'none';
    nested.querySelectorAll('.render-emblem').forEach(n => { n.classList.remove('render-emblem'); delete n.dataset.emblemId; });
    g.appendChild(nested);
    g.appendChild(_makeHitbox(iw / 2, ih / 2));
    if (selected) _appendEmblemHandles(g, iw / 2, ih / 2);
    svgEl.appendChild(g);
    return;
  }

  // Shape emblem — render a basic geometric shape
  if (emblem.type === 'shape') {
    const shapeDef = BASIC_SHAPES[emblem.shapeKey];
    if (shapeDef) {
      const icon = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
      icon.setAttribute('x', -halfW);
      icon.setAttribute('y', -halfH);
      icon.setAttribute('width', w);
      icon.setAttribute('height', h);
      icon.setAttribute('viewBox', '0 0 100 100');
      icon.setAttribute('preserveAspectRatio', 'none');
      icon.setAttribute('overflow', 'visible');
      icon.setAttribute('fill', emblem.fg || '#ffffff');
      if (emblem.strokeColor && emblem.strokeWidth > 0) {
        // Scale stroke width to viewBox units so it looks consistent at any size
        const sw = (emblem.strokeWidth / Math.min(w, h)) * 100;
        icon.setAttribute('stroke', emblem.strokeColor);
        icon.setAttribute('stroke-width', sw);
        icon.setAttribute('paint-order', 'stroke fill');
      }
      icon.innerHTML = shapeDef.path;
      g.appendChild(icon);
    }
    const hitbox = _makeHitbox(halfW, halfH);
    g.appendChild(hitbox);
    if (multiSelected && !selected) {
      const msRect = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
      msRect.setAttribute('x', -halfW); msRect.setAttribute('y', -halfH);
      msRect.setAttribute('width', w); msRect.setAttribute('height', h);
      msRect.setAttribute('fill', 'none'); msRect.setAttribute('stroke', '#06B6D4');
      msRect.setAttribute('stroke-width', '1.5'); msRect.setAttribute('stroke-dasharray', '4 3');
      msRect.style.pointerEvents = 'none';
      g.appendChild(msRect);
    }
    if (selected) _appendEmblemHandles(g, halfW, halfH);
    svgEl.appendChild(g);
    return;
  }

  // Text emblem — render as SVG text
  if (emblem.type === 'text') {
    _renderTextContent(g, emblem, sz, svgEl);
    const estW = Math.max(w, (emblem.text || '').length * sz * 0.55);
    const estH = h;
    const hitbox = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
    hitbox.setAttribute('x', -estW/2); hitbox.setAttribute('y', -estH/2);
    hitbox.setAttribute('width', estW); hitbox.setAttribute('height', estH);
    hitbox.setAttribute('fill', 'transparent');
    hitbox.classList.add('emblem-hitbox');
    g.appendChild(hitbox);
    if (selected) _appendEmblemHandles(g, estW/2, estH/2);
    svgEl.appendChild(g);
    return;
  }

  // Background rect
  if (emblem.bg && emblem.bg !== 'transparent') {
    const bg = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
    bg.setAttribute('x', -halfW); bg.setAttribute('y', -halfH);
    bg.setAttribute('width', w); bg.setAttribute('height', h);
    bg.setAttribute('fill', emblem.bg);
    g.appendChild(bg);
  }

  // Icon content (inline SVG)
  if (emblem._svgContent) {
    let svgSrc = _sanitizeHeraldicSvg(emblem._svgContent);
    // Legacy per-colour remap (still honoured for old saved designs)
    if (emblem.heraldic && emblem.heraldColours && Object.keys(emblem.heraldColours).length > 0 && !emblem.tintColor) {
      svgSrc = _applyHeraldicColourMap(svgSrc, emblem.heraldColours);
    }
    const div = document.createElement('div');
    div.innerHTML = svgSrc;
    const inner = div.querySelector('svg');
    if (inner) {
      const icon = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
      icon.setAttribute('x', -halfW); icon.setAttribute('y', -halfH);
      icon.setAttribute('width', w); icon.setAttribute('height', h);
      const vb = inner.getAttribute('viewBox') ||
        `0 0 ${inner.getAttribute('width') || 512} ${inner.getAttribute('height') || 512}`;
      icon.setAttribute('viewBox', vb);
      // Heraldic: preserve aspect ratio so proportions aren't distorted
      icon.setAttribute('preserveAspectRatio', emblem.heraldic ? 'xMidYMid meet' : 'none');
      icon.setAttribute('overflow', 'visible');
      icon.innerHTML = emblem.heraldic ? inner.innerHTML : _stripFills(inner.innerHTML);
      if (emblem.heraldic && emblem.tintColor) {
        const tc = /^#[0-9a-fA-F]{6}$/.test(emblem.tintColor) ? emblem.tintColor : '#c8960c';
        const prims = _tintFilterPrimitives(tc, emblem.tintDetail);
        const fid = `ht${emblem.id.replace(/-/g,'')}`;
        const defs = document.createElementNS('http://www.w3.org/2000/svg','defs');
        defs.innerHTML = `<filter id="${fid}" color-interpolation-filters="sRGB">${prims}</filter>`;
        icon.insertBefore(defs, icon.firstChild);
        icon.setAttribute('filter', `url(#${fid})`);
      } else if (!emblem.heraldic) {
        icon.setAttribute('fill', emblem.fg || '#ffffff');
      }
      if (emblem.strokeColor && emblem.strokeWidth > 0) {
        icon.setAttribute('stroke', emblem.strokeColor);
        icon.setAttribute('stroke-width', emblem.strokeWidth);
        icon.setAttribute('paint-order', 'stroke fill');
      }
      g.appendChild(icon);
    }
  }

  const hitbox = _makeHitbox(halfW, halfH);
  g.appendChild(hitbox);
  if (multiSelected && !selected) {
    const msRect = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
    msRect.setAttribute('x', -halfW); msRect.setAttribute('y', -halfH);
    msRect.setAttribute('width', w); msRect.setAttribute('height', h);
    msRect.setAttribute('fill', 'none');
    msRect.setAttribute('stroke', '#06B6D4');
    msRect.setAttribute('stroke-width', '1.5');
    msRect.setAttribute('stroke-dasharray', '4 3');
    msRect.style.pointerEvents = 'none';
    g.appendChild(msRect);
  }
  if (selected) _appendEmblemHandles(g, halfW, halfH);
  svgEl.appendChild(g);
}

// ---- Strip undeclared XML namespace prefixes from heraldic SVG source ----
// XMLSerializer will error if elements carry inkscape:/sodipodi:/rdf: attributes
// whose namespaces aren't declared on the outer SVG. Strip them pre-parse.
function _sanitizeHeraldicSvg(svgStr) {
  return svgStr
    .replace(/<metadata[\s\S]*?<\/metadata>/gi, '')
    .replace(/<sodipodi:namedview[\s\S]*?<\/sodipodi:namedview>/gi, '')
    .replace(/<sodipodi:namedview[^>]*\/>/gi, '')
    .replace(/\s+inkscape:[a-zA-Z\-]+="[^"]*"/g, '')
    .replace(/\s+sodipodi:[a-zA-Z\-]+="[^"]*"/g, '')
    .replace(/\s+xmlns:inkscape="[^"]*"/g, '')
    .replace(/\s+xmlns:sodipodi="[^"]*"/g, '')
    .replace(/\s+xmlns:rdf="[^"]*"/g, '')
    .replace(/\s+xmlns:dc="[^"]*"/g, '')
    .replace(/\s+xmlns:cc="[^"]*"/g, '');
}

// ---- Transparent hitbox for mouse events ----
function _makeHitbox(halfW, halfH) {
  if (halfH === undefined) halfH = halfW;
  const h = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
  h.setAttribute('x', -halfW); h.setAttribute('y', -halfH);
  h.setAttribute('width', halfW * 2); h.setAttribute('height', halfH * 2);
  h.setAttribute('fill', 'transparent');
  h.classList.add('emblem-hitbox');
  return h;
}

// Remove baked-in fills so the emblem's own colour (fg) is what you see. Keeps fill="none" (line art).
function _stripFills(markup) {
  return markup
    .replace(/\sfill="(?!none")[^"]*"/gi, '')
    .replace(/\sfill='(?!none')[^']*'/gi, '')
    .replace(/(style="[^"]*?)fill\s*:\s*(?!none)[^;"]*;?/gi, '$1')
    .replace(/\sfill-opacity="[^"]*"/gi, '');
}

// Heraldic charges are multi-coloured artwork. "Keep detail" (the default) turns it to greyscale, lifts
// light areas to full white, then multiplies by the tint, so those areas are exactly the chosen colour.
// The lift must happen BEFORE the tint, otherwise channels clip and the hue shifts (gold -> yellow).
// Unticked = one flat exact colour (alpha kept).
function _tintFilterPrimitives(hex, detail) {
  const r = parseInt(hex.slice(1,3),16)/255, g = parseInt(hex.slice(3,5),16)/255, b = parseInt(hex.slice(5,7),16)/255;
  const m = v => `<feColorMatrix type="matrix" values="${v}"/>`;
  if (detail === false) return m(`0 0 0 0 ${r}  0 0 0 0 ${g}  0 0 0 0 ${b}  0 0 0 1 0`);
  const k = 1.5, gray = `${.299*k} ${.587*k} ${.114*k} 0 0`;
  return m(`${gray}  ${gray}  ${gray}  0 0 0 1 0`) + m(`${r} 0 0 0 0  0 ${g} 0 0 0  0 0 ${b} 0 0  0 0 0 1 0`);
}

// ---- Render a single emblem as a group child (no data-emblem-id, no handles) ----
function _renderGroupChild(parentG, child) {
  if (child.hidden) return;
  const px   = child.x    / 100 * CANVAS_W;
  const py   = child.y    / 100 * CANVAS_H;
  const sz   = child.size / 100 * CANVAS_W;
  const half = sz / 2;
  const sx   = child.flipX ? -1 : 1;
  const sy   = child.flipY ? -1 : 1;

  const cg = document.createElementNS('http://www.w3.org/2000/svg', 'g');
  cg.classList.add('group-child');
  cg.setAttribute('transform', `translate(${px},${py}) rotate(${child.rotate||0}) scale(${sx},${sy})`);

  if (child.type === 'shape') {
    const shapeDef = BASIC_SHAPES[child.shapeKey];
    if (shapeDef) {
      const icon = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
      icon.setAttribute('x', -half); icon.setAttribute('y', -half);
      icon.setAttribute('width', sz); icon.setAttribute('height', sz);
      icon.setAttribute('viewBox', '0 0 100 100');
      icon.setAttribute('fill', child.fg || '#ffffff');
      icon.innerHTML = shapeDef.path;
      cg.appendChild(icon);
    }
  } else if (child.type === 'text') {
    _renderTextContent(cg, child, sz, svgEl);
  } else {
    if (child.bg && child.bg !== 'transparent') {
      const bg = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
      bg.setAttribute('x', -half); bg.setAttribute('y', -half);
      bg.setAttribute('width', sz); bg.setAttribute('height', sz);
      bg.setAttribute('fill', child.bg);
      cg.appendChild(bg);
    }
    if (child._svgContent) {
      let svgSrc = _sanitizeHeraldicSvg(child._svgContent);
      if (child.heraldic && child.heraldColours && Object.keys(child.heraldColours).length > 0 && !child.tintColor) {
        svgSrc = _applyHeraldicColourMap(svgSrc, child.heraldColours);
      }
      const div = document.createElement('div');
      div.innerHTML = svgSrc;
      const inner = div.querySelector('svg');
      if (inner) {
        const icon = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
        icon.setAttribute('x', -half); icon.setAttribute('y', -half);
        icon.setAttribute('width', sz); icon.setAttribute('height', sz);
        const vb = inner.getAttribute('viewBox') ||
          `0 0 ${inner.getAttribute('width')||512} ${inner.getAttribute('height')||512}`;
        icon.setAttribute('viewBox', vb);
        icon.setAttribute('preserveAspectRatio', child.heraldic ? 'xMidYMid meet' : 'none');
        icon.innerHTML = child.heraldic ? inner.innerHTML : _stripFills(inner.innerHTML);
        if (child.heraldic && child.tintColor) {
          const tc = /^#[0-9a-fA-F]{6}$/.test(child.tintColor) ? child.tintColor : '#c8960c';
          const prims = _tintFilterPrimitives(tc, child.tintDetail);
          const fid = `ht${child.id.replace(/-/g,'')}`;
          const defs = document.createElementNS('http://www.w3.org/2000/svg','defs');
          defs.innerHTML = `<filter id="${fid}" color-interpolation-filters="sRGB">${prims}</filter>`;
          icon.insertBefore(defs, icon.firstChild);
          icon.setAttribute('filter', `url(#${fid})`);
        } else if (!child.heraldic) {
          icon.setAttribute('fill', child.fg || '#ffffff');
        }
        cg.appendChild(icon);
      }
    }
  }
  parentG.appendChild(cg);
}

// ---- MS Word-style selection handles ----
// Renders: dashed outline + 4 corner resize handles + 1 rotation handle
// halfW / halfH define the rectangle (halfH defaults to halfW for squares)
function _appendEmblemHandles(g, halfW, halfH) {
  if (halfH === undefined) halfH = halfW;
  const minH = Math.min(halfW, halfH);
  const HS = Math.max(4, Math.min(7, minH * 0.12)); // handle half-size (4–7px)
  const RC = Math.max(4, Math.min(6, minH * 0.1));  // rotation circle radius
  const RO = Math.max(16, halfH * 0.25 + 10);       // rotation handle offset above emblem

  // Dashed blue selection outline (rectangular)
  const sel = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
  sel.setAttribute('x', -halfW); sel.setAttribute('y', -halfH);
  sel.setAttribute('width', halfW * 2); sel.setAttribute('height', halfH * 2);
  sel.setAttribute('fill', 'none');
  sel.setAttribute('stroke', '#2563EB');
  sel.setAttribute('stroke-width', '1.5');
  sel.setAttribute('stroke-dasharray', '5 3');
  sel.style.pointerEvents = 'none';
  g.appendChild(sel);

  // Rotation connector line (from top center)
  const rotLine = document.createElementNS('http://www.w3.org/2000/svg', 'line');
  rotLine.setAttribute('x1', 0); rotLine.setAttribute('y1', -halfH);
  rotLine.setAttribute('x2', 0); rotLine.setAttribute('y2', -(halfH + RO));
  rotLine.setAttribute('stroke', '#2563EB'); rotLine.setAttribute('stroke-width', '1.5');
  rotLine.style.pointerEvents = 'none';
  g.appendChild(rotLine);

  // Rotation handle circle
  const rotH = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
  rotH.setAttribute('cx', 0); rotH.setAttribute('cy', -(halfH + RO));
  rotH.setAttribute('r', RC);
  rotH.setAttribute('fill', 'white'); rotH.setAttribute('stroke', '#2563EB');
  rotH.setAttribute('stroke-width', '1.5');
  rotH.dataset.handle = 'rotate';
  rotH.classList.add('emblem-handle');
  rotH.style.cursor = 'grab';
  g.appendChild(rotH);

  // 4 corner resize handles (placed at actual rectangle corners)
  const corners = [
    { key: 'resize-tl', cx: -halfW, cy: -halfH, cur: 'nwse-resize' },
    { key: 'resize-tr', cx:  halfW, cy: -halfH, cur: 'nesw-resize' },
    { key: 'resize-bl', cx: -halfW, cy:  halfH, cur: 'nesw-resize' },
    { key: 'resize-br', cx:  halfW, cy:  halfH, cur: 'nwse-resize' },
  ];
  corners.forEach(({ key, cx, cy, cur }) => {
    const h = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
    h.setAttribute('x', cx - HS); h.setAttribute('y', cy - HS);
    h.setAttribute('width', HS * 2); h.setAttribute('height', HS * 2);
    h.setAttribute('fill', 'white'); h.setAttribute('stroke', '#2563EB');
    h.setAttribute('stroke-width', '1.5'); h.setAttribute('rx', '1.5');
    h.dataset.handle = key;
    h.classList.add('emblem-handle');
    h.style.cursor = cur;
    g.appendChild(h);
  });
}

// Internal colour map application (mirrors applyHeraldicColourMap in app.js)
function _applyHeraldicColourMap(svgStr, colourMap) {
  let result = svgStr;
  for (const [from, to] of Object.entries(colourMap)) {
    result = result.replaceAll(`fill:${from}`, `fill:${to}`);
    result = result.replaceAll(`fill:${from.toUpperCase()}`, `fill:${to}`);
    result = result.replaceAll(`fill="${from}"`, `fill="${to}"`);
  }
  return result;
}

// ---- Thumbnail ----
// Returns an SVG element (60x40) for use in layer cards / saved designs

let _thumbSeq = 0;
function makeThumbnail(des) {
  migrateDesign(des);
  const clipId = `thumb-clip-${_thumbSeq++}`; // unique: thumbnails can be nested and exported
  const shapeId = des.flagShape || 'rect32';
  const shape = FLAG_SHAPES[shapeId] || FLAG_SHAPES.rect32;
  // renderLayer() uses global CANVAS_W/H — save and override so overlays
  // render correctly for this design's flag shape, then restore.
  const savedW = CANVAS_W, savedH = CANVAS_H;
  CANVAS_W = shape.w; CANVAS_H = shape.h;

  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  svg.setAttribute('viewBox', `0 0 ${shape.w} ${shape.h}`);
  svg.setAttribute('xmlns', 'http://www.w3.org/2000/svg');
  let container;
  if (shape.clip || shape.clipD) {
    const defs = document.createElementNS('http://www.w3.org/2000/svg', 'defs');
    if (shape.clip) {
      defs.innerHTML = `<clipPath id="${clipId}"><polygon points="${shape.clip}"/></clipPath>`;
    } else {
      defs.innerHTML = `<clipPath id="${clipId}"><path d="${shape.clipD}"/></clipPath>`;
    }
    svg.appendChild(defs);
    const g = document.createElementNS('http://www.w3.org/2000/svg', 'g');
    g.setAttribute('clip-path', `url(#${clipId})`);
    des.layers.forEach(layer => {
      if (!layer.visible) return;
      const lg = document.createElementNS('http://www.w3.org/2000/svg', 'g');
      lg.innerHTML = renderLayer(layer);
      g.appendChild(lg);
    });
    svg.appendChild(g);
    container = g;
  } else {
    des.layers.forEach(layer => {
      if (!layer.visible) return;
      const g = document.createElementNS('http://www.w3.org/2000/svg', 'g');
      g.innerHTML = renderLayer(layer);
      svg.appendChild(g);
    });
    container = svg;
  }

  // Render emblems on top of layers (best-effort; only works if _svgContent is loaded)
  if (Array.isArray(des.emblems)) {
    des.emblems.forEach(emblem => {
      if (!emblem.hidden) renderEmblemEl(container, emblem, false, false);
    });
  }

  CANVAS_W = savedW; CANVAS_H = savedH;
  return svg;
}

// ---- Text emblem rendering ----
function _renderTextContent(g, emblem, sz, root) {
  const fontSize = Math.max(8, sz * 0.7);
  const font     = emblem.fontFamily || 'Bebas Neue';
  const fill     = emblem.fg || '#ffffff';
  const arc      = emblem.textArc || 0;

  const applyTextStroke = el => {
    if (emblem.strokeColor && emblem.strokeWidth > 0) {
      el.setAttribute('stroke', emblem.strokeColor);
      el.setAttribute('stroke-width', emblem.strokeWidth);
      el.setAttribute('paint-order', 'stroke fill');
    }
  };

  if (arc === 0) {
    // Straight text
    const text = document.createElementNS('http://www.w3.org/2000/svg', 'text');
    text.setAttribute('text-anchor', 'middle');
    text.setAttribute('dominant-baseline', 'central');
    text.setAttribute('font-family', font);
    text.setAttribute('font-size', fontSize);
    text.setAttribute('fill', fill);
    text.setAttribute('font-weight', '700');
    text.textContent = emblem.text || '';
    applyTextStroke(text);
    g.appendChild(text);
  } else {
    // Curved text using textPath
    const r = Math.max(20, Math.abs(400 / arc));
    const pathId = `tp_${emblem.id.replace(/[^a-zA-Z0-9]/g, '_')}`;

    // Ensure defs exist on the SVG
    const svgEl = root || g.ownerSVGElement; // g is not attached yet when this runs
    let defs = svgEl?.querySelector('defs');
    if (!defs && svgEl) {
      defs = document.createElementNS('http://www.w3.org/2000/svg', 'defs');
      svgEl.insertBefore(defs, svgEl.firstChild);
    }
    if (defs) {
      defs.querySelector(`#${pathId}`)?.remove();
      const pathEl = document.createElementNS('http://www.w3.org/2000/svg', 'path');
      pathEl.setAttribute('id', pathId);
      // arc > 0 = text curves up (smiling arc), arc < 0 = text curves down
      const sweep = arc > 0 ? 1 : 0;
      // The middle of the words sits on the emblem's x/y, so curved text is dragged by the words.
      // The circle's centre is below them for an arch (arc > 0) and above for a smile (arc < 0).
      const mid = fontSize * 0.35;                    // baseline offset to centre the letters
      const end = mid + (arc > 0 ? r : -r);
      pathEl.setAttribute('d', `M ${-r},${end} A ${r},${r} 0 0 ${sweep} ${r},${end}`);
      defs.appendChild(pathEl);
    }

    const textEl = document.createElementNS('http://www.w3.org/2000/svg', 'text');
    textEl.setAttribute('fill', fill);
    textEl.setAttribute('font-family', font);
    textEl.setAttribute('font-size', fontSize);
    textEl.setAttribute('font-weight', '700');
    applyTextStroke(textEl);

    const tPath = document.createElementNS('http://www.w3.org/2000/svg', 'textPath');
    tPath.setAttribute('href', `#${pathId}`);
    tPath.setAttribute('startOffset', '50%');
    tPath.setAttribute('text-anchor', 'middle');
    tPath.textContent = emblem.text || '';
    textEl.appendChild(tPath);
    g.appendChild(textEl);
  }
}
