// Dibujo SVG del pedido: contorno fino, sombras y brillos sobre cualquier color de merengue.
(() => {
  const L = '#24121a'; // contorno
  const linea = (w = 1.3) => `stroke="${L}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"`;
  const circ = (x, y, r, f, extra = '') => `<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" ${extra}/>`;
  const elip = (x, y, rx, ry, f, extra = '') => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${f}" ${extra}/>`;
  const path = (d, f, extra = '') => `<path d="${d}" fill="${f}" ${extra}/>`;
  // Relleno base + capa de luz/sombra + contorno
  const volumen = (d, color, luz = 'url(#cil)') => path(d, color) + path(d, luz) + path(d, 'none', linea());

  const DEFS = `<defs>
    <linearGradient id="cil" x1="0" x2="1">
      <stop offset="0" stop-color="#3a0a20" stop-opacity=".28"/><stop offset=".22" stop-color="#fff" stop-opacity=".35"/>
      <stop offset=".55" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#3a0a20" stop-opacity=".38"/>
    </linearGradient>
    <radialGradient id="luz" cx=".35" cy=".3" r=".8">
      <stop offset="0" stop-color="#fff" stop-opacity=".75"/><stop offset=".55" stop-color="#fff" stop-opacity="0"/>
      <stop offset="1" stop-color="#3a0a20" stop-opacity=".28"/>
    </radialGradient>
    <radialGradient id="perla" cx=".35" cy=".3" r=".75"><stop offset="0" stop-color="#fff"/><stop offset=".4" stop-color="#f6d98a"/><stop offset="1" stop-color="#a9791f"/></radialGradient>
    <linearGradient id="plato" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#cfe6e6"/></linearGradient>
    <radialGradient id="sombra"><stop offset="0" stop-color="#47192b" stop-opacity=".38"/><stop offset="1" stop-color="#47192b" stop-opacity="0"/></radialGradient>
  </defs>`;

  // Sobre colores oscuros, los detalles y el mensaje van en claro.
  const esOscuro = c => [.299, .587, .114].reduce((s, p, i) => s + p * parseInt(c.slice(1 + 2 * i, 3 + 2 * i), 16), 0) < 140;
  const acento = color => esOscuro(color) ? '#fff3f6' : '#e0245e';

  // ---------- Adornos ----------
  function roseta(x, y, c, k = 1) {
    let pts = '';
    for (let n = 0; n < 8; n++) {
      const a = n * Math.PI / 4;
      pts += circ(x + 6.5*k*Math.cos(a), y + 4.5*k*Math.sin(a), 4.6*k, c, linea(.9));
    }
    return pts + circ(x, y-2*k, 7*k, c, linea(1)) + circ(x, y-2*k, 7*k, 'url(#luz)')
      + path(`M${x-4*k} ${y-2*k}a${4*k} ${3.4*k} 0 1 1 ${4*k} ${3.4*k}a${2.2*k} ${2*k} 0 1 1 ${1.6*k} ${-3.2*k}`, 'none', linea(.9));
  }
  function pico(x, y, c, k = 1) {
    const d = `M${x-9*k} ${y+2*k}Q${x-9*k} ${y-6*k} ${x-3*k} ${y-9*k}Q${x} ${y-13*k} ${x+1*k} ${y-21*k}Q${x+4*k} ${y-12*k} ${x+5*k} ${y-9*k}Q${x+10*k} ${y-5*k} ${x+9*k} ${y+2*k}Q${x} ${y+7*k} ${x-9*k} ${y+2*k}Z`;
    return volumen(d, c, 'url(#luz)')
      + path(`M${x-4*k} ${y+3*k}Q${x-5*k} ${y-5*k} ${x} ${y-13*k}M${x+3*k} ${y+3*k}Q${x+4*k} ${y-3*k} ${x+1*k} ${y-12*k}`, 'none', `${linea(.7)} opacity=".55"`);
  }
  function flor(x, y, c, k = 1) {
    let g = [[-10,3,-25],[10,3,25]].map(([dx, dy, a]) => elip(x+dx*k, y+dy*k, 6*k, 3*k, '#4f9a5b', `${linea(.9)} transform="rotate(${a} ${x+dx*k} ${y+dy*k})"`)).join('');
    for (let n = 0; n < 5; n++) {
      const a = n * 2*Math.PI/5 - Math.PI/2, px = x + 5.6*k*Math.cos(a), py = y + 4.2*k*Math.sin(a);
      g += circ(px, py, 5*k, c, linea(.9)) + circ(px, py, 5*k, 'url(#luz)');
    }
    return g + circ(x, y, 3.2*k, 'url(#perla)', linea(.8));
  }
  const perla = (x, y, r = 3.6) => elip(x+1, y+r*.8, r, r*.45, L, 'opacity=".25"') + circ(x, y, r, 'url(#perla)', linea(.8));
  function lazo(x, y, c, k = 1) {
    return volumen(`M${x-2} ${y+2}L${x-9*k} ${y+22*k}L${x-4*k} ${y+19*k}L${x-1} ${y+24*k}L${x+2} ${y+3}Z`, c, 'url(#luz)')
      + volumen(`M${x+2} ${y+2}L${x+10*k} ${y+21*k}L${x+5*k} ${y+19*k}L${x+2} ${y+24*k}L${x-2} ${y+3}Z`, c, 'url(#luz)')
      + volumen(`M${x} ${y}C${x-8*k} ${y-13*k} ${x-20*k} ${y-6*k} ${x-13*k} ${y+2*k}C${x-9*k} ${y+7*k} ${x-4*k} ${y+4*k} ${x} ${y}Z`, c, 'url(#luz)')
      + volumen(`M${x} ${y}C${x+8*k} ${y-13*k} ${x+20*k} ${y-6*k} ${x+13*k} ${y+2*k}C${x+9*k} ${y+7*k} ${x+4*k} ${y+4*k} ${x} ${y}Z`, c, 'url(#luz)')
      + circ(x, y, 3.8*k, c, linea(1)) + circ(x, y, 3.8*k, 'url(#luz)');
  }
  function chispa(x, y, k) {
    const f = ['#e0245e','#2f9fd0','#ffb000','#3bab5a','#8b4fd0'][k % 5];
    return `<rect x="${x-3.6}" y="${y-1.5}" width="7.2" height="3" rx="1.5" fill="${f}" ${linea(.55)} transform="rotate(${(k*67) % 180} ${x} ${y})"/>`;
  }
  const mariposa = (x, y, c) => [-1, 1].map(l => volumen(`M${x} ${y}C${x+l*8} ${y-17} ${x+l*22} ${y-11} ${x+l*14} ${y-1}C${x+l*19} ${y+8} ${x+l*7} ${y+11} ${x} ${y+2}Z`, c, 'url(#luz)')).join('')
    + path(`M${x} ${y-5}V${y+7}M${x} ${y-4}l-4-6M${x} ${y-4}l4-6`, 'none', linea(1.6));
  const topper = (x, y, dice) => path(`M${x-24} ${y}V${y-34}M${x+24} ${y}V${y-34}`, 'none', linea(2))
    + volumen(`M${x-36} ${y-56}H${x+36}L${x+30} ${y-45}L${x+36} ${y-34}H${x-36}L${x-30} ${y-45}Z`, '#f6d98a', 'url(#luz)')
    + `<text x="${x}" y="${y-41}" text-anchor="middle" font-family="Georgia,serif" font-style="italic" font-weight="700" font-size="14" ${(dice || '¡Felicidades!').length > 9 ? 'textLength="64" lengthAdjust="spacingAndGlyphs"' : ''} fill="${L}">${limpiar(dice || '¡Felicidades!')}</text>`;
  const limpiar = t => t.replace(/[&<>"]/g, ch => `&#${ch.charCodeAt(0)};`);
  const BORDE = { rosetas: roseta, picos: pico, flores: flor };

  // Agregados sobre la cara superior; `p` son tres puntos repartidos.
  function agregados(s, c, p, centro) {
    let g = '';
    if (s.toques.includes('topper')) g += topper(...centro, s.topper);
    if (s.toques.includes('flores')) p.forEach(([x, y]) => g += flor(x, y, s.detalle.color, 1.1));
    if (s.toques.includes('mariposas')) p.forEach(([x, y], n) => g += mariposa(x + (n - 1) * 14, y - 18, s.detalle.color));
    return g;
  }

  // Concha de manga pastelera (borde inferior)
  const concha = (x, y, c, ang, k = 1) => `<g transform="translate(${x} ${y}) rotate(${ang}) scale(${k})">`
    + volumen('M-10 0C-10-8 0-9 6-4L11 0L6 4C0 9-10 8-10 0Z', c, 'url(#luz)')
    + path('M-7-3Q0-4 8 0M-7 3Q0 4 8 0', 'none', `${linea(.6)} opacity=".5"`) + '</g>';

  const plato = (rx, ry, y) => elip(160, y+16, rx+26, ry+10, 'url(#sombra)')
    + path(`M${160-rx} ${y}v5a${rx} ${ry} 0 0 0 ${2*rx} 0v-5Z`, '#b4d8d8', linea())
    + elip(160, y, rx, ry, 'url(#plato)', linea()) + elip(160, y, rx-8, ry-4, 'none', 'stroke="#9cc9c9" stroke-width="1.5"');

  // ---------- Pasteles ----------
  function redondo(s, c) {
    const rx = s.tamano.ancho / 2, ry = rx * .3, top = 112, h = 88, base = top + h;
    let g = plato(rx + 22, ry + 9, base + 4);
    g += volumen(`M${160-rx} ${top}V${base}A${rx} ${ry} 0 0 0 ${160+rx} ${base}V${top}Z`, c);
    for (let k = 1; k < 7; k++) { // surcos del merengue
      const y = top + k * h/7;
      g += path(`M${160-rx+2} ${y}A${rx} ${ry} 0 0 0 ${160+rx-2} ${y}`, 'none', `stroke="${L}" stroke-opacity=".16" stroke-width="1.6"`)
        + path(`M${160-rx+4} ${y+2.5}A${rx} ${ry} 0 0 0 ${160+rx-4} ${y+2.5}`, 'none', 'stroke="#fff" stroke-opacity=".55" stroke-width="1.6"');
    }
    g += elip(160, top, rx, ry, c) + elip(160, top, rx, ry, 'url(#luz)', linea());
    [.72, .5, .28].forEach(f => g += elip(160, top, rx*f, ry*f, 'none', `stroke="${L}" stroke-opacity=".13" stroke-width="1.4"`));
    const n = Math.round(rx / 7);
    for (let k = 0; k <= n; k++) {
      const a = Math.PI - k*Math.PI/n;
      g += concha(160 + rx*Math.cos(a), base + ry*Math.sin(a), s.detalle.color, k < n/2 ? 20 : -20 + 180, .95);
    }
    const sobre = (t, f) => [160 + rx*f*Math.cos(t), top + ry*f*Math.sin(t)];
    if (s.toques.includes('chispas')) for (let k = 0; k < 34; k++) g += chispa(...sobre(k*2.4, Math.sqrt((k+.5)/34)*.68), k);
    const m = Math.round(s.tamano.ancho / 17);
    const aro = Array.from({ length: m }, (_, k) => sobre(k/m * 2*Math.PI + .2, .86)).sort((a, b) => a[1] - b[1]);
    if (BORDE[s.borde]) aro.forEach(([x, y]) => g += BORDE[s.borde](x, y, s.detalle.color));
    if (s.toques.includes('perlas')) for (let k = 0; k < m; k++) g += perla(...sobre((k+.5)/m * 2*Math.PI + .2, s.borde && s.borde !== 'liso' ? .66 : .86));
    if (s.toques.includes('grandes')) for (let k = 0; k < 9; k++) g += perla(...sobre(k/9 * 2*Math.PI, .48), 6);
    g += agregados(s, c, [sobre(3.7, .55), sobre(1.57, .3), sobre(5.7, .55)], [160, top - 4]);
    if (s.toques.includes('lazos')) [2.55, 1.57, .6].forEach(t => g += lazo(160 + rx*Math.cos(t), top + ry*Math.sin(t) + 8, s.detalle.color));
    return g + mensaje(s.texto, 160, top + ry + 46, c, s.tamano.ancho - 24);
  }

  function cuadrado(s, c) {
    const w = s.tamano.ancho, x0 = 160 - w/2, x1 = 160 + w/2, atras = 88, frente = 150, h = 56, m = 20;
    const d = `M${x0+m} ${atras}H${x1-m}L${x1} ${frente}H${x0}Z`;
    let g = plato(w/2 + 22, 44, frente + h - 26);
    g += volumen(`M${x0} ${frente}H${x1}V${frente+h-6}q0 6-6 6H${x0+6}q-6 0-6-6Z`, c);
    for (let k = 1; k < 5; k++) {
      const y = frente + k*h/5;
      g += path(`M${x0+2} ${y}H${x1-2}`, 'none', `stroke="${L}" stroke-opacity=".16" stroke-width="1.6"`)
        + path(`M${x0+3} ${y+2.5}H${x1-3}`, 'none', 'stroke="#fff" stroke-opacity=".55" stroke-width="1.6"');
    }
    g += volumen(d, c, 'url(#luz)');
    // punto (u,v) de la cara superior: u de izquierda a derecha, v de atrás a delante
    const sobre = (u, v) => { const i = m*(1-v); return [x0 + i + (w - 2*i)*u, atras + (frente-atras)*v]; };
    g += path(`M${sobre(.14,.2)}L${sobre(.86,.2)}L${sobre(.88,.8)}L${sobre(.12,.8)}Z`, 'none', `stroke="${L}" stroke-opacity=".13" stroke-width="1.4"`);
    const n = Math.round(w / 17);
    for (let k = 0; k <= n; k++) g += concha(x0 + k*w/n, frente + h, s.detalle.color, 0, .95);
    if (s.toques.includes('chispas')) for (let k = 0; k < 44; k++) g += chispa(...sobre(.14 + .72*((k*.618) % 1), .18 + .64*((k*.366) % 1)), k);
    const nu = Math.round(w / 30), aro = [];
    for (let k = 0; k <= nu; k++) aro.push([.05 + .9*k/nu, .08], [.05 + .9*k/nu, .92]);
    [.36, .64].forEach(v => aro.push([.05, v], [.95, v]));
    const puntos = aro.map(([u, v]) => sobre(u, v)).sort((a, b) => a[1] - b[1]);
    if (BORDE[s.borde]) puntos.forEach(([x, y]) => g += BORDE[s.borde](x, y, s.detalle.color, .95));
    if (s.toques.includes('perlas')) for (let k = 0; k < nu; k++) g += perla(...sobre(.16 + .68*k/(nu-1), .24)) + perla(...sobre(.16 + .68*k/(nu-1), .76));
    if (s.toques.includes('grandes')) for (let k = 0; k < 6; k++) g += perla(...sobre(.2 + .12*k, .5), 6);
    g += agregados(s, c, [sobre(.22, .55), sobre(.5, .78), sobre(.78, .55)], sobre(.5, .35));
    if (s.toques.includes('lazos')) [x0 + 16, x1 - 16].forEach(x => g += lazo(x, frente + 8, s.detalle.color));
    return g + mensaje(s.texto, 160, (atras + frente)/2 + 5, c, w - 70);
  }

  function mensaje(texto, x, y, c, ancho) {
    if (!texto) return '';
    const t = limpiar(texto);
    const largo = texto.length * 9.5 > ancho ? `textLength="${ancho}" lengthAdjust="spacingAndGlyphs"` : '';
    const oscuro = esOscuro(c);
    return `<text x="${x}" y="${y}" text-anchor="middle" font-family="Georgia,serif" font-style="italic" font-weight="700" font-size="18" ${largo}
      fill="${oscuro ? '#fff' : '#b3093f'}" stroke="${oscuro ? L : '#fff'}" stroke-width="3.5" paint-order="stroke">${t}</text>`;
  }

  // ---------- Cupcakes ----------
  function cupcake(s, c, x, y, k) {
    let g = elip(0, 66, 56, 13, 'url(#sombra)');
    g += volumen('M-40 6L-29 62Q0 72 29 62L40 6Q0 22-40 6Z', '#ff84ce'); // cápsula
    for (let n = -3; n <= 3; n++) g += path(`M${n*11} ${16 - n*n*.5}L${n*8.2} ${65 - n*n*.6}`, 'none', `${linea(.9)} opacity=".55"`)
      + path(`M${n*11+3} ${16 - n*n*.5}L${n*8.2+2} ${64 - n*n*.6}`, 'none', 'stroke="#fff" stroke-width="2" opacity=".55"');
    g += volumen('M-46 6C-46-12-24-16 0-16S46-12 46 6C40 20-40 20-46 6Z', '#d9974a', 'url(#luz)'); // bizcocho
    [[41, -2, 17], [31, -18, 15], [20, -32, 13]].forEach(([r, b, a]) => { // vueltas de merengue
      const d = `M${-r} ${b}C${-r-5} ${b-a} ${-r*.45} ${b-a*1.25} 0 ${b-a*1.15}S${r+5} ${b-a} ${r} ${b}C${r*.75} ${b+9} ${-r*.75} ${b+9} ${-r} ${b}Z`;
      g += volumen(d, c, 'url(#luz)') + path(`M${-r*.7} ${b-2}Q${-r*.1} ${b+4} ${r*.55} ${b-a*.55}M${-r*.3} ${b-a*.7}Q${r*.2} ${b-a*.45} ${r*.75} ${b-3}`, 'none', `${linea(.7)} opacity=".4"`);
    });
    g += volumen('M-11-40C-10-49-2-49 2-62C5-52 12-49 11-40Q0-34-11-40Z', c, 'url(#luz)');
    if (s.toques.includes('chispas')) [[-28,-6],[-12,1],[8,-3],[27,-7],[-19,-22],[-2,-17],[18,-21],[-9,-35],[11,-33],[3,-45],[34,2],[-35,1]].forEach(([a, b], n) => g += chispa(a, b, n));
    if (s.toques.includes('perlas')) [[-30,-1],[0,7],[30,-1],[-17,-18],[17,-18],[0,-33]].forEach(([a, b]) => g += perla(a, b));
    if (s.toques.includes('flores')) g += flor(0, -48, acento(c), 1.15);
    return `<g transform="translate(${x} ${y}) scale(${k})">${g}</g>`;
  }

  // ---------- Diseño personalizado: pastel ilustrado a mano (es un ejemplo, no un modelo fijo) ----------
  const estrella = (x, y, r, f) => volumen('M' + Array.from({ length: 10 }, (_, n) => {
    const a = n*Math.PI/5 - Math.PI/2, d = n % 2 ? r*.46 : r;
    return `${x + d*Math.cos(a)} ${y + d*Math.sin(a)}`;
  }).join('L') + 'Z', f, 'url(#luz)');
  const destello = (x, y, r) => path(`M${x} ${y-r}Q${x} ${y} ${x+r} ${y}Q${x} ${y} ${x} ${y+r}Q${x} ${y} ${x-r} ${y}Q${x} ${y} ${x} ${y-r}Z`, '#fff', linea(.8));
  function personalizado() {
    const rx = 88, ry = 23, top = 106, base = 190;
    const oro = 'url(#oro)', frente = (y, x = rx) => `M${160-x} ${y}A${x} ${ry} 0 0 0 ${160+x} ${y}`;
    const trazo = (d, color, w) => path(d, 'none', `stroke="${color}" stroke-width="${w}" stroke-linecap="round"`);
    let g = `<defs><linearGradient id="oro" x1="0" x2="1"><stop offset="0" stop-color="#a9791f"/><stop offset=".3" stop-color="#ffeaa3"/><stop offset=".6" stop-color="#d8a63a"/><stop offset=".8" stop-color="#fff0b8"/><stop offset="1" stop-color="#9a6b17"/></linearGradient>
      <linearGradient id="cielo" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#cdb2f2"/><stop offset=".65" stop-color="#eadcfb"/><stop offset="1" stop-color="#ffe3f0"/></linearGradient></defs>`;
    // pedestal
    g += elip(160, 242, 92, 12, 'url(#sombra)')
      + volumen('M146 212Q152 228 122 238Q160 250 198 238Q168 228 174 212Z', '#fff', 'url(#cil)')
      + trazo('M126 239Q160 248 194 239', '#d8a63a', 2.5)
      + volumen(`M50 ${base+6}v7A110 25 0 0 0 270 ${base+13}v-7Z`, oro, 'url(#cil)')
      + elip(160, base+6, 110, 25, 'url(#plato)', linea()) + elip(160, base+6, 101, 21, 'none', 'stroke="#d8a63a" stroke-width="1.2"');
    // cuerpo
    const cuerpo = `M${160-rx} ${top}V${base}A${rx} ${ry} 0 0 0 ${160+rx} ${base}V${top}Z`;
    g += path(cuerpo, 'url(#cielo)');
    // escena pintada: arcoíris, colinas, nubes y estrellas
    ['#e0245e', '#ff8a3d', '#ffc83d', '#58c07a', '#3fb6e0'].forEach((f, n) => {
      const r = 50 - n*6;
      g += trazo(`M${160-r} 194A${r} ${r} 0 0 1 ${160+r} 194`, f, 6.2);
    });
    [52, 20].forEach(r => g += path(`M${160-r} 194A${r} ${r} 0 0 1 ${160+r} 194`, 'none', linea(1)));
    g += volumen(`M72 184Q100 166 134 186Q160 200 188 184Q220 164 248 182V${base}A${rx} ${ry} 0 0 1 72 ${base}Z`, '#8ed6a0', 'url(#luz)')
      + volumen(`M72 197Q112 184 160 200Q208 214 248 195V${base}A${rx} ${ry} 0 0 1 72 ${base}Z`, '#6cc58c', 'url(#luz)');
    [[86,190],[101,197],[222,190],[236,184],[205,201]].forEach(([x, y], n) => g += circ(x, y, 3.4, n % 2 ? '#fff' : '#ff84ce', linea(.7)) + circ(x, y, 1.2, '#ffc83d'));
    [[113, 195, 1], [207, 195, .9]].forEach(([x, y, k]) => g += volumen(`M${x-22*k} ${y+7}C${x-30*k} ${y+4} ${x-24*k} ${y-10} ${x-13*k} ${y-6}C${x-12*k} ${y-19} ${x+8*k} ${y-19} ${x+10*k} ${y-7}C${x+22*k} ${y-13} ${x+30*k} ${y+5} ${x+20*k} ${y+7}Z`, '#fff', 'url(#luz)'));
    g += estrella(90, 152, 8, oro) + estrella(232, 158, 9, oro) + estrella(108, 168, 4.5, '#fff') + estrella(212, 144, 4.5, '#fff')
      + path(cuerpo, 'url(#cil)', 'opacity=".55"') + path(cuerpo, 'none', linea());
    // cinta dorada, perlas y conchas en la base
    g += trazo(frente(base-3), L, 6.5) + trazo(frente(base-3), '#e6bd55', 4.5);
    for (let k = 0; k <= 15; k++) { const a = Math.PI - k*Math.PI/15; g += concha(160 + (rx+1)*Math.cos(a), base + 4 + ry*Math.sin(a), '#fffaf6', k < 7.5 ? 20 : 160, .9); }
    for (let k = 0; k < 15; k++) { const a = Math.PI - (k+.5)*Math.PI/15; g += perla(160 + rx*Math.cos(a), base - 3 + ry*Math.sin(a), 2.4); }
    // glaseado que chorrea
    const gotas = [12, 20, 9, 24, 11, 17, 8, 22, 10, 19, 12];
    let d = `M${160-rx} ${top}`, brillos = '', x0 = 160 - rx, y0 = top;
    gotas.forEach((largo, k) => {
      const a = Math.PI - (k+1)*Math.PI/gotas.length, x = 160 + rx*Math.cos(a), y = top + ry*Math.sin(a), m = (x0+x)/2, w = Math.min(5.5, (x-x0)*.34), b = Math.max(y0, y) + largo;
      d += `C${m-w} ${y0+2} ${m-w} ${y0+4} ${m-w} ${b-w}A${w} ${w} 0 0 0 ${m+w} ${b-w}C${m+w} ${y+4} ${m+w} ${y+2} ${x} ${y}`;
      if (largo > 11) brillos += trazo(`M${m-w*.4} ${b-largo*.55}V${b-w-1}`, 'rgba(255,255,255,.85)', 1.8);
      x0 = x; y0 = y;
    });
    g += volumen(d + `A${rx} ${ry} 0 0 0 ${160-rx} ${top}Z`, '#ff77c6', 'url(#cil)') + brillos
      + elip(160, top, rx, ry, '#ff9bd5') + elip(160, top, rx, ry, 'url(#luz)', linea()) + trazo(`M92 ${top-6}Q118 ${top-19} 150 ${top-20}`, 'rgba(255,255,255,.9)', 3);
    // rosetas en el borde trasero
    for (let k = 1; k < 8; k++) { const a = Math.PI + k*Math.PI/8; g += roseta(160 + (rx-12)*Math.cos(a), top + (ry-5)*Math.sin(a), '#fffaf6', .85); }
    // banderines
    g += trazo('M108 108L104 50M214 108L218 50', L, 2.6) + trazo('M104 52Q161 82 218 52', L, 1.4) + perla(104, 49, 4) + perla(218, 49, 4);
    ['#3fb6e0', '#ffc83d', '#fff', '#58c07a', '#e0245e', '#8b4fd0'].forEach((f, k) => {
      const t = (k+.6)/6.2, x = 104 + 114*t, y = 52 + 60*t*(1-t);
      g += volumen(`M${x-7} ${y}L${x+7} ${y+(.5-t)*9}L${x} ${y+15}Z`, f, 'url(#luz)');
    });
    // estrella central
    g += trazo('M160 108V56', L, 3) + estrella(160, 40, 23, oro) + estrella(160, 40, 12, '#fff3c4') + perla(160, 41, 4);
    // ramo de flores
    g += [[100,112,-35],[136,124,20],[82,104,-70]].map(([x, y, a]) => elip(x, y, 11, 4.5, '#4f9a5b', `${linea(.9)} transform="rotate(${a} ${x} ${y})"`)).join('');
    g += flor(122, 119, '#fffaf6', 1) + roseta(104, 112, '#e0245e', 1.65) + flor(90, 102, '#ffd1ea', .9) + roseta(209, 115, '#fffaf6', 1.25) + flor(228, 106, '#e0245e', .85);
    [[140,121],[150,126],[193,120],[76,97]].forEach(([x, y]) => g += perla(x, y, 2.8));
    return g + destello(52, 70, 12) + destello(268, 62, 15) + destello(250, 30, 7) + destello(72, 34, 8) + destello(280, 134, 6);
  }

  // Porción que muestra el relleno elegido
  function porcion(color, capas, choco) {
    const capa = (y, h, f) => volumen(`M10 ${y}H62v${h}H10Z`, f) + volumen(`M62 ${y}L82 ${y-11}v${h}L62 ${y+h}Z`, f, 'url(#luz)');
    const [m1, m2] = choco ? ['#7a4326', '#8a5030'] : ['#efc374', '#f6d290'];
    return `<g transform="translate(2 8) scale(.82)">` + elip(46, 74, 48, 9, 'url(#sombra)')
      + (capas === 1 ? capa(41, 27, m1) + capa(32, 9, color) + capa(10, 22, m2)
        : capa(54, 14, m1) + capa(45, 9, color) + capa(31, 14, m2) + capa(22, 9, color) + capa(10, 12, m1))
      + volumen('M10 10L62 10L82 -1Z', choco ? color : '#fffaf6', 'url(#luz)') + [[24,61],[41,59],[52,63],[20,37],[37,39],[50,35],[30,16]].map(([x, y]) => circ(x, y, 1.1, '#b9813c')).join('') + '</g>';
  }

  window.dibujarPedido = (svg, s) => {
    const c = s.color.color;
    let g = DEFS;
    if (s.categoria === 'cupcake') {
      g += cupcake(s, c, 78, 138, .92) + cupcake(s, c, 242, 138, .92) + cupcake(s, c, 160, 168, 1.12);
    } else if (s.categoria === 'personalizado') {
      g += personalizado();
      if (s.relleno) g += porcion(s.relleno.color, s.capas, s.sabor === 'chocolate');
    } else {
      const vista = { ...s, tamano: s.tamano || { ancho: 180 } };
      g += vista.tamano.rectangular ? cuadrado(vista, c) : redondo(vista, c);
      if (s.relleno) g += porcion(s.relleno.color, s.capas, s.sabor === 'chocolate');
    }
    svg.innerHTML = g;
  };
})();
