import eq from './eq';

export default (newData, prevData, setState, strong = true) => {
    if (!eq(prevData, newData, strong)) {
        setState(newData);
        return true;
    }
    return false;
};
