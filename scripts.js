/* SEZIONE CAPITALE UMANO - CAROSELLO IMMAGINI (Slide-show asincrono)
   Gestione dello scorrimento manuale e automatico delle diapositive */

let currentSlide = 0;  // Slide visualizzata all'avvio
const slides = document.querySelectorAll('.carousel-slide'); // Recupero tutte le immagini del carosello

/**
 * Mostra una slide specifica.
 * Se si supera l'ultima slide si riparte dalla prima,
 * mentre andando indietro dalla prima si passa all'ultima.
 */
function showSlide(index) {
    slides[currentSlide].classList.remove('active');  // Nasconde la slide attualmente visibile
    currentSlide = (index + slides.length) % slides.length; // Gestione ciclica dell'indice
    slides[currentSlide].classList.add('active'); // Mostra la nuova slide
}

/**
 * Sposta il carosello avanti o indietro.
 * direction:
 *  1  = slide successiva
 * -1  = slide precedente
 */
function changeSlide(direction) {
    showSlide(currentSlide + direction);
}

// Scorrimento automatico ogni 6 secondi
setInterval(() => {
    changeSlide(1);
}, 6000);


/* === SEZIONE INNOVAZIONE E GOVERNANCE-CAROSELLO FOTO === */
let currentSlideInnovazione = 0; // Indice della slide attiva del secondo carosello
const slidesInnovazione = document.querySelectorAll('.carousel-slide-innovazione'); // Rimuove lo stato attivo dalla slide corrente


function showSlideInnovazione(index) {
    slidesInnovazione[currentSlideInnovazione].classList.remove('active');// Rimuove lo stato attivo dalla slide corrente
    currentSlideInnovazione = (index + slidesInnovazione.length) % slidesInnovazione.length;// Aggiorna l'indice mantenendo la navigazione circolare
    slidesInnovazione[currentSlideInnovazione].classList.add('active');// Attiva la nuova slide
}

/**
 * Gestisce la navigazione manuale del secondo carosello.
 */
function changeSlideInnovazione(direction) {
    showSlideInnovazione(currentSlideInnovazione + direction);
}

// Scorrimento automatico ogni 6 secondi
setInterval(() => {
    changeSlideInnovazione(-1);
}, 6000);


/* === INTERRUTTORE MENU MOBILE (APRI/CHIUDI) === */

/**
 * Apre o chiude il menu di navigazione sui dispositivi mobili.
 */
function toggleMenu() {
    const navLinks = document.getElementById('navLinks');
    navLinks.classList.toggle('active');
}
/**
 * Chiude automaticamente il menu dopo il click su un link.
 * In questo modo la sezione selezionata rimane subito visibile.
 */

document.querySelectorAll('.nav-links a, nav ul a').forEach(link => {
    link.addEventListener('click', () => {
        const navLinks = document.getElementById('navLinks');

        navLinks.classList.remove('active');// Ripristina lo stato chiuso del menu
    });
});
