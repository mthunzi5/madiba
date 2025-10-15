document.addEventListener('DOMContentLoaded', function() {
    // FAQ toggle (if needed for expansion)
    document.querySelectorAll('.faq-item h4').forEach(function(h4) {
        h4.addEventListener('click', function() {
            const p = h4.nextElementSibling;
            if (p.style.display === 'block') {
                p.style.display = 'none';
            } else {
                p.style.display = 'block';
            }
        });
    });

    // Contact form submission (demo only)
    const form = document.querySelector('.contact-form');
    if (form) {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            alert('Thank you for contacting Madiba House! We will get back to you soon.');
            form.reset();
        });
    }
});
