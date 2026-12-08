addEventListener('DOMContentLoaded', () => {
    const navToggle = document.querySelector('.menu-toggle');
    const navLinks = document.querySelector('nav');
    navToggle.addEventListener('click', () => {
        navLinks.classList.toggle('aberto');
        navToggle.setAttribute('aria-expanded', navLinks.classList.contains('aberto'));
    });
});
