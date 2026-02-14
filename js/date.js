document.addEventListener("DOMContentLoaded", () => {

  const cards = document.querySelectorAll(".date-card");
  const lockBtn = document.querySelector(".lock-btn");
  const lockHint = document.querySelector(".lock-hint");

  const previewOverlay = document.querySelector(".preview-overlay");
  const previewMessage = document.getElementById("preview-message");
  const sendBtn = document.querySelector(".send-btn");
  const closePreview = document.querySelector(".close-preview");
  const previewActions = document.querySelector(".preview-actions");
  const celebration = document.querySelector(".celebration");

  const WHATSAPP_NUMBER = "919864295706";
  const REQUIRED = ["place", "food", "vibe", "activity"];

  /* =========================
     CARD SELECT / DESELECT
  ========================= */
  cards.forEach(card => {
    card.addEventListener("click", () => {
      const group = card.dataset.group;

      if (card.classList.contains("selected")) {
        card.classList.remove("selected");
        updateLockState();
        return;
      }

      document
        .querySelectorAll(`.date-card[data-group="${group}"]`)
        .forEach(c => c.classList.remove("selected"));

      card.classList.add("selected");

      card.animate(
        [
          { transform: "scale(1)" },
          { transform: "scale(1.08)" },
          { transform: "scale(1.05)" }
        ],
        { duration: 160, easing: "ease-out" }
      );

      updateLockState();
    });
  });

  /* =========================
     LOCK BUTTON STATE
  ========================= */
  function updateLockState() {
    const selectedGroups = Array.from(
      document.querySelectorAll(".date-card.selected")
    ).map(c => c.dataset.group);

    const ready = REQUIRED.every(r => selectedGroups.includes(r));

    lockBtn.disabled = !ready;
    lockBtn.classList.toggle("active", ready);
    lockHint.textContent = ready
      ? "Ready when you are 💫"
      : "Choose one from each to unlock ✨";
  }

  /* =========================
     PREVIEW OPEN
  ========================= */
  lockBtn.addEventListener("click", () => {
    if (lockBtn.disabled) return;

    const selections = {};
    document.querySelectorAll(".date-card.selected").forEach(card => {
      selections[card.dataset.group] =
        card.querySelector("h3").textContent;
    });

    previewMessage.value = `Our next date 💖

📍 Place: ${selections.place}
🍽 Food: ${selections.food}
🎶 Vibe: ${selections.vibe}
🎬 Activity: ${selections.activity}

I can’t wait 🥹✨`;

    previewOverlay.classList.add("active");
  });

  /* =========================
     SEND TO WHATSAPP
  ========================= */
  sendBtn.addEventListener("click", () => {

    if (celebration) {
      for (let i = 0; i < 14; i++) {
        const heart = document.createElement("div");
        heart.className = "heart";
        heart.textContent = "💖";
        heart.style.left = Math.random() * 100 + "%";
        heart.style.bottom = "20%";
        celebration.appendChild(heart);
        setTimeout(() => heart.remove(), 2600);
      }
    }

    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(previewMessage.value)}`;
    window.open(url, "_blank");

    sendBtn.textContent = "Sent 💕";
    sendBtn.disabled = true;
    lockHint.textContent = "It’s a date 💖";

    setTimeout(() => {
      previewOverlay.classList.remove("active");
    }, 900);
  });
const header = document.querySelector(".memory-header");

window.addEventListener("scroll", () => {
  if (window.scrollY > 40) {
    header.classList.add("scrolled");
  } else {
    header.classList.remove("scrolled");
  }
});

  /* =========================
     CLOSE / EDIT
  ========================= */
  closePreview.addEventListener("click", () => {
    previewOverlay.classList.remove("active");
  });

  const unlockBtn = document.createElement("button");
  unlockBtn.className = "edit-btn";
  unlockBtn.textContent = "Change my mind 🔓";

  unlockBtn.addEventListener("click", () => {
    document
      .querySelectorAll(".date-card.selected")
      .forEach(c => c.classList.remove("selected"));

    updateLockState();
    previewOverlay.classList.remove("active");
  });

  previewActions.prepend(unlockBtn);

});
const dateHeader = document.querySelector(".date-header");

window.addEventListener("scroll", () => {
  if (window.scrollY > 40) {
    dateHeader.classList.add("scrolled");
  } else {
    dateHeader.classList.remove("scrolled");
  }
});
window.addEventListener("scroll", () => {
  const header = document.querySelector(".date-header");
  if (window.scrollY > 10) {
    header.classList.add("scrolled");
  } else {
    header.classList.remove("scrolled");
  }
});
