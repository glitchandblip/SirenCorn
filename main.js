import { toggleStealthMode, initStealthMode } from './utils.js';
window.addEventListener('DOMContentLoaded', () => {
    initStealthMode();
    document.getElementById('stealth-toggle').addEventListener('click', toggleStealthMode);
    const container = document.getElementById('widget-container');
    for (let i = 1; i <= 20; i++) {
        import(`./widgets/widget${i}.js`).then(module => container.appendChild(module.default()));
    }
    document.getElementById('mode-toggle').addEventListener('click', () => document.body.classList.toggle('mode-please'));
    document.addEventListener('keydown', e => { if (e.key === 'Escape') toggleStealthMode(); });
    let deferredPrompt;
    const installBtn = document.getElementById('install-btn');
    window.addEventListener('beforeinstallprompt', e => {e.preventDefault();deferredPrompt = e;installBtn.hidden = false;installBtn.onclick=()=>{installBtn.hidden=true;deferredPrompt.prompt();deferredPrompt=null;};});
});
