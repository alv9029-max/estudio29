(() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  // Respeta "reducir movimiento" del equipo; ?movimiento=1 lo muestra igual para revisar el diseño
  const quieto = matchMedia('(prefers-reduced-motion: reduce)').matches && !/movimiento=1/.test(location.search);
  document.documentElement.classList.toggle('quieto', quieto);

  // --- WhatsApp
  const wa = (t) => `https://wa.me/${window.E29.whatsapp}?text=${encodeURIComponent(t)}`;
  window.E29.wa = wa;
  const enlazar = (a) => { a.href = wa(a.dataset.wa); a.target = '_blank'; a.rel = 'noopener'; };
  $$('[data-wa]').forEach(enlazar);

  // --- El ojo sigue al cursor; al bajar, la pantalla entra por la pupila
  const cam = $('#camara'), svg = $('svg', cam), pupila = $('.pupila'), brillo = $('.brillo'), inicio = $('.inicio'), titular = $('.titular'), cabeza = $('.cabeza');
  let meta = [0, 0], ojo = [0, 0], avance = 0, vivo = false, ultimo = 0, tocado = 0;
  const pintar = () => {
    const k = quieto ? 1 : 0.16; let falta = false;
    ojo = ojo.map((v, i) => { const m = meta[i] * (1 - Math.min(1, avance * 4)), n = v + (m - v) * k; if (Math.abs(m - n) > 0.05) falta = true; return n; });
    pupila.setAttribute('transform', `translate(${ojo[0].toFixed(2)} ${ojo[1].toFixed(2)})`);
    vivo = falta; if (falta) requestAnimationFrame(pintar);
  };
  const mover = () => { if (!vivo) { vivo = true; requestAnimationFrame(pintar); } };
  const mirar = (x, y) => {
    const c = svg.getBoundingClientRect(), dx = x - (c.left + c.width * 0.446), dy = y - (c.top + c.height * 0.558), d = Math.hypot(dx, dy) || 1, f = Math.min(1, d / (innerWidth * 0.3));
    meta = [(dx / d) * f * 30, (dy / d) * f * 24]; tocado = Date.now(); mover();
  };
  addEventListener('pointermove', (e) => { if (avance < 0.3) mirar(e.clientX, e.clientY); }, { passive: true });
  addEventListener('pointerdown', (e) => { if (avance < 0.3) mirar(e.clientX, e.clientY); }, { passive: true });

  const alBajar = () => {
    const y = scrollY, tope = inicio.offsetHeight - innerHeight;
    cabeza.classList.toggle('fuera', y > ultimo && y > innerHeight * 0.5); ultimo = y; cabeza.classList.toggle('solida', y > innerHeight * 0.9);
    if (quieto || tope <= 0) return;
    avance = Math.min(1, Math.max(0, y / tope));
    const p = Math.min(1, avance / 0.97), r = 0.085 * svg.clientWidth, lleno = Math.hypot(innerWidth, innerHeight) / r;
    svg.style.transform = p ? `scale(${Math.pow(lleno, p * p * (3 - 2 * p))})` : '';
    brillo.style.opacity = 1 - Math.min(1, p * 3.5);
    titular.style.opacity = 1 - Math.min(1, p * 4); titular.style.transform = `translateY(${-p * 120}px)`; titular.style.visibility = p > 0.25 ? 'hidden' : '';
    mover();
  };
  addEventListener('scroll', alBajar, { passive: true }); addEventListener('resize', alBajar); alBajar();

  // --- Parpadeo y foto
  const parpadear = () => { cam.classList.add('cierra'); setTimeout(() => cam.classList.remove('cierra'), 110); };
  const flash = $('.flash');
  cam.addEventListener('click', () => { parpadear(); if (quieto) return; flash.classList.remove('va'); void flash.offsetWidth; flash.classList.add('va'); });
  if (!quieto) setInterval(() => {
    if (document.hidden || avance > 0.05) return;
    if (Date.now() - tocado > 3500) { const a = Math.random() * 6.28; meta = [Math.cos(a) * 26, Math.sin(a) * 16]; mover(); }
    if (Math.random() < 0.6) parpadear();
  }, 2400);

  // --- Servicios
  const INFO = {
    eventos: 'Bodas, XV años, cumpleaños, aniversarios, bautizos y eventos corporativos.',
    empresas: 'Videos publicitarios y planes mensuales para tus redes.',
    foto: 'Retratos, sesiones, productos y gastronomía.',
    tresd: 'Tomas aéreas, visualización 3D y proyectos inmobiliarios.',
    papel: 'Tarjetas de presentación, volantes y papelería en general, con diseño incluido.',
  };
  const lente = $('.lente');
  const elegir = (k) => {
    if (lente.dataset.ver === k) return;
    lente.dataset.ver = k; $('#detalle').textContent = INFO[k]; $('#ver-trabajos').textContent = k === 'papel' ? 'Ver precios' : 'Ver trabajos'; $('#ver-trabajos').href = k === 'papel' ? '#precios' : '#portafolio';
    $$('[data-elige]').forEach((b) => b.setAttribute('aria-pressed', b.dataset.elige === k)); casa();
  };
  $$('[data-elige]').forEach((b) => {
    b.addEventListener('click', () => elegir(b.dataset.elige)); b.addEventListener('focus', () => elegir(b.dataset.elige));
    b.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse') elegir(b.dataset.elige); });
  });

  // --- Casa 3D: gira y pasa de líneas a volumen, como un render
  const lz = $('.v-tresd'), x = lz.getContext('2d');
  const V = [[-1, 0, -0.75], [1, 0, -0.75], [1, 0, 0.75], [-1, 0, 0.75], [-1, 1, -0.75], [1, 1, -0.75], [1, 1, 0.75], [-1, 1, 0.75], [-1, 1.75, 0], [1, 1.75, 0]];
  const F = [[0, 1, 5, 4], [2, 3, 7, 6], [1, 2, 6, 9, 5], [3, 0, 4, 8, 7], [4, 5, 9, 8], [6, 7, 8, 9]];
  let girando = false, visible = false;
  const cuadro = (t) => {
    const a = quieto ? 0.7 : t / 1800, solido = quieto ? 1 : 0.5 - 0.5 * Math.cos(t / 1500), P = V.map(([i, j, k]) => { const X = i * Math.cos(a) - k * Math.sin(a), Z = i * Math.sin(a) + k * Math.cos(a), Y = j - 0.8, y = Y * 0.9 + Z * 0.42, z = Z * 0.9 - Y * 0.42, e = 5.2 / (5.2 + z); return [400 + X * 190 * e, 400 - y * 190 * e, z]; });
    x.clearRect(0, 0, 800, 800); x.lineWidth = 9; x.lineJoin = 'round'; x.strokeStyle = '#000';
    const orden = F.map((f, n) => ({ f, n, z: f.reduce((s, i) => s + P[i][2], 0) / f.length })).sort((m, n) => n.z - m.z);
    const trazo = (f) => { x.beginPath(); f.forEach((i, n) => x[n ? 'lineTo' : 'moveTo'](P[i][0], P[i][1])); x.closePath(); };
    x.globalAlpha = 1; orden.forEach(({ f }) => { trazo(f); x.stroke(); });
    x.globalAlpha = solido; orden.forEach(({ f, n }) => { trazo(f); x.fillStyle = n > 3 ? '#000' : n > 1 ? '#fff' : '#ffd9cd'; x.fill(); }); x.globalAlpha = 1;
  };
  const gira = (t) => { if (!visible || lente.dataset.ver !== 'tresd') { girando = false; return; } cuadro(t); if (quieto) girando = false; else requestAnimationFrame(gira); };
  const casa = () => { if (!girando) { girando = true; requestAnimationFrame(gira); } };
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible) casa(); }).observe(lente);

})();
