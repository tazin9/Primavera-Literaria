document.addEventListener('DOMContentLoaded', () => {
    // Dynamic Header Height for sticky elements
    function updateHeaderHeight() {
        const header = document.querySelector('.header');
        if (header) {
            document.documentElement.style.setProperty('--header-height', `${header.offsetHeight}px`);
        }
    }
    updateHeaderHeight();
    window.addEventListener('resize', updateHeaderHeight);

    // Inicializar a aplicação
    initTabs();
    populateFilters();
    populateSidebar();
    renderPoems(poemasData);
    setupFilterListeners();
    loadTheme();

    // Deep Linking e Slugs de URL
    const pathname = window.location.pathname;
    let targetPoemId = null;

    // Verificar se a URL contém um slug (ex: /o-ensinamento)
    if (pathname && pathname !== '/' && pathname !== '/index.html') {
        const slug = pathname.substring(1).replace(/\/$/, ''); // remove a barra inicial e final
        const found = poemasData.find(p => {
            const pSlug = window.generateSlug(p.title);
            return pSlug === slug;
        });
        if (found) targetPoemId = found.id;
    }

    // Fallback para o antigo ?poema=id (garante retrocompatibilidade com links antigos)
    if (!targetPoemId) {
        const urlParams = new URLSearchParams(window.location.search);
        targetPoemId = urlParams.get('poema');
    }

    if (targetPoemId) {
        // Muda para a aba de poemas
        document.querySelector('.tab-btn[data-tab="tab-poemas"]').click();

        // Se for PC, abrir no Modal
        if (window.innerWidth >= 900) {
            // Pequeno delay para garantir que a renderização inicial terminou
            setTimeout(() => {
                openDesktopModal(parseInt(targetPoemId, 10));
            }, 100);
        } else {
            // Aguarda a renderização para rolar a tela (Mobile)
            setTimeout(() => {
                const targetPoem = document.getElementById(`poema-${targetPoemId}`);
                if (targetPoem) {
                    // Scroll removido a pedido do usuário
                    const header = targetPoem.querySelector('.poem-header');
                    if (header) {
                        window.togglePoem(header);
                    }
                }
            }, 500);
        }
    } else {
        // Dinâmica solicitada: Iniciar a página já rolada para esconder o topo
        const setInitialScroll = () => {
            const banner = document.querySelector('.top-banner');
            const header = document.querySelector('.header');

            if (banner && header && window.scrollY < 10) {
                const scrollPos = (banner.offsetHeight + header.offsetHeight) - window.innerHeight;
                if (scrollPos > 0) {
                    window.scrollTo({ top: scrollPos, behavior: 'auto' });
                }
            }
        };

        setInitialScroll();
        const bannerImg = document.querySelector('.top-banner img');
        if (bannerImg) {
            if (bannerImg.complete) {
                setInitialScroll();
            } else {
                bannerImg.addEventListener('load', setInitialScroll);
            }
        }
    }
});

// ==========================================================================
//   Tabs Logic
// ==========================================================================
function initTabs() {
    const tabBtns = document.querySelectorAll('.tab-btn');
    const tabContents = document.querySelectorAll('.tab-content');

    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Remove classe active de todos
            tabBtns.forEach(b => b.classList.remove('active'));
            tabContents.forEach(c => c.classList.remove('active'));

            // Adiciona active no clicado
            btn.classList.add('active');
            const targetId = btn.getAttribute('data-tab');
            document.getElementById(targetId).classList.add('active');
        });
    });
}

// ==========================================================================
//   Text & Verses Formatting Utilities
// ==========================================================================
function formatBio(authorBio) {
    if (!authorBio || !authorBio.trim()) {
        return '<p style="text-align: left;"><em>Nenhuma biografia disponível.</em></p>';
    }
    const paragraphs = authorBio
        .split(/\r?\n+/)
        .map(p => p.trim())
        .filter(Boolean);
    return paragraphs.map(p => `<p>${p}</p>`).join('');
}

function formatStanzas(text) {
    if (Array.isArray(text)) {
        const stanzas = [];
        let currentStanza = [];
        text.forEach(line => {
            const trimmed = typeof line === 'string' ? line.trim() : String(line);
            if (trimmed === '') {
                if (currentStanza.length > 0) {
                    stanzas.push(currentStanza.join('<br>'));
                    currentStanza = [];
                }
            } else {
                currentStanza.push(trimmed);
            }
        });
        if (currentStanza.length > 0) {
            stanzas.push(currentStanza.join('<br>'));
        }
        return stanzas.map(s => `<p class="poem-stanza">${s}</p>`).join('');
    } else if (text) {
        const rawBlocks = String(text).split(/\r?\n\s*\r?\n/);
        return rawBlocks
            .map(b => b.trim())
            .filter(Boolean)
            .map(block => `<p class="poem-stanza">${block.split(/\r?\n/).map(l => l.trim()).join('<br>')}</p>`)
            .join('');
    }
    return '';
}

