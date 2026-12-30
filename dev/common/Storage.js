import { storage } from '../../js/storage';

const STORAGE_NAME = {
    theme: 'thm',
};

class Storage {
    static theme(name = undefined) {
        if (name !== undefined) {
            storage.set(STORAGE_NAME.theme, name);
        }
        return storage.get(STORAGE_NAME.theme, { default: 'light' });
    }
}

export { Storage };
