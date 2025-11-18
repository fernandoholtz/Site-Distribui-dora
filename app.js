// WhatsApp Flutuante
document.querySelectorAll('.flutuar-whatsapp').forEach(btn => {
    btn.addEventListener('click', () => {
        window.open('https://wa.me/5511999999999', '_blank');
    });
});

// Smooth Scroll para âncoras
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Carregamento de Fontes (mantido, mas geralmente o link no HTML é suficiente)
// (function() {
//     const link = document.createElement('link');
//     link.href = 'https://fonts.googleapis.com/css2?family=Oswald:wght@400;700&family=Montserrat:wght@400;600&display=swap';
//     link.rel = 'stylesheet';
//     document.head.appendChild(link);
// })();