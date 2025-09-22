
document.addEventListener('DOMContentLoaded', function() {
    const cartas = document.querySelectorAll('.carta');
    let indiceActivo = 0;

    const botonVideo = document.getElementById('boton-video');
    const contenedorVideo = document.getElementById('contenedor-video');
    const tiktokEmbed = document.getElementById('tiktok-embed'); // contenedor del video
    const btnSiguiente = document.getElementById('siguiente');

    // Función para mostrar la carta correspondiente
    function mostrarCarta(indice) {
        cartas.forEach((carta, index) => {
            carta.classList.toggle('activo', index === indice);
        });

        // Mostrar el botón Video solo en la última carta
        if (indice === cartas.length - 1) {
            botonVideo.style.display = 'inline-block';
            btnSiguiente.style.display = 'inline-block';
        } else {
            botonVideo.style.display = 'none';
            contenedorVideo.style.display = 'none';
            btnSiguiente.style.display = 'inline-block';
        }
    }

    // Evento para abrir el video
    botonVideo.addEventListener('click', function() {
        // Limpiar contenido previo
        tiktokEmbed.innerHTML = '';

        // Crear embed de TikTok
        const blockquote = document.createElement('blockquote');
        blockquote.className = 'tiktok-embed';
        blockquote.setAttribute('cite', 'https://www.tiktok.com/@remixtrap70/video/7464144029756837126');
        blockquote.setAttribute('data-video-id', '7464144029756837126');
        blockquote.style.maxWidth = '305px';
        blockquote.style.minWidth = '325px';

        const section = document.createElement('section');
        blockquote.appendChild(section);

        tiktokEmbed.appendChild(blockquote);

        const script = document.createElement('script');
        script.setAttribute('async', '');
        script.src = "https://www.tiktok.com/embed.js";
        tiktokEmbed.appendChild(script);

        // Mostrar contenedor
        contenedorVideo.style.display = 'block';
        contenedorVideo.scrollIntoView({ behavior: "smooth" });
    });

    // Botón siguiente
    btnSiguiente.addEventListener('click', function() {
        if (indiceActivo < cartas.length - 1) {
            indiceActivo++;
        } else {
            // Ocultar todo al avanzar después de la última carta
            indiceActivo = cartas.length;
            contenedorVideo.style.display = 'none';
            botonVideo.style.display = 'none';
            btnSiguiente.style.display = 'none';
        }
        mostrarCarta(indiceActivo);
    });

    // Botón anterior
    document.getElementById('anterior').addEventListener('click', function() {
        if (indiceActivo > 0) {
            indiceActivo--;
            mostrarCarta(indiceActivo);
        }
    });

    // Crear estrellas en el fondo
    function crearEstrellas() {
        const numEstrellas = 20;
        for(let i = 0; i < numEstrellas; i++) {
            const estrella = document.createElement('div');
            estrella.classList.add('estrella');
            estrella.style.left = Math.random() * 100 + 'vw';
            estrella.style.animationDuration = 1 + Math.random() * 2 + 's';
            estrella.style.animationDelay = Math.random() * 5 + 's';
            document.body.appendChild(estrella);
        }
    }

    crearEstrellas();

    // Inicializar la primera carta
    mostrarCarta(indiceActivo);
});
