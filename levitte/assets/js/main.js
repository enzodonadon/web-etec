//ANIMAÇÃO POTE

const START = 34, END = 120;
const COUNT = END - START + 1;          // quantidade real de frames
const imgs = [];
const canvas = document.getElementById('c'), ctx = canvas.getContext('2d');
const track = document.querySelector('.track');
canvas.width = 900; canvas.height = 1059;

for (let i = START; i <= END; i++) {
  const im = new Image();
  im.src = `frames/f_${String(i).padStart(3, '0')}.webp`;
  im.onload = () => { if (imgs[current] === im) draw(current); };  // desenha se o frame atual terminou de carregar
  imgs.push(im);
}

let current = 0;

function draw(i) {
  const im = imgs[i];
  if (im && im.complete && im.naturalWidth) {
    ctx.drawImage(im, 0, 0, canvas.width, canvas.height);
  }
}

function update() {
  const max = track.offsetHeight - innerHeight;
  const p = Math.min(1, Math.max(0, (scrollY - track.offsetTop) / (max * 0.92)));
  const idx = Math.min(COUNT - 1, Math.floor(p * COUNT));
  if (idx !== current) {
    current = idx;
    draw(current);
  }
}

let ticking = false;
addEventListener('scroll', () => {
  if (ticking) return;
  ticking = true;
  requestAnimationFrame(() => {
    try { update(); } finally { ticking = false; }   // sempre libera, mesmo se der erro
  });
}, { passive: true });

addEventListener('resize', update);
update();
//ANIMAÇÃO PESQUISAR

(function(){
  var form  = document.getElementById('search');
  var btn   = document.getElementById('search-btn');
  var input = document.getElementById('search-input');
 
  function open(){
    form.classList.add('is-open');
    btn.setAttribute('aria-expanded','true');
    btn.setAttribute('aria-label','Enviar pesquisa');
    setTimeout(function(){ input.focus(); }, 150);
  }
  function close(){
    form.classList.remove('is-open');
    btn.setAttribute('aria-expanded','false');
    btn.setAttribute('aria-label','Abrir pesquisa');
    input.blur();
  }
 
  btn.addEventListener('click', function(){
    if(!form.classList.contains('is-open')){ open(); }
    else if(input.value.trim()){ form.requestSubmit(); }   // aberto e com texto: envia
    else { close(); }                                     // aberto e vazio: fecha
  });
 
  form.addEventListener('submit', function(e){
    e.preventDefault();
    // aqui entra a sua lógica de busca: input.value
    console.log('Buscar:', input.value);
  });
 
  document.addEventListener('keydown', function(e){
    if(e.key === 'Escape') close();
  });
  document.addEventListener('click', function(e){
    if(!form.contains(e.target) && !input.value) close();   // clicou fora e está vazio
  });
})();
