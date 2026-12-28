(() => {
  const C = window.PM, $ = id => document.getElementById(id);
  const s = { categoria: '', forma: '', tamano: null, docenas: 1, relleno: null, color: C.colores[0], borde: '', toques: [], texto: '', ocasion: '', tipo: '', medida: '', idea: '', fecha: '', entrega: '', nombre: '' };
  let actual = 'categoria', volverAlResumen = false;

  const dinero = n => '$' + n.toLocaleString('en-US');
  const esPers = () => s.categoria === 'personalizado';
  const total = () => s.categoria === 'cupcake' ? C.docena * s.docenas : s.tamano?.precio || 0;
  const cotizacion = () => C.personalizado.desde ? `Desde ${dinero(C.personalizado.desde)}` : 'A cotizar';
  const iso = d => new Date(d - d.getTimezoneOffset() * 6e4).toISOString().slice(0, 10);
  const minFecha = () => { const d = new Date(); d.setDate(d.getDate() + C.diasAntelacion); return iso(d); };
  const nombreDe = (lista, id) => lista.find(x => x.id === id)?.nombre;

  // ---------- Controles ----------
  function el(tag, clase, html) { const n = document.createElement(tag); n.className = clase; if (html) n.innerHTML = html; return n; }
  function opcion(caja, html, activa, alTocar, clase = '') {
    const b = el('button', 'op ' + clase, html);
    b.type = 'button';
    b.querySelectorAll('[data-color]').forEach(m => m.style.backgroundColor = m.dataset.color);
    b.setAttribute('aria-pressed', activa);
    // Tocar solo selecciona: se avanza únicamente con "Siguiente".
    b.onclick = () => { alTocar(); pintar(false); rebote(); };
    caja.append(b);
  }
  const muestra = c => `<span class="muestra" data-color="${c}"></span>`;
  const icono = id => `<svg viewBox="0 0 48 40" class="icono" aria-hidden="true">${{
    pastel: '<path d="M8 18v14c0 8 32 8 32 0V18Z" fill="#ff84ce"/><ellipse cx="24" cy="18" rx="16" ry="7" fill="#ffccd8"/><path d="M24 5v9" /><circle cx="24" cy="5" r="2.5" fill="#ffb000"/>',
    cupcake: '<path d="M13 23l4 14h14l4-14Z" fill="#ff84ce"/><path d="M10 23c0-7 5-6 7-8 0-6 4-7 7-11 3 4 7 5 7 11 2 2 7 1 7 8Z" fill="#ffccd8"/>',
    redonda: '<path d="M7 15v13c0 10 34 10 34 0V15Z" fill="#ff84ce"/><ellipse cx="24" cy="15" rx="17" ry="9" fill="#ffccd8"/>',
    personalizado: '<path d="M7 19v13c0 9 30 9 30 0V19Z" fill="#ff84ce"/><ellipse cx="22" cy="19" rx="15" ry="7" fill="#ffccd8"/><path d="M36 2l3 7 7 1-5 5 1 7-6-4-6 4 1-7-5-5 7-1Z" fill="#ffc83d"/><path d="M13 29q5-7 9 0t9 0" fill="none" stroke="#fff" stroke-width="2.5"/>',
    cuadrada: '<path d="M6 21h36v14H6Z" fill="#ff84ce"/><path d="M12 7h24l6 14H6Z" fill="#ffccd8"/>'
  }[id]}</svg>`;
  function campo(caja, etiqueta, clave, attrs = {}) {
    const l = el('label', 'ancho'); l.textContent = etiqueta;
    const n = document.createElement('input');
    Object.entries(attrs).forEach(e => n.setAttribute(...e));
    n.value = s[clave];
    n.oninput = () => { s[clave] = n.value; dibujar(); };
    l.append(n); caja.append(l);
  }
  const subtitulo = (caja, t) => caja.append(el('h2', 'ancho', t));

  // ---------- Pasos ----------
  const P = {
    categoria: { t: '¿Qué se te antoja?', falta: () => !s.categoria && 'Elige una opción', ver: c =>
      C.categorias.forEach(k => opcion(c, `${icono(k.id)}${k.nombre}<small>${k.detalle}</small>`,
        s.categoria === k.id, () => elegirCategoria(k.id), 'grande categoria')) },
    ocasion: { t: '¿Qué celebramos?', falta: () => !s.ocasion && 'Elige la ocasión', ver: c =>
      C.personalizado.ocasiones.forEach(o => opcion(c, o, s.ocasion === o, () => s.ocasion = o)) },
    tipo: { t: '¿Qué diseño imaginas?', falta: () => !s.tipo && 'Elige un tipo de diseño', ver: c =>
      C.personalizado.tipos.forEach(o => opcion(c, o, s.tipo === o, () => s.tipo = o, 'ancho')) },
    medida: { t: '¿De qué tamaño?', falta: () => !s.medida && 'Toca un tamaño', ver: c =>
      C.personalizado.medidas.forEach(o => opcion(c, o, s.medida === o, () => s.medida = o)) },
    idea: { t: 'Cuéntanos tu idea', falta: () => !s.idea.trim() && 'Escribe tu idea en pocas palabras', ver: c => {
      const l = el('label', 'ancho'); l.textContent = 'Colores, personaje, nombre, edad…';
      const n = document.createElement('textarea');
      Object.assign(n, { rows: 4, maxLength: 300, value: s.idea, placeholder: 'Ej.: temática de flores en tonos lila, para los 15 de Ana' });
      n.oninput = () => s.idea = n.value;
      l.append(n); c.append(l);
      if (s.tipo === 'Tengo una foto') c.append(el('p', 'ancho aviso', '📷 Adjunta tu foto en el chat (WhatsApp o Messenger) al enviar el pedido.'));
    } },
    forma: { t: '¿Redondo o cuadrado?', falta: () => !s.forma && 'Elige una forma', ver: c =>
      C.formas.forEach(f => opcion(c, `${icono(f.id)}${f.nombre}<small>${f.detalle}</small>`, s.forma === f.id, () => {
        if (s.forma !== f.id) Object.assign(s, { forma: f.id, tamano: null });
      }, 'grande')) },
    tamano: { t: 'Elige el tamaño', falta: () => !s.tamano && 'Toca un tamaño', ver: c =>
      C.tamanos[s.forma].forEach(t => opcion(c, `${t.nombre}<small>${dinero(t.precio)}</small>`, s.tamano === t, () => s.tamano = t, 'ancho fila')) },
    cantidad: { t: '¿Cuántas docenas?', ver: c => {
      const caja = el('div', 'contador ancho');
      [['−', -1, 'Quitar una docena'], [null], ['+', 1, 'Añadir una docena']].forEach(([signo, d, nombre]) => {
        if (!signo) return caja.append(el('p', '', `<b>${s.docenas}</b>${s.docenas > 1 ? 'docenas' : 'docena'} · ${s.docenas * 12} cupcakes`));
        opcion(caja, signo, false, () => s.docenas = Math.min(C.maxDocenas, Math.max(1, s.docenas + d)), 'redondo');
        caja.lastChild.setAttribute('aria-label', nombre);
      });
      c.append(caja);
    } },
    relleno: { t: 'Elige el relleno', falta: () => !s.relleno && 'Toca un relleno', ver: c =>
      C.rellenos.forEach(r => opcion(c, muestra(r.color) + r.nombre, s.relleno === r, () => s.relleno = r)) },
    color: { t: 'Color del merengue', ver: c =>
      C.colores.forEach(k => opcion(c, muestra(k.color) + k.nombre, s.color === k, () => s.color = k)) },
    decoracion: { t: 'Decóralo a tu gusto', falta: () => s.categoria === 'pastel' && !s.borde && 'Elige un borde', ver: c => {
      if (s.categoria === 'pastel') {
        subtitulo(c, 'Borde');
        C.bordes.forEach(b => opcion(c, b.nombre, s.borde === b.id, () => s.borde = b.id, 'corto'));
      }
      subtitulo(c, 'Toques extra (los que quieras)');
      C.toques[s.categoria].forEach(a => opcion(c, a.nombre, s.toques.includes(a.id), () =>
        s.toques = s.toques.includes(a.id) ? s.toques.filter(x => x !== a.id) : [...s.toques, a.id], 'corto'));
      if (s.categoria === 'pastel') campo(c, 'Mensaje (opcional)', 'texto', { maxlength: 18, placeholder: 'Feliz cumple, Ana' });
    } },
    entrega: { t: '¿Cuándo y dónde?', falta: () => (!s.fecha || s.fecha < minFecha()) && `Elige una fecha con ${C.diasAntelacion} días de antelación`
        || !s.entrega && 'Elige recogida o domicilio' || !s.nombre.trim() && 'Escribe tu nombre', ver: c => {
      campo(c, 'Fecha', 'fecha', { type: 'date', min: minFecha() });
      ['Recojo en Reparto Plaza', 'A domicilio (costo extra)'].forEach(e => opcion(c, e, s.entrega === e, () => s.entrega = e));
      campo(c, 'Tu nombre', 'nombre', { autocomplete: 'given-name', maxlength: 40 });
    } },
    resumen: { t: 'Tu pedido 🎉', ver: c => {
      const ul = el('ul', 'resumen ancho');
      lineas().forEach(([k, v, paso]) => {
        const li = el('li', ''), b = el('button', '');
        b.type = 'button';
        b.append(Object.assign(el('span', ''), { textContent: k }), Object.assign(el('b', ''), { textContent: v }), el('i', '', paso ? '✎' : ''));
        if (paso) b.onclick = () => { volverAlResumen = true; ir(paso); }; else b.disabled = true;
        li.append(b); ul.append(li);
      });
      if (s.tipo === 'Tengo una foto' && esPers()) c.append(el('p', 'ancho aviso', '📷 No olvides adjuntar tu foto en el chat.'));
      c.append(ul, el('p', 'ancho nota', 'Toca una línea para cambiarla. ' + (esPers() ? 'El precio de tu diseño te lo confirmamos al responderte.' : 'Precio base: adornos y cambios especiales te los confirmamos al responderte.')));
    } }
  };
  const RUTAS = {
    pastel: ['forma', 'tamano', 'relleno', 'color', 'decoracion'],
    cupcake: ['cantidad', 'color', 'decoracion'],
    personalizado: ['ocasion', 'tipo', 'medida', 'relleno', 'idea']
  };
  const ruta = () => ['categoria', ...RUTAS[s.categoria || 'pastel'], 'entrega', 'resumen'];
  function elegirCategoria(id) {
    if (s.categoria !== id) Object.assign(s, { categoria: id, forma: '', tamano: null, relleno: null, borde: '', toques: [], texto: '', ocasion: '', tipo: '', medida: '', idea: '' });
  }

  function lineas() {
    const entrega = [
      ['Fecha', s.fecha.split('-').reverse().join('/'), 'entrega'],
      ['Entrega', s.entrega, 'entrega'],
      ['Nombre', s.nombre.trim(), 'entrega']
    ];
    if (esPers()) return [
      ['Producto', 'Diseño personalizado', 'categoria'],
      ['Ocasión', s.ocasion, 'ocasion'],
      ['Diseño', s.tipo, 'tipo'],
      ['Tamaño', s.medida, 'medida'],
      ['Relleno', s.relleno.nombre, 'relleno'],
      ['Idea', s.idea.trim(), 'idea'],
      ...entrega,
      ['Precio', cotizacion()]
    ];
    const cup = s.categoria === 'cupcake';
    const toques = C.toques[s.categoria].filter(a => s.toques.includes(a.id)).map(a => a.nombre).join(', ');
    return [
      ['Producto', cup ? 'Cupcakes' : 'Pastel', 'categoria'],
      !cup && ['Forma', nombreDe(C.formas, s.forma), 'forma'],
      cup ? ['Cantidad', `${s.docenas} ${s.docenas > 1 ? 'docenas' : 'docena'}`, 'cantidad'] : ['Tamaño', s.tamano.nombre, 'tamano'],
      !cup && ['Relleno', s.relleno.nombre, 'relleno'],
      ['Merengue', s.color.nombre, 'color'],
      !cup && ['Borde', nombreDe(C.bordes, s.borde), 'decoracion'],
      toques && ['Toques', toques, 'decoracion'],
      !cup && s.texto && ['Mensaje', s.texto, 'decoracion'],
      ...entrega,
      ['Precio base', dinero(total())]
    ].filter(Boolean);
  }

  // ---------- Envío ----------
  let mensaje = '';
  // Los SMS con tildes u otros símbolos caben en 70 caracteres en vez de 160: se simplifican para gastar menos.
  const paraSms = t => t.replace(/[áíóú]/gi, l => l.normalize('NFD')[0]).replace(/×/g, 'x').replace(/·/g, '-');
  function elegirCanal() {
    const conFoto = esPers() && s.tipo === 'Tengo una foto';
    const base = ['¡Hola Petite Marie! Quiero hacer un pedido:', ...lineas().map(([k, v]) => `${k}: ${v}`)].join('\n');
    mensaje = conFoto ? base + '\nAhora te envío mi foto de referencia.' : base;
    $('por-wa').href = `https://wa.me/${C.whatsapp}?text=${encodeURIComponent(mensaje)}`;
    $('por-ms').href = `https://m.me/${C.messenger}?text=${encodeURIComponent(mensaje)}`;
    $('por-sms').href = `sms:${C.sms}?&body=${encodeURIComponent(paraSms(base))}`; // "?&" sirve en Android y iPhone
    $('aviso-foto').hidden = !conFoto;
    $('envio').showModal();
  }
  async function copiar() {
    try {
      await navigator.clipboard.writeText(mensaje);
      $('estado').textContent = '✓ Pedido copiado. Si no aparece escrito, mantén pulsado el cuadro de texto y elige "Pegar".';
    } catch {
      $('estado').textContent = 'No se pudo copiar. Envíalo por WhatsApp o SMS.';
    }
  }
  $('por-ms').addEventListener('click', copiar); // copia de respaldo al abrir Messenger
  $('copiar').onclick = copiar;
  $('cancelar').onclick = () => $('envio').close();

  // ---------- Navegación ----------
  function dibujar() {
    window.dibujarPedido($('torta'), s);
    $('precio').textContent = esPers() ? cotizacion() : total() && s.categoria ? dinero(total()) : '';
    $('precio').hidden = !$('precio').textContent;
  }
  const rebote = () => { const t = $('torta'); t.classList.remove('rebota'); void t.getBoundingClientRect(); t.classList.add('rebota'); };
  function pintar(nuevo = true) {
    const p = P[actual], caja = $('opciones'), panel = caja.parentElement, y = panel.scrollTop, r = ruta(), i = r.indexOf(actual);
    caja.innerHTML = '';
    $('titulo').textContent = p.t;
    p.ver(caja);
    $('paso').textContent = `${i + 1}/${r.length}`;
    $('barra').style.width = (i + 1) / r.length * 100 + '%';
    $('atras').hidden = i === 0;
    $('sigue').textContent = actual === 'resumen' ? 'Enviar pedido' : 'Siguiente';
    panel.scrollTop = nuevo ? 0 : y;
    if (nuevo) $('titulo').focus({ preventScroll: true });
    dibujar();
  }
  function ir(paso, registrar = true) {
    actual = ruta().includes(paso) ? paso : 'categoria';
    if (registrar) history.pushState({ paso: actual }, '');
    pintar();
  }
  // Primer paso pendiente antes de `hasta`
  const pendiente = hasta => ruta().slice(0, ruta().indexOf(hasta)).find(p => P[p].falta?.());
  function siguiente() {
    const error = P[actual].falta?.();
    if (error) {
      let e = document.querySelector('.error');
      if (!e) { e = el('p', 'error ancho'); e.setAttribute('role', 'alert'); $('opciones').prepend(e); }
      e.textContent = error; e.scrollIntoView({ block: 'nearest' });
      return;
    }
    if (actual === 'resumen') {
      const falta = pendiente('resumen');
      if (falta) return ir(falta);
      return elegirCanal();
    }
    if (volverAlResumen) {
      const falta = pendiente('resumen');
      if (!falta) volverAlResumen = false;
      return ir(falta || 'resumen');
    }
    ir(ruta()[ruta().indexOf(actual) + 1]);
  }
  $('sigue').onclick = siguiente;
  $('atras').onclick = () => history.back();
  // El botón "atrás" del teléfono retrocede un paso sin perder el pedido.
  onpopstate = e => {
    volverAlResumen = false;
    $('envio').close();
    const paso = e.state?.paso || 'categoria';
    ir(paso === 'resumen' ? pendiente('resumen') || paso : paso === 'tamano' && !s.forma ? 'forma' : paso, false);
  };
  history.replaceState({ paso: actual }, '');
  // La portada enlaza directo a una categoría con ?c=personalizado
  const directa = new URLSearchParams(location.search).get('c');
  if (Object.hasOwn(RUTAS, directa || '')) { elegirCategoria(directa); ir(ruta()[1]); } else pintar();
})();
