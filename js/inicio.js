// Oculta el botón fijo mientras los botones de la portada están a la vista.
const fija = document.querySelector('.fija');
new IntersectionObserver(([e]) => fija.classList.toggle('oculta', e.isIntersecting))
  .observe(document.querySelector('.hero .acciones'));