// ==========================================================================
//   Render Poems
// ==========================================================================
function renderPoems(poems) {
    const container = document.getElementById('poems-container');
    const noResults = document.getElementById('no-results');

    container.innerHTML = ''; // Limpa o container

    if (poems.length === 0) {
        noResults.classList.remove('hidden');
        return;
    } else {
        noResults.classList.add('hidden');
    }

    poems.forEach(poem => {
        const card = document.createElement('div');
        const isComplete = poem.audioSrc && poem.audioSrc !== '';
        card.className = isComplete ? 'poem-card fade-in' : 'poem-card fade-in poem-incomplete';
        card.id = `poema-${poem.id}`;
        card.setAttribute('onclick', 'togglePoem(this)');

        // Informações Acadêmicas do Narrador
        let academicInfoHTML = '';
        let narratorAcademicHTML = '';
        if (poem.narratorSubtitle) {
            academicInfoHTML = `<div class="academic-info academic-info-card" style="font-size: 0.85em; color: #666; font-style: italic; margin-top: 5px; line-height: 1.2; display: none;">${poem.narratorSubtitle.replace(/\n/g, '<br>')}</div>`;
            narratorAcademicHTML = `<div class="card-narrator-subtitle">${poem.narratorSubtitle.replace(/\n/g, '<br>')}</div>`;
        } else if (typeof academicosData !== 'undefined' && academicosData[poem.narrator]) {
            const info = academicosData[poem.narrator];
            let sub = '';
            if (info.cargo) {
                sub += info.cargo;
                if (info.cargo !== 'Membro Correspondente' && info.patrono_nome) {
                    sub += `, ${info.patrono_nome}`;
                }
            }
            academicInfoHTML = `<div class="academic-info academic-info-card" style="font-size: 0.85em; color: #666; font-style: italic; margin-top: 5px; line-height: 1.2; display: none;">${sub}</div>`;
            narratorAcademicHTML = sub ? `<div class="card-narrator-subtitle">${sub}</div>` : '';
        }

        // Formatação da Biografia e Versos via utilitários centralizados
        const cardBioHTML = formatBio(poem.authorBio);
        const cardPoemVersesHTML = formatStanzas(poem.text);

        card.innerHTML = `
            <div class="poem-header">
                <h3 class="poem-title">${poem.title} <span class="playing-indicator" title="Reproduzindo"><span class="bar"></span><span class="bar"></span><span class="bar"></span></span></h3>
                
                <div class="poem-people">
                    <div class="person clickable-author" onclick="event.stopPropagation(); window.openBioInModal(${poem.id})" title="Ver biografia do poeta">
                        <img src="${poem.authorAvatar}" alt="Foto de ${poem.author}" class="person-avatar">
                        <span class="person-role">Poeta</span>
                        <span class="person-name">${poem.author}</span>
                    </div>
                    <div class="person">
                        <img src="${poem.narratorAvatar}" alt="Foto de ${poem.narrator}" class="person-avatar">
                        <span class="person-role">Narrador</span>
                        <span class="person-name">${poem.narrator}</span>
                        ${academicInfoHTML}
                    </div>
                </div>
                <div class="expand-icon"><i class="fa-solid fa-chevron-down"></i></div>
            </div>
            
            <div class="poem-body">
                <!-- 1. Foto quadrada do autor em destaque com nome embaixo -->
                <div class="card-author-profile">
                    <img src="${poem.authorAvatar}" alt="${poem.author}" class="card-author-img">
                    <h4 class="card-author-name">${poem.author}</h4>
                </div>

                <!-- 2. Caixa Narrado por: foto redonda, nome e dados acadêmicos -->
                <div class="card-narrator-box">
                    <img src="${poem.narratorAvatar}" alt="${poem.narrator}" class="card-narrator-avatar">
                    <div class="card-narrator-details">
                        <span class="card-narrator-label">NARRADO POR:</span>
                        <span class="card-narrator-name">${poem.narrator}</span>
                        ${narratorAcademicHTML}
                    </div>
                    <i class="fa-solid fa-microphone card-narrator-icon"></i>
                </div>

                <!-- 3. Player de Áudio com controles e linha inferior Anterior/Próximo -->
                ${isComplete ? `
                <div class="poem-audio">
                    <div class="custom-audio-player" style="flex-wrap: wrap; flex-direction: column; padding: 15px;">
                        <div style="display: flex; width: 100%; align-items: center; gap: 10px; margin-bottom: 15px;">
                            <div class="progress-container" 
                                 onmousedown="startDragProgress(event, this, ${poem.id})"
                                 ontouchstart="startDragProgress(event, this, ${poem.id})"
                                 onclick="event.stopPropagation(); seekAudio(event, this, ${poem.id})"
                                 style="flex-grow: 1; margin: 0; cursor: pointer;">
                                <div class="progress-track">
                                    <div class="progress-bar"></div>
                                </div>
                            </div>
                            <span class="time-display" style="min-width: max-content; font-size: 13px;">0:00 / 0:00</span>
                        </div>
                        <!-- Linha 1 de controles -->
                        <div style="display: flex; justify-content: center; width: 100%; gap: 20px; align-items: center;">
                            <button class="audio-control-btn btn-loop" onclick="event.stopPropagation(); toggleLoop(this, ${poem.id})" title="Repetir">
                                <i class="fa-solid fa-repeat"></i>
                            </button>
                            <button class="audio-control-btn" onclick="event.stopPropagation(); rewindAudio(${poem.id}, 10)" title="Voltar 10s">
                                <i class="fa-solid fa-rotate-left"></i>
                            </button>
                            <button class="play-pause-btn" onclick="event.stopPropagation(); togglePlayPause(this, ${poem.id})">
                                <i class="fa-solid fa-play"></i>
                            </button>
                            <button class="audio-control-btn" onclick="event.stopPropagation(); forwardAudio(${poem.id}, 10)" title="Avançar 10s">
                                <i class="fa-solid fa-rotate-right"></i>
                            </button>
                            <div class="speed-control-wrapper" onclick="event.stopPropagation()">
                                <button class="audio-control-btn btn-speed" onclick="toggleSpeedMenu('${poem.id}')" title="Velocidade" id="speed-btn-${poem.id}">
                                    <i class="fa-solid fa-stopwatch"></i>
                                </button>
                                <div class="speed-menu" id="speed-menu-${poem.id}">
                                    <button onclick="setPlaybackRate('${poem.id}', 0.75)">0.75x</button>
                                    <button onclick="setPlaybackRate('${poem.id}', 1)" class="active">1x</button>
                                    <button onclick="setPlaybackRate('${poem.id}', 1.25)">1.25x</button>
                                    <button onclick="setPlaybackRate('${poem.id}', 2)">2x</button>
                                </div>
                            </div>
                        </div>
                        <!-- Linha 2 de controles: Poema Anterior e Próximo Poema -->
                        <div class="card-audio-nav-row">
                            <button class="card-audio-nav-btn" onclick="event.stopPropagation(); navigateCardPoem(${poem.id}, -1)" title="Poema Anterior">
                                <i class="fa-solid fa-backward-step"></i> <span>Anterior</span>
                            </button>
                            <button class="card-audio-nav-btn" onclick="event.stopPropagation(); navigateCardPoem(${poem.id}, 1)" title="Próximo Poema">
                                <span>Próximo</span> <i class="fa-solid fa-forward-step"></i>
                            </button>
                        </div>
                        <audio id="audio-${poem.id}" src="${poem.audioSrc}" preload="metadata"></audio>
                    </div>
                </div>
                ` : `
                <div style="text-align: center; padding: 20px; color: #777; font-style: italic;">
                    <i class="fa-solid fa-microphone-slash" style="font-size: 24px; margin-bottom: 10px; opacity: 0.5;"></i><br>
                    Áudio em gravação...
                </div>
                `}

                <!-- 4. Abas: POEMA e BIOGRAFIA -->
                <div class="card-tabs-header">
                    <button class="card-tab-btn active" onclick="event.stopPropagation(); switchCardTab(this, ${poem.id}, 'poema')">POEMA</button>
                    <button class="card-tab-btn" onclick="event.stopPropagation(); switchCardTab(this, ${poem.id}, 'bio')">BIOGRAFIA</button>
                </div>
                <div class="card-tabs-content">
                    <div id="card-tab-poema-${poem.id}" class="card-tab-pane active fade-in">
                        <div class="card-poem-tab-text">
                            <h4 class="card-tab-poem-title">${poem.title}</h4>
                            <div class="card-tab-poem-verses">
                                ${cardPoemVersesHTML}
                            </div>
                        </div>
                    </div>
                    <div id="card-tab-bio-${poem.id}" class="card-tab-pane fade-in" style="display: none;">
                        <div class="card-bio-tab-text">
                            <h4 class="card-tab-bio-author">${poem.author}</h4>
                            <div class="poem-bio-body">
                                ${cardBioHTML}
                            </div>
                        </div>
                    </div>
                </div>

                <!-- 5. Barra de Interação no rodapé do card -->
                <div class="interaction-bar">
                    <button class="interaction-btn btn-like" onclick="event.stopPropagation(); toggleLike(this, ${poem.id})">
                        <i class="fa-regular fa-heart"></i> <span class="like-count">0</span>
                    </button>
                    <div class="interaction-btn" style="cursor: default;" title="Reproduções" onclick="event.stopPropagation()">
                        <i class="fa-solid fa-headphones"></i> <span class="play-count-${poem.id}">0</span>
                    </div>
                    <button class="interaction-btn" onclick="event.stopPropagation(); sharePoem(${poem.id})">
                        <i class="fa-solid fa-share-nodes"></i> Compartilhar
                    </button>
                </div>
            </div>
        `;

        const audioEl = card.querySelector('audio');
        if (audioEl) {
            audioEl.addEventListener('play', () => {
                card.classList.add('is-playing');
                const sideItem = document.querySelector(`.sidebar-poem-item[data-poem-id="${poem.id}"]`);
                if (sideItem) sideItem.classList.add('is-playing');

                if (typeof gtag !== 'undefined') {
                    gtag('event', 'play_poema', {
                        'poema_id': poem.id,
                        'poema_titulo': poem.title,
                        'poema_autor': poem.author
                    });
                }
            });

            audioEl.addEventListener('pause', () => {
                card.classList.remove('is-playing');
                const sideItem = document.querySelector(`.sidebar-poem-item[data-poem-id="${poem.id}"]`);
                if (sideItem) sideItem.classList.remove('is-playing');
            });

            // Continuous Play (Modo Podcast)
            audioEl.addEventListener('ended', () => {
                card.classList.remove('is-playing');
                const sideItem = document.querySelector(`.sidebar-poem-item[data-poem-id="${poem.id}"]`);
                if (sideItem) sideItem.classList.remove('is-playing');

                const btn = card.querySelector('.play-pause-btn i');
                if (btn) {
                    btn.className = 'fa-solid fa-play';
                }
                if (!audioEl.loop) {
                    playNextPoem(poem.id);
                }
            });

            // Time update logic for custom player
            audioEl.addEventListener('timeupdate', () => {
                const progress = card.querySelector('.progress-bar');
                const timeDisplay = card.querySelector('.time-display');
                if (audioEl.duration) {
                    const percent = (audioEl.currentTime / audioEl.duration) * 100;
                    progress.style.width = `${percent}%`;
                    timeDisplay.textContent = `${formatTime(audioEl.currentTime)} / ${formatTime(audioEl.duration)}`;
                }
            });

            audioEl.addEventListener('loadedmetadata', () => {
                const timeDisplay = card.querySelector('.time-display');
                timeDisplay.textContent = `0:00 / ${formatTime(audioEl.duration)}`;
            });
        }

        container.appendChild(card);
    });
}

