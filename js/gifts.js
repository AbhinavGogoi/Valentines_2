const cards = document.querySelectorAll(".gift-card");
const sendBtn = document.querySelector(".send-btn");

const WHATSAPP_NUMBER = "919864295706"; // change this

cards.forEach(card => {
  card.addEventListener("click", () => {
    card.classList.toggle("selected");

    if (navigator.vibrate) navigator.vibrate(15);
  });
});

sendBtn.addEventListener("click", () => {
  const selected = document.querySelectorAll(".gift-card.selected");
  if (!selected.length) return alert("Choose at least one gift 💝");

  let message = `I chose these gifts for you 💖\n\n`;

  selected.forEach(card => {
    const name = card.dataset.name;
    const img = card.dataset.img;

    message += `🎁 ${name}\n📷 ${location.origin}/Assets/gifts/${img}\n\n`;
  });

  message += "Make them come true for me 🤍";

  const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
  window.open(url, "_blank");
});
