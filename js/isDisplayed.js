function isDisplayed(element) {
    // Если элемент не передан или это не DOM-узел, возвращаем false
    if (!element || !(element instanceof HTMLElement)) return false;

    // Ищем сам элемент или ближайшего предка с display: none
    // Селектор '[style*="display: none"]' не надежен, так как стиль может быть в CSS-классе.
    // Поэтому проверяем через честный обход родителей.
    let current = element;
    while (current) {
        if (window.getComputedStyle(current).display === 'none') {
            return false;
        }
        current = current.parentElement;
    }

    return true;
}

export { isDisplayed };
