// --- SHARED UTILITIES ---

/** Shorthand for getElementById with element cache */
const domCache = {};
function $(id) {
    if (!domCache[id]) {
        domCache[id] = document.getElementById(id);
    }
    return domCache[id];
}

/** Song data - single source of truth for the playlist */
const SONGS = [
    { title: 'Iris', artist: 'The Goo Goo Dolls', image: 'img/iris.jpg' },
    { title: 'Mirrors', artist: 'Justin Timberlake', image: 'img/mirrors.jpg' },
    { title: 'Video Games', artist: 'Lana Del Rey', image: 'img/videogames.jpg' },
    { title: 'Raindance', artist: 'Dave', image: 'img/raindance.jpg' },
    { title: '2 Much', artist: 'Justin Bieber', image: 'img/2much.jpg' },
    { title: 'Brighter', artist: 'Rüfüs Du Sol', image: 'img/brighter.jpg' },
    { title: 'Congratulations', artist: 'Mac Miller', image: 'img/congratulations.jpg' },
    { title: 'All That Matters', artist: 'Justin Bieber', image: 'img/allthatmatters.jpg' },
    { title: 'Wonderwall', artist: 'Oasis', image: 'img/wonderwall.jpg' },
];

/** Creates a music card DOM element from song data */
function createMusicCard(song) {
    const card = document.createElement('div');
    card.className = 'music-card';
    card.dataset.song = song.title;
    card.dataset.artist = song.artist;
    card.innerHTML = `
        <div class="card-inner">
            <div class="image-container">
                <img src="${song.image}" alt="${song.title}">
                <div class="image-overlay"></div>
            </div>
            <div class="card-info">
                <h3>${song.title}</h3>
                <p>${song.artist}</p>
            </div>
        </div>`;
    return card;
}

/** Returns the scroll distance for one carousel step (2 cards + gaps) */
function getCarouselScrollStep() {
    const card = document.querySelector('.music-card');
    if (!card) return 0;
    return (card.offsetWidth + 32) * 2;
}

/** Applies press/release scale animation to a card */
function applyPressEffect(card) {
    card.addEventListener('mousedown', function () {
        this.style.transform = 'scale(0.95)';
    });
    card.addEventListener('mouseup', function () {
        this.style.transform = 'scale(1.05)';
    });
}

/** Handles card selection: updates title, preview image, and playing state */
function selectCard(card, allCards) {
    const song = card.dataset.song;
    $('main-title').innerText = song;

    const imgSrc = card.querySelector('img').src;
    $('preview-img').src = imgSrc;
    $('music-preview').classList.remove('hidden');

    allCards.forEach(c => c.querySelector('.card-inner').classList.remove('playing'));
    card.querySelector('.card-inner').classList.add('playing');
}

// --- 1. DATA E HORA (setInterval & Date) ---
function initClock() {
    const dateOptions = { day: '2-digit', month: 'long', year: 'numeric' };
    const timeOptions = { hour: '2-digit', minute: '2-digit', second: '2-digit' };

    setInterval(() => {
        const agora = new Date();
        $('current-date').innerText = agora.toLocaleDateString('pt-BR', dateOptions);
        $('current-time').innerText = agora.toLocaleTimeString('pt-BR', timeOptions);
    }, 1000);
}

// --- 2. RENDER PLAYLIST & CAROUSEL ---
function initPlaylist() {
    const grid = $('playlist-grid');
    SONGS.forEach(song => grid.appendChild(createMusicCard(song)));
}

function initCarousel() {
    const track = document.querySelector('.carousel-track-container');

    $('next-btn').addEventListener('click', () => {
        track.scrollLeft += getCarouselScrollStep();
    });

    $('prev-btn').addEventListener('click', () => {
        track.scrollLeft -= getCarouselScrollStep();
    });

    return track;
}

// --- 3. BUSCA EM TEMPO REAL ---
function initSearch(track) {
    const searchInput = $('music-search');
    const noResults = $('no-results');

    searchInput.addEventListener('focus', () => {
        const status = $('search-status');
        status.innerText = 'Procurando melodia...';
        status.style.opacity = '1';
    });

    searchInput.addEventListener('blur', () => {
        $('search-status').style.opacity = '0';
    });

    searchInput.addEventListener('input', (e) => {
        const term = e.target.value.toLowerCase();
        const musicCards = document.querySelectorAll('.music-card');
        let foundAny = false;

        musicCards.forEach(card => {
            const matchesSong = card.dataset.song.toLowerCase().includes(term);
            const matchesArtist = card.dataset.artist.toLowerCase().includes(term);

            if (matchesSong || matchesArtist) {
                card.style.display = 'block';
                foundAny = true;
            } else {
                card.style.display = 'none';
            }
        });

        noResults.classList.toggle('hidden', foundAny);
        track.scrollLeft = 0;
    });
}

// --- 4. EVENTOS DO MOUSE (click, mousedown, mouseup) ---
function initCardInteractions() {
    const musicCards = document.querySelectorAll('.music-card');

    musicCards.forEach(card => {
        card.addEventListener('click', function () {
            selectCard(this, musicCards);
        });
        applyPressEffect(card);
    });
}

// --- INICIALIZAÇÃO ---
window.addEventListener('DOMContentLoaded', () => {
    initPlaylist();
    initClock();
    const track = initCarousel();
    initSearch(track);
    initCardInteractions();
    console.log('Carrossel Ethereal ativado.');
});
