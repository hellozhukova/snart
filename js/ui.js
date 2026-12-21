export function setText(selector, text) {
    const element = document.querySelector(selector);
    element.textContent = text;
}