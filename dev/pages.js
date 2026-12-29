import IndexPage from './pages/IndexPage.jsx';
import BtnPage from './pages/BtnPage.jsx';
import FastIconPage from './pages/FastIconPage.jsx';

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
};

export default pages;
