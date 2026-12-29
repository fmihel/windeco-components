/* eslint-disable eqeqeq */
/* eslint-disable camelcase */
const eqs = (a, b, strong) => (strong ? a === b : a == b);

// глубокое сравнение двух переменных по значение!!
// strong - true - без привидения типов, false - с привидением типов
const eq = (a, b, strong = true) => {
    if (eqs(a, b, strong)) {
        return true;
    }

    const typeA = Array.isArray(a) ? 'array' : typeof a;
    const typeB = Array.isArray(b) ? 'array' : typeof b;

    if (typeA !== typeB) {
        return false;
    }

    if (typeA === 'array') {
        if (a.length !== b.length) {
            return false;
        }

        for (let i = 0; i < a.length; i++) {
            if (!eq(a[i], b[i], strong)) {
                return false;
            }
        }

        return true;
    }

    if (typeA === 'object') {
        const keysA = Object.keys(a);
        const keysB = Object.keys(b);

        if (keysA.length !== keysB.length) {
            return false;
        }

        for (let i = 0; i < keysA.length; i++) {
            if (!(keysA[i] in b)) {
                return false;
            }

            if (!eq(a[keysA[i]], b[keysA[i]], strong)) {
                return false;
            }
        }
        return true;
    }

    return false;
};

export default eq;
