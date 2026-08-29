(function () {
  'use strict';
  const KEY = 'rms_window_theme';
  function getTheme() {
    const s = localStorage.getItem(KEY);
    if (s === 'dark' || s === 'light') return s;
    return window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
  }
  function setTheme(t) {
    document.documentElement.setAttribute('data-theme', t);
    localStorage.setItem(KEY, t);
    const l = document.querySelector('.theme-icon-light');
    const d = document.querySelector('.theme-icon-dark');
    if (l && d) {
      l.style.display = t === 'dark' ? 'block' : 'none';
      d.style.display = t === 'dark' ? 'none' : 'block';
    }
  }
  function init() {
    const cur = getTheme();
    setTheme(cur);
    document.addEventListener('DOMContentLoaded', () => {
      const btn = document.getElementById('theme-toggle-btn');
      if (btn) {
        btn.addEventListener('click', () => {
          const act = document.documentElement.getAttribute('data-theme') || 'dark';
          setTheme(act === 'dark' ? 'light' : 'dark');
        });
      }
    });
  }
  init();
})();
