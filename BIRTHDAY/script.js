const canvas = document.getElementById('hearts-canvas');
const ctx = canvas.getContext('2d');
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

function createHeart() {
  return {
    x: Math.random() * canvas.width,
    y: canvas.height + 20,
    size: Math.random() * 20 + 10,
    speed: Math.random() * 2 + 1,
    opacity: Math.random() * 0.7 + 0.3
  };
}

const hearts = [];
setInterval(() => hearts.push(createHeart()), 200);

function animate() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  hearts.forEach((heart, i) => {
    ctx.save(); ctx.globalAlpha = heart.opacity; ctx.fillStyle = '#ff69b4';
    ctx.translate(heart.x, heart.y); ctx.rotate(Date.now() * 0.001);
    ctx.beginPath(); ctx.moveTo(heart.size / 2, 0);
    ctx.arc(0, 0, heart.size / 2, 0, Math.PI);
    ctx.arc(heart.size, 0, heart.size / 2, 0, Math.PI);
    ctx.lineTo(heart.size / 2, heart.size * 0.6); ctx.fill(); ctx.restore();
    heart.y -= heart.speed; heart.opacity -= 0.01;
    if (heart.y < 0 || heart.opacity <= 0) hearts.splice(i, 1);
  });
  requestAnimationFrame(animate);
}
animate();

document.getElementById('confetti-btn').addEventListener('click', () => {
  confetti({ particleCount: 100, spread: 70, origin: { y: 0.6 } });
});