// ==========================================================================
//   Filters Logic
// ==========================================================================
function populateFilters() {
    const filterAutor = document.getElementById('filter-autor');
    const filterNarrador = document.getElementById('filter-narrador');

    // Obter autores únicos
    const autores = [...new Set(poemasData.map(p => p.author))].sort();
    // Obter narradores únicos
    const narradores = [...new Set(poemasData.map(p => p.narrator))].sort();

    // Popular options de autores
    autores.forEach(autor => {
        const option = document.createElement('option');
        option.value = autor;
        option.textContent = autor;
        filterAutor.appendChild(option);
    });

    // Popular options de narradores
    narradores.forEach(narrador => {
        const option = document.createElement('option');
        option.value = narrador;
        option.textContent = narrador;
        filterNarrador.appendChild(option);
    });
}

function setupFilterListeners() {
    const filterAutor = document.getElementById('filter-autor');
    const filterNarrador = document.getElementById('filter-narrador');
    const searchInput = document.getElementById('filter-text');

    const applyFilters = () => {
        const autorSelecionado = filterAutor.value;
        const narradorSelecionado = filterNarrador.value;

        const normalizeText = (text) => text.toString().toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
        const searchTerm = searchInput ? normalizeText(searchInput.value) : '';

        const filteredPoems = poemasData.filter(poem => {
            const matchAutor = autorSelecionado === 'all' || poem.author === autorSelecionado;
            const matchNarrador = narradorSelecionado === 'all' || poem.narrator === narradorSelecionado;
            const matchSearch = searchTerm === '' ||
                normalizeText(poem.title).includes(searchTerm) ||
                normalizeText(poem.author).includes(searchTerm) ||
                normalizeText(poem.narrator).includes(searchTerm);

            return matchAutor && matchNarrador && matchSearch;
        });

        renderPoems(filteredPoems);
    };

    // Debounce function para otimizar pesquisa textual
    const debounce = (func, delay) => {
        let timeoutId;
        return (...args) => {
            clearTimeout(timeoutId);
            timeoutId = setTimeout(() => {
                func.apply(null, args);
            }, delay);
        };
    };

    if (filterAutor) filterAutor.addEventListener('change', applyFilters);
    if (filterNarrador) filterNarrador.addEventListener('change', applyFilters);
    if (searchInput) searchInput.addEventListener('input', debounce(applyFilters, 300));
}

// Função chamada pelo botão "Limpar Filtros"
window.clearFilters = function () {
    document.getElementById('filter-autor').value = 'all';
    document.getElementById('filter-narrador').value = 'all';
    const searchInput = document.getElementById('filter-text');
    if (searchInput) searchInput.value = '';
    renderPoems(poemasData);
};

// ==========================================================================
//   Audio Player Logic
// ==========================================================================
let currentPlayingAudio = null;

window.togglePlayPause = function (btn, id) {
    const audio = document.getElementById(`audio-${id}`);
    const icon = btn.querySelector('i');

    // Se há outro tocando, pausa
    if (currentPlayingAudio && currentPlayingAudio !== audio) {
        currentPlayingAudio.pause();
        const otherBtn = document.querySelector(`#poema-${currentPlayingAudio.id.replace('audio-', '')} .play-pause-btn i`);
        if (otherBtn) otherBtn.className = 'fa-solid fa-play';
    }

    if (audio.paused) {
        audio.play().then(() => {
            // Se o Firebase estiver carregado, registra o play
            if (window.registerPlay && id !== 'modal') {
                window.registerPlay(id);
            } else if (window.registerPlay && id === 'modal') {
                // Se estiver no modal, pega o ID do poema pelo atributo
                const modal = document.getElementById('desktop-poem-modal');
                const currentIndex = modal.getAttribute('data-current-index');
                if (currentIndex !== null && poemasData[currentIndex]) {
                    window.registerPlay(poemasData[currentIndex].id);
                }
            }
            icon.className = 'fa-solid fa-pause';
            currentPlayingAudio = audio;
        }).catch(err => console.log("Erro ao reproduzir:", err));
    } else {
        audio.pause();
        icon.className = 'fa-solid fa-play';
        currentPlayingAudio = null;
    }
};

