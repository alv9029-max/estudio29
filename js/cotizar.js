// Portafolio, precios y formulario de cotización
(() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)], { trabajos, precios, muestra } = window.E29;
  const quieto = document.documentElement.classList.contains('quieto');
  const el = (t, p = {}, ...h) => { const e = Object.assign(document.createElement(t), p); e.append(...h); return e; };
  const DE = { eventos: 'evento', empresas: 'video', foto: 'fotos', tresd: 'dron', papel: 'papel' };

  // --- Portafolio
  const muro = $('#muro'), filtros = $$('[data-filtro]');
  $('#aviso-muestra').hidden = !muestra;
  const ver = new IntersectionObserver((es) => es.forEach((e) => {
    const v = $('video', e.target); if (e.isIntersecting) e.target.classList.add('entra');
    if (v && !quieto) e.isIntersecting ? v.play().catch(() => {}) : v.pause();
  }), { threshold: 0.12 });
  const medio = (t, abierto) => {
    if (!t.video) return el('img', { src: t.foto, alt: t.alt, width: t.w, height: t.h, loading: abierto ? 'eager' : 'lazy' });
    const v = el('video', { poster: t.foto, muted: true, loop: true, playsInline: true, preload: abierto ? 'auto' : 'none', controls: !!abierto, src: t.video }); v.setAttribute('aria-label', t.alt); return v;
  };
  let lista = [];
  const filtrar = (k) => {
    ver.disconnect(); lista = trabajos.filter((t) => k === 'todo' || t.de === k);
    muro.replaceChildren(...lista.map((t, i) => {
      const b = el('button', { type: 'button', className: 'pieza' + (t.grande ? ' grande' : '') }, medio(t), el('span', { textContent: t.titulo }));
      b.style.setProperty('--r', t.w / t.h); b.style.setProperty('--d', (i % 3) * 70 + 'ms'); b.addEventListener('click', () => abrir(i)); ver.observe(b); return b;
    }));
    filtros.forEach((f) => f.setAttribute('aria-pressed', f.dataset.filtro === k));
  };
  filtros.forEach((f) => f.addEventListener('click', () => filtrar(f.dataset.filtro)));
  $('#ver-trabajos').addEventListener('click', () => filtrar($('.lente').dataset.ver));
  // Tocar un servicio lleva a sus paquetes
  const PAQUETES = { eventos: 'eventos', empresas: 'mensual', foto: 'sesiones', tresd: 'aire', papel: 'papel' };
  const irPaquetes = (k) => { mostrar(PAQUETES[k]); $('#precios').scrollIntoView({ behavior: quieto ? 'auto' : 'smooth' }); };
  $$('[data-elige]').forEach((b) => b.addEventListener('click', () => irPaquetes(b.dataset.elige)));
  $('#ver-paquetes').addEventListener('click', (e) => { e.preventDefault(); irPaquetes($('.lente').dataset.ver); });

  const visor = $('#visor'), marco = $('#visor-marco'); let n = 0;
  const poner = () => { const t = lista[n], m = medio(t, true); marco.replaceChildren(m); $('#visor-titulo').textContent = t.titulo; if (t.video && !quieto) m.play().catch(() => {}); };
  const abrir = (i) => { n = i; poner(); visor.showModal(); };
  const pasar = (d) => { n = (n + d + lista.length) % lista.length; poner(); };
  $('#visor-antes').addEventListener('click', () => pasar(-1)); $('#visor-luego').addEventListener('click', () => pasar(1));
  $('#visor-cerrar').addEventListener('click', () => visor.close());
  visor.addEventListener('keydown', (e) => { if (e.target.tagName === 'VIDEO') return; if (e.key === 'ArrowLeft') pasar(-1); if (e.key === 'ArrowRight') pasar(1); });
  visor.addEventListener('close', () => marco.replaceChildren());
  $('#visor-quiero').addEventListener('click', () => { const t = lista[n]; visor.close(); cotizar(DE[t.de]); });

  // --- Precios
  const soles = (n) => 'S/ ' + n.toLocaleString('en-US'), lineas = (l) => el('ul', {}, ...l.map((t) => el('li', { textContent: t })));
  let tipo = Object.keys(precios.eventos.tipos)[0];
  const pedir = (que, datos) => { cotizar(que); for (const k in datos) { const c = campo(k); if (c instanceof RadioNodeList) c.forEach((x) => { x.checked = x.value === datos[k]; }); else c.value = datos[k]; } armar(); };
  const mostrar = (k) => {
    const p = precios[k], ofertas = p.tipos ? p.tipos[tipo] : p.ofertas;
    $$('[data-precio]').forEach((b) => b.setAttribute('aria-pressed', b.dataset.precio === k));
    $('#tipos').replaceChildren(...(p.tipos ? Object.keys(p.tipos) : []).map((t) => { const b = el('button', { type: 'button', textContent: t }); b.setAttribute('aria-pressed', t === tipo); b.addEventListener('click', () => { tipo = t; mostrar(k); [...$('#tipos').children].find((x) => x.textContent === t).focus({ preventScroll: true }); }); return b; }));
    $('#ofertas').className = 'ofertas' + (ofertas.length > 2 ? ' tres' : '');
    $('#ofertas').replaceChildren(...ofertas.map((o) => {
      const b = el('button', { type: 'button', className: 'btn', textContent: 'Cotizar' }); b.setAttribute('aria-label', 'Cotizar ' + o.nombre);
      b.addEventListener('click', () => pedir(o.que || p.que, { ...(p.tipos ? { tipo } : {}), ...o.elige }));
      return el('article', { className: 'oferta' }, el('h3', { textContent: o.nombre }), el('p', { className: 'precio', textContent: o.precio ? (o.suma ? '+ ' : '') + soles(o.precio) : 'A medida' }), el('p', { className: 'detalle-precio', textContent: o.nota || '' }), lineas(o.incluye), b);
    }));
    $('#notas').replaceChildren(...p.notas.map((n) => el('div', {}, el('h3', { textContent: n.titulo }), el('ul', {}, ...n.lista.map((x) => Array.isArray(x) ? el('li', {}, x[0], el('b', { textContent: x[1] })) : el('li', { textContent: x }))), ...(n.enlace ? [el('a', { className: 'enlace', href: n.enlace[1], target: '_blank', rel: 'noopener', textContent: n.enlace[0] })] : []))));
  };
  $$('[data-precio]').forEach((b) => b.addEventListener('click', () => mostrar(b.dataset.precio)));

  // --- Formulario: las preguntas cambian según lo que se necesite
  const S = 'Aún no sé', hoy = new Date(Date.now() - new Date().getTimezoneOffset() * 6e4).toISOString().slice(0, 10);
  const P = {
    evento: [['tipo', '¿Qué evento es?', [...Object.keys(precios.eventos.tipos), 'Otro']], ['paquete', '¿Qué paquete te interesa?', ['Paquete 1', 'Paquete 2', S]], ['fecha', '¿Qué fecha?', 'date'], ['lugar', '¿Dónde será?', 'text', 'Ciudad y local'], ['invitados', '¿Cuántos invitados?', ['Hasta 50', 'De 50 a 150', 'Más de 150', S]], ['extras', '¿Quieres sumar algo?', ['Transmisión en vivo', 'Dron', 'USB de 16 GB', 'USB de 32 GB'], 'varias']],
    video: [['paquete', '¿Qué video necesitas?', ['Reel básico', 'Video publicitario', 'Otro a medida', S]], ['tipo', '¿Para qué es el video?', ['Publicidad', 'Redes sociales', 'Institucional', 'Producto', 'Videoclip', 'Otro']], ['cantidad', '¿Cuántos videos?', ['1 video', 'De 2 a 4', '5 o más']], ['duracion', '¿Cuánto debe durar?', ['Hasta 30 segundos', 'De 30 a 60 segundos', 'De 1 a 3 minutos', 'Más de 3 minutos', S]], ['formato', '¿En qué formato?', ['Vertical', 'Horizontal', 'Los dos', S]], ['guion', '¿Ya tienes la idea?', ['Tengo la idea o el guion', 'Necesito ayuda con la idea']], ['dron', '¿Quieres tomas con dron?', ['Sí', 'No', S]], ['lugar', '¿Dónde se graba?', 'text', 'Ciudad y lugar'], ['fecha', '¿Para cuándo lo necesitas?', 'date']],
    mensual: [['paquete', '¿Qué plan te interesa?', ['Essential', 'Premium', 'A medida', S]], ['negocio', '¿A qué se dedica tu negocio?', 'text', 'Por ejemplo, restaurante'], ['redes', '¿Para qué redes?', ['Instagram', 'TikTok', 'Facebook', 'YouTube'], 'varias'], ['videos', '¿Cuántos videos al mes?', ['4 videos', '8 videos', 'Más de 8', S]], ['dron', '¿Quieres tomas con dron?', ['Sí', 'No', S]], ['factura', '¿Necesitas factura?', ['Sí', 'No']], ['lugar', '¿Dónde se graba?', 'text', 'Ciudad y lugar'], ['fecha', '¿Desde cuándo?', 'date']],
    fotos: [['tipo', '¿Qué fotografiamos?', ['Retrato o sesión', 'Productos', 'Comida', 'Local o negocio', 'Otro']], ['cantidad', '¿Cuántas fotos editadas?', ['10 fotos (sesión básica)', 'De 10 a 30', 'Más de 30', S]], ['donde', '¿Dónde las hacemos?', ['En estudio', 'Al aire libre', 'En mi local', S]], ['lugar', '¿En qué ciudad?', 'text', ''], ['fecha', '¿Qué fecha?', 'date']],
    dron: [['tipo', '¿Qué necesitas?', ['Tomas con dron', 'Render 3D', 'Recorrido 3D', 'Dron y 3D']], ['tema', '¿De qué lugar o proyecto?', 'text', 'Por ejemplo, un terreno o una casa'], ['planos', 'Si es 3D, ¿tienes planos?', ['Sí', 'No', 'No es 3D']], ['lugar', '¿En qué ciudad?', 'text', ''], ['fecha', '¿Para cuándo lo necesitas?', 'date']],
    papel: [['producto', '¿Qué necesitas imprimir?', ['Tarjetas de presentación', 'Volantes', 'Tarjetas y volantes', 'Otra papelería']], ['cantidad', '¿Cuántos?', ['1 millar', '2 millares', '3 millares o más', S]], ['diseno', '¿Ya tienes el diseño?', ['Necesito el diseño', 'Ya tengo el diseño', 'Tengo una idea']], ['negocio', '¿A qué se dedica tu negocio?', 'text', 'Por ejemplo, restaurante'], ['fecha', '¿Para cuándo lo necesitas?', 'date'], ['lugar', '¿En qué ciudad estás?', 'text', '']],
  };
  const CORTO = { tipo: 'Tipo', paquete: 'Paquete', fecha: 'Fecha', horas: 'Horas', lugar: 'Lugar', invitados: 'Invitados', cantidad: 'Cantidad', duracion: 'Duración', formato: 'Formato', guion: 'Idea', negocio: 'Negocio', redes: 'Redes', videos: 'Videos al mes', fotos: 'Fotos', extras: 'Adicionales', dron: 'Dron', factura: 'Factura', producto: 'Producto', diseno: 'Diseño', donde: 'Dónde', tema: 'Proyecto', planos: 'Planos', presupuesto: 'Presupuesto', detalles: 'Detalles' };
  const f = $('#pedido'), zona = $('#preguntas'), msj = $('#mensaje'), enviar = $('#enviar'), campo = (k) => f.elements[k];
  const control = ([k, , t, x]) => {
    if (t === 'text' || t === 'date') return el('input', { name: k, type: t, ...(t === 'date' ? { min: hoy } : { placeholder: x || '', maxLength: 120 }) });
    return el('select', { name: k }, el('option', { value: '', textContent: 'Elige' }), ...t.map((o) => el('option', { textContent: o })));
  };
  const preguntar = () => {
    zona.replaceChildren(...P[f.que.value].map((q) => q[3] === 'varias'
      ? el('fieldset', {}, el('legend', { textContent: q[1] }), ...q[2].map((o) => el('label', { className: 'marca-red' }, el('input', { type: 'checkbox', name: q[0], value: o }), o)))
      : el('label', {}, q[1], control(q))));
    armar();
  };
  const armar = () => {
    const d = new FormData(f), L = [];
    for (const [k] of [...P[f.que.value], ['presupuesto'], ['detalles']]) {
      let v = d.getAll(k).map((s) => s.trim()).filter(Boolean).join(', '); if (!v) continue;
      if (k === 'fecha') v = new Date(v + 'T12:00').toLocaleDateString('es', { day: 'numeric', month: 'long', year: 'numeric' });
      L.push(`${CORTO[k]}: ${v}`);
    }
    const quien = d.get('nombre').trim(); 
    msj.textContent = `Hola estudio29${quien ? ', soy ' + quien : ''}. Quiero cotizar ${f.que.selectedOptions[0].dataset.pide || f.que.selectedOptions[0].textContent}.${L.length ? '\n\n' + L.join('\n') : ''}`;
    enviar.href = window.E29.wa(msj.textContent);
  };
  const cotizar = (k) => { if (f.que.value !== k) { f.que.value = k; preguntar(); } $('#contacto').scrollIntoView({ behavior: quieto ? 'auto' : 'smooth' }); };
  f.que.addEventListener('change', preguntar); f.addEventListener('input', armar);
  f.addEventListener('submit', (e) => { e.preventDefault(); enviar.click(); });
  enviar.addEventListener('click', (e) => { armar(); if (!f.reportValidity()) e.preventDefault(); });
  preguntar(); filtrar('todo'); mostrar('eventos');
})();
