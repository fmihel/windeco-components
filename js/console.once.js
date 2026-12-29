/* eslint-disable func-names */
// AI generated
(function () {
    // Хранилище для уже вызванных строк кода
    const calledLines = new Set();

    console.once = function (...args) {
    // Создаем ошибку для получения стека вызовов
        const err = new Error();
        const stack = err.stack || '';

        // Разбиваем стек на строки
        const lines = stack.split('\n');

        // Ищем строку, которая вызвала console.once
        // Обычно lines[0] — это 'Error', lines[1] — сам метод once, lines[2] — место вызова
        const callerLine = lines[2] || lines[1] || '';

        // Если это место уже вызывалось, игнорируем
        if (calledLines.has(callerLine)) {
            return;
        }

        // Запоминаем место вызова и логируем
        calledLines.add(callerLine);
        console.log(...args);
    };
}());
