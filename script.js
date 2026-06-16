// --- Utility: safe element query with console warning ---
function getElement(selector, context) {
    context = context || document;
    var el = selector.startsWith('#')
        ? context.getElementById
            ? context.getElementById(selector.slice(1))
            : context.querySelector(selector)
        : context.querySelector(selector);
    if (!el) {
        console.warn('[Melodias] Element not found: "' + selector + '"');
    }
    return el;
}

// --- 1. DATA E HORA (setInterval & Date) ---
function initClock() {
    var dateEl = getElement('#current-date');
    var timeEl = getElement('#current-time');

    if (!dateEl || !timeEl) {
        console.error('[Melodias] Clock elements missing — clock disabled.');
        return;
    }

    setInterval(function () {
        try {
            var agora = new Date(); // Requisito: Date()
            var dateOptions = { day: '2-digit', month: 'long', year: 'numeric' };
            var timeOptions = { hour: '2-digit', minute: '2-digit', second: '2-digit' };
            dateEl.innerText = agora.toLocaleDateString('pt-BR', dateOptions);
            timeEl.innerText = agora.toLocaleTimeString('pt-BR', timeOptions);
        } catch (err) {
            console.error('[Melodias] Clock update failed:', err);
        }
    }, 1000); // Requisito: setInterval()
}

// --- 2. LÓGICA DO CARROSSEL ---
function initCarousel() {
    var track = getElement('.carousel-track-container');
    var prevBtn = getElement('#prev-btn');
    var nextBtn = getElement('#next-btn');

    if (!track || !prevBtn || !nextBtn) {
        console.error('[Melodias] Carousel elements missing — carousel disabled.');
        return;
    }

    // addEventListener() para navegação do carrossel
    nextBtn.addEventListener('click', function () {
        var firstCard = getElement('.music-card');
        if (!firstCard) return;
        var cardWidth = firstCard.offsetWidth + 32; // card + gap
        track.scrollLeft += cardWidth * 2; // Rola dois cards por vez
    });

    prevBtn.addEventListener('click', function () {
        var firstCard = getElement('.music-card');
        if (!firstCard) return;
        var cardWidth = firstCard.offsetWidth + 32;
        track.scrollLeft -= cardWidth * 2;
    });

    return track;
}

// --- 3. BUSCA EM TEMPO REAL ---
function initSearch(track) {
    var searchInput = getElement('#music-search');
    var noResults = getElement('#no-results');
    var searchStatus = getElement('#search-status');

    if (!searchInput) {
        console.error('[Melodias] Search input missing — search disabled.');
        return;
    }

    var musicCards = document.querySelectorAll('.music-card');
    if (musicCards.length === 0) {
        console.warn('[Melodias] No music cards found — search will have no effect.');
    }

    // Eventos de Foco (focus e blur)
    searchInput.addEventListener('focus', function () {
        if (searchStatus) {
            searchStatus.innerText = "Procurando melodia...";
            searchStatus.style.opacity = "1";
        }
    });

    searchInput.addEventListener('blur', function () {
        if (searchStatus) {
            searchStatus.style.opacity = "0";
        }
    });

    // Filtro de Busca
    searchInput.addEventListener('input', function (e) {
        var term = e.target.value.toLowerCase();
        var foundAny = false;

        musicCards.forEach(function (card) {
            var song = card.getAttribute('data-song');
            var artist = card.getAttribute('data-artist');

            if (!song || !artist) {
                console.warn('[Melodias] Card missing data-song or data-artist:', card);
                card.style.display = "none";
                return;
            }

            if (song.toLowerCase().includes(term) || artist.toLowerCase().includes(term)) {
                card.style.display = "block"; // Manipulação de DOM
                foundAny = true;
            } else {
                card.style.display = "none";
            }
        });

        if (noResults) {
            noResults.classList.toggle('hidden', foundAny);
        }
        // Volta o carrossel para o início ao pesquisar
        if (track) {
            track.scrollLeft = 0;
        }
    });
}

// --- 4. EVENTOS DO MOUSE (click, mousedown, mouseup) ---
function initCardInteractions() {
    var musicCards = document.querySelectorAll('.music-card');

    if (musicCards.length === 0) {
        console.warn('[Melodias] No music cards found — card interactions disabled.');
        return;
    }

    musicCards.forEach(function (card) {
        card.addEventListener('click', function () {
            var song = this.getAttribute('data-song');
            if (!song) {
                console.warn('[Melodias] Clicked card is missing data-song attribute.');
                return;
            }

            var titleEl = getElement('#main-title');
            if (titleEl) {
                titleEl.innerText = song;
            }

            // pega imagem do card clicado
            var img = this.querySelector('img');
            if (!img) {
                console.warn('[Melodias] Clicked card has no <img> element.');
                return;
            }

            // mostra no preview
            var preview = getElement('#music-preview');
            var previewImg = getElement('#preview-img');

            if (preview && previewImg) {
                previewImg.src = img.src;
                preview.classList.remove('hidden');
            }

            musicCards.forEach(function (c) {
                var inner = c.querySelector('.card-inner');
                if (inner) inner.classList.remove('playing');
            });
            var cardInner = this.querySelector('.card-inner');
            if (cardInner) cardInner.classList.add('playing');
        });

        // Evento de mouse: mousedown
        card.addEventListener('mousedown', function () {
            this.style.transform = "scale(0.95)";
        });

        // Evento de mouse: mouseup
        card.addEventListener('mouseup', function () {
            this.style.transform = "scale(1.05)";
        });

        // Eventos over/out são tratados via CSS para fluidez
    });
}

// --- Inicialização ---
window.addEventListener('DOMContentLoaded', function () {
    try {
        initClock();
        var track = initCarousel();
        initSearch(track);
        initCardInteractions();
        console.log("Carrossel Ethereal ativado.");
    } catch (err) {
        console.error('[Melodias] Initialization failed:', err);
    }
});
