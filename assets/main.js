// Menú móvil
const btn = document.querySelector('.menu-btn');
const nav = document.querySelector('.nav');
if (btn && nav) {
  btn.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    btn.setAttribute('aria-expanded', String(open));
  });
}

// Marca la página actual en el menú
const here = location.pathname.split('/').pop() || 'index.html';
document.querySelectorAll('.nav a').forEach(a => {
  if (a.getAttribute('href') === here) a.setAttribute('aria-current', 'page');
});

// Filtro de la tabla de los 16 problemas
const filters = document.querySelector('[data-filter-for]');
if (filters) {
  const rows = document.querySelectorAll(`#${filters.dataset.filterFor} tbody tr`);
  filters.addEventListener('click', e => {
    const b = e.target.closest('button');
    if (!b) return;
    filters.querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', String(x === b)));
    const f = b.dataset.f;
    rows.forEach(r => { r.hidden = f !== 'all' && r.dataset.group !== f; });
  });
}
