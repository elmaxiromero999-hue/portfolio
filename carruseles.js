// Carruseles de Instagram (capítulo 02 · Agencia Córdoba Cultura): mockup de la publicación + panorama con todas las placas.
// Para sumar uno: placas en img/inst/agencia/carruseles/<slug>/01.webp, 02.webp… (1080x1440) y 01-t.webp… (360x480),
// y una entrada en CARRUSELES (lo nuevo va primero). `continuo: true` = las placas se unen en una sola tira.
const CARRUSELES = [
  {
    slug: 'rockeritos-finalistas',
    titulo: 'Rockeritos CBA · Finalistas',
    cuenta: 'cultura.cba',
    fecha: 'Noviembre 2026',
    url: 'https://www.instagram.com/p/DfdEDcXmvce/',
    placas: ['Portada: Rockeritos Finalistas', 'Vita', 'Condena', 'Vinchucas', 'Jugo de Manzana', 'Los Chuchangueros', 'Ensamble Junior'],
    continuo: true,
    texto: '🎸 ¡El rock cordobés tiene nuevas generaciones! 🤘 Ya están seleccionadas las seis bandas infantojuveniles que serán parte de Rockeritos CBA 2027.',
    desc: 'Una portada con los datos del show y una placa por banda. Las texturas y los dibujos pasan de una placa a la otra: al deslizar, el carrusel se arma como una sola pieza.',
  },
];

