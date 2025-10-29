/* =========================================================
   🎀 Untuk Sayang — Interaction Script (Fixed & Final)
   ========================================================= */

document.addEventListener('DOMContentLoaded', () => {
  /* ===== Element References ===== */
  const introCard = document.getElementById('introCard');
  const yesBtn = document.getElementById('yesBtn');
  const noBtn = document.getElementById('noBtn');
  const tryAgain = document.getElementById('tryAgain');
  const views = document.querySelectorAll('.view');
  const menuView = document.getElementById('menuView');
  const homeBtn = document.getElementById('homeBtn');

  const bgm = document.getElementById('bgm');
  const sparkle = document.getElementById('sparkle');
  const musicToggle = document.getElementById('musicToggle');
  const musicVol = document.getElementById('musicVol');

  const secretBtn = document.getElementById('secretBtn');
  const secretPopup = document.getElementById('secretPopup');

  /* ===== Helper Functions ===== */
  function hideAllViews() {
    views.forEach(v => {
      v.classList.remove('active');
      v.setAttribute('aria-hidden', 'true');
    });
  }

  function showView(id) {
    hideAllViews();
    const target = document.getElementById(id);
    if (target) {
      target.classList.add('active');
      target.setAttribute('aria-hidden', 'false');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }

  function playSparkle() {
    if (!sparkle) return;
    try { sparkle.currentTime = 0; sparkle.play(); } catch {}
  }

  /* ===== Music Control ===== */
  let bgmStarted = false;

  function startBgmOnce() {
    if (bgmStarted) return;
    bgmStarted = true;
    try {
      bgm.volume = parseFloat(musicVol.value) || 0.6;
      bgm.play().then(updateMusicUI);
    } catch {}
  }

  function updateMusicUI() {
    const icon = musicToggle.querySelector('.icon');
    if (!icon) return;
    icon.textContent = bgm.paused ? '▶️' : '⏸️';
  }

  musicToggle.addEventListener('click', () => {
    if (bgm.paused) bgm.play().then(updateMusicUI);
    else { bgm.pause(); updateMusicUI(); }
  });

  musicVol.addEventListener('input', e => {
    bgm.volume = parseFloat(e.target.value);
  });

  /* ===== Intro Buttons ===== */

  // --- YES PLEASE ---
  yesBtn.addEventListener('click', () => {
    if (bgm) {
      try {
        bgm.currentTime = 0;
        bgm.volume = 0;
        bgm.play().then(() => {
          let targetVol = parseFloat(musicVol.value) || 0.5;
          let step = targetVol / 30;
          let fade = setInterval(() => {
            if (bgm.volume < targetVol) {
              bgm.volume = Math.min(targetVol, bgm.volume + step);
            } else clearInterval(fade);
          }, 100);
        });
      } catch (err) {
        console.log("⚠️ Autoplay ditolak:", err);
      }
    }

    introCard.style.display = 'none';
    introCard.classList.remove('active');
    showView('menuView');
    playSparkle();
    startBgmOnce();
  });

  // --- NO THANKS ---
  noBtn.addEventListener('click', () => {
    introCard.style.display = 'none';
    introCard.classList.remove('active');
    showView('noView');
    playSparkle();
    document.body.style.overflowY = 'hidden';
  });

  // --- TRY AGAIN ---
  if (tryAgain) {
    tryAgain.addEventListener('click', () => {
      document.getElementById('noView').classList.remove('active');
      document.getElementById('noView').setAttribute('aria-hidden', 'true');
      introCard.style.display = 'flex';
      introCard.classList.add('active');
      introCard.setAttribute('aria-hidden', 'false');
      playSparkle();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* ===== Menu Navigation ===== */
  const menuMap = {
    iconPhoto: 'photoView',
    iconFlower: 'flowerView',
    iconLock: 'lockView',
    iconLetter: 'letterView'
  };

  Object.entries(menuMap).forEach(([btnId, viewId]) => {
    const el = document.getElementById(btnId);
    if (el) el.addEventListener('click', () => {
      showView(viewId);
      playSparkle();
    });
  });

  /* ===== Secret Popup ===== */
  if (secretBtn && secretPopup) {
    secretBtn.addEventListener('click', () => {
      secretPopup.classList.add('active');
      secretPopup.setAttribute('aria-hidden', 'false');
      playSparkle();
    });
    secretPopup.addEventListener('click', e => {
      if (e.target === secretPopup) {
        secretPopup.classList.remove('active');
        secretPopup.setAttribute('aria-hidden', 'true');
        playSparkle();
      }
    });
  }
    /* ===== Back to Menu Buttons (global) ===== */
  document.querySelectorAll('#backHomeBtn, .footer-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      showView('menuView');
      playSparkle();
    });
  });
  /* ===== Home Button ===== */
  if (homeBtn) {
    function updateHomeBtn() {
      const activeView = document.querySelector('.view.active');
      if (activeView && !['menuView', 'introCard', 'noView'].includes(activeView.id)) {
        homeBtn.classList.add('visible');
      } else homeBtn.classList.remove('visible');
    }

    homeBtn.addEventListener('click', () => {
      showView('menuView');
      playSparkle();
      updateHomeBtn();
    });

    const observer = new MutationObserver(updateHomeBtn);
    views.forEach(v => observer.observe(v, { attributes: true, attributeFilter: ['class'] }));
  }

  /* ===== Accessibility ===== */
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') showView('menuView');
  });

  /* ===== Autoplay Music on First Click ===== */
  document.addEventListener('click', function autoPlayOnce() {
    startBgmOnce();
    document.removeEventListener('click', autoPlayOnce);
  });

  /* ===== Sparkle Effect for All Buttons ===== */
  document.querySelectorAll('button, .btn').forEach(btn => {
    btn.addEventListener('click', playSparkle);
  });

  /* Initialize */
  updateMusicUI();
});

/* =========================================================
   🔧 PERBAIKAN TAMPILAN AWAL
   ========================================================= */
window.addEventListener('load', () => {
  document.querySelectorAll('.view').forEach(v => {
    v.classList.remove('active');
    v.setAttribute('aria-hidden', 'true');
  });
  const intro = document.getElementById('introCard');
  if (intro) {
    intro.classList.add('active');
    intro.setAttribute('aria-hidden', 'false');
  }
  document.body.style.overflowY = 'hidden';
});

// 🎂 Virtual Candle Blow
const blowText = document.querySelector(".blow-text");
const flame = document.querySelector(".flame");
const wishText = document.querySelector(".wish-text");
const smokes = document.querySelectorAll(".smoke");

if (blowText && flame && wishText && smokes.length) {
  blowText.addEventListener("click", () => {
    // 🔥 Matikan api lilin
    flame.classList.add("off");

    // 🌫️ Tampilkan asap bergantian
    smokes.forEach((s, i) => {
      s.classList.remove("active");
      void s.offsetWidth; // reset animasi
      setTimeout(() => s.classList.add("active"), i * 200);
    });

    // 🎉 Ganti teks
    blowText.style.display = "none";
    wishText.style.display = "block";

    // 💨 Efek goyang kecil pada kue
    const cake = document.querySelector(".cake");
    cake.style.transition = "transform 0.3s ease";
    cake.style.transform = "translateY(6px)";
    setTimeout(() => (cake.style.transform = ""), 300);
  });
}

