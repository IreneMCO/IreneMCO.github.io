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
    redonda: [
      { nombre: 'Mini · 12 cm', precio: 1340, ancho: 140 },
      { nombre: 'Mediano · 18 cm', precio: 2880, ancho: 180 },
      { nombre: 'Grande · 22 cm', precio: 4160, ancho: 216 }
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
  rellenos: [
    { nombre: 'Crema pastelera', color: '#f8df8b' },
    { nombre: 'Toffee', color: '#c9813a' },
    { nombre: 'Toffee y galleta', color: '#8d5a34' },
    { nombre: 'Otro (lo consulto)', color: '#e9b9d3' }
  ],
  colores: [
    { nombre: 'Blanco', color: '#fffaf6' },
    { nombre: 'Rosa', color: '#ffa9d9' },
    { nombre: 'Celeste', color: '#9fd8ec' },
    { nombre: 'Rojo', color: '#c4213f' },
    { nombre: 'Fucsia', color: '#e8368f' },
    { nombre: 'Lila', color: '#c9a7ee' },
    { nombre: 'Azul', color: '#3f7fd6' },
    { nombre: 'Menta', color: '#a8e6c1' },
    { nombre: 'Amarillo', color: '#ffe27a' },
    { nombre: 'Naranja', color: '#ff9a3d' },
    { nombre: 'Melocotón', color: '#ffc4a3' },
    { nombre: 'Chocolate', color: '#7a4a2e' }
  ],
  bordes: [
    { id: 'rosetas', nombre: 'Rosetas' },
    { id: 'picos', nombre: 'Picos' },
    { id: 'flores', nombre: 'Flores' },
    { id: 'liso', nombre: 'Liso' }
  ],
  toques: {
    pastel: [
      { id: 'perlas', nombre: 'Perlas' },
      { id: 'chispas', nombre: 'Chispas' },
      { id: 'lazos', nombre: 'Lazos' }
    ],
    cupcake: [
      { id: 'perlas', nombre: 'Perlas' },
      { id: 'chispas', nombre: 'Chispas' },
      { id: 'flores', nombre: 'Flor' }
    ]
  }
};
