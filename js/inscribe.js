// AI generated
function inscribe({
    outer: {
        left, top, width: cW, height: cH,
    },
    inner: { width: tW, height: tH },
    margin = {
        top: 0, right: 0, bottom: 0, left: 0,
    },
    alignHoriz = 'center', // 'left', 'right', 'center' или число
    alignVert = 'center', // 'top', 'bottom', 'center' или число
}) {
    const solveAxis = (cPos, cSize, tSize, mStart, mEnd, align) => {
        let x;

        // 1. Определяем базовую позицию по типу выравнивания
        if (typeof align === 'number') {
            x = cPos + align;
        } else {
            switch (align) {
            case 'left': case 'top': x = cPos; break;
            case 'right': case 'bottom': x = cPos + cSize - tSize; break;
            case 'center': x = cPos + (cSize - tSize) / 2; break;
            default: x = cPos;
            }
        }

        // 2. Применяем маргины (сдвиг)
        if (align === 'right' || align === 'bottom') x -= mEnd;
        else x += mStart;

        // 3. Корректировка (Fitting)
        const maxAllowedSize = cSize - mStart - mEnd;
        const finalSize = Math.min(tSize, maxAllowedSize); // Обрезаем, если больше контейнера

        const minLimit = cPos + mStart;
        const maxLimit = cPos + cSize - mEnd;

        // Сдвигаем, чтобы не вылезало за границы
        if (x < minLimit) x = minLimit;
        if (x + finalSize > maxLimit) x = maxLimit - finalSize;

        return { pos: x, size: finalSize };
    };

    const horizontal = solveAxis(left, cW, tW, margin.left, margin.right, alignHoriz);
    const vertical = solveAxis(top, cH, tH, margin.top, margin.bottom, alignVert);

    return {
        left: horizontal.pos,
        top: vertical.pos,
        width: horizontal.size,
        height: vertical.size,
    };
}

export default inscribe;
