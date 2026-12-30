import IndexPage from './pages/IndexPage.jsx';
import { BtnPage } from './pages/Btn/BtnPage.jsx';
import { FastIconPage } from './pages/FastIcon/FastIconPage.jsx';
import { EditPage } from './pages/Edit/EditPage.jsx';

/**
 * Карта роутов отладочного приложения.
 *
 * Формат записи:
 *   '<PATH>': {
 *       caption: 'Название пункта меню',
 *       ReactComponent: КомпонентСтраницы,   // файл из ./dev/pages
 *   }
 *
 * Компонент страницы отлаживает соответствующий компонент из ./jsx.
 */
const pages = {
    '/': {
        caption: 'Главная',
        ReactComponent: IndexPage,
    },
    '/btn': {
        caption: 'Btn',
        ReactComponent: BtnPage,
    },
    '/fasticon': {
        caption: 'FastIcon',
        ReactComponent: FastIconPage,
    },
    '/edit': {
        caption: 'Edit',
        ReactComponent: EditPage,
    },
};

export { pages };
