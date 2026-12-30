// National flag templates for the Templates menu. Built only from editor layers and symbols,
// so every one can be edited. `simple: true` = geometry is right but a detailed emblem is stood in for.
(function () {
  const L = o => Object.assign({ id: uuid(), visible: true, expanded: false }, o);
  const bands = list => list.map(b => Array.isArray(b) ? { color: b[0], weight: b[1] } : { color: b, weight: 1 });
  const hs = (...c) => L({ type: 'hstripes', bands: bands(c) });
  const vs = (...c) => L({ type: 'vstripes', bands: bands(c) });
  const bg = c => hs(c);
  const ov = (shape, color, params) => L({ type: 'overlay', shape, color, opacity: 100, params });
  const poly = (color, ...p) => { // 3 or 4 points, in % of width / height
    if (p.length === 6) p.push(p[4], p[5]);
    const [x1, y1, x2, y2, x3, y3, x4, y4] = p;
    return ov('polygon', color, { x1, y1, x2, y2, x3, y3, x4, y4 });
  };
  const box = (color, width, height, offsetX = 0, offsetY = 0) => ov('box', color, { width, height, offsetX, offsetY, radius: 0 });
  const disc = (color, radius, offsetX = 0, offsetY = 0) => ov('arc', color, { radius, thickness: radius, start: 0, sweep: 360, offsetX, offsetY });
  const tri = (color, depth, side = 0, span = 100) => ov('triangle', color, { depth, side, span, offset: 0 });
  const nordic = (color, thickness, offset) => ov('nordic', color, { thickness, offset });

  const base = () => ({ id: uuid(), x: 50, y: 50, rotate: 0, flipX: false, flipY: false, scaleX: 1, scaleY: 1,
    opacity: 100, strokeColor: '#000000', strokeWidth: 0, fg: '#ffffff', bg: 'transparent' });
  const sh = (shapeKey, x, y, size, fg, extra) => ({ ...base(), type: 'shape', shapeKey, label: BASIC_SHAPES[shapeKey].label,
    category: 'Shape', x, y, size, fg, _svgContent: null, ...extra });
  const star = (x, y, size, fg, extra) => sh('star5', x, y, size, fg, extra);
  const icon = (slug, label, x, y, size, fg) => ({ ...base(), slug, label, category: 'Icon', x, y, size, fg, _svgContent: getIconSvg(slug) });

  const R = '#C8102E', B = '#012169', W = '#FFFFFF', K = '#000000', Y = '#FCD116', G = '#007A3D';

  const unionJack = () => [bg(B), ov('saltire', W, { thickness: 20 }),
    poly(R, 0,0, 50,50, 50,57.45, 0,7.45), poly(R, 50,50, 100,100, 100,92.55, 50,42.55),
    poly(R, 0,100, 50,50, 50,57.45, 0,107.45), poly(R, 50,50, 100,0, 100,-7.45, 50,42.55),
    ov('cross', W, { thickness: 33.5 }), ov('cross', R, { thickness: 20 })];
  const ukDesign = () => ({ ver: 2, name: 'United Kingdom', flagShape: 'rect21', layers: unionJack(), emblems: [] });
  const inset = () => ({ ...base(), type: 'design', label: 'United Kingdom', category: 'Flag', x: 25, y: 25, size: 50, inner: ukDesign() });

  const stripes13 = () => hs(...Array.from({ length: 13 }, (_, i) => i % 2 ? W : '#B22234'));

  // [group, name, shape, layers, symbols, simple]
  const T = [];
  const add = (group, name, shape, layers, emblems = [], simple = false) => T.push({ group, name, shape, layers, emblems, simple });

  // ---- Europe ----
  add('Europe', 'United Kingdom', 'rect21', unionJack);
  add('Europe', 'France', 'rect32', () => [vs('#002654', W, '#CE1126')]);
  add('Europe', 'Italy', 'rect32', () => [vs('#009246', W, '#CE2B37')]);
  add('Europe', 'Ireland', 'rect21', () => [vs('#169B62', W, '#FF883E')]);
  add('Europe', 'Belgium', 'rect32', () => [vs(K, '#FDDA24', '#EF3340')]);
  add('Europe', 'Romania', 'rect32', () => [vs('#002B7F', Y, R)]);
  add('Europe', 'Germany', 'rect32', () => [hs(K, '#DD0000', '#FFCE00')]);
  add('Europe', 'Netherlands', 'rect32', () => [hs('#AE1C28', W, '#21468B')]);
  add('Europe', 'Austria', 'rect32', () => [hs('#ED2939', W, '#ED2939')]);
  add('Europe', 'Hungary', 'rect21', () => [hs('#CD2A3E', W, '#436F4D')]);
  add('Europe', 'Poland', 'rect32', () => [hs(W, '#DC143C')]);
  add('Europe', 'Ukraine', 'rect32', () => [hs('#0057B7', '#FFD700')]);
  add('Europe', 'Estonia', 'rect32', () => [hs('#0072CE', K, W)]);
  add('Europe', 'Norway', 'rect32', () => [bg('#BA0C2F'), nordic(W, 25, 36.4), nordic('#00205B', 12.5, 36.4)]);
  add('Europe', 'Sweden', 'rect32', () => [bg('#006AA7'), nordic('#FECC02', 20, 37.5)]);
  add('Europe', 'Denmark', 'rect32', () => [bg('#C8102E'), nordic(W, 14.3, 37.8)]);
  add('Europe', 'Finland', 'rect32', () => [bg(W), nordic('#002F6C', 27, 36.1)]);
  add('Europe', 'Iceland', 'rect32', () => [bg('#02529C'), nordic(W, 22.2, 36), nordic('#DC1E35', 11.1, 36)]);
  add('Europe', 'Switzerland', 'square', () => [bg('#DA291C'), box(W, 62.5, 18.75), box(W, 18.75, 62.5)]);
  add('Europe', 'Greece', 'rect32', () => [hs('#0D5EAF', W, '#0D5EAF', W, '#0D5EAF', W, '#0D5EAF', W, '#0D5EAF'),
    box('#0D5EAF', 37.04, 55.56, -31.48, -22.22), box(W, 37.04, 11.11, -31.48, -22.22), box(W, 7.41, 55.56, -31.48, -22.22)]);
  add('Europe', 'Czechia', 'rect32', () => [hs(W, '#D7141A'), tri('#11457E', 50)]);
  add('Europe', 'Georgia', 'rect32', () => [bg(W), ov('cross', '#DA291C', { thickness: 20 })],
    () => [[21.7, 20], [78.3, 20], [21.7, 80], [78.3, 80]].map(p => sh('crossbold', p[0], p[1], 13, '#DA291C')));
  add('Europe', 'North Macedonia', 'rect21', () => [bg('#D20000'),
    poly('#FFE600', 0,0, 14,0, 50,50, 0,20), poly('#FFE600', 100,0, 86,0, 50,50, 100,20),
    poly('#FFE600', 0,100, 14,100, 50,50, 0,80), poly('#FFE600', 100,100, 86,100, 50,50, 100,80),
    poly('#FFE600', 44,0, 56,0, 50,50), poly('#FFE600', 44,100, 56,100, 50,50),
    poly('#FFE600', 0,39, 50,50, 0,61), poly('#FFE600', 100,39, 50,50, 100,61),
    disc('#D20000', 17), disc('#FFE600', 14)]);

  // ---- Americas ----
  add('Americas', 'United States', 'rect21', () => [stripes13(), ov('canton', '#3C3B6E', { width: 40, height: 53.85, quadrant: 0 })],
    () => [star(20, 26.9, 2.6, W, { repeat: { rows: 9, cols: 6, dx: 6.67, dy: 5.385, stagger: true } })]);
  add('Americas', 'Canada', 'rect21', () => [vs(['#D80621', 1], [W, 2], ['#D80621', 1])],
    () => [sh('mapleleaf', 50, 50, 36, '#D80621')]);
  add('Americas', 'Brazil', 'rect32', () => [bg('#009C3B'), ov('rhombus', '#FFDF00', { width: 83, height: 76 }),
    disc('#002776', 25), ov('arc', W, { radius: 60.6, thickness: 4.5, start: 352, sweep: 48, offsetX: -9.5, offsetY: 50 })],
    () => [{ ...base(), type: 'text', text: 'ORDEM E PROGRESSO', fontFamily: 'Bebas Neue', label: 'Motto', category: 'Text',
      x: 49.5, y: 43.2, size: 3.6, rotate: 9, fg: '#009C3B', textArc: 2.2, _svgContent: null },
      ...[[41,58,2.8],[46,63,2.2],[52,66,2.2],[56,60,2.2],[59,64,1.8],[55,39,2.4],[47,57,1.6]].map(a => star(a[0], a[1], a[2], W))]);
  add('Americas', 'Trinidad and Tobago', 'rect32', () => [bg('#CE1126'),
    poly(W, 0,0, 28,0, 100,100, 72,100), poly(K, 4.7,0, 23.3,0, 95.3,100, 76.7,100)]);
  add('Americas', 'Bahamas', 'rect21', () => [hs('#00778B', '#FFC72C', '#00778B'), tri(K, 43.3)]);
  add('Americas', 'Jamaica', 'rect21', () => [bg('#009B3A'), tri(K, 50, 0), tri(K, 50, 1), ov('saltire', '#FED100', { thickness: 16 })]);
  add('Americas', 'Argentina', 'rect32', () => [hs('#74ACDF', W, '#74ACDF')], () => [icon('sun', 'Sun', 50, 50, 17, '#F6B40E')], true);
  add('Americas', 'Colombia', 'rect32', () => [hs(['#FCD116', 2], ['#003893', 1], ['#CE1126', 1])]);
  add('Americas', 'Peru', 'rect32', () => [vs('#D91023', W, '#D91023')]);
  add('Americas', 'Chile', 'rect32', () => [hs(W, '#D52B1E'), ov('canton', '#0039A6', { width: 33.3, height: 50, quadrant: 0 })],
    () => [star(16.7, 25, 12, W)]);
  add('Americas', 'Cuba', 'rect21', () => [hs('#002A8F', W, '#002A8F', W, '#002A8F'), tri('#CF142B', 43.3)], () => [star(15, 50, 13, W)]);
  add('Americas', 'Panama', 'rect32', () => [bg(W), box('#D21034', 50, 50, 25, -25), box('#005293', 50, 50, -25, 25)],
    () => [star(25, 25, 13, '#005293'), star(75, 75, 13, '#D21034')]);
  add('Americas', 'Guyana', 'rect32', () => [bg('#009E49'), tri(W, 100), tri('#FCD116', 95, 0, 92), tri(K, 50), tri('#CE1126', 45, 0, 90)]);
  add('Americas', 'Mexico', 'rect32', () => [vs('#006847', W, '#CE1126')], () => [icon('eagle-emblem', 'Eagle', 50, 50, 20, '#8C6239')], true);

  // ---- Africa ----
  add('Africa', 'South Africa', 'rect32', () => [hs('#E03C31', '#001489'),
    poly(W, 0,-20, 70,50, 30,50, 0,20), poly(W, 0,80, 30,50, 70,50, 0,120), box(W, 51, 33.34, 25),
    poly('#007749', 0,-12, 62,50, 38,50, 0,12), poly('#007749', 0,88, 38,50, 62,50, 0,112), box('#007749', 51, 20, 25),
    poly('#FFB81C', 0,12, 38,50, 0,88), poly(K, 0,20, 30,50, 0,80)]);
  add('Africa', 'Ghana', 'rect32', () => [hs('#CE1126', Y, '#006B3F')], () => [star(50, 50, 24, K)]);
  add('Africa', 'Nigeria', 'rect21', () => [vs('#008751', W, '#008751')]);
  add('Africa', 'Botswana', 'rect32', () => [hs(['#6DA9D2', 9], [W, 1], [K, 4], [W, 1], ['#6DA9D2', 9])]);
  add('Africa', 'Benin', 'rect32', () => [hs('#FCD116', '#E8112D'), box('#008751', 40, 100, -30)]);
  add('Africa', 'Kenya', 'rect32', () => [hs([K, 6], [W, 1], ['#BB0000', 4], [W, 1], ['#006600', 6])],
    () => [sh('rect', 50, 50, 46, W, { rotate: 58, scaleY: 0.035 }), sh('rect', 50, 50, 46, W, { rotate: -58, scaleY: 0.035 }),
      sh('oval', 50, 50, 34, '#BB0000', { rotate: 90, strokeColor: K, strokeWidth: 3 }), sh('oval', 50, 50, 18, W, { rotate: 90, scaleY: 0.3 })], true);
  add('Africa', 'Egypt', 'rect32', () => [hs('#CE1126', W, K)], () => [icon('eagle-emblem', 'Eagle', 50, 50, 19, '#C09300')], true);
  add('Africa', 'Algeria', 'rect32', () => [vs('#006233', W), disc('#D21034', 25), disc(W, 20, 4.2)],
    () => [star(55.5, 50, 15, '#D21034', { rotate: -90 })]);
  add('Africa', 'Somalia', 'rect32', () => [bg('#4189DD')], () => [star(50, 50, 30, W)]);
  add('Africa', 'Seychelles', 'rect21', () => [bg('#007A3D'),
    poly('#003F87', 0,100, 0,0, 33.3,0), poly('#FCD856', 0,100, 33.3,0, 66.7,0),
    poly('#D62828', 0,100, 66.7,0, 100,0, 100,33.3), poly(W, 0,100, 100,33.3, 100,66.7)]);

  // ---- Asia & Middle East ----
  add('Asia', 'Japan', 'rect32', () => [bg(W), disc('#BC002D', 30)]);
  add('Asia', 'Bangladesh', 'rect32', () => [bg('#006A4E'), disc('#F42A41', 30, -5)]);
  add('Asia', 'India', 'rect32', () => [hs('#FF9933', W, '#138808'), ov('arc', '#000080', { radius: 14, thickness: 1.5, start: 0, sweep: 360 }), disc('#000080', 2.5)],
    () => Array.from({ length: 12 }, (_, i) => sh('rect', 50, 50, 19, '#000080', { rotate: i * 15, scaleY: 0.022 })));
  add('Asia', 'China', 'rect32', () => [bg('#DE2910')], () => [star(16.7, 25, 20, '#FFDE00'),
    ...[[33.3, 10, 20], [40, 20, 45], [40, 35, 0], [33.3, 45, 20]].map(p => star(p[0], p[1], 7, '#FFDE00', { rotate: p[2] }))]);
  add('Asia', 'Vietnam', 'rect32', () => [bg('#DA251D')], () => [star(50, 50, 40, '#FFFF00')]);
  add('Asia', 'Thailand', 'rect32', () => [hs(['#A51931', 1], [W, 1], ['#2D2A4A', 2], [W, 1], ['#A51931', 1])]);
  add('Asia', 'Indonesia', 'rect32', () => [hs('#FF0000', W)]);
  add('Asia', 'Turkey', 'rect32', () => [bg('#E30A17'), disc(W, 25, -16.7), disc('#E30A17', 20, -12.5)],
    () => [star(54.7, 50, 16.7, W, { rotate: -90 })]);
  add('Asia', 'Pakistan', 'rect32', () => [vs([W, 1], ['#01411C', 3]), disc(W, 28, 12.5), disc('#01411C', 26, 17, -6)],
    () => [star(71, 34, 11, W, { rotate: 40 })]);
  add('Asia', 'Jordan', 'rect21', () => [hs(K, W, '#007A3D'), tri('#CE1126', 50)], () => [sh('star8', 16, 50, 6, W)], true);
  add('Asia', 'Kuwait', 'rect21', () => [hs('#007A3D', W, '#CE1126'), poly(K, 0,0, 25,33.33, 25,66.67, 0,100)]);
  add('Asia', 'Nepal', 'nepal', () => [bg('#003893'),
    poly('#DC143C', 3.3,3.4, 79,44.8, 3.3,44.8), poly('#DC143C', 3.3,44.4, 26.6,44.4, 90,97.4, 3.3,97.4)],
    () => [sh('halfdisc', 27, 29, 24, W, { rotate: -90 }), sh('starburst4', 27, 27, 13, W), sh('sunrays16', 29, 74, 30, W)]);
  add('Asia', 'Sri Lanka', 'rect21', () => [bg('#FFBE29'), box('#00534E', 12, 86, -41.5), box('#FF7F00', 12, 86, -29), box('#8D153A', 62, 86, 16)],
    () => [icon('lion', 'Lion', 66, 50, 30, '#FFBE29')], true);
  add('Asia', 'Bhutan', 'rect32', () => [bg('#FF4E12'), poly('#FFD520', 0,0, 100,0, 0,100)],
    () => [icon('dragon-head', 'Dragon', 50, 50, 36, '#FFFFFF')], true);

  // ---- Oceania ----
  add('Oceania', 'Australia', 'rect21', () => [bg('#012169')], () => [inset(),
    sh('star8', 25, 75, 15, W), star(75, 83, 7, W), star(62.5, 45, 7, W), star(75, 17, 7, W), star(86, 38, 7, W), star(80, 54, 4, W)]);
  add('Oceania', 'New Zealand', 'rect21', () => [bg('#012169')], () => [inset(),
    ...[[75, 20, 7], [65.5, 45, 6], [84.5, 41, 5], [75, 80, 8]].map(p => star(p[0], p[1], p[2], '#C8102E', { strokeColor: W, strokeWidth: 8 }))]);
  add('Oceania', 'Palau', 'rect32', () => [bg('#0099FF'), disc('#FFFF00', 30, -5)]);
  add('Oceania', 'Marshall Islands', 'rect21', () => [bg('#003893'),
    poly('#DD7500', 0,100, 100,10, 100,24), poly(W, 0,100, 100,24, 100,40)], () => [sh('starburst4', 18, 27, 17, W)], true);
  add('Oceania', 'Kiribati', 'rect21', () => [bg('#CE1126'), box('#003F87', 100, 50, 0, 25),
    ...[52, 68, 84].map(y => ov('wavyh', W, { position: y, thickness: 8, waves: 4 }))],
    () => [sh('sunrays16', 50, 38, 24, '#FCD116'), icon('eagle-emblem', 'Bird', 50, 17, 14, '#FCD116')], true);

  // ---- Add to the menu ----
  T.forEach(t => FLAG_TEMPLATES.push({
    name: t.name, group: t.group, simple: t.simple,
    design: () => ({ ...newDesign(), ver: 2, name: t.name, flagShape: t.shape, layers: t.layers(),
      emblems: typeof t.emblems === 'function' ? t.emblems() : [] }),
  }));
})();
