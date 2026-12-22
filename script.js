// Panel ustawień: tła, tekstury (dark/light), motyw i rozmycie karty
(function () {
    const BASE_IMG_URL = 'https://raw.githubusercontent.com/s-pro-v/links/refs/heads/main/assets/images/';
    const backgrounds = [
        { name: 'BG 0', url: `${BASE_IMG_URL}bg.jpg` },
        { name: 'BG 1', url: `${BASE_IMG_URL}bg1.jpg` },
        { name: 'BG 2', url: `${BASE_IMG_URL}bg2.jpg` },
        { name: 'BG 3', url: `${BASE_IMG_URL}bg3.jpg` },
        { name: 'BG 4', url: `${BASE_IMG_URL}bg4.jpg` },
        { name: 'BG 5', url: `${BASE_IMG_URL}bg5.jpg` },
        { name: 'BG 6', url: `${BASE_IMG_URL}bg6.jpg` },
        { name: 'BG 7', url: `${BASE_IMG_URL}bg7.jpg` },
        { name: 'BG 16', url: `${BASE_IMG_URL}bg16.png` },
        { name: 'HUD', url: `${BASE_IMG_URL}panel-hud-bg.jpg` },
        { name: 'Brak', url: '' }
    ];

    const surfaceTextures = [
        {
            name: 'Carbon',
            dark: 'https://www.transparenttextures.com/patterns/carbon-fibre-v2.png',
            light: 'https://www.transparenttextures.com/patterns/white-carbon.png'
        },
        {
            name: 'Mosaic',
            dark: 'https://www.transparenttextures.com/patterns/dark-mosaic.png',
            light: 'https://www.transparenttextures.com/patterns/light-mesh.png'
        },
        {
            name: 'Grid',
            dark: 'https://www.transparenttextures.com/patterns/grid-me.png',
            light: 'https://www.transparenttextures.com/patterns/grid-me.png'
        },
        {
            name: 'Cubes',
            dark: 'https://www.transparenttextures.com/patterns/cubes.png',
            light: 'https://www.transparenttextures.com/patterns/cubes.png'
        },
        { name: 'Brak', dark: '', light: '' }
    ];

    const btnTextures = [
        {
            name: 'Asfalt',
            dark: 'https://www.transparenttextures.com/patterns/asfalt-dark.png',
            light: 'https://www.transparenttextures.com/patterns/asfalt-light.png'
        },
        {
            name: 'Brushed',
            dark: 'https://www.transparenttextures.com/patterns/brushed-alum-dark.png',
            light: 'https://www.transparenttextures.com/patterns/brushed-alum.png'
        },
        {
            name: 'Linen',
            dark: 'https://www.transparenttextures.com/patterns/black-linen.png',
            light: 'https://www.transparenttextures.com/patterns/white-linen.png'
        },
        {
            name: 'Carbon',
            dark: 'https://www.transparenttextures.com/patterns/carbon-fibre.png',
            light: 'https://www.transparenttextures.com/patterns/subtle-grunge.png'
        },
        { name: 'Brak', dark: '', light: '' }
    ];

    let state = {
        bgIndex: parseInt(localStorage.getItem('selectedBgIndex') || '0', 10),
        surfaceIndex: parseInt(localStorage.getItem('selectedSurfaceIndex') || '0', 10),
        btnIndex: parseInt(localStorage.getItem('selectedBtnIndex') || '0', 10),
        blur: parseInt(localStorage.getItem('selectedCardBlur') || '16', 10)
    };

    if (isNaN(state.bgIndex) || state.bgIndex < 0 || state.bgIndex >= backgrounds.length) state.bgIndex = 0;
    if (isNaN(state.surfaceIndex) || state.surfaceIndex < 0 || state.surfaceIndex >= surfaceTextures.length) state.surfaceIndex = 0;
    if (isNaN(state.btnIndex) || state.btnIndex < 0 || state.btnIndex >= btnTextures.length) state.btnIndex = 0;
    if (isNaN(state.blur) || state.blur < 0 || state.blur > 32) state.blur = 16;

    function getMode() {
        return document.body.classList.contains('light-mode') ? 'light' : 'dark';
    }

    function applyBackground() {
        const bg = backgrounds[state.bgIndex];
        const isLight = getMode() === 'light';
        const overlay = isLight
            ? 'rgba(235, 235, 235, 0.78), rgba(235, 235, 235, 0.82)'
            : 'rgba(14, 14, 14, 0.72), rgba(14, 14, 14, 0.78)';
        document.body.style.backgroundImage = bg.url
            ? `linear-gradient(${overlay}), url("${bg.url}")`
            : 'none';
        localStorage.setItem('selectedBgIndex', String(state.bgIndex));
    }

    function applyTextures() {
        const mode = getMode();
        const surfUrl = surfaceTextures[state.surfaceIndex][mode];
        const btnUrl = btnTextures[state.btnIndex][mode];

        document.documentElement.style.setProperty('--surface-texture', surfUrl ? `url("${surfUrl}")` : 'none');
        document.documentElement.style.setProperty('--btn-texture', btnUrl ? `url("${btnUrl}")` : 'none');

        localStorage.setItem('selectedSurfaceIndex', String(state.surfaceIndex));
        localStorage.setItem('selectedBtnIndex', String(state.btnIndex));
    }

    function applyBlur() {
        document.documentElement.style.setProperty('--card-blur', `${state.blur}px`);
        localStorage.setItem('selectedCardBlur', String(state.blur));
        const blurValue = document.getElementById('blur-value');
        const blurRange = document.getElementById('settings-blur-range');
        if (blurValue) blurValue.textContent = String(state.blur);
        if (blurRange) blurRange.value = String(state.blur);
    }

    function syncActiveButtons() {
        const mode = getMode();
        document.querySelectorAll('[data-theme]').forEach((btn) => {
            btn.classList.toggle('active', btn.getAttribute('data-theme') === mode);
        });
        document.querySelectorAll('[data-bg-index]').forEach((btn) => {
            btn.classList.toggle('active', Number(btn.getAttribute('data-bg-index')) === state.bgIndex);
        });
        document.querySelectorAll('[data-surface-index]').forEach((btn) => {
            btn.classList.toggle('active', Number(btn.getAttribute('data-surface-index')) === state.surfaceIndex);
        });
        document.querySelectorAll('[data-btn-index]').forEach((btn) => {
            btn.classList.toggle('active', Number(btn.getAttribute('data-btn-index')) === state.btnIndex);
        });
    }

    function buildSettingsUI() {
        const bgGrid = document.getElementById('settings-bg-grid');
        if (bgGrid) {
            bgGrid.innerHTML = '';
            backgrounds.forEach((bg, index) => {
                const wrap = document.createElement('div');
                wrap.className = 'btn-bg settings-btn-wrap';
                const btn = document.createElement('button');
                btn.className = 'btn settings-bg-thumb';
                btn.setAttribute('data-bg-index', String(index));
                btn.title = bg.name;
                if (bg.url) {
                    btn.style.backgroundImage = `url("${bg.url}")`;
                } else {
                    btn.textContent = bg.name;
                }
                btn.addEventListener('click', () => {
                    state.bgIndex = index;
                    applyBackground();
                    syncActiveButtons();
                });
                wrap.appendChild(btn);
                bgGrid.appendChild(wrap);
            });
        }

        const surfGrid = document.getElementById('settings-surface-textures');
        if (surfGrid) {
            surfGrid.innerHTML = '';
            surfaceTextures.forEach((tex, index) => {
                const wrap = document.createElement('div');
                wrap.className = 'btn-bg settings-btn-wrap';
                const btn = document.createElement('button');
                btn.className = 'btn settings-opt-btn';
                btn.setAttribute('data-surface-index', String(index));
                btn.textContent = tex.name;
                btn.addEventListener('click', () => {
                    state.surfaceIndex = index;
                    applyTextures();
                    syncActiveButtons();
                });
                wrap.appendChild(btn);
                surfGrid.appendChild(wrap);
            });
        }

        const btnGrid = document.getElementById('settings-btn-textures');
        if (btnGrid) {
            btnGrid.innerHTML = '';
            btnTextures.forEach((tex, index) => {
                const wrap = document.createElement('div');
                wrap.className = 'btn-bg settings-btn-wrap';
                const btn = document.createElement('button');
                btn.className = 'btn settings-opt-btn';
                btn.setAttribute('data-btn-index', String(index));
                btn.textContent = tex.name;
                btn.addEventListener('click', () => {
                    state.btnIndex = index;
                    applyTextures();
                    syncActiveButtons();
                });
                wrap.appendChild(btn);
                btnGrid.appendChild(wrap);
            });
        }

        // Motyw w panelu ustawień
        document.querySelectorAll('[data-theme]').forEach((btn) => {
            btn.addEventListener('click', () => {
                const isDark = btn.getAttribute('data-theme') === 'dark';
                if (typeof window.applyAppTheme === 'function') {
                    window.applyAppTheme(isDark, true);
                }
            });
        });

        // Suwak rozmycia karty
        const blurRange = document.getElementById('settings-blur-range');
        if (blurRange) {
            blurRange.addEventListener('input', (e) => {
                state.blur = parseInt(e.target.value, 10);
                applyBlur();
            });
        }

        // Reset ustawień
        const resetBtn = document.getElementById('settings-reset');
        if (resetBtn) {
            resetBtn.addEventListener('click', () => {
                state = { bgIndex: 0, surfaceIndex: 0, btnIndex: 0, blur: 16 };
                if (typeof window.applyAppTheme === 'function') {
                    window.applyAppTheme(true, true);
                }
                applyBackground();
                applyTextures();
                applyBlur();
                syncActiveButtons();
            });
        }
    }

    // Otwieranie / zamykanie panelu ustawień
    const panel = document.getElementById('settings-panel');
    const backdrop = document.getElementById('settings-backdrop');
    const openBtn = document.getElementById('settings-toggle');
    const closeBtn = document.getElementById('settings-close');

    function setPanelOpen(isOpen) {
        if (!panel || !backdrop) return;
        panel.classList.toggle('open', isOpen);
        backdrop.classList.toggle('open', isOpen);
        panel.setAttribute('aria-hidden', String(!isOpen));
        backdrop.setAttribute('aria-hidden', String(!isOpen));
    }

    if (openBtn) openBtn.addEventListener('click', () => setPanelOpen(true));
    if (closeBtn) closeBtn.addEventListener('click', () => setPanelOpen(false));
    if (backdrop) backdrop.addEventListener('click', () => setPanelOpen(false));
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') setPanelOpen(false);
    });

    // Inicjalizacja
    buildSettingsUI();
    applyBackground();
    applyTextures();
    applyBlur();
    syncActiveButtons();

    window.addEventListener('themechange', () => {
        applyBackground();
        applyTextures();
        syncActiveButtons();
    });
})();
