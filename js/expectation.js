document.addEventListener("DOMContentLoaded", () => {
  const textarea = document.querySelector(".expectation-input");
  const saveBtn = document.querySelector(".save-btn");
  const sendBtn = document.querySelector(".send-btn");

  const WHATSAPP_NUMBER = "91XXXXXXXXXX"; // replace with real number

  if (!textarea || !saveBtn || !sendBtn) {
    console.error("Expectation page elements missing");
    return;
  }

  /* ✍️ Handwriting-style auto-grow */
  function autoGrow() {
    textarea.style.height = "auto";
    textarea.style.height = textarea.scrollHeight + "px";
  }

  textarea.addEventListener("input", autoGrow);

  /* Load saved text */
  const saved = localStorage.getItem("expectation");
  if (saved) {
    textarea.value = saved;
    autoGrow();
  }

  /* Save locally */
  saveBtn.addEventListener("click", () => {
    localStorage.setItem("expectation", textarea.value.trim());
    saveBtn.textContent = "Saved 🤍";

    setTimeout(() => {
      saveBtn.textContent = "Save 💌";
    }, 1400);
  });

  /* Send to WhatsApp */
  sendBtn.addEventListener("click", () => {
    if (!textarea.value.trim()) return;

    const message = `Something I wanted to share 💭

${textarea.value}

🤍`;

    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
    window.open(url, "_blank");
  });
});
