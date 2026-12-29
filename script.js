const botonMenu = document.querySelector('.botonMenu');
const barraNavegacion = document.querySelector('.barraNavegacion');
const enlaces = document.querySelectorAll('.enlaceNavegacion');

function cerrarMenu() {
    barraNavegacion.classList.remove('abierta');
    botonMenu.setAttribute('aria-expanded', 'false');
    botonMenu.setAttribute('aria-label', 'Abrir menú');
    botonMenu.querySelector('i').className = 'fa-solid fa-bars';
}

botonMenu.addEventListener('click', () => {
    if (barraNavegacion.classList.contains('abierta')) {
        cerrarMenu();
    } else {
        barraNavegacion.classList.add('abierta');
        botonMenu.setAttribute('aria-expanded', 'true');
        botonMenu.setAttribute('aria-label', 'Cerrar menú');
        botonMenu.querySelector('i').className = 'fa-solid fa-xmark';
    }
});

enlaces.forEach(enlace => enlace.addEventListener('click', cerrarMenu));

document.addEventListener('keydown', evento => {
    if (evento.key === 'Escape') cerrarMenu();
});

function actualizarNavegacion() {
    let seccionActiva = 'inicio';

    enlaces.forEach(enlace => {
        const seccion = document.querySelector(enlace.getAttribute('href'));

        if (seccion && seccion.getBoundingClientRect().top <= 140) {
            seccionActiva = seccion.id;
        }
    });

    enlaces.forEach(enlace => {
        const activo = enlace.getAttribute('href') === '#' + seccionActiva;

        enlace.classList.toggle('activo', activo);

        if (activo) enlace.setAttribute('aria-current', 'location');
        else enlace.removeAttribute('aria-current');
    });
}

window.addEventListener('scroll', actualizarNavegacion, { passive: true });

actualizarNavegacion();

if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const observador = new IntersectionObserver(entradas => {
        entradas.forEach(entrada => {
            if (entrada.isIntersecting) {
                entrada.target.classList.add('visible');
                observador.unobserve(entrada.target);
            }
        });
    }, { threshold: 0.08 });

    document.querySelectorAll('.seccionGenerica > .contenedor').forEach(contenedor => {
        contenedor.classList.add('aparicion');
        observador.observe(contenedor);
    });
}