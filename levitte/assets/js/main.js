//ANIMAÇÃO POTE

const N = 104, imgs = [];
const canvas = document.getElementById('c'), ctx = canvas.getContext('2d');
canvas.width = 900; canvas.height = 1059;

for (let i = 1; i <= N; i++) {
  const im = new Image();
  im.src = `frames/f_${String(i).padStart(3, '0')}.webp`;
  imgs.push(im);
}
imgs[0].onload = () => draw(0);

function draw(i) {
  const im = imgs[i];
  if (im.complete) ctx.drawImage(im, 0, 0, canvas.width, canvas.height);
}
let ticking = false;
addEventListener('scroll', () => {
  if (ticking) return; ticking = true;
  requestAnimationFrame(() => {
    const max = document.body.scrollHeight - innerHeight;
    const p = Math.min(1, Math.max(0, scrollY / max));
    draw(Math.min(N - 1, Math.floor(p * N)));
    ticking = false;
  });
}, { passive: true });

//ANIMAÇÃO PESQUISAR

const aparecerPesquisar = document.getElementById('search');
addEventListener('click', () => {
  
})



