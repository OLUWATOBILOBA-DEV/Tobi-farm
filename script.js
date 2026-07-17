const contactForm = document.querySelector('.contact-form');
if (contactForm) {
    const submitForm = function (e) {
        e.preventDefault();

        const name = this.elements.name.value.trim();
        const email = this.elements.email.value.trim();
        const phone = this.elements.phone.value.trim();
        const message = this.elements.message.value.trim();

        const whatsappNumber = '+2347035840211';
        const messageBody = `New contact form message from Tobi's Farm:
        Email: ${email}
        Name: ${name}
        Message: ${message}
        Phone: ${phone}`;
        const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(messageBody)}`;

        window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
        this.reset();
    };

    contactForm.addEventListener('submit', submitForm);

    contactForm.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' && e.target.tagName !== 'TEXTAREA') {
            e.preventDefault();
            submitForm.call(this, e);
        }
    });
}

const observerOptions = {
    rootMargin: "0px 0px -100px 0px",
    threshold: 0.1
};
const observer = new IntersectionObserver( function(entries,) {
    entries.forEach((entry ) => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = "1";
            entry.target.style.transform = "translateY(0)";
        }
    })
}, observerOptions)
document.querySelectorAll(".product-card, .recipe-card",).forEach(card => {
    // card.style.opacity = "0";
    card.style.transform = "translateY(30px)";
    card.style.transition = "all 0.6s ease-out";
    observer.observe(card);
});

// Mobile nav toggle
const nav = document.querySelector('nav');
const navToggle = document.querySelector('.nav-toggle');
if (nav && navToggle) {
    navToggle.addEventListener('click', () => {
        const expanded = navToggle.getAttribute('aria-expanded') === 'true';
        navToggle.setAttribute('aria-expanded', String(!expanded));
        nav.classList.toggle('open');
    });
    document.querySelectorAll('nav ul li a').forEach(link => {
        link.addEventListener('click', () => {
            nav.classList.remove('open');
            navToggle.setAttribute('aria-expanded', 'false');
        });
    });
}

