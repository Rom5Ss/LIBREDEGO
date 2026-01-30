// Cambio de color del Navbar al hacer scroll
window.addEventListener('scroll', function() {
    const nav = document.getElementById('navbar');
    if (window.scrollY > 50) {
        nav.style.background = '#000000';
        nav.style.padding = '10px 50px';
    } else {
        nav.style.background = 'rgba(0, 0, 0, 0.9)';
        nav.style.padding = '20px 50px';
    }
});

// Validación simple del formulario
document.getElementById('contact-form').addEventListener('submit', function(e) {
    e.preventDefault();
    alert('Gracias Byron, el equipo de LIBREDEGO procesará la solicitud en breve.');
    this.reset();
});
const visor = document.getElementById('visorGlobal');
const imgFull = document.getElementById('imagenFull');
const btnCerrar = document.querySelector('.cerrar-visor');

function abrirImagen(url) {
    imgFull.src = url;
    visor.style.display = 'flex';
    document.body.style.overflow = 'hidden'; // Bloquea el scroll de la web
}

// Cerrar al hacer click en la X o fuera de la foto
visor.onclick = function(e) {
    if (e.target !== imgFull) {
        visor.style.display = 'none';
        document.body.style.overflow = 'auto'; // Devuelve el scroll
    }
}