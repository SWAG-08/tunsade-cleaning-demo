
// Smooth navigation
document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', function(event) {
        const target = document.querySelector(
            this.getAttribute('href')
        );

        if (target) {
            event.preventDefault();
            target.scrollIntoView({
                behavior: 'smooth'
            });
        }
    });
});


// Reveal animations
const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, {
    threshold: 0.15
});

document.querySelectorAll(
    '.service-card, .about, .contact'
).forEach(section => {
    section.classList.add('reveal');
    observer.observe(section);
});


// Quotation form
const quoteForm = document.getElementById('quoteForm');

// Replace this with YOUR WhatsApp number for demo testing.
// Use country code 234, without + or leading zero.
const businessWhatsApp = '2348133640339';

// Floating WhatsApp button

const floatingWhatsApp = document.getElementById(
    'floatingWhatsApp'
);

if (floatingWhatsApp) {
    floatingWhatsApp.addEventListener('click', function(event) {
        event.preventDefault();

        if (!/^234\d{10}$/.test(businessWhatsApp)) {
            alert('Please configure the WhatsApp number first.');
            return;
        }

        const message = encodeURIComponent(
            'Hello! I would like to enquire about your cleaning services.'
        );

        window.open(
            `https://wa.me/${businessWhatsApp}?text=${message}`,
            '_blank'
        );
    });
}


quoteForm.addEventListener('submit', function(event) {
    event.preventDefault();

    if (!/^234\d{10}$/.test(businessWhatsApp)) {
        alert('Please configure the demo WhatsApp number first.');
        return;
    }

    const name = document.getElementById('customerName').value;
    const phone = document.getElementById('customerPhone').value;
    const location = document.getElementById('customerLocation').value;
    const service = document.getElementById('cleaningService').value;
    const date = document.getElementById('preferredDate').value;
    const details = document.getElementById('customerMessage').value;

    const message = `
CLEANING QUOTE REQUEST

Name: ${name}
Phone: ${phone}
Location: ${location}
Service: ${service}
Preferred Date: ${date}

Additional Details:
${details}
    `;

    const whatsappURL =
        `https://wa.me/${businessWhatsApp}?text=${encodeURIComponent(message)}`;

    window.open(whatsappURL, '_blank');
});

console.log('Tunsade website loaded successfully!');

// ===== MOBILE NAVIGATION MENU =====

const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");

if (menuToggle && mainNav) {
    menuToggle.addEventListener("click", () => {
        const isOpen = mainNav.classList.toggle("active");

        menuToggle.textContent = isOpen ? "✕" : "☰";
        menuToggle.setAttribute("aria-expanded", isOpen);
        menuToggle.setAttribute(
            "aria-label",
            isOpen ? "Close navigation menu" : "Open navigation menu"
        );
    });

    mainNav.querySelectorAll("a").forEach(link => {
        link.addEventListener("click", () => {
            mainNav.classList.remove("active");
            menuToggle.textContent = "☰";
            menuToggle.setAttribute("aria-expanded", "false");
            menuToggle.setAttribute(
                "aria-label",
                "Open navigation menu"
            );
        });
    });
}

// Stop customers picking a date in the past
const dateInput = document.getElementById('preferredDate');
const now = new Date();
now.setMinutes(now.getMinutes() - now.getTimezoneOffset());
dateInput.min = now.toISOString().split('T')[0];
