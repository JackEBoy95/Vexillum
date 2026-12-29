// Developer-only "Publish as template page" tool.
// Hidden unless you open the editor with ?dev=1 (remembered in this browser).
// It downloads a content bundle (design + artwork + preview + blog copy). Drop the file into
// templates/content/ and run `node templates/build.js` to generate the landing page and blog.
(function () {
  const params = new URLSearchParams(location.search);
  if (params.get('dev') === '1') { try { localStorage.setItem('qf_dev', '1'); } catch (e) {} }
  if (params.get('dev') === '0') { try { localStorage.removeItem('qf_dev'); } catch (e) {} }
  let on = false;
  try { on = localStorage.getItem('qf_dev') === '1'; } catch (e) {}
  if (!on) return;

  const slugify = s => String(s || '').toLowerCase().normalize('NFKD').replace(/[^\w\s-]/g, '').trim().replace(/[\s_]+/g, '-').replace(/-+/g, '-');

  const css = document.createElement('style');
  css.textContent = `
    #dev-pub-btn{position:fixed;left:12px;bottom:56px;z-index:9000;background:#111;color:#fff;border:0;border-radius:6px;padding:7px 12px;font:600 12px system-ui;cursor:pointer;opacity:.85}
    #dev-pub-panel{position:fixed;left:12px;bottom:96px;z-index:9001;width:340px;max-height:70vh;overflow:auto;background:var(--panel-bg,#fff);color:var(--text,#111);border:1px solid var(--border,#ccc);border-radius:10px;box-shadow:0 10px 30px rgba(0,0,0,.25);padding:14px;font:13px system-ui;display:none}
    #dev-pub-panel h3{margin:0 0 8px;font-size:14px}
    #dev-pub-panel label{display:block;font-size:11px;font-weight:700;margin:8px 0 3px;text-transform:uppercase;letter-spacing:.5px}
    #dev-pub-panel input,#dev-pub-panel textarea{width:100%;box-sizing:border-box;padding:6px 8px;border:1px solid var(--border,#ccc);border-radius:6px;background:var(--bg,#fff);color:inherit;font:inherit}
    #dev-pub-panel textarea{min-height:70px;resize:vertical}
    #dev-pub-panel .row{display:flex;gap:8px;margin-top:12px}
    #dev-pub-panel button{flex:1;padding:8px;border-radius:6px;border:1px solid var(--border,#ccc);background:var(--accent,#2563eb);color:#fff;font-weight:700;cursor:pointer}
    #dev-pub-panel small{display:block;margin-top:8px;color:var(--text-dim,#666);line-height:1.4}`;
  document.head.appendChild(css);

  const btn = document.createElement('button');
  btn.id = 'dev-pub-btn'; btn.type = 'button'; btn.textContent = 'Dev: publish template';
  const panel = document.createElement('div');
  panel.id = 'dev-pub-panel';
  panel.innerHTML = `
    <h3>Publish this flag as a template page</h3>
    <label>Title</label><input id="dp-title" placeholder="e.g. Seychelles-style radiating flag">
    <label>URL slug</label><input id="dp-slug" placeholder="auto from title">
    <label>Category</label><input id="dp-cat" value="Flag templates">
    <label>Meta description (150 chars)</label><textarea id="dp-desc" maxlength="200"></textarea>
    <label>Intro paragraphs (blank line between)</label><textarea id="dp-intro"></textarea>
    <label>How it is built (one step per line)</label><textarea id="dp-how"></textarea>
    <label>First blog post title</label><input id="dp-ptitle">
    <label>First blog post body</label><textarea id="dp-pbody"></textarea>
    <div class="row"><button id="dp-go" type="button">Download bundle</button></div>
    <small>Save the file into <code>templates/content/</code>, run <code>node templates/build.js</code>, then commit. Re-using a slug adds a new blog post to the existing page.</small>`;
  document.body.append(btn, panel);
  btn.addEventListener('click', () => { panel.style.display = panel.style.display === 'block' ? 'none' : 'block'; });
  const $ = id => panel.querySelector('#' + id);
  $('dp-title').addEventListener('input', () => { if (!$('dp-slug').dataset.touched) $('dp-slug').value = slugify($('dp-title').value); });
  $('dp-slug').addEventListener('input', () => { $('dp-slug').dataset.touched = '1'; });

  $('dp-go').addEventListener('click', () => {
    const title = $('dp-title').value.trim() || design.name || 'Untitled template';
    const slug = slugify($('dp-slug').value || title);
    if (!slug) { showToast('Add a title or slug', 'error'); return; }
    const paras = t => t.split(/\n\s*\n/).map(x => x.trim()).filter(Boolean);
    const today = new Date().toISOString().slice(0, 10);
    const bundle = {
      slug, title,
      category: $('dp-cat').value.trim() || 'Flag templates',
      description: $('dp-desc').value.trim(),
      intro: paras($('dp-intro').value),
      howTo: $('dp-how').value.split('\n').map(x => x.trim()).filter(Boolean),
      posts: $('dp-ptitle').value.trim() ? [{ date: today, title: $('dp-ptitle').value.trim(), body: paras($('dp-pbody').value) }] : [],
      updated: today,
      previewSvg: getSvgString(1, false),
      template: buildTemplateFile(),
    };
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([JSON.stringify(bundle, null, 1)], { type: 'application/json' }));
    a.download = slug + '.json';
    document.body.appendChild(a); a.click(); a.remove();
    showToast('Bundle downloaded → templates/content/' + slug + '.json', 'success');
  });
})();
