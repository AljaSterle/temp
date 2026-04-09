// --- 1. VALIDACIJA OBRAZCA (Obvezno) ---
const contactForm = document.getElementById('contact-form');
if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        let isValid = true;
        
        const name = document.getElementById('name');
        const email = document.getElementById('email');
        const message = document.getElementById('message');

        if (name.value.length < 3) {
            alert("Ime mora biti daljše od 2 znakov.");
            isValid = false;
        }

        if (!email.value.includes('@')) {
            alert("Vnesite veljaven e-poštni naslov.");
            isValid = false;
        }

        if (isValid) {
            document.getElementById('form-success').style.display = 'block';
            contactForm.reset();
        }
    });
}

// --- 2. PRIKAŽI/SKRIJ VSEBINO (Dodatno) ---
function toggleDetails(button) {
    const details = button.nextElementSibling;
    if (details.style.display === "none") {
        details.style.display = "block";
        button.textContent = "Skrij recept";
    } else {
        details.style.display = "none";
        button.textContent = "Prikaži recept";
    }
}

// --- 3. ISKALNIK PO STATIČNIH RECEPTICH (Obvezno - Filtriranje) ---
function filterStaticRecipes() {
    const input = document.getElementById('static-search').value.toLowerCase();
    const cards = document.getElementsByClassName('static-item');

    for (let card of cards) {
        let title = card.querySelector('h3').textContent.toLowerCase();
        if (title.includes(input)) {
            card.style.display = "";
        } else {
            card.style.display = "none";
        }
    }
}

// --- 4. PREPROSTA GALERIJA / LIGHTBOX (Dodatno) ---
const images = document.querySelectorAll('.gallery-img');
const lightbox = document.getElementById('lightbox');
const expandedImg = document.getElementById('img-expanded');

images.forEach(img => {
    img.addEventListener('click', () => {
        if(lightbox) {
            lightbox.style.display = 'flex';
            expandedImg.src = img.src;
        }
    });
});

document.addEventListener('DOMContentLoaded', () => {
    const themeToggle = document.getElementById('theme-toggle');
    const htmlElement = document.documentElement;

    // 1. Preveri, če je tema že shranjena v localStorage
    const savedTheme = localStorage.getItem('theme') || 'light';
    htmlElement.setAttribute('data-theme', savedTheme);
    updateIcon(savedTheme);

    // 2. Dogodek na klik
    if (themeToggle) {
        themeToggle.addEventListener('click', () => {
            const currentTheme = htmlElement.getAttribute('data-theme');
            const newTheme = currentTheme === 'light' ? 'dark' : 'light';
            
            htmlElement.setAttribute('data-theme', newTheme);
            localStorage.setItem('theme', newTheme);
            updateIcon(newTheme);
        });
    }

    function updateIcon(theme) {
        if (themeToggle) {
            themeToggle.textContent = theme === 'dark' ? '☀️' : '🌙';
        }
    }
});