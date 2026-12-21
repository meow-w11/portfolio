/* Little surprises for people who poke around */
(function () {
  // Toast helper, also used by the About page eggs
  let toastEl, toastTimer;
  window.senToast = function (msg, cls) {
    if (!toastEl) { toastEl = document.createElement('div'); toastEl.className = 'sen-toast'; toastEl.setAttribute('role', 'status'); document.body.appendChild(toastEl); }
    toastEl.className = 'sen-toast' + (cls ? ' ' + cls : '');
    toastEl.textContent = msg;
    void toastEl.offsetWidth;
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('show'), 3600);
  };

  // Konami code: up up down down left right left right B A
  const code = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];
  let pos = 0;
  addEventListener('keydown', e => {
    const k = e.key.length === 1 ? e.key.toLowerCase() : e.key;
    pos = k === code[pos] ? pos + 1 : (k === code[0] ? 1 : 0);
    if (pos < code.length) return;
    pos = 0;
    const root = document.documentElement, toggle = document.getElementById('themeToggle');
    if (root.getAttribute('data-theme') !== 'dark') {
      if (toggle) toggle.click(); else root.setAttribute('data-theme', 'dark');
      window.senToast('🎮 Cheat code accepted. Welcome to the night shift.');
    } else {
      window.senToast('🌙 You’re already on the night shift.');
    }
  });
})();