window.seekAudio = function (e, container, id) {
    const audio = document.getElementById(`audio-${id}`);
    if (!audio || !audio.duration) return;

    const rect = container.getBoundingClientRect();
    let clientX = e.clientX;
    
    // Suporte a touch no celular
    if (e.touches && e.touches.length > 0) {
        clientX = e.touches[0].clientX;
    }
    
    let clickX = clientX - rect.left;
    let width = rect.width;
    let percent = clickX / width;
    
    // Limitar entre 0 e 1
    percent = Math.max(0, Math.min(1, percent));

    audio.currentTime = percent * audio.duration;
};

let isDraggingProgress = false;
window.startDragProgress = function(e, container, id) {
    e.stopPropagation();
    isDraggingProgress = true;
    
    const moveHandler = (moveEvent) => {
        if (!isDraggingProgress) return;
        moveEvent.stopPropagation();
        if (moveEvent.cancelable) {
            moveEvent.preventDefault(); // Prevent scrolling on mobile
        }
        window.seekAudio(moveEvent, container, id);
    };
    
    const upHandler = (upEvent) => {
        isDraggingProgress = false;
        document.removeEventListener('mousemove', moveHandler);
        document.removeEventListener('touchmove', moveHandler, { passive: false });
        document.removeEventListener('mouseup', upHandler);
        document.removeEventListener('touchend', upHandler);
    };
    
    document.addEventListener('mousemove', moveHandler);
    document.addEventListener('touchmove', moveHandler, { passive: false });
    document.addEventListener('mouseup', upHandler);
    document.addEventListener('touchend', upHandler);
    
    // Apply immediate seek on touchstart/mousedown too
    window.seekAudio(e, container, id);
};

window.toggleSpeedMenu = function(id) {
    document.querySelectorAll('.speed-menu.show').forEach(menu => {
        if (menu.id !== `speed-menu-${id}`) menu.classList.remove('show');
    });
    const menu = document.getElementById(`speed-menu-${id}`);
    if (menu) menu.classList.toggle('show');
};

window.setPlaybackRate = function(id, rate) {
    const audio = document.getElementById(`audio-${id}`);
    const menu = document.getElementById(`speed-menu-${id}`);
    const btn = document.getElementById(`speed-btn-${id}`);
    
    if (audio) {
        audio.playbackRate = rate;
    }
    
    if (menu) {
        menu.querySelectorAll('button').forEach(b => b.classList.remove('active'));
        const activeBtn = Array.from(menu.querySelectorAll('button')).find(b => b.textContent === rate + 'x');
        if (activeBtn) activeBtn.classList.add('active');
        menu.classList.remove('show');
    }
    
    if (btn && !btn.querySelector('i')) {
        btn.textContent = rate + 'x';
    }
};

document.addEventListener('click', () => {
    document.querySelectorAll('.speed-menu.show').forEach(menu => {
        menu.classList.remove('show');
    });
});

window.rewindAudio = function (id, seconds) {
    const audio = document.getElementById(`audio-${id}`);
    if (audio) {
        audio.currentTime = Math.max(0, audio.currentTime - seconds);
    }
};

window.forwardAudio = function (id, seconds) {
    const audio = document.getElementById(`audio-${id}`);
    if (audio && audio.duration) {
        audio.currentTime = Math.min(audio.duration, audio.currentTime + seconds);
    }
};

window.toggleLoop = function (btn, id) {
    const audio = document.getElementById(`audio-${id}`);
    if (audio) {
        audio.loop = !audio.loop;
        btn.classList.toggle('active');
    }
};

window.formatTime = function (seconds) {
    if (isNaN(seconds) || !isFinite(seconds)) return "0:00";
    const min = Math.floor(seconds / 60);
    const sec = Math.floor(seconds % 60);
    return `${min}:${sec < 10 ? '0' : ''}${sec}`;
};

window.playNextPoem = function (currentId) {
    // Procura o próximo poema no DOM que está visível
    const cards = Array.from(document.querySelectorAll('.poem-card'));
    // Ignorar escondidos (se houver pesquisa)
    const visibleCards = cards.filter(c => !c.classList.contains('hidden'));

    const currentIndex = visibleCards.findIndex(c => c.id === `poema-${currentId}`);
    if (currentIndex !== -1 && currentIndex < visibleCards.length - 1) {
        const nextCard = visibleCards[currentIndex + 1];

        // Expandir (se não estiver expandido) e faz a rolagem exata via togglePoem
        const header = nextCard.querySelector('.poem-header');
        if (header) {
            if (!nextCard.classList.contains('expanded')) {
                togglePoem(header);
            } else {
                // Já estava expandido, apenas rola
                setTimeout(() => {
                    const headerEl = document.querySelector('.header');
                    const headerHeight = headerEl ? headerEl.offsetHeight : 0;
                    const y = nextCard.getBoundingClientRect().top + window.scrollY - headerHeight - 20;
                    window.scrollTo({ top: y, behavior: 'smooth' });
                }, 100);
            }
        }

        // Dar play
        setTimeout(() => {
            const playBtn = nextCard.querySelector('.play-pause-btn');
            if (playBtn) {
                const nextId = nextCard.id.split('-')[1];
                togglePlayPause(playBtn, nextId);
            }
        }, 600); // tempo da animação de scroll
    }
};

// ==========================================================================
//   Theme Toggle (Dark Mode)
// ==========================================================================

function loadTheme() {
    let savedTheme = localStorage.getItem('theme');
    const icon = document.querySelector('.theme-toggle i');

    // Check system preference se não houver preferência salva
    if (!savedTheme) {
        if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
            savedTheme = 'dark';
        }
    }

    if (savedTheme === 'dark') {
        document.documentElement.setAttribute('data-theme', 'dark');
        if (icon) icon.className = 'fa-solid fa-sun';
    }
}

window.toggleTheme = function () {
    const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
    const icon = document.querySelector('.theme-toggle i');

    if (isDark) {
        document.documentElement.removeAttribute('data-theme');
        localStorage.setItem('theme', 'light');
        if (icon) icon.className = 'fa-solid fa-moon';
    } else {
        document.documentElement.setAttribute('data-theme', 'dark');
        localStorage.setItem('theme', 'dark');
        if (icon) icon.className = 'fa-solid fa-sun';
    }
};

window.togglePoem = function (headerElement) {
    const card = headerElement.closest('.poem-card');
    const poemIdStr = card.id.replace('poema-', '');
    const poemId = parseInt(poemIdStr, 10);

    // Intercept desktop click
    if (window.innerWidth >= 900) {
        openDesktopModal(poemId);
        return;
    }

    const wasExpanded = card.classList.contains('expanded');

    // Fechar outros cards abertos automaticamente
    document.querySelectorAll('.poem-card.expanded').forEach(c => {
        if (c !== card) c.classList.remove('expanded');
    });

    if (!wasExpanded) {
        card.classList.add('expanded');
        
        // Rolar a tela exatamente para o novo poema após a animação de fechar os outros (600ms no CSS)
        setTimeout(() => {
            const header = document.querySelector('.header');
            const headerHeight = header ? header.offsetHeight : 0;
            const y = card.getBoundingClientRect().top + window.scrollY - headerHeight - 20;
            window.scrollTo({ top: y, behavior: 'smooth' });
        }, 650);
    } else {
        card.classList.remove('expanded');
    }
};

