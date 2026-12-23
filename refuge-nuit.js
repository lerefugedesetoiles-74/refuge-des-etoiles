/* Indication de langue accessible ; n'altère pas les traductions existantes. */
(() => {
  const buttons = [...document.querySelectorAll('[data-refuge-lang]')];
  const setActive = language => {
    if (!buttons.some(button => button.dataset.refugeLang === language)) language = 'fr';
    document.documentElement.lang = language;
    buttons.forEach(button => button.setAttribute('aria-pressed',
      String(button.dataset.refugeLang === language)));
  };
  let saved = 'fr';
  try { saved = localStorage.getItem('language') || 'fr'; } catch (_) {}
  setActive(saved);
  buttons.forEach(button => button.addEventListener('click', () => setActive(button.dataset.refugeLang)));
})();
