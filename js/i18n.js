/**
 * Bilingual (EN/AR RTL) Translation Engine for Window Display Planner
 */

const I18N = (function () {
  'use strict';

  const STORAGE_KEY = 'rms_window_lang';
  const LANG_EN = 'en';
  const LANG_AR = 'ar';

  const translations = {
    en: {
      "app.brand": "Window Planner Pro",
      "app.title": "Store Facade Staging & Lighting Simulator",

      // Navigation
      "nav.facade": "Window Facade Canvas",
      "nav.bom": "Bill of Materials (BOM)",

      // Lighting
      "lighting.temp": "Lighting Temperature (K):",
      "lighting.intensity": "Spotlight Intensity (%):",

      // Actions
      "action.selectTheme": "Select Window Campaign:",
      "action.printBlueprint": "Print Staging Blueprint",
      "action.exportPdf": "Export Construction Specs",

      // Notice
      "msg.syntheticNotice": "Independent Demonstration Application: All storefront dimensions, props, and staging materials are 100% synthetic."
    },

    ar: {
      "app.brand": "مخطط الفاترينات (Window Planner Pro)",
      "app.title": "نظام تخطيط وتصميم واجهات المتاجر ومحاكاة الإضاءة",

      // Navigation
      "nav.facade": "منصة تصميم فاترينة العرض",
      "nav.bom": "جدول تكاليف الخامات والمواد (BOM)",

      // Lighting
      "lighting.temp": "درجة حرارة الإضاءة (كلفن):",
      "lighting.intensity": "شدة تركيز السبوت لايت (%):",

      // Actions
      "action.selectTheme": "اختر الحملة والفاترينة:",
      "action.printBlueprint": "طباعة المخطط الهندسي للفاترينة",
      "action.exportPdf": "تصدير مواصفات التركيب",

      // Notice
      "msg.syntheticNotice": "تطبيق تجريبي مستقل: جميع أبعاد الواجهات والخامات وتكاليف الفاترينات بيانات اصطناعية 100%."
    }
  };

  let currentLang = LANG_EN;

  function getLang() { return currentLang; }

  function setLang(l) {
    if (l !== LANG_EN && l !== LANG_AR) l = LANG_EN;
    currentLang = l;
    localStorage.setItem(STORAGE_KEY, l);
    document.documentElement.setAttribute('lang', l);
    document.documentElement.setAttribute('dir', l === LANG_AR ? 'rtl' : 'ltr');
    updateDom();
    if (window.App && typeof window.App.renderActiveView === 'function') {
      window.App.renderActiveView();
    }
  }

  function t(k) {
    if (translations[currentLang] && translations[currentLang][k]) return translations[currentLang][k];
    if (translations[LANG_EN] && translations[LANG_EN][k]) return translations[LANG_EN][k];
    return k;
  }

  function updateDom() {
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const k = el.getAttribute('data-i18n');
      const v = t(k);
      if (v) el.textContent = v;
    });

    const btn = document.getElementById('lang-toggle-btn');
    if (btn) btn.textContent = currentLang === LANG_EN ? 'عربي' : 'English';
  }

  function init() {
    const s = localStorage.getItem(STORAGE_KEY);
    currentLang = (s === LANG_EN || s === LANG_AR) ? s : LANG_EN;
    document.documentElement.setAttribute('lang', currentLang);
    document.documentElement.setAttribute('dir', currentLang === LANG_AR ? 'rtl' : 'ltr');

    document.addEventListener('DOMContentLoaded', () => {
      updateDom();
      const btn = document.getElementById('lang-toggle-btn');
      if (btn) {
        btn.addEventListener('click', () => {
          setLang(currentLang === LANG_EN ? LANG_AR : LANG_EN);
        });
      }
    });
  }

  init();

  return { t: t, getLang: getLang, setLang: setLang, updateDom: updateDom };
})();
