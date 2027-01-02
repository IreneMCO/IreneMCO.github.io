(() => {
  const C = window.PM, $ = id => document.getElementById(id);
  const s = { categoria: '', sabor: '', otro: false, tamano: null, capas: 0, docenas: 1, relleno: null, color: C.colores[0], detalle: C.colores[1], borde: '', toques: [], texto: '', topper: '', nota: '', crema: '', ocasion: '', tipo: '', medida: '', idea: '', entrega: '', nombre: '' };
  let actual = 'categoria', volverAlResumen = false;

  const dinero = n => '$' + n.toLocaleString('de-DE'); // 1.990, como en las tarjetas de precios
  const esPers = () => s.categoria === 'personalizado';
  const esChoco = () => s.sabor === 'chocolate';
  const colorChoco = C.colores.find(k => k.nombre === 'Chocolate');
  // Adornos que no son de merengue: en la de chocolate se puede elegir su color.
  const conCinta = () => s.toques.some(x => ['lazos', 'mariposas', 'flores'].includes(x));
  const conFoto = () => esPers() && s.tipo === 'Tengo una foto';
  // Estimado base, sin agregados.
  const total = () => s.categoria === 'cupcake' ? C.docena * s.docenas : s.tamano[s.relleno.id][s.capas - 1];
  const SIN_AGREGADOS = 'Precio base sin agregados: los agregados se cobran aparte.';
  const cotizacion = () => C.personalizado.desde ? `Desde ${dinero(C.personalizado.desde)}` : 'A convenir';
  const NOTA_FOTO = '📷 Si tienes alguna foto de referencia, envíanosla también por el chat al hacer tu pedido.';
  const NOTA_COLOR = 'Rojo, negro y azul marino son color intenso: se cobran aparte.';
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
  function campo(caja, etiqueta, clave, attrs = {}, tag = 'input') {
    const l = el('label', 'ancho'); l.textContent = etiqueta;
    const n = document.createElement(tag);
    Object.entries(attrs).forEach(e => n.setAttribute(...e));
    n.value = s[clave];
    n.oninput = () => { s[clave] = n.value; dibujar(); };
    l.append(n); caja.append(l);
  }
  const subtitulo = (caja, t) => caja.append(el('h2', 'ancho', t));

  function muestrario(caja, clave) {
    C.colores.forEach(k => opcion(caja, muestra(k.color) + k.nombre, s[clave] === k, () => s[clave] = k, 'tono'));
  }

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
      c.append(el('p', 'ancho aviso', NOTA_FOTO));
    } },
    sabor: { t: '¿De qué sabor?', falta: () => !s.sabor && 'Elige un sabor', ver: c =>
      C.sabores.forEach(k => opcion(c, `${muestra(k.id === 'chocolate' ? C.chocolate.color : '#f6d290')}${k.nombre}<small>${k.detalle}</small>`, s.sabor === k.id, () => elegirSabor(k.id), 'grande')) },
    tamano: { t: 'Elige el tamaño', falta: () => !s.tamano && !s.otro && 'Toca un tamaño', ver: c => {
      C.tamanos.forEach(k => opcion(c, k.nombre + (k.porciones ? `<small>Rinde ${k.porciones} porciones</small>` : ''), s.tamano === k, () => Object.assign(s, { tamano: k, otro: false }), 'ancho'));
      opcion(c, 'Otro tamaño o forma<small>2 pisos, ovalado… (se consulta)</small>', s.otro, () => Object.assign(s, { tamano: null, otro: true }), 'ancho');
    } },
    cantidad: { t: '¿Cuántas docenas?', ver: c => {
      const caja = el('div', 'contador ancho');
      [['−', -1, 'Quitar una docena'], [null], ['+', 1, 'Añadir una docena']].forEach(([signo, d, nombre]) => {
        if (!signo) return caja.append(el('p', '', `<b>${s.docenas}</b>${s.docenas > 1 ? 'docenas' : 'docena'} · ${s.docenas * 12} cupcakes`));
        opcion(caja, signo, false, () => s.docenas = Math.min(C.maxDocenas, Math.max(1, s.docenas + d)), 'redondo');
        caja.lastChild.setAttribute('aria-label', nombre);
      });
      c.append(caja);
    } },
    relleno: { t: 'Elige el relleno', falta: () => !s.relleno && 'Toca un relleno', ver: c => {
      C.rellenos.forEach(r => opcion(c, muestra(r.color) + r.nombre, s.relleno === r, () => s.relleno = r, 'grande'));
      if (s.relleno?.id === 'pastelera') campo(c, '¿De qué sabor la crema?', 'crema', { maxlength: 30, placeholder: 'Escribe el que prefieras' });
    } },
    capas: { t: '¿Cuántas capas de relleno?', falta: () => !s.capas && 'Elige 1 o 2 capas', ver: c =>
      [1, 2].forEach(n => opcion(c, `${n} ${n > 1 ? 'capas' : 'capa'}`, s.capas === n, () => s.capas = n, 'grande')) },
    color: { t: 'Elige los colores', ver: c => {
      const pastel = s.categoria === 'pastel';
      if (pastel) subtitulo(c, 'Merengue');
      muestrario(c, 'color');
      if (pastel) { subtitulo(c, 'Borde y detalles'); muestrario(c, 'detalle'); }
      c.append(el('p', 'ancho nota', NOTA_COLOR));
    } },
    decoracion: { t: 'Decóralo a tu gusto', falta: () => s.categoria === 'pastel' && !s.borde && 'Elige un borde', ver: c => {
      if (s.categoria === 'pastel') {
        subtitulo(c, 'Borde');
        C.bordes.forEach(b => opcion(c, b.nombre, s.borde === b.id, () => s.borde = b.id, 'corto'));
      }
      const boton = a => opcion(c, a.nombre, s.toques.includes(a.id), () =>
        s.toques = s.toques.includes(a.id) ? s.toques.filter(x => x !== a.id) : [...s.toques, a.id], 'corto');
      const incluidos = C.toques[s.categoria].filter(a => a.incluido);
      if (incluidos.length) { subtitulo(c, 'Incluido en el precio'); incluidos.forEach(boton); }
      subtitulo(c, 'Agregados (costo extra)');
      C.toques[s.categoria].filter(a => !a.incluido).forEach(boton);
      if (esChoco() && conCinta()) {
        subtitulo(c, 'Color de esos adornos'); muestrario(c, 'detalle');
        c.append(el('p', 'ancho nota', NOTA_COLOR));
      }
    } },
    detalles: { t: 'Últimos detalles', ver: c => {
      if (s.categoria === 'pastel') campo(c, 'Mensaje escrito en la torta (opcional)', 'texto', { maxlength: 24, placeholder: 'Feliz cumple, Ana' });
      if (s.toques.includes('topper')) campo(c, '¿Qué dice el topper?', 'topper', { maxlength: 24, placeholder: '¡Felicidades!' });
      campo(c, '¿Algo más? (opcional)', 'nota', { rows: 3, maxlength: 250, placeholder: 'Temática, edad, dónde va cada adorno…' }, 'textarea');
      c.append(el('p', 'ancho aviso', NOTA_FOTO));
    } },
    entrega: { t: '¿Cómo lo recibes?', falta: () => !s.entrega && 'Elige recogida o domicilio' || !s.nombre.trim() && 'Escribe tu nombre', ver: c => {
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
      if (conFoto()) c.append(el('p', 'ancho aviso', NOTA_FOTO));
      c.append(ul, el('p', 'ancho nota', `Toca una línea para cambiarla. ${SIN_AGREGADOS} El precio final lo acordamos contigo.`));
    } }
  };
  const RUTAS = {
    pastel: ['sabor', 'tamano', 'relleno', 'capas', 'color', 'decoracion', 'detalles'],
    cupcake: ['cantidad', 'color', 'decoracion', 'detalles'],
    personalizado: ['ocasion', 'tipo', 'medida', 'sabor', 'relleno', 'capas', 'idea']
  };
  // La de chocolate es toda de chocolate: no se elige relleno ni color de merengue.
  const ruta = () => ['categoria', ...RUTAS[s.categoria || 'pastel'].filter(p => !(esChoco() && ['relleno', 'color'].includes(p))), 'entrega', 'resumen'];
  function elegirSabor(id) {
    if (s.sabor === id) return;
    const choco = id === 'chocolate';
    Object.assign(s, { sabor: id, relleno: choco ? C.chocolate : null, crema: '',
      color: choco ? colorChoco : C.colores[0], detalle: choco ? colorChoco : C.colores[1] });
  }
  const limpio = () => ({ sabor: '', otro: false, tamano: null, capas: 0, relleno: null, color: C.colores[0], detalle: C.colores[1], borde: '', texto: '', topper: '', nota: '', crema: '', ocasion: '', tipo: '', medida: '', idea: '' });
  function elegirCategoria(id) {
    if (s.categoria === id) return;
    Object.assign(s, limpio(), { categoria: id, toques: id === 'pastel' ? C.toques.pastel.filter(a => a.incluido).map(a => a.id) : [] });
  }

  function lineas() {
    const entrega = [
      ['Entrega', s.entrega, 'entrega'],
      ['Nombre', s.nombre.trim(), 'entrega']
    ];
    const relleno = () => s.relleno.nombre + (s.crema.trim() ? ` (sabor: ${s.crema.trim()})` : '');
    const sabor = () => nombreDe(C.sabores, s.sabor);
    if (esPers()) return [
      ['Producto', 'Diseño personalizado', 'categoria'],
      ['Ocasión', s.ocasion, 'ocasion'],
      ['Diseño', s.tipo, 'tipo'],
      ['Tamaño', s.medida, 'medida'],
      ['Sabor', sabor(), 'sabor'],
      !esChoco() && ['Relleno', relleno(), 'relleno'],
      ['Capas', s.capas, 'capas'],
      ['Idea', s.idea.trim(), 'idea'],
      ...entrega,
      ['Precio aproximado', cotizacion()]
    ].filter(Boolean);
    const cup = s.categoria === 'cupcake';
    const lista = inc => C.toques[s.categoria].filter(a => !!a.incluido === inc && s.toques.includes(a.id)).map(a => a.nombre).join(', ');
    const color = k => k.nombre + (k.intenso ? ' (intenso, costo extra)' : '');
    return [
      ['Producto', cup ? 'Cupcakes' : 'Pastel', 'categoria'],
      !cup && ['Sabor', sabor(), 'sabor'],
      cup ? ['Cantidad', `${s.docenas} ${s.docenas > 1 ? 'docenas' : 'docena'}`, 'cantidad']
        : ['Tamaño', s.tamano.nombre + (s.tamano.porciones ? ` · ${s.tamano.porciones} porciones` : ''), 'tamano'],
      !cup && !esChoco() && ['Relleno', relleno(), 'relleno'],
      !cup && ['Capas', s.capas, 'capas'],
      !esChoco() && ['Merengue', color(s.color), 'color'],
      !cup && !esChoco() && ['Color del borde y detalles', color(s.detalle), 'color'],
      esChoco() && conCinta() && ['Color de adornos', color(s.detalle), 'decoracion'],
      !cup && ['Borde', nombreDe(C.bordes, s.borde), 'decoracion'],
      lista(true) && ['Incluido', lista(true), 'decoracion'],
      lista(false) && ['Agregados', lista(false), 'decoracion'],
      !cup && s.texto.trim() && ['Mensaje escrito', s.texto.trim(), 'detalles'],
      s.toques.includes('topper') && ['El topper dice', s.topper.trim() || '¡Felicidades!', 'detalles'],
      s.nota.trim() && ['Nota', s.nota.trim(), 'detalles'],
      ...entrega,
      ['Precio base aproximado', dinero(total())]
    ].filter(Boolean);
  }

  // ---------- Imagen del diseño ----------
  // Dibujo + detalles en un PNG, para que a la pastelería le llegue tal como se armó.
  let imagen = null;
  function crearImagen() {
    imagen = null;
    $('por-img').disabled = true;
    const svg = $('torta').cloneNode(true);
    svg.removeAttribute('class');
    svg.setAttribute('width', 1080); svg.setAttribute('height', 864);
    const foto = new Image();
    foto.onload = () => {
      const lienzo = document.createElement('canvas'), x = lienzo.getContext('2d'), ancho = 1080;
      x.font = '32px sans-serif';
      const filas = [];
      lineas().forEach(([k, v]) => {
        let fila = '';
        `${k}: ${v}`.split(/\s+/).forEach(p => {
          const prueba = fila ? `${fila} ${p}` : p;
          if (fila && x.measureText(prueba).width > ancho - 120) { filas.push(fila); fila = p; } else fila = prueba;
        });
        filas.push(fila);
      });
      lienzo.width = ancho; lienzo.height = 1120 + filas.length * 46;
      x.fillStyle = '#fff6f7'; x.fillRect(0, 0, lienzo.width, lienzo.height);
      x.fillStyle = '#47192b'; x.textAlign = 'center';
      x.font = 'bold 54px Georgia, serif'; x.fillText('Petite Marie · Mi pedido', ancho / 2, 90);
      x.drawImage(foto, 0, 120, ancho, 864);
      x.textAlign = 'left'; x.font = '32px sans-serif';
      filas.forEach((f, n) => x.fillText(f, 60, 1040 + n * 46));
      x.font = 'italic 26px sans-serif'; x.textAlign = 'center';
      x.fillText('Dibujo de referencia. Precio base sin agregados.', ancho / 2, lienzo.height - 30);
      lienzo.toBlob(b => {
        if (!b) return;
        imagen = new File([b], 'mi-pedido-petite-marie.png', { type: 'image/png' });
        $('por-img').disabled = false;
      }, 'image/png');
    };
    foto.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(new XMLSerializer().serializeToString(svg));
  }
  function descargar() {
    const a = Object.assign(document.createElement('a'), { href: URL.createObjectURL(imagen), download: imagen.name });
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
    $('estado').textContent = '✓ Imagen guardada. Adjúntala en el chat.';
  }
  // Los enlaces de chat no admiten archivos: la imagen sale por el menú de compartir del teléfono.
  async function compartirImagen() {
    const files = [imagen];
    if (!navigator.canShare?.({ files })) return descargar();
    try { await navigator.share({ files }); }
    catch (e) { if (e.name !== 'AbortError') descargar(); }
  }
  $('por-img').onclick = compartirImagen;

  // ---------- Envío ----------
  let mensaje = '';
  // Los SMS con tildes u otros símbolos caben en 70 caracteres en vez de 160: se simplifican para gastar menos.
  const paraSms = t => t.replace(/[áíóú]/gi, l => l.normalize('NFD')[0]).replace(/×/g, 'x').replace(/·/g, '-');
  function elegirCanal() {
    const base = ['¡Hola Petite Marie! Quiero hacer un pedido:', ...lineas().map(([k, v]) => `${k}: ${v}`), SIN_AGREGADOS].join('\n');
    mensaje = conFoto() ? base + '\nAhora te envío mi foto de referencia.' : base;
    $('por-wa').href = `https://wa.me/${C.whatsapp}?text=${encodeURIComponent(mensaje)}`;
    $('por-ms').href = `https://m.me/${C.messenger}?text=${encodeURIComponent(mensaje)}`;
    $('por-sms').href = `sms:${C.sms}?&body=${encodeURIComponent(paraSms(base))}`; // "?&" sirve en Android y iPhone
    $('aviso-foto').hidden = !conFoto();
    crearImagen();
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
    if (actual === 'tamano' && s.otro) {
      const sabor = s.sabor;
      elegirCategoria('personalizado');
      elegirSabor(sabor);
      s.tipo = 'Otro tamaño o forma';
      volverAlResumen = false;
      return ir('ocasion');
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
    ir(paso === 'resumen' ? pendiente('resumen') || paso : paso === 'tamano' && !s.sabor ? 'sabor' : paso, false);
  };
  history.replaceState({ paso: actual }, '');
  // La portada enlaza directo a una categoría con ?c=personalizado
  const directa = new URLSearchParams(location.search).get('c');
  if (Object.hasOwn(RUTAS, directa || '')) { elegirCategoria(directa); ir(ruta()[1]); } else pintar();
})();
