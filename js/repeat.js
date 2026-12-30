// "Repeat in a grid": one symbol drawn many times (star fields, borders of icons, ...).
// Stored on the emblem as repeat = { rows, cols, dx, dy, stagger }, so it stays a single editable
// layer: colour, size and artwork apply to every copy. emblem.x / y is the CENTRE of the grid.
// dx is a % of flag width, dy a % of flag height. stagger = every other row has one fewer, offset by half.

function repeatPositions(em) {
  const r = em.repeat;
  if (!r) return null;
  const rows = Math.max(1, Math.min(20, r.rows | 0)), cols = Math.max(1, Math.min(20, r.cols | 0));
  if (rows * cols < 2) return null;
  const out = [];
  for (let i = 0; i < rows; i++) {
    const n = (r.stagger && i % 2 && cols > 1) ? cols - 1 : cols;
    for (let j = 0; j < n; j++) {
      out.push([em.x + (j - (n - 1) / 2) * r.dx, em.y + (i - (rows - 1) / 2) * r.dy]);
    }
  }
  return out;
}

// ---- Editor panel ----
(function () {
  const open = document.getElementById('ec-repeat');
  const panel = document.getElementById('repeat-panel');
  if (!open || !panel) return;
  const $ = id => document.getElementById(id);
  const fields = { rows: $('rp-rows'), cols: $('rp-cols'), dx: $('rp-dx'), dy: $('rp-dy') };
  const current = () => design.emblems.find(e => e.id === selectedEmblemId && e.type !== 'group');
  const num = (el, lo, hi, fallback) => { const v = parseFloat(el.value); return isNaN(v) ? fallback : Math.max(lo, Math.min(hi, v)); };

  function fill(em) {
    const gap = Math.round(em.size * 1.3 * 10) / 10;
    const r = em.repeat || { rows: 1, cols: 1, dx: gap, dy: Math.round(gap * CANVAS_W / CANVAS_H * 10) / 10, stagger: false };
    Object.keys(fields).forEach(k => { fields[k].value = r[k]; });
    $('rp-stagger').checked = !!r.stagger;
  }

  function apply(commit) {
    const em = current();
    if (!em) return;
    const next = {
      rows: Math.round(num(fields.rows, 1, 20, 1)), cols: Math.round(num(fields.cols, 1, 20, 1)),
      dx: num(fields.dx, 0, 100, 10), dy: num(fields.dy, 0, 100, 10), stagger: $('rp-stagger').checked,
    };
    if (next.rows * next.cols < 2) delete em.repeat; else em.repeat = next; // always a fresh object (safe with Duplicate)
    if (commit) _commitChange(); else onChange();
  }

  open.addEventListener('click', () => {
    const em = current();
    if (!em) { showToast('Select a single symbol first', ''); return; }
    panel.hidden = !panel.hidden;
    if (!panel.hidden) fill(em);
  });
  [...Object.values(fields), $('rp-stagger')].forEach(el => {
    el.addEventListener('input', () => apply(false));
    el.addEventListener('change', () => apply(true));
    el.addEventListener('keydown', e => e.stopPropagation());
  });
  $('rp-off').addEventListener('click', () => { fields.rows.value = 1; fields.cols.value = 1; apply(true); });
  $('rp-close').addEventListener('click', () => { panel.hidden = true; });

  // Close or refresh when the selection changes
  let shownFor = null;
  document.addEventListener('pointerup', () => setTimeout(() => {
    if (panel.hidden) { shownFor = null; return; }
    const em = current();
    if (!em) { panel.hidden = true; return; }
    if (shownFor !== em.id) { shownFor = em.id; fill(em); }
  }, 0));
})();