(() => {
  const cont = document.getElementById('agProyectos'); if (!cont || !CARRUSELES.length) return;
  const sinMov = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fino = matchMedia('(hover: hover) and (pointer: fine)').matches;
  const ruta = (c, n, t) => `img/inst/agencia/carruseles/${c.slug}/${String(n + 1).padStart(2, '0')}${t ? '-t' : ''}.webp`;
  const ico = {
    like: '<svg viewBox="0 0 24 24"><path d="M12 20.6s-7.6-4.6-9.3-9.1C1.5 8.3 3.6 4.8 7 4.8c2 0 3.6 1.1 5 3 1.4-1.9 3-3 5-3 3.4 0 5.5 3.5 4.3 6.7-1.7 4.5-9.3 9.1-9.3 9.1z"/></svg>',
    com: '<svg viewBox="0 0 24 24"><path d="M20.7 16.9A9.5 9.5 0 1 0 17 20.4L21.5 21.5z"/></svg>',
    env: '<svg viewBox="0 0 24 24"><path d="M22 3 9.2 10.1M22 3l-7 18-3.8-8.9L2 8.6z"/></svg>',
    guar: '<svg viewBox="0 0 24 24"><path d="M19 21l-7-6.2L5 21V3h14z"/></svg>',
  };

  const art = document.createElement('article');
  art.className = 'proy ig'; art.id = 'ag-carruseles';
  art.innerHTML = `
    <div class="proy-cab sube"><h3>Carruseles para Instagram<span class="rubro">Diseño para redes · 2026</span></h3>
      <p>Placas para las redes de la Agencia: la información del evento ordenada para leerse de un vistazo y una gráfica que invita a deslizar.</p></div>
    ${CARRUSELES.length > 1 ? '<div class="ig-elegir" role="group" aria-label="Elegir carrusel"></div>' : ''}
    <div class="ig-escena">
      <div class="ig-marco"><div class="ig-post">
        <header class="ig-cab"><img src="img/inst/agencia/carruseles/avatar-cultura.webp" alt="" width="32" height="32"><b class="ig-cuenta"></b><span class="ig-seguir">Seguir</span><i aria-hidden="true">•••</i></header>
        <div class="ig-media" tabindex="0" role="region" aria-roledescription="carrusel">
          <div class="ig-pista"></div>
          <span class="ig-cont" aria-live="off"></span>
          <button type="button" class="ig-flecha ant" aria-label="Placa anterior">‹</button>
          <button type="button" class="ig-flecha sig" aria-label="Placa siguiente">›</button>
          <span class="ig-corazon" aria-hidden="true">${ico.like}</span>
        </div>
        <div class="ig-acc">
          <button type="button" class="ig-like" aria-label="Me gusta" aria-pressed="false">${ico.like}</button><span aria-hidden="true">${ico.com}</span><span aria-hidden="true">${ico.env}</span>
          <span class="ig-puntos" aria-hidden="true"></span><span class="ig-guar" aria-hidden="true">${ico.guar}</span>
        </div>
        <p class="ig-texto"><b class="ig-cuenta"></b> <span></span></p>
        <p class="ig-fecha"></p>
      </div></div>
      <div class="ig-lado">
        <p class="ig-tit"></p>
        <p class="ig-desc"></p>
        <div class="ig-pano" role="group" aria-label="Todas las placas: tocá una para verla"><i class="ig-ventana" aria-hidden="true"></i></div>
        <p class="ig-nota"></p>
        <div class="ig-botones"><button class="boton ig-ampliar" type="button"><span>Ver las placas en grande ↗</span></button><a class="ig-link" target="_blank" rel="noopener">Ver en Instagram ↗</a></div>
      </div>
    </div>`;
  cont.appendChild(art);

  const q = s => art.querySelector(s), qa = s => art.querySelectorAll(s);
  const media = q('.ig-media'), pista = q('.ig-pista'), pano = q('.ig-pano'), ventana = q('.ig-ventana');
  let c, i = 0, imgs = [], auto = null, tocado = false, visible = false, activo = false;

  // las placas grandes se bajan recién cuando el post se ve (el capítulo puede estar oculto); al saltar, también las del medio
  function cargar(a, b) { if (!activo) return; imgs.forEach((im, k) => { if (k >= Math.min(a, b) - 1 && k <= Math.max(a, b) + 1 && im.dataset.src) { im.src = im.dataset.src; delete im.dataset.src; } }); }
  function ir(n, { suave = true } = {}) {
    const N = c.placas.length, antes = i; i = Math.max(0, Math.min(N - 1, n)); cargar(antes, i);
    pista.style.transition = suave && !sinMov ? '' : 'none';
    pista.style.transform = `translateX(${-i * 100}%)`;
    q('.ig-cont').textContent = `${i + 1}/${N}`;
    qa('.ig-puntos i').forEach((d, k) => d.classList.toggle('on', k === i));
    qa('.ig-pano button').forEach((b, k) => b.setAttribute('aria-current', k === i ? 'true' : 'false'));
    ventana.style.transform = `translateX(calc(${i * 100}% + ${c.continuo ? 0 : i * 6}px))`;
    q('.ig-flecha.ant').disabled = i === 0; q('.ig-flecha.sig').disabled = i === N - 1;
    if (document.activeElement && document.activeElement.disabled) media.focus();
    imgs.forEach((im, k) => im.setAttribute('aria-hidden', k === i ? 'false' : 'true'));
    media.setAttribute('aria-label', `${c.titulo}: carrusel de ${N} placas`);
  }

  function mostrar(k) {
    c = CARRUSELES[k]; i = 0;
    qa('.ig-cuenta').forEach(e => e.textContent = c.cuenta);
    q('.ig-texto span').textContent = c.texto;
    q('.ig-fecha').textContent = c.fecha;
    q('.ig-tit').textContent = c.titulo;
    q('.ig-desc').textContent = c.desc;
    q('.ig-nota').textContent = c.continuo ? `Las ${c.placas.length} placas juntas: una sola tira continua.` : `Las ${c.placas.length} placas.`;
    q('.ig-link').href = c.url;
    pano.classList.toggle('continuo', !!c.continuo);
    pista.innerHTML = c.placas.map((t, n) => `<img data-src="${ruta(c, n)}" alt="${esc(t)}" width="1080" height="1440" decoding="async" draggable="false" style="background: #eee url('${ruta(c, n, 1)}') center / cover">`).join('');
    imgs = [...pista.children];
    q('.ig-puntos').innerHTML = c.placas.map(() => '<i></i>').join('');
    qa('.ig-pano button').forEach(b => b.remove());
    pano.style.setProperty('--n', c.placas.length);
    c.placas.forEach((t, n) => {
      const b = document.createElement('button'); b.type = 'button'; b.setAttribute('aria-label', `Placa ${n + 1}: ${t}`);
      b.innerHTML = `<img src="${ruta(c, n, 1)}" alt="" loading="lazy" decoding="async" width="360" height="480">`;
      b.onclick = () => { parar(); ir(n); };
      pano.insertBefore(b, ventana);
    });
    qa('.ig-elegir button').forEach((b, n) => b.setAttribute('aria-pressed', n === k ? 'true' : 'false'));
    i = 0; ir(0, { suave: false });
  }

  // pasar solo (hasta que la persona lo toque), únicamente mientras se ve
  function parar() { tocado = true; clearInterval(auto); auto = null; q('.ig-cont').setAttribute('aria-live', 'polite'); }
  function andar() {
    if (sinMov || tocado || auto || !visible) return;
    auto = setInterval(() => { if (document.hidden) return; ir(i + 1 < c.placas.length ? i + 1 : 0); }, 2600);
  }
  new IntersectionObserver(es => es.forEach(e => {
    visible = e.isIntersecting;
    if (visible && !activo) { activo = true; cargar(i, i); }
    if (visible) { art.classList.add('en-vista'); setTimeout(andar, 900); } else { clearInterval(auto); auto = null; }
  }), { threshold: .45 }).observe(media);

  // arrastrar / deslizar como en el teléfono
  let x0 = null, y0 = 0, dx = 0, horiz = null, t0 = 0, pid = null, movio = 0, toque = { t: 0, x: 0, y: 0 };
  media.addEventListener('pointerdown', e => {
    if (e.button || !e.isPrimary || e.target.closest('button')) return;
    x0 = e.clientX; y0 = e.clientY; dx = 0; horiz = null; t0 = performance.now(); pid = e.pointerId;
  });
  media.addEventListener('pointermove', e => {
    if (x0 == null || e.pointerId !== pid) return;
    dx = e.clientX - x0; const dy = e.clientY - y0;
    if (horiz == null && Math.abs(dx) + Math.abs(dy) > 6) { horiz = Math.abs(dx) > Math.abs(dy); if (horiz) { parar(); media.setPointerCapture(e.pointerId); media.classList.add('arrastrando'); } }
    if (!horiz) return;
    const N = c.placas.length, borde = (i === 0 && dx > 0) || (i === N - 1 && dx < 0), d = borde ? dx / 3 : dx;
    pista.style.transition = 'none';
    pista.style.transform = `translateX(calc(${-i * 100}% + ${d}px))`;
    // la ventana del panorama sigue al dedo
    ventana.style.transform = `translateX(calc(${(i - d / media.clientWidth) * 100}% + ${c.continuo ? 0 : i * 6}px))`; ventana.style.transition = 'none';
  });
  const soltar = e => {
    if (x0 == null || e.pointerId !== pid) return;
    media.classList.remove('arrastrando'); ventana.style.transition = '';
    if (horiz) movio = performance.now();
    else if (e.type === 'pointerup' && horiz == null) {
      const ahora = performance.now();
      if (ahora - toque.t < 320 && Math.hypot(e.clientX - toque.x, e.clientY - toque.y) < 24) { corazon(); toque.t = 0; } else toque = { t: ahora, x: e.clientX, y: e.clientY };
    }
    if (horiz) { const rap = Math.abs(dx) / (performance.now() - t0) > .4; ir(i + ((dx < -media.clientWidth * .2 || (rap && dx < -20)) ? 1 : (dx > media.clientWidth * .2 || (rap && dx > 20)) ? -1 : 0)); }
    x0 = null;
  };
  media.addEventListener('pointerup', soltar); media.addEventListener('pointercancel', soltar);
  media.addEventListener('keydown', e => { if (e.key === 'ArrowRight') { parar(); ir(i + 1); e.preventDefault(); } if (e.key === 'ArrowLeft') { parar(); ir(i - 1); e.preventDefault(); } });
  q('.ig-flecha.ant').onclick = () => { parar(); ir(i - 1); };
  q('.ig-flecha.sig').onclick = () => { parar(); ir(i + 1); };

  // me gusta: doble toque en la imagen o el corazón de abajo
  const like = (forzar) => {
    const b = q('.ig-like'), on = forzar ?? b.getAttribute('aria-pressed') !== 'true';
    b.setAttribute('aria-pressed', on); b.classList.remove('late'); void b.offsetWidth; if (on) b.classList.add('late');
  };
  q('.ig-like').onclick = () => like();
  function corazon() { like(true); const h = q('.ig-corazon'); h.classList.remove('pop'); void h.offsetWidth; h.classList.add('pop'); }
  media.addEventListener('dblclick', e => e.preventDefault());   // el doble toque se detecta en soltar()

  q('.ig-ampliar').onclick = () => parar() || verPiezas(c.placas.map((t, n) => ({ src: ruta(c, n), titulo: t, sub: `${c.titulo} · Carrusel de Instagram` })), i);

  // si la persona se acerca (mouse encima o foco con teclado), deja de pasar solo
  q('.ig-marco').addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') parar(); });
  q('.ig-marco').addEventListener('focusin', parar);

  // el mockup se inclina apenas siguiendo al mouse
  if (fino && !sinMov) {
    const marco = q('.ig-marco'), post = q('.ig-post');
    marco.addEventListener('pointermove', e => {
      if (media.classList.contains('arrastrando')) return;
      const r = marco.getBoundingClientRect(), px = (e.clientX - r.left) / r.width - .5, py = (e.clientY - r.top) / r.height - .5;
      post.style.transform = `rotateY(${px * 7}deg) rotateX(${-py * 5}deg)`;
    });
    marco.addEventListener('pointerleave', () => { post.style.transform = ''; });
  }

  if (CARRUSELES.length > 1) {
    const el = q('.ig-elegir');
    CARRUSELES.forEach((x, k) => { const b = document.createElement('button'); b.type = 'button'; b.textContent = x.titulo; b.onclick = () => { parar(); mostrar(k); }; el.appendChild(b); });
  }
  mostrar(0);

  const ob = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visto'); ob.unobserve(e.target); } }), { rootMargin: '0px 0px -8% 0px' });
  ob.observe(q('.sube'));
})();
