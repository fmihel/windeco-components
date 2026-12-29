export default (bool, prop = {}) => {
    const p = {
        max: 1,
        min: 0,
        ...prop,
    };
    return { opacity: bool ? p.max : p.min };
};
