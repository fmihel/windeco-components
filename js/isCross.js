// признак того, что отрезкт a1,b1  и a2,b2 пересекаются
function isCross(a1, b1, a2, b2) {
    const l1 = a1 < b1 ? a1 : b1;
    const r1 = a1 > b1 ? a1 : b1;
    const l2 = a2 < b2 ? a2 : b2;
    const r2 = a2 > b2 ? a2 : b2;
    return r1 >= l2 && r2 >= l1;
}

export { isCross };
