//ANIMAÇÃO POTE

const N = 86, imgs = [];
const canvas = document.getElementById('c'), ctx = canvas.getContext('2d');
canvas.width = 900; canvas.height = 1059;

for (let i = 34; i <= N; i++) {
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



