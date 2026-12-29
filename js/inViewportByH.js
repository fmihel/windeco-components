import { isCross } from './isCross';

function inViewportByH(container, element, margin = 0) {
    const containerRect = container.getBoundingClientRect();
    const elementRect = element.getBoundingClientRect();

    return isCross(containerRect.top - margin, containerRect.bottom + margin, elementRect.top, elementRect.bottom);
}

export { inViewportByH };
