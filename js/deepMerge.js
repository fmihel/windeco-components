function deepMerge(target, ...sources) {
    // Если источников нет, возвращаем целевой объект
    if (!sources.length) return target;
    const source = sources.shift();

    // Проверяем, является ли значение обычным объектом (не null, не массивом)
    const isObject = (item) => item && typeof item === 'object' && !Array.isArray(item);

    if (isObject(target) && isObject(source)) {
        for (const key in source) {
            if (isObject(source[key])) {
                // Если свойства в обоих объектах — объекты, сливаем их рекурсивно
                if (!target[key]) Object.assign(target, { [key]: {} });
                deepMerge(target[key], source[key]);
            } else {
                // В противном случае просто копируем значение (включая массивы и примитивы)
                Object.assign(target, { [key]: source[key] });
            }
        }
    }

    // Рекурсивно обрабатываем оставшиеся источники
    return deepMerge(target, ...sources);
}

export default deepMerge;