window.toggleLike = function (btn, poemId) {
    btn.classList.toggle('liked');
    const icon = btn.querySelector('i');
    const countSpan = btn.querySelector('.like-count');
    let count = parseInt(countSpan.textContent);

    if (btn.classList.contains('liked')) {
        icon.classList.remove('fa-regular');
        icon.classList.add('fa-solid');
        count++;
    } else {
        icon.classList.remove('fa-solid');
        icon.classList.add('fa-regular');
        count--;
    }
    countSpan.textContent = count;
};

window.generateSlug = function (text) {
    return text.toString().toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "") // remove acentos
        .replace(/[^a-z0-9]+/g, "-") // troca espaços e caracteres não alfanuméricos por traço
        .replace(/(^-|-$)/g, ""); // remove traços sobrando nas pontas
};

window.sharePoem = function (id) {
    const poem = poemasData.find(p => p.id === id);
    if (!poem) return;

    const slug = window.generateSlug(poem.title);
    const poemUrl = `https://www.primaveraliteraria.com.br/${slug}`;
    const textToShare = `Ouça a declamação de "${poem.title}" (por ${poem.author}) na Primavera Literária!`;

    if (navigator.share) {
        navigator.share({
            title: poem.title,
            text: textToShare,
            url: poemUrl
        }).catch(console.error);
    } else {
        navigator.clipboard.writeText(textToShare + " " + poemUrl).then(() => {
            showToast("Link copiado para a área de transferência!");
        }).catch(() => {
            alert("Não foi possível copiar o link.");
        });
    }
};

window.showToast = function (message) {
    const toast = document.getElementById('toast');
    const toastMessage = document.getElementById('toast-message');
    if (toastMessage) toastMessage.textContent = message;

    if (toast) {
        toast.classList.remove('hidden');
        // Pequeno delay para permitir que o navegador registre a remoção do hidden antes de animar
        setTimeout(() => {
            toast.classList.add('show');
        }, 10);

        setTimeout(() => {
            toast.classList.remove('show');
            setTimeout(() => toast.classList.add('hidden'), 300);
        }, 3000);
    }
};

window.goToPoemas = function () {
    // Muda de aba
    document.querySelector('[data-tab="tab-poemas"]').click();

    // Calcula a posição do topo da aba, descontando a altura do cabeçalho fixo
    const nav = document.querySelector('.navigation');
    const headerHeight = document.querySelector('.header').offsetHeight;

    window.scrollTo({
        top: nav.offsetTop - headerHeight,
        behavior: 'smooth'
    });
};

// ==========================================================================
//   Sidebar & Navigation
// ==========================================================================
function populateSidebar() {
    const sidebarList = document.getElementById('sidebar-poems-list');
    if (!sidebarList) return;
    sidebarList.innerHTML = '';

    poemasData.forEach(poem => {
        const li = document.createElement('li');
        li.className = 'sidebar-poem-item';
        li.setAttribute('data-poem-id', poem.id);
        const a = document.createElement('a');
        a.href = '#';
        a.innerHTML = `<span class="sidebar-poem-title">${poem.title}</span><span class="playing-indicator" title="Reproduzindo"><span class="bar"></span><span class="bar"></span><span class="bar"></span></span>`;
        a.onclick = (e) => {
            e.preventDefault();
            goToSidebarPoem(poem.id);
            if (window.innerWidth <= 900) toggleSidebar();
        };
        li.appendChild(a);
        sidebarList.appendChild(li);
    });
}

window.goToSidebarPoem = function (id) {
    document.querySelector('.tab-btn[data-tab="tab-poemas"]').click();

    setTimeout(() => {
        const targetPoem = document.getElementById(`poema-${id}`);
        if (targetPoem) {
            const header = targetPoem.querySelector('.poem-header');
            const card = header.closest('.poem-card');

            if (header && !card.classList.contains('expanded')) {
                window.togglePoem(header);
            }

            setTimeout(() => {
                // Scroll automático removido a pedido do usuário
            }, 50);

            card.style.transition = 'box-shadow 0.3s ease';
            card.style.boxShadow = '0 0 15px var(--spring-accent)';
            setTimeout(() => {
                card.style.boxShadow = '';
            }, 1500);
        }
    }, 100);
};

window.toggleSidebar = function () {
    const sidebar = document.getElementById('main-sidebar');
    const overlay = document.getElementById('sidebar-overlay');
    if (sidebar) sidebar.classList.toggle('open');
    if (overlay) overlay.classList.toggle('active');
};

// ==========================================================================
//   Desktop Modal Logic
// ==========================================================================

