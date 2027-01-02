// Datos del negocio usados por el minijuego. Los precios también aparecen en index.html.
window.PM = {
  whatsapp: '5359237127',
  sms: '+5359237127',
  messenger: '1275128155693353', // ID de la página de Facebook para m.me
  categorias: [
    { id: 'pastel', nombre: 'Pasteles', detalle: 'Vainilla o chocolate' },
    { id: 'cupcake', nombre: 'Cupcakes', detalle: 'Por docena' },
    { id: 'personalizado', nombre: 'Diseño personalizado', detalle: 'Dibujos y temáticas' }
  ],
  sabores: [
    { id: 'vainilla', nombre: 'Vainilla', detalle: 'Con merengue del color que quieras' },
    { id: 'chocolate', nombre: 'Chocolate', detalle: 'Panetela, relleno y merengue' }
  ],
  // Precios base: [1 capa, 2 capas]. porciones: solo las que confirmó la clienta.
  tamanos: [
    { nombre: '12 cm', ancho: 140, porciones: '6', toffee: [1990, 2300], pastelera: [2000, 2330], chocolate: [2050, 2320] },
    { nombre: '18 cm', ancho: 180, toffee: [3640, 4270], pastelera: [3680, 4350], chocolate: [3700, 4300] },
    { nombre: '22 cm', ancho: 216, toffee: [5110, 6070], pastelera: [5150, 6150], chocolate: [5200, 6100] },
    { nombre: '24×30 cm (media bandeja)', ancho: 232, rectangular: true, toffee: [9000, 10800], pastelera: [9160, 11000], chocolate: [9130, 10800] }
  ],
  // Pedidos personalizados. desde: pon el precio mínimo cuando la clienta lo confirme (null = "A convenir").
  personalizado: {
    desde: null,
    ocasiones: ['Cumpleaños', 'Boda', 'Baby shower', 'Otra'],
    tipos: ['Personaje o dibujo', 'Temática', 'Tengo una foto', 'Otro tamaño o forma'],
    medidas: ['Redondo · 12 cm', 'Redondo · 18 cm', 'Redondo · 22 cm', '24×30 cm', '2 pisos', 'Ovalado', 'Otro (lo explico)', 'No sé, aconséjenme']
  },
  docena: 1200,
  maxDocenas: 10,
  rellenos: [
    { id: 'toffee', nombre: 'Toffee', color: '#c9813a' },
    { id: 'pastelera', nombre: 'Crema pastelera', color: '#f8df8b' }
  ],
  chocolate: { id: 'chocolate', nombre: 'Chocolate', color: '#6b3a22' },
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
      { id: 'perlas', nombre: 'Perlas pequeñas', incluido: true },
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
