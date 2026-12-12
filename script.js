/* ============================================================
   AGRISTACK GUIDING MODEL — script.js
   All JavaScript for the kid-friendly Agristack guide
   ============================================================ */

(function () {
  'use strict';

  // ---------- ELEMENT REFERENCES ----------
  const cropSurveyBtn   = document.getElementById('cropSurveyBtn');
  const farmerRegistryBtn = document.getElementById('farmerRegistryBtn');

  const subButtonPanel  = document.getElementById('subButtonPanel');
  const dcsSubButtons   = document.getElementById('dcsSubButtons');
  const frSubButtons    = document.getElementById('frSubButtons');

  const dcsLevel1Btn    = document.getElementById('dcsLevel1Btn');
  const dcsLevel2Btn    = document.getElementById('dcsLevel2Btn');
  const frLevel1Btn     = document.getElementById('frLevel1Btn');
  const frLevel2Btn     = document.getElementById('frLevel2Btn');

  const contentContainer = document.getElementById('contentContainer');
  const cheerButton      = document.getElementById('cheerButton');
  const hintDiv          = document.querySelector('.forward-box .hint');

  // Store the original hint HTML so we can restore it after temporary messages
  const originalHintHTML = hintDiv ? hintDiv.innerHTML : '';


  // ============================================================
  // HELPER: show a temporary message in the forward-box hint
  // ============================================================
  function showMessage(message, emoji, bgColor, borderColor) {
    if (!hintDiv) return;

    bgColor = bgColor || '#ffeaa7';
    borderColor = borderColor || '#f7b731';

    hintDiv.innerHTML = `<span>${emoji}</span> ${message} <span>${emoji}</span>`;
    hintDiv.style.background = bgColor;
    hintDiv.style.border = `4px solid ${borderColor}`;

    if (window.hintTimeout) clearTimeout(window.hintTimeout);

    window.hintTimeout = setTimeout(function () {
      hintDiv.innerHTML = originalHintHTML;
      hintDiv.style.background = '';
      hintDiv.style.border = '';
    }, 2200);
  }


  // ============================================================
  // HELPER: reveal the hidden content container
  // ============================================================
  function revealContent() {
    if (contentContainer && contentContainer.style.display === 'none') {
      contentContainer.style.display = 'block';
      contentContainer.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }


  // ============================================================
  // HELPER: show ONLY one level-content block, hide all others
  // ============================================================
  function showLevel(levelId) {
    document.querySelectorAll('.level-content').forEach(function (el) {
      el.style.display = 'none';
    });
    const target = document.getElementById(levelId);
    if (target) target.style.display = 'block';
  }


  // ============================================================
  // MAIN BUTTON 1: Digital Crop Survey
  // ============================================================
  if (cropSurveyBtn) {
    cropSurveyBtn.addEventListener('click', function (e) {
      e.preventDefault();

      if (subButtonPanel) subButtonPanel.style.display = 'block';
      if (dcsSubButtons)  dcsSubButtons.style.display = 'flex';
      if (frSubButtons)   frSubButtons.style.display = 'none';

      if (contentContainer) contentContainer.style.display = 'none';

      showMessage('Pick a level to explore the Crop Survey!', '🌽', '#e3f0d0', '#8bb05b');
    });
  }


  // ============================================================
  // MAIN BUTTON 2: Farmer Registry
  // ============================================================
  if (farmerRegistryBtn) {
    farmerRegistryBtn.addEventListener('click', function (e) {
      e.preventDefault();

      if (subButtonPanel) subButtonPanel.style.display = 'block';
      if (frSubButtons)   frSubButtons.style.display = 'flex';
      if (dcsSubButtons)  dcsSubButtons.style.display = 'none';

      if (contentContainer) contentContainer.style.display = 'none';

      showMessage('Pick a level to explore the Farmer Registry!', '🧑‍🌾', '#f9eac3', '#dba43c');
    });
  }


  // ============================================================
  // SUB-BUTTON: D Level 1
  // ============================================================
  if (dcsLevel1Btn) {
    dcsLevel1Btn.addEventListener('click', function (e) {
      e.preventDefault();
      revealContent();
      showLevel('dl1Content');          // ← shows D Level 1 content
      showMessage('D Level 1: Extract data with Agriculture Server!', '📘', '#e3f0d0', '#8bb05b');
    });
  }


  // ============================================================
  // SUB-BUTTON: D Level 2
  // ============================================================
  if (dcsLevel2Btn) {
    dcsLevel2Btn.addEventListener('click', function (e) {
      e.preventDefault();
      revealContent();
      showLevel('dl2Content');          // ← ready for D Level 2 content
      showMessage('D Level 2: Advanced Crop Survey!', '📗', '#e3f0d0', '#8bb05b');
    });
  }


  // ============================================================
  // SUB-BUTTON: F Level 1
  // ============================================================
  if (frLevel1Btn) {
    frLevel1Btn.addEventListener('click', function (e) {
      e.preventDefault();
      revealContent();
      showLevel('fl1Content');          // ← ready for F Level 1 content
      showMessage('F Level 1: Farmer Registry basics!', '📙', '#f9eac3', '#dba43c');
    });
  }


  // ============================================================
  // SUB-BUTTON: F Level 2
  // ============================================================
  if (frLevel2Btn) {
    frLevel2Btn.addEventListener('click', function (e) {
      e.preventDefault();
      revealContent();
      showLevel('fl2Content');          // ← ready for F Level 2 content
      showMessage('F Level 2: Advanced Farmer Registry!', '📕', '#f9eac3', '#dba43c');
    });
  }


  // ============================================================
  // CHEER BUTTON (high‑five)
  // ============================================================
  if (cheerButton) {
    cheerButton.addEventListener('click', function (e) {
      e.preventDefault();

      const oldText = cheerButton.innerHTML;
      cheerButton.innerHTML = '🎈 Yay! 🎈';
      cheerButton.style.transform = 'rotate(5deg) scale(1.05)';
      cheerButton.style.transition = '0.1s';

      if (hintDiv) {
        const originalHint = hintDiv.innerHTML;
        hintDiv.innerHTML = '<span>🌟🎊</span> Woohoo! You are a farming hero! <span>🎊🌟</span>';
        hintDiv.style.background = '#ffeaa7';
        hintDiv.style.border = '4px solid #f7b731';

        if (window.hintTimeout) clearTimeout(window.hintTimeout);

        window.hintTimeout = setTimeout(function () {
          hintDiv.innerHTML = originalHint;
          hintDiv.style.background = '';
          hintDiv.style.border = '';
        }, 1800);
      }

      setTimeout(function () {
        cheerButton.innerHTML = oldText;
        cheerButton.style.transform = 'rotate(-1deg) scale(1)';
      }, 1000);

      console.log('🌾 High five! Keep growing with Agristack!');
    });
  }


  // ============================================================
  // BONUS: hover highlight on step items
  // ============================================================
  const steps = document.querySelectorAll('.step-item');
  steps.forEach(function (step) {
    step.addEventListener('mouseenter', function () {
      step.style.background = '#fbffe4';
    });
    step.addEventListener('mouseleave', function () {
      step.style.background = '';
    });
  });


  // ============================================================
  // BONUS: playful bounce on the main header at page load
  // ============================================================
  const h1 = document.querySelector('h1');
  if (h1) {
    h1.style.transition = '0.3s';
    h1.style.transform = 'scale(1.01)';
    setTimeout(function () {
      h1.style.transform = 'scale(1)';
    }, 200);
  }

})();