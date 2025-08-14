const eventBus = document.createElement('div');
export function emit(event, detail) {
    eventBus.dispatchEvent(new CustomEvent(event, { detail }));
}
export function on(event, handler) {
    eventBus.addEventListener(event, handler);
}
export function saveToLocal(key, val) {
    localStorage.setItem(key, JSON.stringify(val));
}
export function loadFromLocal(key) {
    return JSON.parse(localStorage.getItem(key));
}
export function toggleStealthMode() {
    document.body.classList.toggle('stealth');
}
export function initStealthMode() {
    document.body.classList.remove('stealth');
}
