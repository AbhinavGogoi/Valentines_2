const yesBtn = document.querySelector(".yes-btn");
const noBtn = document.querySelector(".no-btn");

/* YES → fade to home */
yesBtn.addEventListener("click", () => {
  document.body.classList.add("fade-out");

  setTimeout(() => {
    window.location.href = "home.html"; // home page
  }, 900);
});

/* NO → playful runaway */
noBtn.addEventListener("mouseenter", moveNo);
noBtn.addEventListener("click", moveNo);

function moveNo() {
  const x = Math.random() * 240 - 120;
  const y = Math.random() * 120 - 60;

  noBtn.style.transform = `translate(${x}px, ${y}px) rotate(${Math.random() * 10 - 5}deg)`;
}
