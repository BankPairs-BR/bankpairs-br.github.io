// The page below the opening: loads each chapter module when it comes near the screen, shows the video only
// when the file for the page language exists, and fills the citation block.
const S = window.SITE;
const $ = (s, r = document) => r.querySelector(s);
const SLUG = 'bankpairs-br';

// ---------------------------------------------------------------- chapters
const carregados = new Set();
function carregar(secao) {
  const nome = secao.dataset.capitulo;
  if (carregados.has(nome)) return;
  carregados.add(nome);
  const css = document.createElement('link');
  css.rel = 'stylesheet';
  css.href = `css/cap-${nome}.css`;
  document.head.appendChild(css);
  import(`./cap-${nome}.js`)
    .then((m) => m.iniciar(secao, S))
    .catch((e) => { console.error(`chapter ${nome}`, e); });
}
const secoes = [...document.querySelectorAll('section[data-capitulo]')];
if ('IntersectionObserver' in window) {
  const io = new IntersectionObserver((entradas) => {
    for (const e of entradas) if (e.isIntersecting) { carregar(e.target); io.unobserve(e.target); }
  }, { rootMargin: '900px 0px' });
  secoes.forEach((s) => io.observe(s));
  // load the rest a few seconds after the opening, so a chapter that loads late never pushes the page under the reader
  setTimeout(() => secoes.forEach(carregar), 4000);
} else {
  secoes.forEach(carregar);
}

// ---------------------------------------------------------------- video
const filme = $('#filme');
async function conferirVideo() {
  const secao = $('#video');
  if (!secao || !filme) return;
  const base = `assets/video/${SLUG}-${S.lingua()}`;
  // the languages that have a video are listed on the section (data-linguas), so no request ever 404s
  const existe = (secao.dataset.linguas || '').split(/\s+/).includes(S.lingua());
  secao.hidden = !existe;
  document.querySelectorAll('a[href="#video"]').forEach((a) => { a.style.display = existe ? '' : 'none'; });
  if (!existe) return;
  const fonte = filme.querySelector('source');
  if (fonte.getAttribute('src') === `${base}.mp4`) return;
  const tocando = !filme.paused;
  filme.pause();
  filme.poster = `${base}.jpg`;
  fonte.src = `${base}.mp4`;
  const trilha = filme.querySelector('track');
  trilha.src = `${base}.vtt`;
  trilha.srclang = S.lingua() === 'pt' ? 'pt-BR' : S.lingua();
  trilha.label = { en: 'English', pt: 'Português', es: 'Español' }[S.lingua()];
  filme.load();
  if (tocando) filme.play().catch(() => {});
}
conferirVideo();
S.aoTrocarLingua(conferirVideo);

// ---------------------------------------------------------------- citation
const pre = $('#citar-bibtex');
if (pre) pre.textContent = S.bibtex();
const copiar = $('#citar-copiar');
if (copiar) {
  copiar.addEventListener('click', async () => {
    try { await navigator.clipboard.writeText(S.bibtex()); } catch (e) {
      const r = document.createRange(); r.selectNodeContents(pre);
      const sel = getSelection(); sel.removeAllRanges(); sel.addRange(r);
    }
    const rot = $('#citar-copiar-txt');
    rot.textContent = S.t('bib-copiado');
    setTimeout(() => { rot.textContent = S.t('bib-copiar'); }, 1800);
  });
}
