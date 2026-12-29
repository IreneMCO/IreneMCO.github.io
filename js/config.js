// Datos del negocio usados por el minijuego. Los precios también aparecen en index.html.
window.PM = {
  whatsapp: '5359237127',
  sms: '+5359237127',
  messenger: '1275128155693353', // ID de la página de Facebook para m.me
  categorias: [
    { id: 'pastel', nombre: 'Pasteles', detalle: 'Redondos o cuadrados' },
    { id: 'cupcake', nombre: 'Cupcakes', detalle: 'Por docena' },
    { id: 'personalizado', nombre: 'Diseño personalizado', detalle: 'Dibujos y temáticas' }
  ],
  formas: [
    { id: 'redonda', nombre: 'Redondo', detalle: '12, 18 o 22 cm' },
    { id: 'cuadrada', nombre: 'Cuadrado', detalle: '25×30 o 50×30 cm' }
  ],
  tamanos: {
    // precios: [1 capa, 2 capas] según relleno (documentacion/, sin agregados)
    redonda: [
      { nombre: 'Mini · 12 cm', ancho: 140, precios: { toffee: [1680, 1930], pastelera: [1710, 1990] } },
      { nombre: 'Mediano · 18 cm', ancho: 180, precios: { toffee: [3200, 3730], pastelera: [3260, 3860] } },
      { nombre: 'Grande · 22 cm', ancho: 216, precios: { toffee: [4570, 5340], pastelera: [4660, 5530] } },
      { nombre: 'Torta chocolatosa · 18 cm', ancho: 180, especial: 'chocolate', precio: 3970 }
    ],
    cuadrada: [
      { nombre: '25×30 cm', precio: 9620, ancho: 200 },
      { nombre: 'Fiesta · 50×30 cm', precio: 18950, ancho: 264 }
    ]
  },
  // Pedidos personalizados. desde: pon el precio mínimo cuando la clienta lo confirme (null = "A convenir").
  personalizado: {
    desde: null,
    ocasiones: ['Cumpleaños', 'Boda', 'Baby shower', 'Otra'],
    tipos: ['Personaje o dibujo', 'Temática', 'Tengo una foto'],
    medidas: ['Redondo · 12 cm', 'Redondo · 18 cm', 'Redondo · 22 cm', 'Cuadrado · 25×30', 'Cuadrado · 50×30', 'No sé, aconséjenme']
  },
  docena: 1200,
  maxDocenas: 10,
  // base: con qué precio se estima cada relleno
  rellenos: [
    { nombre: 'Crema pastelera', color: '#f8df8b', base: 'pastelera' },
    { nombre: 'Toffee', color: '#c9813a', base: 'toffee' },
    { nombre: 'Toffee y galleta', color: '#8d5a34', base: 'toffee' },
    { nombre: 'Otro (lo consulto)', color: '#e9b9d3', base: 'pastelera' }
  ],
  chocolate: { nombre: 'Chocolate', color: '#6b3a22' },
  colores: [
    { nombre: 'Blanco', color: '#fffaf6' },
    { nombre: 'Rosa', color: '#ffa9d9' },
    { nombre: 'Celeste', color: '#9fd8ec' },
    { nombre: 'Rojo', color: '#c4213f', intenso: true },
    { nombre: 'Fucsia', color: '#e8368f' },
    { nombre: 'Lila', color: '#c9a7ee' },
    { nombre: 'Azul', color: '#3f7fd6' },
    { nombre: 'Menta', color: '#a8e6c1' },
    { nombre: 'Amarillo', color: '#ffe27a' },
    { nombre: 'Naranja', color: '#ff9a3d' },
    { nombre: 'Melocotón', color: '#ffc4a3' },
    { nombre: 'Chocolate', color: '#7a4a2e' },
    { nombre: 'Negro', color: '#2b2026', intenso: true },
    { nombre: 'Azul marino', color: '#1f3566', intenso: true }
  ],
  bordes: [
    { id: 'rosetas', nombre: 'Rosetas' },
    { id: 'picos', nombre: 'Picos' },
    { id: 'flores', nombre: 'Flores' },
    { id: 'liso', nombre: 'Liso' }
  ],
  toques: {
    pastel: [
      { id: 'perlas', nombre: 'Perlas pequeñas' },
      { id: 'grandes', nombre: 'Perlas grandes' },
      { id: 'lazos', nombre: 'Lazos' },
      { id: 'topper', nombre: 'Topper' },
      { id: 'mariposas', nombre: 'Mariposas' },
      { id: 'flores', nombre: 'Flores extra' },
      { id: 'chispas', nombre: 'Chispas' }
    ],
    cupcake: [
      { id: 'perlas', nombre: 'Perlas' },
      { id: 'chispas', nombre: 'Chispas' },
      { id: 'flores', nombre: 'Flor' }
    ]
  }
};
