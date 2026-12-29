/**
 * Обертка для измерения времени выполнения функции.
 * @param {Function} fn - Функция, которую нужно замерить.
 * @param {string} name - Имя для отображения в консоли (необязательно).
 * @returns {Function} - Оптимизированная копия вашей функции с логгером.
 */
export function profile(fn, name = fn.name || 'Anonymous') {
    return (...args) => {
        const start = performance.now();

        // Вызываем оригинальную функцию с переданными аргументами
        const result = fn(...args);

        const end = performance.now();
        const duration = end - start;

        // Красивый вывод в консоль: зеленый, если все ок, красный — если тормозит
        const color = duration > 1 ? '#ff4d4f' : '#52c41a';
        console.log(
            `%c[🚀 Profile: ${name}]%c выполнена за %c${duration.toFixed(4)} мс`,
            'font-weight: bold; color: #1890ff;',
            'color: inherit;',
            `font-weight: bold; color: ${color};`,
        );

        return result; // Возвращаем результат оригинальной функции
    };
}
