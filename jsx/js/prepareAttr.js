/* eslint-disable no-return-assign */
const EMPTY_OBJECT = {};
export default (attrs) => {
    if (!attrs) return EMPTY_OBJECT;

    const keys = Object.keys(attrs);
    if (keys.length === 0) return EMPTY_OBJECT;

    const out = {};
    for (let i = 0; i < keys.length; i++) {
        const key = keys[i];
        const val = attrs[key];
        out[key] = val === true ? '' : String(val);
    }

    return out;
};
