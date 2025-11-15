document.addEventListener('DOMContentLoaded', () => {
    // ------------------------------------------------------------------
    // Lógica 1: Desplazamiento suave a las secciones (Scroll)
    // ------------------------------------------------------------------
    const links = document.querySelectorAll('.nav-link, .scroll-btn');

    links.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = e.target.getAttribute('href').substring(1);
            const targetElement = document.getElementById(targetId);

            if (targetElement) {
                targetElement.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });

    // ------------------------------------------------------------------
    // Lógica 2: Carrusel de imágenes en la sección Hero
    // ------------------------------------------------------------------
    const carouselImages = document.querySelectorAll('.carousel-image');
    let currentIndex = 0;

    function showNextImage() {
        // Oculta la imagen actual
        carouselImages[currentIndex].classList.remove('active');
        
        // Calcula el siguiente índice
        currentIndex = (currentIndex + 1) % carouselImages.length;
        
        // Muestra la siguiente imagen
        carouselImages[currentIndex].classList.add('active');
    }

    // Asegura que la primera imagen esté activa al cargar
    if (carouselImages.length > 0) {
        carouselImages[0].classList.add('active');
    }

    // Cambia la imagen cada 5 segundos (5000 milisegundos)
    setInterval(showNextImage, 5000); 

    // ------------------------------------------------------------------
    // Lógica 3: Acordeón para FAQs
    // ------------------------------------------------------------------
    const accordionHeaders = document.querySelectorAll('.accordion-header');

    accordionHeaders.forEach(header => {
        header.addEventListener('click', () => {
            const item = header.closest('.accordion-item');
            const content = item.querySelector('.accordion-content');
            const icon = item.querySelector('.accordion-icon');
            
            // Cierra todos los demás paneles
            document.querySelectorAll('.accordion-item').forEach(otherItem => {
                if (otherItem !== item) {
                    otherItem.classList.remove('active');
                    otherItem.querySelector('.accordion-content').style.display = 'none';
                    otherItem.querySelector('.accordion-icon').style.transform = 'rotate(0deg)';
                }
            });

            // Alternar el panel clicado
            const isItemActive = item.classList.contains('active');
            
            if (isItemActive) {
                // Si ya está activo, ciérralo
                item.classList.remove('active');
                content.style.display = 'none';
                icon.style.transform = 'rotate(0deg)';
            } else {
                // Si no está activo, ábrelo
                item.classList.add('active');
                content.style.display = 'block';
                icon.style.transform = 'rotate(45deg)'; 
            }
        });
    });
});