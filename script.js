/* =============================================
   1. REFERENCIAS AL DOM
============================================= */
const yesBtn             = document.getElementById('yesBtn');
const noBtn              = document.getElementById('noBtn');
const questionSection    = document.getElementById('questionSection');
const celebrationSection = document.getElementById('celebrationSection');
const mainGif            = document.getElementById('mainGif');
const heartsOverlay      = document.getElementById('heartsOverlay');


/* =============================================
   2. GIFS
============================================= */
const pleadingGifs = [
    'https://media4.giphy.com/media/v1.Y2lkPTc5MGI3NjExMnhibWFvN2E1eHRtYmQ3Z2xhZzdlY29jbnlqbThnemdpdW1mdjBmcCZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/MfhUoRSp05AxeSIoSW/giphy.gif',   // cachorro blanco
];

let gifIndex = 0;


/* =============================================
   3. POSICIÓN INICIAL DEL BOTÓN NO
============================================= */
function initNoButton() {
    // Lo coloca a la derecha del botón Yes al cargar
    noBtn.style.left = (window.innerWidth / 2 + 60) + 'px';
    noBtn.style.top  = (window.innerHeight / 2) + 'px';
}

window.addEventListener('load', initNoButton);


/* =============================================
   4. BOTÓN NO - ESCAPA AL PASAR EL MOUSE
============================================= */
function moveNoButton() {
    const btnW = noBtn.offsetWidth  + 20;
    const btnH = noBtn.offsetHeight + 20;

    // Posición aleatoria dentro de toda la pantalla
    const maxX = window.innerWidth  - btnW;
    const maxY = window.innerHeight - btnH;

    const randomX = Math.floor(Math.random() * maxX);
    const randomY = Math.floor(Math.random() * maxY);

    noBtn.style.left = randomX + 'px';
    noBtn.style.top  = randomY + 'px';

    // Cambia el GIF al siguiente de la lista
    gifIndex = (gifIndex + 1) % pleadingGifs.length;
    mainGif.src = pleadingGifs[gifIndex];
}

// Mouse (desktop)
noBtn.addEventListener('mouseenter', moveNoButton);

// Touch (móvil)
noBtn.addEventListener('touchstart', (e) => {
    e.preventDefault();
    moveNoButton();
});


/* =============================================
   5. BOTÓN YES - MOSTRAR CELEBRACIÓN
============================================= */
yesBtn.addEventListener('click', () => {
    questionSection.style.display = 'none';
    celebrationSection.classList.add('visible');
    spawnHearts();
});


/* =============================================
   6. CORAZONES CAYENDO
============================================= */
const heartEmojis = ['❤️', '💕', '💖', '💗', '💝', '💘', '🌹'];

function spawnHearts() {
    for (let i = 0; i < 40; i++) {
        setTimeout(() => {

            const heart = document.createElement('div');
            heart.className   = 'heart';
            heart.textContent = heartEmojis[Math.floor(Math.random() * heartEmojis.length)];

            const size     = Math.random() * 28 + 18;  // tamaño entre 18px y 46px
            const duration = Math.random() * 2  + 2;   // duración entre 2s y 4s
            const startX   = Math.random() * 100;      // posición horizontal aleatoria

            heart.style.left             = startX + '%';
            heart.style.fontSize         = size + 'px';
            heart.style.animationDuration = duration + 's';

            heartsOverlay.appendChild(heart);

            // Se elimina del DOM cuando termina la animación
            setTimeout(() => heart.remove(), duration * 1000);

        }, i * 80);
    }
}