window.openDesktopModal = function (id) {
    const poemIndex = poemasData.findIndex(p => p.id === id);
    if (poemIndex === -1) return;

    const poem = poemasData[poemIndex];

    // Atualiza o ID atual no modal para referência da navegação
    document.getElementById('desktop-poem-modal').setAttribute('data-current-index', poemIndex);

    // Atualiza a URL sem recarregar a página para compartilhamento direto
    const slug = window.generateSlug(poem.title);
    try {
        window.history.pushState({ path: `/${slug}` }, '', `/${slug}`);
    } catch (e) {
        console.log("pushState ignorado localmente (file://)");
    }

    // Stop any playing audio on the main page
    if (currentPlayingAudio && !currentPlayingAudio.paused) {
        currentPlayingAudio.pause();
        const otherBtn = document.querySelector(`#poema-${currentPlayingAudio.id.replace('audio-', '')} .play-pause-btn i`);
        if (otherBtn) otherBtn.className = 'fa-solid fa-play';
        currentPlayingAudio = null;
    }

    const modal = document.getElementById('desktop-poem-modal');
    const colLeft = document.getElementById('modal-col-left');
    const colRight = document.getElementById('modal-col-right');

    const isComplete = poem.audioSrc && poem.audioSrc !== '';

    // Build Academic Info HTML
    let academicInfoHTML = '';
    if (poem.narratorSubtitle) {
        academicInfoHTML = `<div class="modal-academic-info">${poem.narratorSubtitle.replace(/\n/g, '<br>')}</div>`;
    } else if (typeof academicosData !== 'undefined' && academicosData[poem.narrator]) {
        const info = academicosData[poem.narrator];
        let sub = '';
        if (info.cargo) {
            sub += info.cargo;
            if (info.cargo !== 'Membro Correspondente' && info.patrono_nome) {
                sub += `, ${info.patrono_nome}`;
            }
        }
        academicInfoHTML = sub ? `<div class="modal-academic-info">${sub}</div>` : '';
    }

    // Populate Left Column (Info, Audio, Interactions)
    colLeft.innerHTML = `
        <div class="modal-author-profile">
            <img src="${poem.authorAvatar}" alt="${poem.author}" class="author-large-img clickable-author" onclick="event.stopPropagation(); switchModalTab('modal-tab-bio')" title="Ver biografia">
            <h2 class="author-large-name" onclick="event.stopPropagation(); switchModalTab('modal-tab-bio')">${poem.author}</h2>
        </div>

        <div class="modal-narrator-info">
            <img src="${poem.narratorAvatar}" alt="${poem.narrator}" class="modal-narrator-avatar">
            <div class="narrator-details" style="text-align: left;">
                <span class="modal-narrator-label">NARRADO POR:</span>
                <span class="modal-narrator-name">${poem.narrator}</span>
                ${academicInfoHTML}
            </div>
            <i class="fa-solid fa-microphone modal-narrator-mic"></i>
        </div>
        
        ${isComplete ? `
        <div class="poem-audio" style="margin-top: 0;">
            <div class="custom-audio-player" style="flex-wrap: wrap; flex-direction: column; padding: 15px;">
                <div style="display: flex; width: 100%; align-items: center; gap: 10px; margin-bottom: 15px;">
                    <div class="progress-container" 
                         onmousedown="startDragProgress(event, this, 'modal')"
                         ontouchstart="startDragProgress(event, this, 'modal')"
                         onclick="event.stopPropagation(); seekAudio(event, this, 'modal')"
                         style="flex-grow: 1; margin: 0; cursor: pointer;">
                        <div class="progress-track">
                            <div class="progress-bar"></div>
                        </div>
                    </div>
                    <span class="time-display" style="min-width: max-content; font-size: 13px;">0:00 / 0:00</span>
                </div>
                <div style="display: flex; justify-content: center; width: 100%; gap: 10px; align-items: center;">
                    <button class="audio-control-btn btn-loop" onclick="event.stopPropagation(); toggleLoop(this, 'modal')" title="Repetir">
                        <i class="fa-solid fa-repeat"></i>
                    </button>
                    <button class="audio-control-btn" onclick="event.stopPropagation(); navigateModal(-1, true)" title="Poema Anterior">
                        <i class="fa-solid fa-backward-step"></i>
                    </button>
                    <button class="audio-control-btn" onclick="event.stopPropagation(); rewindAudio('modal', 10)" title="Voltar 10s">
                        <i class="fa-solid fa-rotate-left"></i>
                    </button>
                    <button class="play-pause-btn" onclick="event.stopPropagation(); togglePlayPause(this, 'modal')" title="Tocar/Pausar" style="width: 48px; height: 48px; font-size: 1.1rem;">
                        <i class="fa-solid fa-play"></i>
                    </button>
                    <button class="audio-control-btn" onclick="event.stopPropagation(); forwardAudio('modal', 10)" title="Avançar 10s">
                        <i class="fa-solid fa-rotate-right"></i>
                    </button>
                    <button class="audio-control-btn" onclick="event.stopPropagation(); navigateModal(1, true)" title="Próximo Poema">
                        <i class="fa-solid fa-forward-step"></i>
                    </button>
                    <div class="speed-control-wrapper" onclick="event.stopPropagation()" style="margin-left: 5px;">
                        <button class="audio-control-btn btn-speed" onclick="toggleSpeedMenu('modal')" title="Velocidade" id="speed-btn-modal" style="font-size: 0.9rem; font-weight: bold; width: 36px; height: 36px;">
                            1x
                        </button>
                        <div class="speed-menu" id="speed-menu-modal">
                            <button onclick="setPlaybackRate('modal', 0.75)">0.75x</button>
                            <button onclick="setPlaybackRate('modal', 1)" class="active">1x</button>
                            <button onclick="setPlaybackRate('modal', 1.25)">1.25x</button>
                            <button onclick="setPlaybackRate('modal', 2)">2x</button>
                        </div>
                    </div>
                </div>
                <audio id="audio-modal" src="${poem.audioSrc}" preload="metadata"></audio>
            </div>
        </div>
        ` : `
        <div style="text-align: center; padding: 20px; color: #777; font-style: italic; margin-top: auto;">
            <i class="fa-solid fa-microphone-slash" style="font-size: 24px; margin-bottom: 10px; opacity: 0.5;"></i><br>
            Áudio em gravação...
        </div>
        `}
        
        <div class="interaction-bar" style="margin-bottom: 20px;">
            <button class="interaction-btn btn-like" onclick="event.stopPropagation(); toggleLike(this, ${poem.id})">
                <i class="fa-regular fa-heart"></i> <span class="like-count">0</span>
            </button>
            <div class="interaction-btn" style="cursor: default;" title="Reproduções" onclick="event.stopPropagation()">
                <i class="fa-solid fa-headphones"></i> <span class="play-count-${poem.id}">0</span>
            </div>
            <button class="interaction-btn" onclick="event.stopPropagation(); sharePoem(${poem.id})">
                <i class="fa-solid fa-share-nodes"></i> Compartilhar
            </button>
        </div>
    `;

    // Bind audio events for modal player
    if (isComplete) {
        const modalAudio = colLeft.querySelector('#audio-modal');

        modalAudio.addEventListener('timeupdate', () => {
            const progress = colLeft.querySelector('.progress-bar');
            const timeDisplay = colLeft.querySelector('.time-display');
            if (modalAudio.duration) {
                const percent = (modalAudio.currentTime / modalAudio.duration) * 100;
                progress.style.width = `${percent}%`;
                timeDisplay.textContent = `${formatTime(modalAudio.currentTime)} / ${formatTime(modalAudio.duration)}`;
            }
        });

        modalAudio.addEventListener('loadedmetadata', () => {
            const timeDisplay = colLeft.querySelector('.time-display');
            timeDisplay.textContent = `0:00 / ${formatTime(modalAudio.duration)}`;
        });

        // Modal plays next automatically if not looping
        modalAudio.addEventListener('ended', () => {
            const btn = colLeft.querySelector('.play-pause-btn i');
            if (btn) btn.className = 'fa-solid fa-play';
            currentPlayingAudio = null;

            if (!modalAudio.loop) {
                navigateModal(1, true);
            }
        });
    }

    // Formata a Biografia e Versos via utilitários centralizados
    const bioContentHTML = formatBio(poem.authorBio);
    const poemContentHTML = formatStanzas(poem.text);

    // Populate Right Column (Tabs, Text and Bio)
    colRight.innerHTML = `
        <div class="modal-tabs-header">
            <button class="modal-tab-btn active" onclick="event.stopPropagation(); switchModalTab('modal-tab-poema')">POEMA</button>
            <button class="modal-tab-btn" onclick="event.stopPropagation(); switchModalTab('modal-tab-bio')">BIOGRAFIA</button>
        </div>
        <div class="modal-tabs-content">
            <div id="modal-tab-poema" class="modal-tab-pane active fade-in">
                <div class="poem-modal-text">
                    <h3 class="poem-modal-title">${poem.title}</h3>
                    <div class="poem-modal-verses">
                        ${poemContentHTML}
                    </div>
                </div>
            </div>
            <div id="modal-tab-bio" class="modal-tab-pane fade-in" style="display: none;">
                <div class="poem-bio-text">
                    <h3 class="poem-bio-author">${poem.author}</h3>
                    <div class="poem-bio-body">
                        ${bioContentHTML}
                    </div>
                </div>
            </div>
        </div>
    `;

    // Show modal
    modal.classList.remove('hidden');
    setTimeout(() => {
        modal.classList.add('show');
    }, 10);
};

