const noBtn = document.getElementById("noBtn");

noBtn.addEventListener("click", () => {
  noBtn.style.position = "absolute";

  const padding = 20; // space from screen edges

  const maxX = window.innerWidth - noBtn.offsetWidth - padding;
  const maxY = window.innerHeight - noBtn.offsetHeight - padding;

  const x = Math.random() * maxX;
  const y = Math.random() * maxY;

  noBtn.style.left = `${x}px`;
  noBtn.style.top = `${y}px`;
});
