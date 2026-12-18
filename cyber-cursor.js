// ==========================
// Plik: cyber-cursor.js
// ==========================
(function () {
    if (window.__cyberCursorLoaded) return;
    if (window.matchMedia && window.matchMedia('(pointer: coarse)').matches) return;
    window.__cyberCursorLoaded = true;

    const CLICKABLE_SELECTOR = 'a, button, input, textarea, select, [tabindex]:not([tabindex="-1"]), .btn, .cyber-btn';

    // --- CSS (bez nadpisywania zmiennych :root strony) ---
    const css = `
        * {
            cursor: none !important;
        }
        .cyber-cursor-module {
            position: fixed;
            top: 0;
            left: 0;
            width: 24px;
            height: 24px;
            border: 2px solid var(--highlight-color, #f36c00);
            border-radius: 0;
            pointer-events: none;
            z-index: 999999;
            opacity: 0;
            transform: translate(-50%, -50%);
            transition: width 0.15s ease-out, height 0.15s ease-out, background-color 0.15s ease-out, opacity 0.15s ease-out;
            mix-blend-mode: difference;
        }
        .cyber-cursor-module::after {
            content: '';
            position: absolute;
            top: 50%;
            left: 50%;
            width: 4px;
            height: 4px;
            background-color: var(--highlight-color, #f36c00);
            transform: translate(-50%, -50%);
            border-radius: 0;
        }
        .cyber-cursor-module.state-hover {
            width: 40px;
            height: 40px;
            background-color: rgba(243, 108, 0, 0.12);
            border-style: dashed;
        }
        .cyber-cursor-module.state-click {
            width: 16px;
            height: 16px;
            background-color: var(--highlight-color, #f36c00);
            border-style: solid;
        }
    `;

    // --- DYNAMIC STYLE INJECT ---
    if (!document.getElementById('cyber-cursor-style')) {
        const style = document.createElement('style');
        style.id = 'cyber-cursor-style';
        style.textContent = css;
        document.head.appendChild(style);
    }

    // --- LOGIC ---
    function activateCyberCursor() {
        if (!document.body || document.querySelector('.cyber-cursor-module')) return;

        const cursorNode = document.createElement('div');
        cursorNode.classList.add('cyber-cursor-module');
        document.body.appendChild(cursorNode);

        let rafId = null;
        let mouseX = 0;
        let mouseY = 0;

        document.addEventListener('mousemove', (event) => {
            mouseX = event.clientX;
            mouseY = event.clientY;
            cursorNode.style.opacity = '1';

            if (!rafId) {
                rafId = requestAnimationFrame(() => {
                    cursorNode.style.left = `${mouseX}px`;
                    cursorNode.style.top = `${mouseY}px`;
                    rafId = null;
                });
            }
        });

        document.addEventListener('mousedown', () => {
            cursorNode.classList.add('state-click');
        });

        document.addEventListener('mouseup', () => {
            cursorNode.classList.remove('state-click');
        });

        document.addEventListener('mouseover', (event) => {
            if (event.target && event.target.closest && event.target.closest(CLICKABLE_SELECTOR)) {
                cursorNode.classList.add('state-hover');
            }
        });

        document.addEventListener('mouseout', (event) => {
            const toElement = event.relatedTarget;
            if (!toElement || !toElement.closest || !toElement.closest(CLICKABLE_SELECTOR)) {
                cursorNode.classList.remove('state-hover');
            }
        });

        document.addEventListener('mouseleave', () => {
            cursorNode.style.opacity = '0';
        });

        document.addEventListener('mouseenter', () => {
            cursorNode.style.opacity = '1';
        });
    }

    if (document.readyState === 'complete' || (document.readyState === 'interactive' && document.body)) {
        activateCyberCursor();
    } else {
        document.addEventListener('DOMContentLoaded', activateCyberCursor);
    }

    if (!window.__cyberCursorSilent) {
        console.log('%c[SYSTEM] Niestandardowy Kursor został aktywowany. (cyber-cursor.js)', 'color: #f36c00; font-weight: bold;');
    }
})();