window.closeDesktopModal = function (e) {
    // Verifica clique fora do conteudo
    if (e && e.target.id !== 'desktop-poem-modal') return;

    const modal = document.getElementById('desktop-poem-modal');
    modal.classList.remove('show');

    // Stop audio
    const modalAudio = document.getElementById('audio-modal');
    if (modalAudio) {
        modalAudio.pause();
        currentPlayingAudio = null;
    }

    setTimeout(() => {
        modal.classList.add('hidden');
        document.getElementById('modal-col-left').innerHTML = '';
        document.getElementById('modal-col-right').innerHTML = '';
        // Restaura URL ao fechar
        try {
            window.history.pushState({ path: '/' }, '', '/');
        } catch (e) { }
    }, 300);
};

window.switchModalTab = function (tabId) {
    // Atualiza botões
    const buttons = document.querySelectorAll('#desktop-poem-modal .modal-tab-btn');
    buttons.forEach(btn => {
        if (btn.getAttribute('onclick').includes(tabId)) {
            btn.classList.add('active');
        } else {
            btn.classList.remove('active');
        }
    });

    // Atualiza painéis
    const panes = document.querySelectorAll('#desktop-poem-modal .modal-tab-pane');
    panes.forEach(pane => {
        if (pane.id === tabId) {
            pane.style.display = 'block';
            // Força o reflow para a animação fade-in rodar novamente se necessário
            void pane.offsetWidth;
            pane.classList.add('active');
            
            // Faz o scroll voltar para o topo ao trocar de aba
            const colRight = document.getElementById('modal-col-right');
            if (colRight) colRight.scrollTop = 0;
            
        } else {
            pane.style.display = 'none';
            pane.classList.remove('active');
        }
    });
};

window.navigateModal = function (direction, autoPlay = false) {
    const modal = document.getElementById('desktop-poem-modal');
    const currentIndex = parseInt(modal.getAttribute('data-current-index'), 10);

    if (isNaN(currentIndex)) return;

    const newIndex = currentIndex + direction;
    if (newIndex >= 0 && newIndex < poemasData.length) {
        // Pausa áudio atual se houver
        const modalAudio = document.getElementById('audio-modal');
        if (modalAudio) {
            modalAudio.pause();
            currentPlayingAudio = null;
        }

        // Abre o novo poema diretamente
        openDesktopModal(poemasData[newIndex].id);

        if (autoPlay) {
            setTimeout(() => {
                const playBtn = document.querySelector('#modal-col-left .play-pause-btn');
                if (playBtn) {
                    togglePlayPause(playBtn, 'modal');
                }
            }, 300);
        }
    }
};

document.addEventListener('keydown', function (event) {
    if (event.key === "Escape") {
        const modal = document.getElementById('desktop-poem-modal');
        if (modal && modal.classList.contains('show')) {
            closeDesktopModal();
        }
    } else if (event.key === "ArrowLeft") {
        const modal = document.getElementById('desktop-poem-modal');
        if (modal && modal.classList.contains('show')) {
            navigateModal(-1);
        }
    } else if (event.key === "ArrowRight") {
        const modal = document.getElementById('desktop-poem-modal');
        if (modal && modal.classList.contains('show')) {
            navigateModal(1);
        }
    } else if (event.key === " " || event.code === "Space") {
        // Prevent default spacebar scrolling if modal is open or audio is playing
        const modal = document.getElementById('desktop-poem-modal');
        if (modal && modal.classList.contains('show')) {
            event.preventDefault();
            const playBtn = document.querySelector('#modal-col-left .play-pause-btn');
            if (playBtn) {
                togglePlayPause(playBtn, 'modal');
            }
        } else if (currentPlayingAudio) {
            event.preventDefault();
            const id = currentPlayingAudio.id.replace('audio-', '');
            const playBtn = document.querySelector(`#poema-${id} .play-pause-btn`);
            if (playBtn) {
                togglePlayPause(playBtn, id);
            }
        }
    }
});




window.switchCardTab = function (btn, poemId, tabName) {
    const card = document.getElementById(`poema-${poemId}`);
    if (!card) return;

    // Atualiza botões
    const buttons = card.querySelectorAll('.card-tab-btn');
    buttons.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    // Alterna painéis
    const panePoema = document.getElementById(`card-tab-poema-${poemId}`);
    const paneBio = document.getElementById(`card-tab-bio-${poemId}`);

    if (tabName === 'poema') {
        if (panePoema) {
            panePoema.style.display = 'block';
            panePoema.classList.add('active');
        }
        if (paneBio) {
            paneBio.style.display = 'none';
            paneBio.classList.remove('active');
        }
    } else {
        if (paneBio) {
            paneBio.style.display = 'block';
            paneBio.classList.add('active');
        }
        if (panePoema) {
            panePoema.style.display = 'none';
            panePoema.classList.remove('active');
        }
    }
};

window.navigateCardPoem = function (currentId, direction) {
    const cards = Array.from(document.querySelectorAll('.poem-card'));
    const visibleCards = cards.filter(c => !c.classList.contains('hidden'));
    const currentIndex = visibleCards.findIndex(c => c.id === `poema-${currentId}`);
    if (currentIndex === -1) return;

    const newIndex = currentIndex + direction;
    if (newIndex >= 0 && newIndex < visibleCards.length) {
        const nextCard = visibleCards[newIndex];
        const nextId = nextCard.id.replace('poema-', '');

        // Pausa áudio atual se estiver tocando
        let wasPlaying = false;
        if (currentPlayingAudio && !currentPlayingAudio.paused) {
            wasPlaying = true;
            currentPlayingAudio.pause();
            const prevPlayBtn = document.querySelector(`#poema-${currentId} .play-pause-btn i`);
            if (prevPlayBtn) prevPlayBtn.className = 'fa-solid fa-play';
            currentPlayingAudio = null;
        }

        // Abre o próximo poema na sanfona
        const header = nextCard.querySelector('.poem-header');
        if (header) {
            if (!nextCard.classList.contains('expanded')) {
                togglePoem(header);
            } else {
                const headerEl = document.querySelector('.header');
                const headerHeight = headerEl ? headerEl.offsetHeight : 0;
                const y = nextCard.getBoundingClientRect().top + window.scrollY - headerHeight - 20;
                window.scrollTo({ top: y, behavior: 'smooth' });
            }
        }

        // Se estava tocando, inicia a reprodução do próximo após rolagem
        if (wasPlaying) {
            setTimeout(() => {
                const playBtn = nextCard.querySelector('.play-pause-btn');
                if (playBtn) {
                    togglePlayPause(playBtn, nextId);
                }
            }, 650);
        }
    }
};

window.toggleDesktopSidebar = function() {
    const layoutWrapper = document.querySelector('.layout-wrapper');
    if (!layoutWrapper) return;
    layoutWrapper.classList.toggle('sidebar-collapsed');
};

