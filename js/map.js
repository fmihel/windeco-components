/* eslint-disable array-callback-return */
export default (o, callback) => {
    if (typeof o !== 'object' || o === null) {
        throw new Error(`o is ${typeof (o)}, must be object or array `);
    }

    if (Array.isArray(o)) {
        return o.map(callback);
    }
    const res = {};
    Object.keys(o).map((key) => {
        res[key] = callback(key, o[key]);
    });
    return res;
};
