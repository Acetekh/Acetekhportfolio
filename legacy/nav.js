// Collapses the white top nav into a MacBook-style notch once the page is scrolled.
// Two thresholds (enter lower, exit higher up) stop it flickering around one point.
(() => {
    const nav = document.querySelector('[data-nav]');
    if (!nav) return;

    const ENTER = 64;
    const EXIT = 24;
    let notched = false;
    let ticking = false;

    function update() {
        const y = window.scrollY;
        const next = notched ? y > EXIT : y > ENTER;
        if (next !== notched) {
            notched = next;
            nav.classList.toggle('is-notch', notched);
        }
        ticking = false;
    }

    window.addEventListener('scroll', () => {
        if (!ticking) {
            ticking = true;
            requestAnimationFrame(update);
        }
    }, { passive: true });

    update();
})();
