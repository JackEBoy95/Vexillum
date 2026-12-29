// Site settings.
// Set this to your Buy Me a Coffee page (e.g. 'https://buymeacoffee.com/yourname') to show the
// "Buy me a coffee" link in the editor menu. Leave empty to keep it hidden.
const BUYMEACOFFEE_URL = '';
(function () {
  const a = document.getElementById('bmc-link');
  if (a && BUYMEACOFFEE_URL) { a.href = BUYMEACOFFEE_URL; a.hidden = false; }
})();
