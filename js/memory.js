document.addEventListener("DOMContentLoaded", () => {

  /* ======================================================
     ELEMENT REFERENCES
  ====================================================== */
  const spotlight = document.querySelector(".spotlight");
  const spotlightBtn = document.querySelector(".spotlight-btn");

  const music = document.getElementById("bg-music");
  const musicBtn = document.querySelector(".music-btn");

  const backBtn = document.getElementById("back-home");

  const container = document.querySelector(".memory-container");
  const polaroids = document.querySelectorAll(".polaroid");

  /* ======================================================
     SPOTLIGHT EFFECT (DESKTOP ONLY)
  ====================================================== */
  let spotlightEnabled = true;
  let mouseX = 0;
  let mouseY = 0;
  let rafId = null;

  function updateSpotlight() {
    if (!spotlight) return;

    spotlight.style.background = `
      radial-gradient(
        circle 320px at ${mouseX}px ${mouseY}px,
        transparent 0%,
        rgba(0,0,0,0.9) 85%
      )
    `;
    rafId = null;
  }

  if (window.innerWidth > 768 && spotlight) {
    document.addEventListener("mousemove", (e) => {
      if (!spotlightEnabled) return;

      mouseX = e.clientX;
      mouseY = e.clientY;

      if (!rafId) {
        rafId = requestAnimationFrame(updateSpotlight);
      }
    });
  }

  if (spotlightBtn) {
  spotlightBtn.addEventListener("click", () => {
    spotlightEnabled = !spotlightEnabled;

    spotlight.style.display = spotlightEnabled ? "block" : "none";
    spotlightBtn.textContent = spotlightEnabled ? "🔦" : "🌙";

    spotlightBtn.classList.toggle("active", spotlightEnabled);

    /* soft haptic on toggle */
    navigator.vibrate?.(15);
  });
}

  /* ======================================================
     BACKGROUND MUSIC
  ====================================================== */
  let musicStarted = false;

  function startMusic() {
    if (!music || musicStarted) return;

    music.volume = 0.35;

    music.play()
      .then(() => {
        musicStarted = true;
        if (musicBtn) musicBtn.textContent = "⏸️";
      })
      .catch(() => {});
  }

  window.addEventListener("load", startMusic);

  document.addEventListener("click", startMusic, { once: true });
  document.addEventListener("keydown", startMusic, { once: true });

  if (music && musicBtn) {
    musicBtn.addEventListener("click", () => {
      if (music.paused) {
        music.play();
        musicBtn.textContent = "⏸️";
      } else {
        music.pause();
        musicBtn.textContent = "🎵";
      }
    });
  }

  /* ======================================================
     SMOOTH BACK NAVIGATION
  ====================================================== */
  if (backBtn) {
    backBtn.addEventListener("click", (e) => {
      e.preventDefault();

      document.body.classList.add("fade-out");

      setTimeout(() => {
        window.location.href = backBtn.href;
      }, 600);
    });
  }

if (!container || !polaroids.length) return;

  let index = 0;
  let startX = 0;
  let isSwiping = false;

  /* =========================
     UPDATE STACK
  ========================= */
  function updateStack(i) {
    polaroids.forEach(p =>
      p.classList.remove("active", "next", "last")
    );

    polaroids[i]?.classList.add("active");
    polaroids[(i + 1) % polaroids.length]?.classList.add("next");
    polaroids[(i + 2) % polaroids.length]?.classList.add("last");
  }

  /* INIT ONLY ON MOBILE */
  if (window.innerWidth <= 768) {
    updateStack(index);
  }

  /* TOUCH START */
  container.addEventListener("touchstart", (e) => {
    if (window.innerWidth > 768) return;

    startX = e.touches[0].clientX;
    isSwiping = true;
  }, { passive: true });

  /* TOUCH END */
  container.addEventListener("touchend", (e) => {
    if (!isSwiping) return;

    const endX = e.changedTouches[0].clientX;
    const diff = startX - endX;

    if (Math.abs(diff) > 50) {
      index = diff > 0
        ? (index + 1) % polaroids.length
        : (index - 1 + polaroids.length) % polaroids.length;

      updateStack(index);

      /* 📳 ANDROID HAPTIC */
      navigator.vibrate?.(20);
    }

    isSwiping = false;
  });

});