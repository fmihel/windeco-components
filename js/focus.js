import DOM from './DOM';

class Focus {
    current() {
        return document.activeElement;
    }

    set(selectorOrDOM) {
        DOM(selectorOrDOM).focus();
    }

    have(selectorOrDOM) {
        return DOM(selectorOrDOM) === this.current();
    }
}

export default new Focus();
