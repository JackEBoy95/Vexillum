// Run in the editor's browser console (needs the real renderer). Returns one content bundle per national flag.
window.generateNationalBundles = async function () {
  const r1 = n => Math.round(n * 10) / 10;
  const col = c => c.toUpperCase();
  const CATS = { celestial: 'Celestial', cross: 'Crosses', armoria: 'Classic Charges', eagle: 'Eagles' };
  const widths = b => b.every(x => x.weight === b[0].weight) ? '' : `, with band widths ${b.map(x => x.weight).join(', ')}`;
  const list = b => b.map(x => col(x.color)).join(', ');
  function layerStep(l, i) {
    if (l.type === 'hstripes' && i === 0) return l.bands.length === 1
      ? `Open the Horizontal Stripes layer and set its colour to ${list(l.bands)}.`
      : `Open the Horizontal Stripes layer and use “+ Add band” until there are ${l.bands.length}. From the top set ${list(l.bands)}${widths(l.bands)}.`;
    if (l.type === 'hstripes' || l.type === 'vstripes') {
      const v = l.type === 'vstripes';
      return `Click ${v ? 'V' : 'H'} Stripes and make ${l.bands.length} bands. From the ${v ? 'left' : 'top'} set ${list(l.bands)}${widths(l.bands)}.`;
    }
    const def = SHAPES[l.shape], p = l.params;
    let settings;
    if (l.shape === 'polygon') {
      const pts = [1, 2, 3, 4].map(n => `(${r1(p['x' + n])}, ${r1(p['y' + n])})`);
      if (pts[2] === pts[3]) pts.pop();
      settings = `set the corner points (X %, Y %) to ${pts.join(', ')}` + (pts.length === 3 ? ', giving point 4 the same values as point 3' : '');
    } else {
      settings = Object.entries(p).filter(([k, v]) => def.params[k] && r1(v) !== def.params[k].default)
        .map(([k, v]) => `${def.params[k].label.replace(/ \(.*\)/, '')} ${r1(v)}`).join(', ');
      settings = settings ? `set ${settings}` : 'leave the other settings as they are';
    }
    return `Click Overlay, choose ${def.label}, set the colour to ${col(l.color)} and ${settings}.`;
  }
  function emblemSteps(emblems) {
    const groups = new Map();
    emblems.forEach(e => {
      const k = JSON.stringify([e.type, e.shapeKey, e.slug, e.size, e.fg, e.tintColor, e.scaleY, e.strokeWidth, e.text, e.label]);
      if (!groups.has(k)) groups.set(k, []);
      groups.get(k).push(e);
    });
    return [...groups.values()].map(g => {
      const e = g[0];
      const at = x => `X ${r1(x.x)}, Y ${r1(x.y)}` + (x.rotate ? `, rotation ${x.rotate}°` : '');
      const places = g.length === 1 ? `Place it at ${at(e)}.` : `Duplicate it (⊕) so there are ${g.length}, placed at: ${g.map(at).join('; ')}.`;
      if (e.type === 'design') return `Click “⚑ Add a flag inside”, choose ${e.label}, then set Size ${e.size}. ${places}`;
      if (e.type === 'text') return `Type “${e.text}” in the text box and click Add Text. Choose colour ${col(e.fg)}, Size ${e.size} and a text curve of ${e.textArc}. ${places} You can also drag the words into position.`;
      const source = e.heraldic ? `In the ${CATS[e.heraldCat]} category, click “${e.heraldSlug.replace(/-/g, ' ')}”` : `In the Shapes tab, click ${BASIC_SHAPES[e.shapeKey].label}`;
      let s = `${source}. Set its colour to ${col(e.heraldic ? e.tintColor : e.fg)} and Size ${r1(e.size)}`;
      if (e.scaleY !== 1) s += `, Height ${r1(e.scaleY * 100)}%`;
      if (e.strokeWidth) s += `, outline ${col(e.strokeColor)} width ${e.strokeWidth}`;
      s += `. ${places}`;
      if (e.repeat) s += ` Then click ▦ Repeat: ${e.repeat.rows} rows, ${e.repeat.cols} columns, spacing across ${e.repeat.dx}, down ${e.repeat.dy}${e.repeat.stagger ? ', with “Offset every other row” ticked' : ''}.`;
      return s;
    });
  }
  const THE = ['United Kingdom', 'United States', 'Netherlands', 'Bahamas', 'Marshall Islands'];
  const keep = JSON.stringify(serializeDesign(design));
  const out = [];
  // These stay in the editor menu but get no page: they are built the same way as flags that have one.
  const NO_PAGE = ["Somalia", "Nigeria", "Chile", "Colombia", "Cuba", "Peru", "Bangladesh", "Jordan", "Pakistan", "Indonesia", "Vietnam", "Thailand", "Austria", "Czechia", "Denmark", "Estonia", "Finland", "Belgium", "Germany", "Hungary", "Ireland", "Italy", "Iceland", "Netherlands", "Poland", "Sweden", "Romania", "Ukraine", "Palau", "Australia"];
  for (const tpl of FLAG_TEMPLATES.filter(t => t.group && !NO_PAGE.includes(t.name))) {
    const d = tpl.design();
    for (const e of d.emblems) if (e.heraldic && !e._svgContent) e._svgContent = await fetchHeraldicSvg(e.heraldCat, e.heraldSlug);
    design = d; selectedEmblemId = null; renderAll();
    const [intro, tip] = window.FLAG_NOTES[tpl.name];
    const name = (THE.includes(tpl.name) ? 'the ' : '') + tpl.name;
    const shape = d.flagShape || 'rect32';
    const howTo = [
      'Open Templates and load Blank Canvas, which gives you a single white stripe layer.',
      shape === 'rect32' ? 'Keep the default 3:2 flag shape.' : `Click the flag shape button and choose ${FLAG_SHAPES[shape].label.replace('\n', ' ').replace(' (approx)', '')}.`,
      ...d.layers.map(layerStep), ...emblemSteps(d.emblems),
      'Check it with Preview, then export as SVG or PNG.',
    ];
    const count = (n, w) => `${n} ${w}${n === 1 ? '' : 's'}`;
    const slug = 'flag-of-' + tpl.name.toLowerCase().replace(/[^a-z0-9]+/g, '-');
    const clean = JSON.parse(JSON.stringify(d));
    out.push({
      slug, title: `How to make the flag of ${name}`, category: `${tpl.group} flags`,
      description: `Build the flag of ${name} in the Quick Flags editor, step by step, or open the finished template and make it your own.`,
      intro: [intro], howTo, updated: '2026-12-30',
      posts: [{ date: '2026-12-30', title: `Building the flag of ${name}`, body: [intro, tip,
        `The finished design uses ${count(d.layers.length, 'layer')}${d.emblems.length ? ` and ${count(d.emblems.length, 'symbol')}` : ''}.${tpl.simple ? ' It is a simplified version: the finest detail of the real flag is not reproduced.' : ''}`] }],
      previewSvg: getSvgString(1, false),
      template: { format: 'quickflags-template', formatVersion: 1, app: 'quickflags.app', exportedAt: '2026-12-30T00:00:00.000Z', design: clean, assets: { customIcons: [] } },
    });
  }
  design = JSON.parse(keep); renderAll();
  return out;
};