// ==========================================
// Open Bio in Modal directly
// ==========================================
window.openBioInModal = function(poemId) {
    if (window.innerWidth <= 900) {
        // Se estiver no celular, expande a sanfona e ativa a aba de biografia
        const poemCard = document.getElementById(`poema-${poemId}`);
        if (poemCard) {
            if (!poemCard.classList.contains('expanded')) {
                const header = poemCard.querySelector('.poem-header');
                if (header) window.togglePoem(header);
            }
            const bioBtn = poemCard.querySelector('.card-tab-btn[onclick*="\'bio\'"]');
            if (bioBtn) {
                switchCardTab(bioBtn, poemId, 'bio');
            }
            poemCard.scrollIntoView({behavior: "smooth", block: "start"});
        }
    } else {
        // Se for desktop, abre o modal de poema na aba de biografia
        openDesktopModal(poemId);
        setTimeout(() => {
            switchModalTab('modal-tab-bio');
        }, 50);
    }
};

// ==========================================
// Universal Supporter Contact Modal (ACIC, DCOM, DTTV)
// ==========================================
const supportersData = {
    acic: {
        title: "ACIC Cássia",
        subtitle: "Associação Comercial e Industrial",
        logo: "assets/images/logo-acic.webp",
        desc: "Acompanhe as novidades e eventos da Associação Comercial e Industrial de Cássia:",
        contactIcon: "fa-brands fa-instagram",
        contactDisplay: "@aciccassia",
        copyValue: "@aciccassia",
        copyLabel: "Copiar @perfil",
        copyToast: "Perfil da ACIC copiado: @aciccassia",
        actionBtnClass: "btn-instagram",
        actionIcon: "fa-brands fa-instagram",
        actionLabel: "Abrir Instagram",
        actionUrl: "https://www.instagram.com/aciccassia/?hl=es"
    },
    dcom: {
        title: "DCOM Informática",
        subtitle: "Tecnologia & Comunicação",
        logo: "assets/images/logo-dcom.webp",
        desc: "Entre em contato ou copie o telefone para falar com a equipe:",
        contactIcon: "fa-solid fa-phone",
        contactDisplay: "(35) 9768-0605",
        copyValue: "(35) 9768-0605",
        copyLabel: "Copiar Número",
        copyToast: "Telefone da DCOM copiado: (35) 9768-0605",
        actionBtnClass: "btn-whatsapp",
        actionIcon: "fa-brands fa-whatsapp",
        actionLabel: "Conversar no WhatsApp",
        actionUrl: "https://wa.me/553597680605"
    },
    dttv: {
        title: "DTTV Cássia",
        subtitle: "Canal & Transmissão ao Vivo",
        logo: "assets/images/logo-dttv.webp",
        desc: "Assista às transmissões e conteúdos culturais de Cássia e região:",
        contactIcon: "fa-brands fa-youtube",
        contactDisplay: "@DTTVAOVIVO",
        copyValue: "@DTTVAOVIVO",
        copyLabel: "Copiar @canal",
        copyToast: "Canal da DTTV copiado: @DTTVAOVIVO",
        actionBtnClass: "btn-youtube",
        actionIcon: "fa-brands fa-youtube",
        actionLabel: "Assistir no YouTube",
        actionUrl: "https://www.youtube.com/@DTTVAOVIVO"
    }
};

let currentSupporterKey = null;

window.openSupporterModal = function (key, e) {
    if (e) {
        e.preventDefault();
        e.stopPropagation();
    }
    const data = supportersData[key];
    if (!data) return;

    currentSupporterKey = key;
    const modal = document.getElementById('supporter-contact-modal');
    if (!modal) return;

    // Preenche dados
    const logoEl = document.getElementById('supporter-logo');
    const titleEl = document.getElementById('supporter-title');
    const subEl = document.getElementById('supporter-subtitle');
    const descEl = document.getElementById('supporter-desc');
    const iconEl = document.getElementById('supporter-contact-icon');
    const dispEl = document.getElementById('supporter-contact-display');
    const copyLabel = document.getElementById('supporter-copy-label');
    const actionLink = document.getElementById('supporter-action-link');
    const actionIcon = document.getElementById('supporter-action-icon');
    const actionLabel = document.getElementById('supporter-action-label');

    if (logoEl) { logoEl.src = data.logo; logoEl.alt = data.title; }
    if (titleEl) titleEl.textContent = data.title;
    if (subEl) subEl.textContent = data.subtitle;
    if (descEl) descEl.textContent = data.desc;
    if (iconEl) iconEl.className = data.contactIcon;
    if (dispEl) dispEl.textContent = data.contactDisplay;
    if (copyLabel) copyLabel.textContent = data.copyLabel;

    if (actionLink) {
        actionLink.href = data.actionUrl;
        actionLink.className = `supporter-action-btn ${data.actionBtnClass}`;
    }
    if (actionIcon) actionIcon.className = data.actionIcon;
    if (actionLabel) actionLabel.textContent = data.actionLabel;

    // Reset botão de cópia
    const copyBtn = document.getElementById('supporter-copy-btn');
    if (copyBtn) copyBtn.classList.remove('copied');

    modal.classList.remove('hidden');
    void modal.offsetWidth; // Força reflow para transição suave
    modal.classList.add('show');
};

window.closeSupporterModal = function (e) {
    if (e) e.stopPropagation();
    const modal = document.getElementById('supporter-contact-modal');
    if (!modal) return;
    modal.classList.remove('show');
    setTimeout(() => {
        modal.classList.add('hidden');
    }, 250);
};

window.copySupporterContact = function () {
    if (!currentSupporterKey || !supportersData[currentSupporterKey]) return;
    const data = supportersData[currentSupporterKey];
    const val = data.copyValue;

    const onCopied = () => {
        const copyLabel = document.getElementById('supporter-copy-label');
        const copyBtn = document.getElementById('supporter-copy-btn');
        if (copyLabel) copyLabel.textContent = "Copiado com sucesso!";
        if (copyBtn) copyBtn.classList.add('copied');
        if (typeof showToast === 'function') {
            showToast(data.copyToast);
        }
        setTimeout(() => {
            if (copyLabel) {
                copyLabel.textContent = data.copyLabel;
            }
            if (copyBtn) copyBtn.classList.remove('copied');
        }, 2800);
    };

    if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(val).then(onCopied).catch(() => {
            fallbackCopySupporter(val, onCopied);
        });
    } else {
        fallbackCopySupporter(val, onCopied);
    }
};

function fallbackCopySupporter(text, callback) {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.select();
    try {
        document.execCommand('copy');
        if (callback) callback();
    } catch (err) {
        if (typeof showToast === 'function') {
            showToast("Copiado: " + text);
        }
    }
    document.body.removeChild(textarea);
}

// Fechamento de modais com tecla ESC
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        const supModal = document.getElementById('supporter-contact-modal');
        if (supModal && supModal.classList.contains('show')) {
            closeSupporterModal();
            return;
        }
        const desktopModal = document.getElementById('desktop-poem-modal');
        if (desktopModal && desktopModal.classList.contains('show')) {
            closeDesktopModal();
        }
    }
});

