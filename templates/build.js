#!/usr/bin/env node
// Builds the template landing pages + running blog.
//   1. In the editor (open with ?dev=1) press "Dev: publish template" and download the bundle.
//   2. Put it in templates/content/<slug>.json   (same slug again => add the new blog post to that page)
//   3. node templates/build.js     -> templates/<slug>.html, templates/<slug>.qflag.json,
//                                     templates/index.html, templates/blog.html, sitemap.xml
const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..');
const CONTENT = path.join(__dirname, 'content');
const SITE = 'https://quickflags.app';
const BUYMEACOFFEE_URL = 'https://buymeacoffee.com/quickflags'; // same value as js/config.js; shows a coffee link on template pages when set

const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const b64 = o => Buffer.from(JSON.stringify(o), 'utf8').toString('base64');
const fmtDate = d => new Date(d + 'T00:00:00Z').toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });

// Embedded SVG previews are our own export, but strip anything executable anyway.
function cleanSvg(svg, uid) {
  return String(svg || '')
    .replace(/<script[\s\S]*?<\/script>/gi, '')
    .replace(/<foreignObject[\s\S]*?<\/foreignObject>/gi, '')
    .replace(/\son[a-z]+="[^"]*"/gi, '')
    .replace(/javascript:/gi, '')
    // ids must be unique per page; a flag clip id is the only one we rely on
    .replace(/id="flag-clip"/g, `id="clip-${uid}"`)
    .replace(/url\(#flag-clip\)/g, `url(#clip-${uid})`)
    .replace(/<svg /, '<svg role="img" ');
}

const STYLE = `
    html, body { overflow: auto; background: var(--canvas-bg); }
    #site-nav { display: flex; align-items: center; gap: 16px; padding: 0 32px; height: 52px; background: var(--panel-bg); border-bottom: 1px solid var(--border); position: sticky; top: 0; z-index: 10; }
    #site-nav .logo { font-size: 16px; font-weight: 800; color: var(--text); text-decoration: none; }
    .nav-link { color: var(--text-2); text-decoration: none; font-size: 13px; font-weight: 500; padding: 4px 10px; border-radius: 6px; white-space: nowrap; }
    .nav-link:hover, .nav-link.active { background: var(--hover); color: var(--text); }
    .nav-spacer { flex: 1; }
    .nav-cta { padding: 7px 16px; background: var(--accent); color: var(--accent-fg); border-radius: 6px; font-weight: 700; font-size: 13px; text-decoration: none; white-space: nowrap; }
    .page-wrap { max-width: 860px; margin: 0 auto; padding: 0 24px 80px; }
    .breadcrumb { font-size: 13px; color: var(--text-2); padding: 20px 0 0; display: flex; gap: 8px; flex-wrap: wrap; }
    .breadcrumb a { color: var(--text-2); text-decoration: none; }
    .hero { padding: 32px 0 40px; display: grid; grid-template-columns: 1fr 1fr; gap: 40px; align-items: center; border-bottom: 1px solid var(--border); margin-bottom: 36px; }
    .flag-box { border: 2px solid var(--border); border-radius: 10px; overflow: hidden; box-shadow: var(--shadow-md); background: var(--canvas-bg); }
    .flag-box svg { display: block; width: 100%; height: auto; }
    .hero h1 { font-size: clamp(26px, 5vw, 42px); font-weight: 800; line-height: 1.1; margin: 6px 0 10px; color: var(--text); }
    .label { font-size: 11px; font-weight: 700; letter-spacing: 2px; color: var(--text-2); text-transform: uppercase; }
    .lede { color: var(--text-2); line-height: 1.6; margin: 0 0 16px; }
    .btn-row { display: flex; gap: 10px; flex-wrap: wrap; }
    .btn { display: inline-block; padding: 10px 18px; border-radius: 8px; font-weight: 700; font-size: 14px; text-decoration: none; border: 1px solid var(--border); color: var(--text); background: var(--panel-bg); }
    .btn.primary { background: var(--accent); color: var(--accent-fg); border-color: transparent; }
    h2 { font-size: 22px; margin: 36px 0 12px; color: var(--text); }
    p, li { color: var(--text-2); line-height: 1.7; font-size: 15px; }
    ol { padding-left: 22px; }
    .post { border: 1px solid var(--border); border-radius: 10px; background: var(--panel-bg); padding: 18px 20px; margin-bottom: 14px; }
    .post h3 { margin: 2px 0 8px; font-size: 18px; color: var(--text); }
    .post time { font-size: 12px; color: var(--text-2); }
    .grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(220px, 1fr)); gap: 16px; }
    .card { border: 1px solid var(--border); border-radius: 10px; background: var(--panel-bg); overflow: hidden; text-decoration: none; color: var(--text); display: block; }
    .card .flag-box { border: 0; border-radius: 0; box-shadow: none; }
    .card div.meta { padding: 10px 12px; font-weight: 700; font-size: 14px; }
    .card div.meta small { display: block; font-weight: 400; color: var(--text-2); margin-top: 2px; }
    @media (max-width: 720px) { .hero { grid-template-columns: 1fr; gap: 24px; } #site-nav { padding: 0 14px; } }`;

function shell({ title, description, canonical, body, jsonld }) {
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${esc(title)}</title>
  <meta name="description" content="${esc(description)}">
  <meta property="og:title" content="${esc(title)}">
  <meta property="og:description" content="${esc(description)}">
  <meta property="og:type" content="article">
  <meta property="og:image" content="${SITE}/og-image.png">
  <meta name="twitter:card" content="summary_large_image">
  <link rel="canonical" href="${canonical}">
  <link rel="icon" href="../favicon.svg" type="image/svg+xml">
  <link rel="stylesheet" href="../css/style.css">
  <script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-4069101395475946" crossorigin="anonymous"></script>
  ${jsonld ? `<script type="application/ld+json">${JSON.stringify(jsonld)}</script>` : ''}
  <style>${STYLE}</style>
</head>
<body>
<nav id="site-nav">
  <a href="../index.html" class="logo">Quick Flags</a>
  <a href="../inspire.html" class="nav-link">Inspire</a>
  <a href="../learn.html" class="nav-link">Learn</a>
  <a href="index.html" class="nav-link active">Templates</a>
  <span class="nav-spacer"></span>
  ${BUYMEACOFFEE_URL ? `<a href="${BUYMEACOFFEE_URL}" class="nav-link" target="_blank" rel="noopener">☕ Buy me a coffee</a>` : ''}
  <a href="../index.html" class="nav-cta">Design a Flag →</a>
</nav>
<main class="page-wrap">
${body}
</main>
</body>
</html>
`;
}

function loadBundles() {
  if (!fs.existsSync(CONTENT)) return [];
  const bySlug = new Map();
  fs.readdirSync(CONTENT).filter(f => f.endsWith('.json')).sort().forEach(f => {
    const b = JSON.parse(fs.readFileSync(path.join(CONTENT, f), 'utf8'));
    if (!b.slug || !b.template || !b.template.design) { console.warn('skip (invalid bundle):', f); return; }
    const prev = bySlug.get(b.slug);
    if (!prev) { bySlug.set(b.slug, { ...b, posts: [...(b.posts || [])] }); return; }
    // Same slug in a later file => newer design/preview + extra blog posts
    prev.posts.push(...(b.posts || []));
    Object.assign(prev, { template: b.template, previewSvg: b.previewSvg, updated: b.updated || prev.updated });
    ['title', 'description', 'category', 'intro', 'howTo'].forEach(k => { if (b[k] && b[k].length) prev[k] = b[k]; });
  });
  return [...bySlug.values()].map(t => ({ ...t, posts: t.posts.sort((a, b) => (a.date < b.date ? 1 : -1)) }));
}

function postHtml(p, tpl, link) {
  return `<article class="post">
      <time datetime="${esc(p.date)}">${fmtDate(p.date)}</time>
      <h3>${link ? `<a href="${tpl.slug}.html#blog" style="color:inherit;text-decoration:none">${esc(p.title)}</a>` : esc(p.title)}</h3>
      ${(p.body || []).map(x => `<p>${esc(x)}</p>`).join('\n      ')}
    </article>`;
}

function templatePage(t, all) {
  const d = { ...t.template.design }; d.ver = d.ver || 1;
  // leave fetched artwork out of the link (the editor re-downloads it) so URLs stay short
  d.emblems = (d.emblems || []).map(({ _svgContent, ...e }) => e);
  const remix = `../index.html#d=${b64(d)}`;
  const canonical = `${SITE}/templates/${t.slug}`;
  const description = t.description || `Free editable ${t.title}. Open it in the Quick Flags editor, change colours, shapes and symbols, and download SVG or PNG.`;
  // three neighbours from the same category, so every page gets linked to
  const peers = all.filter(x => x.category === t.category);
  const i = peers.findIndex(x => x.slug === t.slug);
  const related = [1, 2, 3].map(n => peers[(i + n) % peers.length]).filter((x, k, a) => x && x.slug !== t.slug && a.indexOf(x) === k);
  const body = `
  <nav class="breadcrumb" aria-label="Breadcrumb"><a href="../index.html">Home</a><span>/</span><a href="index.html">Templates</a><span>/</span><span>${esc(t.title)}</span></nav>
  <section class="hero">
    <div class="flag-box">${cleanSvg(t.previewSvg, 'hero')}</div>
    <div>
      <div class="label">${esc(t.category || 'Flag template')}</div>
      <h1>${esc(t.title)}</h1>
      <p class="lede">${esc(description)}</p>
      <div class="btn-row">
        <a class="btn primary" href="${remix}">Edit this template →</a>
        <a class="btn" href="${t.slug}.qflag.json" download>Download template file</a>
      </div>
    </div>
  </section>
  ${(t.intro || []).map(x => `<p>${esc(x)}</p>`).join('\n  ')}
  ${(t.howTo && t.howTo.length) ? `<h2>How this flag is built</h2>\n  <ol>${t.howTo.map(x => `<li>${esc(x)}</li>`).join('')}</ol>` : ''}
  <h2>Use the template file</h2>
  <p>The download is a single <code>.qflag.json</code> file holding every setting and any artwork used. In the editor choose Open, then Open template file, and the flag loads exactly as shown here. No account needed.</p>
  ${t.posts.length ? `<h2 id="blog">Latest from the ${esc(t.title)} blog</h2>\n  ${t.posts.map(p => postHtml(p, t, false)).join('\n  ')}` : ''}
  ${related.length ? `<h2>More templates</h2><div class="grid">${related.map(cardHtml).join('')}</div>` : ''}`;
  return shell({
    title: `${t.title} — Free Editable Flag Template | Quick Flags`,
    description, canonical, body,
    jsonld: { '@context': 'https://schema.org', '@type': 'Article', headline: t.title, description, dateModified: t.updated, mainEntityOfPage: canonical, publisher: { '@type': 'Organization', name: 'Quick Flags' } },
  });
}

function cardHtml(t) {
  return `<a class="card" href="${t.slug}.html"><div class="flag-box">${cleanSvg(t.previewSvg, t.slug.replace(/[^a-z0-9]/g, ''))}</div><div class="meta">${esc(t.title)}<small>${esc(t.category || '')}</small></div></a>`;
}

function indexPage(all) {
  const body = `
  <nav class="breadcrumb" aria-label="Breadcrumb"><a href="../index.html">Home</a><span>/</span><span>Templates</span></nav>
  <section style="padding:32px 0 8px">
    <div class="label">Free &amp; editable</div>
    <h1 style="font-size:clamp(26px,5vw,42px);margin:6px 0 10px;color:var(--text)">Flag templates</h1>
    <p class="lede">Every template opens in the Quick Flags editor with all its layers intact. Change anything, then export SVG or PNG.</p>
  </section>
  ${[...new Set(all.map(t => t.category))].sort().map(c => `<h2>${esc(c)}</h2>\n  <div class="grid">${all.filter(t => t.category === c).map(cardHtml).join('')}</div>`).join('\n  ') || '<p>No templates published yet.</p>'}
  <p style="margin-top:28px"><a href="blog.html">Read the template blog →</a></p>`;
  return shell({ title: 'Free Editable Flag Templates | Quick Flags', description: 'Browse free, fully editable flag templates. Open any one in the Quick Flags editor, restyle it and export SVG or PNG.', canonical: `${SITE}/templates/`, body });
}

function blogPage(all) {
  const posts = all.flatMap(t => t.posts.map(p => ({ p, t }))).sort((a, b) => (a.p.date < b.p.date ? 1 : -1));
  const body = `
  <nav class="breadcrumb" aria-label="Breadcrumb"><a href="../index.html">Home</a><span>/</span><a href="index.html">Templates</a><span>/</span><span>Blog</span></nav>
  <h1 style="font-size:clamp(26px,5vw,42px);margin:28px 0 18px;color:var(--text)">Template blog</h1>
  ${posts.map(({ p, t }) => `<div>${postHtml(p, t, true)}<p style="margin:-6px 0 14px 4px;font-size:13px">Template: <a href="${t.slug}.html">${esc(t.title)}</a></p></div>`).join('\n  ') || '<p>No posts yet.</p>'}`;
  return shell({ title: 'Flag Template Blog | Quick Flags', description: 'Notes, design histories and tips for every Quick Flags template.', canonical: `${SITE}/templates/blog`, body });
}

function updateSitemap(all) {
  const f = path.join(ROOT, 'sitemap.xml');
  let xml = fs.readFileSync(f, 'utf8');
  xml = xml.replace(/\s*<!-- templates:start -->[\s\S]*?<!-- templates:end -->/, '');
  const today = new Date().toISOString().slice(0, 10);
  const url = (loc, lastmod, pr) => `  <url>\n    <loc>${SITE}${loc}</loc>\n    <lastmod>${lastmod}</lastmod>\n    <changefreq>weekly</changefreq>\n    <priority>${pr}</priority>\n  </url>`;
  const entries = [url('/templates/', today, '0.8'), url('/templates/blog', today, '0.6'), ...all.map(t => url(`/templates/${t.slug}`, t.updated || today, '0.7'))].join('\n');
  xml = xml.replace('</urlset>', `  <!-- templates:start -->\n${entries}\n  <!-- templates:end -->\n</urlset>`);
  fs.writeFileSync(f, xml);
}

const all = loadBundles();
all.forEach(t => {
  fs.writeFileSync(path.join(__dirname, `${t.slug}.html`), templatePage(t, all));
  fs.writeFileSync(path.join(__dirname, `${t.slug}.qflag.json`), JSON.stringify(t.template));
});
fs.writeFileSync(path.join(__dirname, 'index.html'), indexPage(all));
fs.writeFileSync(path.join(__dirname, 'blog.html'), blogPage(all));
updateSitemap(all);
console.log(`Built ${all.length} template page(s), index, blog and sitemap.`);
