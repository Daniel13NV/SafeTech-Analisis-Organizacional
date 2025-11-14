document.addEventListener('DOMContentLoaded', () => {
    // Lógica para el desplazamiento suave a las secciones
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

    // Lógica para el carrusel de imágenes en la sección Hero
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
});