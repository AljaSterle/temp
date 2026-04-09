document.addEventListener('DOMContentLoaded', () => {
    const themeToggle = document.getElementById('theme-toggle');
    
    // Nastavitev teme
    const savedTheme = localStorage.getItem('theme') || 'light';
    document.documentElement.setAttribute('data-theme', savedTheme);
    if(themeToggle) themeToggle.textContent = savedTheme === 'dark' ? '☀️' : '🌙';

    if(themeToggle) {
        themeToggle.addEventListener('click', () => {
            const current = document.documentElement.getAttribute('data-theme');
            const next = current === 'light' ? 'dark' : 'light';
            document.documentElement.setAttribute('data-theme', next);
            localStorage.setItem('theme', next);
            themeToggle.textContent = next === 'dark' ? '☀️' : '🌙';
        });
    }

    // Validacija kontaktnega obrazca
    const contactForm = document.getElementById('contact-form');
    if(contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const msg = document.getElementById('message').value;
            if(msg.length < 10) {
                alert("Sporočilo je prekratko!");
            } else {
                alert("Vprašanje poslano ekipi meteorologov!");
                contactForm.reset();
            }
        });
    }
});