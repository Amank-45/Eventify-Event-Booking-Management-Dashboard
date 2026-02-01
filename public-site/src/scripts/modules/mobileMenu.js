/**
 * Mobile Menu Toggle Module
 * Handles opening and closing of the mobile navigation.
 */
export function initMobileMenu() {
    const toggleBtn = document.querySelector('.nav__toggle');
    const nav = document.querySelector('.nav');

    if (!toggleBtn || !nav) return;

    toggleBtn.addEventListener('click', () => {
        const isExpanded = toggleBtn.getAttribute('aria-expanded') === 'true';

        // Toggle State
        toggleBtn.setAttribute('aria-expanded', !isExpanded);

        // Toggle Visibility
        if (!isExpanded) {
            nav.classList.add('nav--open');
            toggleBtn.textContent = 'Close';
            document.body.style.overflow = 'hidden'; // Prevent background scrolling
        } else {
            nav.classList.remove('nav--open');
            toggleBtn.textContent = 'Menu';
            document.body.style.overflow = '';
        }
    });

    // Close menu when clicking a link
    nav.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            nav.classList.remove('nav--open');
            toggleBtn.setAttribute('aria-expanded', 'false');
            toggleBtn.textContent = 'Menu';
            document.body.style.overflow = '';
        });
    });
}
