// Site settings.
// Set this to your Buy Me a Coffee page (e.g. 'https://buymeacoffee.com/yourname') to show the
// "Buy me a coffee" link in the editor menu. Leave empty to keep it hidden.
const BUYMEACOFFEE_URL = 'https://buymeacoffee.com/quickflags';
(function () {
  if (!BUYMEACOFFEE_URL) return;
  ['bmc-link', 'bmc-header'].forEach(id => {
    const a = document.getElementById(id);
    if (a) { a.href = BUYMEACOFFEE_URL; a.hidden = false; }
  });
})();

// Developer tools are never shipped: they only load when the site is served from your own machine.
(function () {
  if (!['localhost', '127.0.0.1'].includes(location.hostname)) return;
  const s = document.createElement('script');
  s.src = 'js/dev-publish.js';
  s.onerror = () => {}; // file is gitignored, absent on other machines
  document.body.appendChild(s);
})();
