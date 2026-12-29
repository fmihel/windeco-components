/* eslint-disable prefer-destructuring */
let _root;
export default () => {
    // eslint-disable-next-line no-use-before-define
    // if (!_root) _root = document.getElementById(Modal.global.idRoot) || document.getElementsByTagName('body')[0];
    if (!_root) {
        _root = document.getElementsByTagName('body')[0];
    }
    return _root;
};
