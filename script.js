const noBtn = document.getElementById("noBtn");
const yesBtn = document.getElementById("yesBtn");
const yay = document.getElementById("yay");
const music = document.getElementById("bgMusic");

/* NO button runs away */
noBtn.addEventListener("mouseenter", () => {
  const x = Math.random() * 220 - 110;
  const y = Math.random() * 100 - 50;
  noBtn.style.transform = `translate(${x}px, ${y}px)`;
});

/* CONFETTI CANVAS */
const canvas = document.getElementById("confetti");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let hearts = [];

/* Create heart confetti */
function createHearts() {
  hearts = [];
  for (let i = 0; i < 120; i++) {
    hearts.push({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height - canvas.height,
      size: Math.random() * 12 + 10,
      speed: Math.random() * 3 + 2,
      sway: Math.random() * 2
    });
  }
}

/* Draw heart shape */
function drawHeart(x, y, size) {
  ctx.beginPath();
  ctx.moveTo(x, y);
  ctx.bezierCurveTo(
    x - size / 2, y - size / 2,
    x - size, y + size / 3,
    x, y + size
  );
  ctx.bezierCurveTo(
    x + size, y + size / 3,
    x + size / 2, y - size / 2,
    x, y
  );
  ctx.closePath();
  ctx.fillStyle = "black"; // 🖤 BLACK HEART
  ctx.fill();
}

/* Animate hearts */
function animateHearts() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  hearts.forEach(h => {
    h.y += h.speed;
    h.x += Math.sin(h.y * 0.05) * h.sway;

    if (h.y > canvas.height) {
      h.y = -20;
      h.x = Math.random() * canvas.width;
    }

    drawHeart(h.x, h.y, h.size);
  });

  requestAnimationFrame(animateHearts);
}

/* YES button */
yesBtn.addEventListener("click", () => {
  yay.style.display = "block";
  yesBtn.style.display = "none";
  noBtn.style.display = "none";

  music.play();
  createHearts();
  animateHearts();
});

/* Resize support */
window.addEventListener("resize", () => {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
});
