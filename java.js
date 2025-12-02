// Toggle para el menú de navegación
const navToggle = document.querySelector('.nav-toggle');
const navList = document.getElementById('primary-navigation');

if (navToggle && navList) {
    navToggle.addEventListener('click', () => {
        const expanded = navToggle.getAttribute('aria-expanded') === 'true';
        navToggle.setAttribute('aria-expanded', String(!expanded));
        navList.classList.toggle('active');
    });

    // Cerrar el menú en mobile cuando se pulsa un enlace
    navList.querySelectorAll('a').forEach(a => {
        a.addEventListener('click', () => {
            navList.classList.remove('active');
            navToggle.setAttribute('aria-expanded', 'false');
        });
    });
}

// Efecto scanlines que se mueven al hacer scroll (muy retro)
window.addEventListener('scroll', () => {
    document.body.style.backgroundPositionY = `${window.scrollY % 16}px`;
});

// Smooth scroll con compensación por header fijo
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        const href = this.getAttribute('href');
        if (!href || href === '#') return;
        const id = href.slice(1);
        const target = document.getElementById(id);
        if (target) {
            e.preventDefault();
            const header = document.querySelector('.site-header');
            const headerHeight = header ? header.offsetHeight : 0;
            const y = target.getBoundingClientRect().top + window.scrollY - headerHeight - 12; // pequeño margen
            window.scrollTo({ top: y, behavior: 'smooth' });

            // foco accesible sin forzar scroll adicional
            target.setAttribute('tabindex', '-1');
            target.focus({ preventScroll: true });
        }
    });
});