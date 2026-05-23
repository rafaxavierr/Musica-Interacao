// --- 1. DATA E HORA (setInterval & Date) ---
function initClock() {
    setInterval(() => {
        const agora = new Date(); // Requisito: Date()
        const dateOptions = { day: '2-digit', month: 'long', year: 'numeric' };
        const timeOptions = { hour: '2-digit', minute: '2-digit', second: '2-digit' };
        document.getElementById('current-date').innerText = agora.toLocaleDateString('pt-BR', dateOptions);
        document.getElementById('current-time').innerText = agora.toLocaleTimeString('pt-BR', timeOptions);
    }, 1000); // Requisito: setInterval()
}

// --- 2. LÓGICA DO CARROSSEL ---
const track = document.querySelector('.carousel-track-container');
const prevBtn = document.getElementById('prev-btn');
const nextBtn = document.getElementById('next-btn');

// addEventListener() para navegação do carrossel
nextBtn.addEventListener('click', () => {
    const cardWidth = document.querySelector('.music-card').offsetWidth + 32; // card + gap
    track.scrollLeft += cardWidth * 2; // Rola dois cards por vez
});

prevBtn.addEventListener('click', () => {
    const cardWidth = document.querySelector('.music-card').offsetWidth + 32;
    track.scrollLeft -= cardWidth * 2;
});

// --- 3. BUSCA EM TEMPO REAL ---
const searchInput = document.getElementById('music-search');
const musicCards = document.querySelectorAll('.music-card');
const noResults = document.getElementById('no-results');

// Eventos de Foco (focus e blur)
searchInput.addEventListener('focus', () => {
    document.getElementById('search-status').innerText = "Procurando melodia...";
    document.getElementById('search-status').style.opacity = "1";
});

searchInput.addEventListener('blur', () => {
    document.getElementById('search-status').style.opacity = "0";
});

// Filtro de Busca
searchInput.addEventListener('input', (e) => {
    const term = e.target.value.toLowerCase();
    let foundAny = false;

    musicCards.forEach(card => {
        const song = card.getAttribute('data-song').toLowerCase();
        const artist = card.getAttribute('data-artist').toLowerCase();
        
        if (song.includes(term) || artist.includes(term)) {
            card.style.display = "block"; // Manipulação de DOM
            foundAny = true;
        } else {
            card.style.display = "none";
        }
    });

    noResults.classList.toggle('hidden', foundAny);
    // Volta o carrossel para o início ao pesquisar
    track.scrollLeft = 0;
});

// --- 4. EVENTOS DO MOUSE (click, mousedown, mouseup) ---
musicCards.forEach(card => {
 card.addEventListener('click', function() {
    const song = this.getAttribute('data-song');
    document.getElementById('main-title').innerText = song;

    // pega imagem do card clicado
    const imgSrc = this.querySelector('img').src;

    // mostra no preview
    const preview = document.getElementById('music-preview');
    const previewImg = document.getElementById('preview-img');

    previewImg.src = imgSrc;
    preview.classList.remove('hidden');

    musicCards.forEach(c => c.querySelector('.card-inner').classList.remove('playing'));
    this.querySelector('.card-inner').classList.add('playing');
});

    // Evento de mouse: mousedown
    card.addEventListener('mousedown', function() {
        this.style.transform = "scale(0.95)";
    });

    // Evento de mouse: mouseup
    card.addEventListener('mouseup', function() {
        this.style.transform = "scale(1.05)";
    });
    
    // Eventos over/out são tratados via CSS para fluidez
});

// Inicialização
window.addEventListener('DOMContentLoaded', () => {
    initClock();
    console.log("Carrossel Ethereal ativado.");
});
