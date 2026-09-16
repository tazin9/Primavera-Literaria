document.addEventListener('DOMContentLoaded', () => {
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
                    const offset = 100;
                    const elementPosition = targetPoem.getBoundingClientRect().top;
                    const offsetPosition = elementPosition + window.pageYOffset - offset;
                    
                    window.scrollTo({
                         top: offsetPosition,
                         behavior: 'smooth'
                    });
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
        
        card.innerHTML = `
            <div class="poem-header" onclick="togglePoem(this)">
                <h3 class="poem-title">${poem.title}</h3>
                
                <div class="poem-people">
                    <div class="person">
                        <img src="${poem.authorAvatar}" alt="Foto de ${poem.author}" class="person-avatar">
                        <span class="person-role">Autor</span>
                        <span class="person-name">${poem.author}</span>
                    </div>
                    <div class="person">
                        <img src="${poem.narratorAvatar}" alt="Foto de ${poem.narrator}" class="person-avatar">
                        <span class="person-role">Narrador</span>
                        <span class="person-name">${poem.narrator}</span>
                    </div>
                </div>
                <div class="expand-icon"><i class="fa-solid fa-chevron-down"></i></div>
            </div>
            
            <div class="poem-body">
                ${isComplete ? `
                <div class="voice-modulation">
                    <span></span><span></span><span></span><span></span><span></span>
                </div>
                
                <div class="poem-audio">
                    <div class="custom-audio-player">
                        <button class="audio-control-btn" onclick="event.stopPropagation(); rewindAudio(${poem.id}, 10)" title="Voltar 10s">
                            <i class="fa-solid fa-rotate-left"></i>
                        </button>
                        <button class="play-pause-btn" onclick="event.stopPropagation(); togglePlayPause(this, ${poem.id})">
                            <i class="fa-solid fa-play"></i>
                        </button>
                        <button class="audio-control-btn" onclick="event.stopPropagation(); forwardAudio(${poem.id}, 10)" title="Avançar 10s">
                            <i class="fa-solid fa-rotate-right"></i>
                        </button>
                        <div class="progress-container" onclick="event.stopPropagation(); seekAudio(event, this, ${poem.id})">
                            <div class="progress-track">
                                <div class="progress-bar"></div>
                            </div>
                        </div>
                        <span class="time-display">0:00 / 0:00</span>
                        <button class="audio-control-btn btn-loop" onclick="event.stopPropagation(); toggleLoop(this, ${poem.id})" title="Repetir">
                            <i class="fa-solid fa-repeat"></i>
                        </button>
                        <audio id="audio-${poem.id}" src="${poem.audioSrc}" preload="metadata"></audio>
                    </div>
                </div>
                ` : `
                <div style="text-align: center; padding: 20px; color: #777; font-style: italic;">
                    <i class="fa-solid fa-microphone-slash" style="font-size: 24px; margin-bottom: 10px; opacity: 0.5;"></i><br>
                    Áudio em gravação...
                </div>
                `}
                
                <div class="poem-text">
                    <p>${poem.text}</p>
                </div>
                
                <div class="interaction-bar">
                    <button class="interaction-btn btn-like" onclick="event.stopPropagation(); toggleLike(this, ${poem.id})">
                        <i class="fa-regular fa-heart"></i> <span class="like-count">0</span>
                    </button>
                    <button class="interaction-btn" onclick="event.stopPropagation(); toggleComments(this)">
                        <i class="fa-regular fa-comment"></i> Comentar
                    </button>
                    <button class="interaction-btn" onclick="event.stopPropagation(); sharePoem(${poem.id})">
                        <i class="fa-solid fa-share-nodes"></i> Compartilhar
                    </button>
                </div>
                
                <div class="comments-section hidden">
                    <div class="fb-comments" data-href="https://www.primaveraliteraria.com.br/${window.generateSlug(poem.title)}" data-width="100%" data-numposts="5"></div>
                </div>
            </div>
        `;
        
        const audioEl = card.querySelector('audio');
        if (audioEl) {
            audioEl.addEventListener('play', () => {
                if (typeof gtag !== 'undefined') {
                    gtag('event', 'play_poema', {
                        'poema_id': poem.id,
                        'poema_titulo': poem.title,
                        'poema_autor': poem.author
                    });
                }
            });
            
            // Continuous Play (Modo Podcast)
            audioEl.addEventListener('ended', () => {
                const btn = card.querySelector('.play-pause-btn i');
                if(btn) {
                    btn.className = 'fa-solid fa-play';
                }
                playNextPoem(poem.id);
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
        
        const searchTerm = searchInput ? searchInput.value.toLowerCase() : '';
        
        const filteredPoems = poemasData.filter(poem => {
            const matchAutor = autorSelecionado === 'all' || poem.author === autorSelecionado;
            const matchNarrador = narradorSelecionado === 'all' || poem.narrator === narradorSelecionado;
            const matchSearch = searchTerm === '' || 
                                poem.title.toLowerCase().includes(searchTerm) || 
                                poem.author.toLowerCase().includes(searchTerm) || 
                                poem.narrator.toLowerCase().includes(searchTerm);
            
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
    
    if(filterAutor) filterAutor.addEventListener('change', applyFilters);
    if(filterNarrador) filterNarrador.addEventListener('change', applyFilters);
    if(searchInput) searchInput.addEventListener('input', debounce(applyFilters, 300));
}

// Função chamada pelo botão "Limpar Filtros"
window.clearFilters = function() {
    document.getElementById('filter-autor').value = 'all';
    document.getElementById('filter-narrador').value = 'all';
    const searchInput = document.getElementById('filter-text');
    if (searchInput) searchInput.value = '';
    renderPoems(poemasData);
};

window.goToPoemas = function() {
    document.querySelector('.tab-btn[data-tab="tab-poemas"]').click();
};

// ==========================================================================
//   Audio Player Logic
// ==========================================================================
let currentPlayingAudio = null;

window.togglePlayPause = function(btn, id) {
    const audio = document.getElementById(`audio-${id}`);
    const icon = btn.querySelector('i');
    
    // Se há outro tocando, pausa
    if (currentPlayingAudio && currentPlayingAudio !== audio) {
        currentPlayingAudio.pause();
        const otherBtn = document.querySelector(`#poema-${currentPlayingAudio.id.replace('audio-','')} .play-pause-btn i`);
        if(otherBtn) otherBtn.className = 'fa-solid fa-play';
    }
    
    if (audio.paused) {
        audio.play().then(() => {
            icon.className = 'fa-solid fa-pause';
            currentPlayingAudio = audio;
        }).catch(err => console.error(err));
    } else {
        audio.pause();
        icon.className = 'fa-solid fa-play';
        currentPlayingAudio = null;
    }
};

window.seekAudio = function(e, container, id) {
    const audio = document.getElementById(`audio-${id}`);
    if(!audio.duration) return;
    
    const rect = container.getBoundingClientRect();
    const clickX = e.clientX - rect.left;
    const width = rect.width;
    const percent = clickX / width;
    
    audio.currentTime = percent * audio.duration;
};

window.rewindAudio = function(id, seconds) {
    const audio = document.getElementById(`audio-${id}`);
    if (audio) {
        audio.currentTime = Math.max(0, audio.currentTime - seconds);
    }
};

window.forwardAudio = function(id, seconds) {
    const audio = document.getElementById(`audio-${id}`);
    if (audio && audio.duration) {
        audio.currentTime = Math.min(audio.duration, audio.currentTime + seconds);
    }
};

window.toggleLoop = function(btn, id) {
    const audio = document.getElementById(`audio-${id}`);
    if (audio) {
        audio.loop = !audio.loop;
        btn.classList.toggle('active');
    }
};

window.formatTime = function(seconds) {
    if (isNaN(seconds) || !isFinite(seconds)) return "0:00";
    const min = Math.floor(seconds / 60);
    const sec = Math.floor(seconds % 60);
    return `${min}:${sec < 10 ? '0' : ''}${sec}`;
};

window.playNextPoem = function(currentId) {
    // Procura o próximo poema no DOM que está visível
    const cards = Array.from(document.querySelectorAll('.poem-card'));
    // Ignorar escondidos (se houver pesquisa)
    const visibleCards = cards.filter(c => !c.classList.contains('hidden'));
    
    const currentIndex = visibleCards.findIndex(c => c.id === `poema-${currentId}`);
    if (currentIndex !== -1 && currentIndex < visibleCards.length - 1) {
        const nextCard = visibleCards[currentIndex + 1];
        
        // Rolagem suave
        nextCard.scrollIntoView({ behavior: 'smooth', block: 'center' });
        
        // Expandir (se não estiver expandido)
        const header = nextCard.querySelector('.poem-header');
        if (header) {
            if (!nextCard.classList.contains('active')) {
                togglePoem(header);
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
        if(icon) icon.className = 'fa-solid fa-sun';
    }
}

window.toggleTheme = function() {
    const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
    const icon = document.querySelector('.theme-toggle i');
    
    if (isDark) {
        document.documentElement.removeAttribute('data-theme');
        localStorage.setItem('theme', 'light');
        if(icon) icon.className = 'fa-solid fa-moon';
    } else {
        document.documentElement.setAttribute('data-theme', 'dark');
        localStorage.setItem('theme', 'dark');
        if(icon) icon.className = 'fa-solid fa-sun';
    }
};

window.togglePoem = function(headerElement) {
    const card = headerElement.closest('.poem-card');
    const poemIdStr = card.id.replace('poema-', '');
    const poemId = parseInt(poemIdStr, 10);
    
    // Intercept desktop click
    if (window.innerWidth >= 900) {
        openDesktopModal(poemId);
        return;
    }
    
    // Fechar outros cards abertos (opcional, deixa a navegação mais limpa)
    document.querySelectorAll('.poem-card.expanded').forEach(c => {
        if (c !== card) c.classList.remove('expanded');
    });
    
    card.classList.toggle('expanded');
};

window.toggleLike = function(btn, poemId) {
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

window.toggleComments = function(btn) {
    const card = btn.closest('.poem-card');
    // Se o card não estiver expandido, expande primeiro
    if (!card.classList.contains('expanded')) {
        card.classList.add('expanded');
    }
    
    const commentsSection = card.querySelector('.comments-section');
    commentsSection.classList.toggle('hidden');
    
    // Força a renderização do widget do Facebook caso ele estivesse oculto
    if (!commentsSection.classList.contains('hidden') && typeof FB !== 'undefined') {
        FB.XFBML.parse();
    }
};

window.generateSlug = function(text) {
    return text.toString().toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "") // remove acentos
        .replace(/[^a-z0-9]+/g, "-") // troca espaços e caracteres não alfanuméricos por traço
        .replace(/(^-|-$)/g, ""); // remove traços sobrando nas pontas
};

window.sharePoem = function(id) {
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

window.showToast = function(message) {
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

window.goToPoemas = function() {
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
        const a = document.createElement('a');
        a.href = '#';
        a.textContent = poem.title;
        a.onclick = (e) => {
            e.preventDefault();
            goToSidebarPoem(poem.id);
            if(window.innerWidth <= 900) toggleSidebar();
        };
        li.appendChild(a);
        sidebarList.appendChild(li);
    });
}

window.goToSidebarPoem = function(id) {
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
                // Cálculo manual para garantir margem no topo
                const offset = 100; // 100px de respiro acima do card
                const elementPosition = targetPoem.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - offset;
                
                window.scrollTo({
                     top: offsetPosition,
                     behavior: 'smooth'
                });
                
                // Reajuste garantido após a animação de expansão da caixa terminar (600ms)
                setTimeout(() => {
                    const finalPosition = targetPoem.getBoundingClientRect().top + window.pageYOffset - offset;
                    window.scrollTo({
                        top: finalPosition,
                        behavior: 'smooth'
                    });
                }, 600);
                
            }, 50);
            
            card.style.transition = 'box-shadow 0.3s ease';
            card.style.boxShadow = '0 0 15px var(--spring-accent)';
            setTimeout(() => {
                card.style.boxShadow = '';
            }, 1500);
        }
    }, 100);
};

window.toggleSidebar = function() {
    const sidebar = document.getElementById('main-sidebar');
    const overlay = document.getElementById('sidebar-overlay');
    if(sidebar) sidebar.classList.toggle('open');
    if(overlay) overlay.classList.toggle('active');
};

// ==========================================================================
//   Desktop Modal Logic
// ==========================================================================

window.openDesktopModal = function(id) {
    const poemIndex = poemasData.findIndex(p => p.id === id);
    if (poemIndex === -1) return;
    
    const poem = poemasData[poemIndex];
    
    // Configura botões laterais de navegação
    const prevBtn = document.getElementById('modal-nav-prev');
    const nextBtn = document.getElementById('modal-nav-next');
    const prevTitle = document.getElementById('prev-poem-title');
    const nextTitle = document.getElementById('next-poem-title');
    
    if (poemIndex > 0) {
        prevBtn.classList.remove('hidden-nav');
        prevTitle.textContent = poemasData[poemIndex - 1].title;
    } else {
        prevBtn.classList.add('hidden-nav');
    }
    
    if (poemIndex < poemasData.length - 1) {
        nextBtn.classList.remove('hidden-nav');
        nextTitle.textContent = poemasData[poemIndex + 1].title;
    } else {
        nextBtn.classList.add('hidden-nav');
    }
    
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
        const otherBtn = document.querySelector(`#poema-${currentPlayingAudio.id.replace('audio-','')} .play-pause-btn i`);
        if (otherBtn) otherBtn.className = 'fa-solid fa-play';
        currentPlayingAudio = null;
    }

    const modal = document.getElementById('desktop-poem-modal');
    const colLeft = document.getElementById('modal-col-left');
    const colRight = document.getElementById('modal-col-right');
    
    const isComplete = poem.audioSrc && poem.audioSrc !== '';

    // Populate Left Column (Info, Audio, Interactions)
    colLeft.innerHTML = `
        <h3 class="poem-title">${poem.title}</h3>
        <div class="poem-people">
            <div class="person">
                <img src="${poem.authorAvatar}" alt="Foto de ${poem.author}" class="person-avatar">
                <div>
                    <div class="person-role">Autor</div>
                    <div class="person-name">${poem.author}</div>
                </div>
            </div>
            <div class="person">
                <img src="${poem.narratorAvatar}" alt="Foto de ${poem.narrator}" class="person-avatar">
                <div>
                    <div class="person-role">Narrador</div>
                    <div class="person-name">${poem.narrator}</div>
                </div>
            </div>
        </div>
        
        ${isComplete ? `
        <div class="voice-modulation" style="justify-content: center; margin-bottom: 15px; margin-top: auto;">
            <span></span><span></span><span></span><span></span><span></span>
        </div>
        <div class="poem-audio" style="margin-top: 0;">
            <div class="custom-audio-player">
                <button class="audio-control-btn" onclick="event.stopPropagation(); rewindAudio('modal', 10)" title="Voltar 10s">
                    <i class="fa-solid fa-rotate-left"></i>
                </button>
                <button class="play-pause-btn" onclick="event.stopPropagation(); togglePlayPause(this, 'modal')" title="Tocar/Pausar">
                    <i class="fa-solid fa-play"></i>
                </button>
                <button class="audio-control-btn" onclick="event.stopPropagation(); forwardAudio('modal', 10)" title="Avançar 10s">
                    <i class="fa-solid fa-rotate-right"></i>
                </button>
                <div class="progress-container" onclick="event.stopPropagation(); seekAudio(event, this, 'modal')">
                    <div class="progress-track">
                        <div class="progress-bar"></div>
                    </div>
                </div>
                <span class="time-display">0:00 / 0:00</span>
                <button class="audio-control-btn btn-loop" onclick="event.stopPropagation(); toggleLoop(this, 'modal')" title="Repetir">
                    <i class="fa-solid fa-repeat"></i>
                </button>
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
            <button class="interaction-btn" onclick="event.stopPropagation(); sharePoem(${poem.id})">
                <i class="fa-solid fa-share-nodes"></i> Compartilhar
            </button>
        </div>
        
        <hr style="border: 0; border-top: 1px solid var(--border-color); margin: 10px 0 20px;">
        <h4 style="margin-bottom: 15px;">Comentários</h4>
        <div class="fb-comments" data-href="https://www.primaveraliteraria.com.br/${window.generateSlug(poem.title)}" data-width="100%" data-numposts="5"></div>
    `;

    // Bind audio events for modal player
    if (isComplete) {
        const modalAudio = colLeft.querySelector('#audio-modal');
        const modulationSpans = colLeft.querySelectorAll('.voice-modulation span');
        
        modalAudio.addEventListener('timeupdate', () => {
            const progress = colLeft.querySelector('.progress-bar');
            const timeDisplay = colLeft.querySelector('.time-display');
            if (modalAudio.duration) {
                const percent = (modalAudio.currentTime / modalAudio.duration) * 100;
                progress.style.width = `${percent}%`;
                timeDisplay.textContent = `${formatTime(modalAudio.currentTime)} / ${formatTime(modalAudio.duration)}`;
            }
        });
        
        modalAudio.addEventListener('play', () => {
            colLeft.querySelector('.voice-modulation').classList.add('playing');
        });
        
        modalAudio.addEventListener('pause', () => {
            colLeft.querySelector('.voice-modulation').classList.remove('playing');
        });

        modalAudio.addEventListener('loadedmetadata', () => {
            const timeDisplay = colLeft.querySelector('.time-display');
            timeDisplay.textContent = `0:00 / ${formatTime(modalAudio.duration)}`;
        });
        
        // Modal doesn't play next automatically, just stops or loops
        modalAudio.addEventListener('ended', () => {
            const btn = colLeft.querySelector('.play-pause-btn i');
            if(btn) btn.className = 'fa-solid fa-play';
            colLeft.querySelector('.voice-modulation').classList.remove('playing');
            currentPlayingAudio = null;
        });
    }

    // Populate Right Column (Text and Comments)
    colRight.innerHTML = `
        <div class="poem-text">
            <p>${poem.text}</p>
        </div>
    `;

    // Show modal
    modal.classList.remove('hidden');
    setTimeout(() => {
        modal.classList.add('show');
    }, 10);
    
    // Parse FB comments
    if (typeof FB !== 'undefined') {
        FB.XFBML.parse(colRight);
    }
};

window.closeDesktopModal = function(e) {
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
        } catch(e) {}
    }, 300);
};

window.navigateModal = function(direction) {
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
    }
};

document.addEventListener('keydown', function(event) {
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
    }
});
