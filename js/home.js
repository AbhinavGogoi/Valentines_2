document.addEventListener("DOMContentLoaded", () => {

  /* =========================
     FLOATING HEARTS
  ========================= */
  const hearts = document.querySelector(".hearts");
  if (hearts) {
    for (let i = 0; i < 18; i++) {
      const heart = document.createElement("span");
      heart.textContent = "💖";
      heart.style.left = Math.random() * 100 + "vw";
      heart.style.animationDuration = (4 + Math.random() * 4) + "s";
      hearts.appendChild(heart);
    }
  }

  /* =========================
     PHOTO STACK (AUTO + SWIPE)
  ========================= */
  const photoStack = document.querySelector(".photo-stack");
  const photos = document.querySelectorAll(".hero-photo");

  if (!photoStack || !photos.length) return;

  let currentIndex = 0;
  let startX = 0;
  let isSwiping = false;
  let lastInteraction = Date.now();

  function updateStack() {
    photos.forEach(p => p.classList.remove("active", "next", "last"));

    photos[currentIndex].classList.add("active");
    photos[(currentIndex + 1) % photos.length].classList.add("next");
    photos[(currentIndex + 2) % photos.length].classList.add("last");
  }

  updateStack();

  /* ---------- AUTO ROTATE ---------- */
  setInterval(() => {
    const now = Date.now();

    // Pause auto briefly after swipe
    if (now - lastInteraction < 4000) return;

    currentIndex = (currentIndex + 1) % photos.length;
    updateStack();
  }, 3600);

  /* ---------- MOBILE SWIPE ---------- */
  photoStack.addEventListener("touchstart", (e) => {
    if (window.innerWidth > 768) return;

    startX = e.touches[0].clientX;
    isSwiping = true;
  });

  photoStack.addEventListener("touchend", (e) => {
    if (!isSwiping) return;

    const endX = e.changedTouches[0].clientX;
    const diff = startX - endX;

    if (Math.abs(diff) > 50) {
      if (diff > 0) {
        currentIndex = (currentIndex + 1) % photos.length;
      } else {
        currentIndex = (currentIndex - 1 + photos.length) % photos.length;
      }

      updateStack();
      lastInteraction = Date.now();

      /* ANDROID HAPTIC */
      if (navigator.vibrate) navigator.vibrate(20);
    }

    isSwiping = false;
  });

  /* =========================
     SCROLL PARALLAX
  ========================= */
  const layers = document.querySelectorAll(".parallax");
  let scrollY = 0;
  let ticking = false;

  function onScroll() {
    scrollY = window.scrollY;
    if (!ticking) {
      requestAnimationFrame(updateParallax);
      ticking = true;
    }
  }

  function updateParallax() {
    layers.forEach(layer => {
      const speed = parseFloat(layer.dataset.speed || 0.25);
      layer.style.setProperty("--scroll-offset", `${scrollY * speed}px`);
    });
    ticking = false;
  }

  window.addEventListener("scroll", onScroll, { passive: true });

  /* =========================
     MOUSE PARALLAX (DESKTOP)
  ========================= */
  document.addEventListener("mousemove", (e) => {
    if (window.innerWidth < 768) return;

    const x = (e.clientX / window.innerWidth - 0.5) * 16;
    const y = (e.clientY / window.innerHeight - 0.5) * 16;

    layers.forEach(layer => {
      const speed = parseFloat(layer.dataset.speed || 0.2);
      layer.style.setProperty(
        "--mouse-offset",
        `translate(${x * speed}px, ${y * speed}px)`
      );
    });
  });

  /* =========================
     BACKGROUND HEART REACT
  ========================= */
  const bgHeart = document.querySelector(".hero-bg-heart");
  if (bgHeart) {
    window.addEventListener("scroll", () => {
      const max = 300;
      const intensity = Math.min(window.scrollY / max, 1);
      bgHeart.style.opacity = 0.25 + intensity * 0.25;
      bgHeart.style.filter = `blur(${70 - intensity * 20}px)`;
    });
  }

});
