/**
 * Window Display Planner Application Controller
 */

const App = (function () {
  'use strict';

  let currentThemeIndex = 0;
  let lightTemp = 3200;
  let lightIntensity = 85;

  function getLang() { return I18N.getLang(); }

  function getCurrentTheme() {
    return WINDOW_DATA.themes[currentThemeIndex] || WINDOW_DATA.themes[0];
  }

  function renderWindow() {
    const theme = getCurrentTheme();
    const lang = getLang();
    const container = document.getElementById('window-mannequins-container');
    const signEl = document.getElementById('window-sign-text');
    const backdropEl = document.getElementById('window-backdrop-layer');
    const spotsContainer = document.getElementById('spotlights-container');

    if (signEl) signEl.textContent = theme.signText;
    if (backdropEl) backdropEl.style.background = theme.backdrop;

    // Render Spotlights
    if (spotsContainer) {
      const numSpots = theme.lighting.spots || 3;
      const spotColor = lightTemp < 3800 ? 'rgba(254, 240, 138, 0.4)' : 'rgba(224, 242, 254, 0.4)';
      let spotsHtml = '';
      for (let i = 0; i < numSpots; i++) {
        const leftPercent = ((i + 1) / (numSpots + 1)) * 100;
        spotsHtml += `<div class="spotlight-cone" style="left: calc(${leftPercent}% - 90px); background: radial-gradient(ellipse at top, ${spotColor} 0%, transparent 75%); opacity: ${lightIntensity / 100};"></div>`;
      }
      spotsContainer.innerHTML = spotsHtml;
    }

    // Render Staged Mannequins & Risers
    if (container) {
      container.innerHTML = theme.mannequins.map(m => `
        <div class="window-mannequin">
          <div style="font-size: 0.72rem; font-weight: 700; color: #94a3b8; margin-bottom: 0.25rem;">
            ${m.role}
          </div>

          <!-- Stylized Mannequin Silhouette -->
          <div style="width: 50px; height: 130px; display: flex; flex-direction: column; align-items: center;">
            <div style="width: 20px; height: 26px; background-color: #cbd5e1; border-radius: 10px;"></div>
            <div style="width: 44px; height: 48px; background-color: #38bdf8; border-radius: 6px; margin-top: 2px; box-shadow: inset 0 0 10px rgba(0,0,0,0.3);"></div>
            <div style="width: 34px; height: 50px; background-color: #1e293b; border-radius: 2px; margin-top: 2px;"></div>
          </div>

          <div style="font-size: 0.7rem; font-weight: 600; color: #f8fafc; text-align: center; margin-top: 0.4rem; max-width: 130px; background: rgba(0,0,0,0.5); padding: 0.2rem 0.4rem; border-radius: 4px;">
            ${m.outfitName}
          </div>

          <!-- Display Riser Pod -->
          <div class="window-pedestal" style="height: ${m.riserHeight}px;"></div>
        </div>
      `).join('');
    }

    renderBom();
  }

  function renderBom() {
    const theme = getCurrentTheme();
    const tbody = document.getElementById('bom-tbody');
    const totalEl = document.getElementById('bom-total-cost');
    if (!tbody || !totalEl) return;

    let total = 0;
    tbody.innerHTML = theme.bom.map(b => {
      const lineTotal = b.qty * b.cost;
      total += lineTotal;
      return `
        <tr>
          <td>${b.item}</td>
          <td style="text-align: center;">${b.qty}</td>
          <td class="font-mono" style="text-align: right;">$${b.cost.toFixed(2)}</td>
          <td class="font-mono text-primary font-bold" style="text-align: right;">$${lineTotal.toFixed(2)}</td>
        </tr>
      `;
    }).join('');

    totalEl.textContent = `$${total.toFixed(2)}`;
  }

  function openBlueprintModal() {
    const theme = getCurrentTheme();
    const lang = getLang();
    const body = document.getElementById('blueprint-modal-content');
    if (!body) return;

    body.innerHTML = `
      <div style="background: #ffffff; color: #0f172a; padding: 2rem; border-radius: 12px; font-family: ${lang === 'ar' ? 'Cairo' : 'Inter'};">
        <div class="flex items-center justify-between" style="border-bottom: 2px solid #0284c7; padding-bottom: 1rem;">
          <div>
            <h2 style="font-size: 1.4rem; color: #0284c7; margin: 0;">STOREFRONT WINDOW STAGING BLUEPRINT</h2>
            <p style="margin: 0.25rem 0 0 0; color: #64748b; font-size: 0.85rem;">Campaign: <strong>${theme.name[lang]}</strong> • Author: <strong>Reda Mohamed Salah</strong> (Visual Merchandiser)</p>
          </div>
          <span style="background: #e0f2fe; color: #0284c7; padding: 0.35rem 0.75rem; border-radius: 9999px; font-weight: bold; font-size: 0.8rem;">STORE SPECIFICATION</span>
        </div>

        <div style="display: grid; grid-template-columns: repeat(3, 1fr); gap: 1rem; margin-top: 1.5rem;">
          <div style="background: #f8fafc; padding: 1rem; border-radius: 8px; border: 1px solid #e2e8f0;">
            <div style="font-size: 0.8rem; color: #64748b;">Window Width</div>
            <div style="font-size: 1.3rem; font-weight: bold; font-family: monospace; color: #0284c7;">${theme.dimensions.width} Meters</div>
          </div>
          <div style="background: #f8fafc; padding: 1rem; border-radius: 8px; border: 1px solid #e2e8f0;">
            <div style="font-size: 0.8rem; color: #64748b;">Ceiling Height</div>
            <div style="font-size: 1.3rem; font-weight: bold; font-family: monospace; color: #0284c7;">${theme.dimensions.height} Meters</div>
          </div>
          <div style="background: #f8fafc; padding: 1rem; border-radius: 8px; border: 1px solid #e2e8f0;">
            <div style="font-size: 0.8rem; color: #64748b;">Stage Depth</div>
            <div style="font-size: 1.3rem; font-weight: bold; font-family: monospace; color: #0284c7;">${theme.dimensions.depth} Meters</div>
          </div>
        </div>

        <h3 style="margin-top: 1.5rem; font-size: 1.1rem;">Lighting & Staging Specifications:</h3>
        <ul style="padding-left: 1.25rem; font-size: 0.85rem; color: #334155; line-height: 1.8;">
          <li><strong>Overhead Spotlight Track:</strong> ${theme.lighting.spots}x Directional LED fixtures calibrated at ${lightTemp}K Color Temperature.</li>
          <li><strong>Illumination Intensity:</strong> Calibrated at ${lightIntensity}% Lux to prevent glare on street glass facade.</li>
          <li><strong>Decal Vinyl Placement:</strong> Center eye-level (+1.65m from ground zero).</li>
        </ul>
      </div>
    `;

    const m = document.getElementById('modal-blueprint');
    if (m) m.classList.add('open');
  }

  function setupEvents() {
    const themeSelect = document.getElementById('theme-select');
    if (themeSelect) {
      themeSelect.addEventListener('change', (e) => {
        const idx = WINDOW_DATA.themes.findIndex(t => t.id === e.target.value);
        if (idx !== -1) {
          currentThemeIndex = idx;
          lightTemp = WINDOW_DATA.themes[idx].lighting.temp;
          lightIntensity = WINDOW_DATA.themes[idx].lighting.intensity;
          renderWindow();
        }
      });
    }

    const tempSlider = document.getElementById('light-temp-slider');
    if (tempSlider) {
      tempSlider.addEventListener('input', (e) => {
        lightTemp = parseInt(e.target.value, 10);
        document.getElementById('light-temp-val').textContent = `${lightTemp}K`;
        renderWindow();
      });
    }

    const intensitySlider = document.getElementById('light-intensity-slider');
    if (intensitySlider) {
      intensitySlider.addEventListener('input', (e) => {
        lightIntensity = parseInt(e.target.value, 10);
        document.getElementById('light-intensity-val').textContent = `${lightIntensity}%`;
        renderWindow();
      });
    }

    document.querySelectorAll('[data-modal-close]').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-modal-close');
        const m = document.getElementById(id);
        if (m) m.classList.remove('open');
      });
    });

    const mob = document.getElementById('mobile-toggle');
    const sbar = document.getElementById('sidebar');
    if (mob && sbar) {
      mob.addEventListener('click', () => sbar.classList.toggle('open'));
    }
  }

  function init() {
    document.addEventListener('DOMContentLoaded', () => {
      setupEvents();
      renderWindow();
    });
  }

  init();

  return {
    openBlueprintModal: openBlueprintModal
  };
})();

window.App = App;
