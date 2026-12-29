/* eslint-disable prefer-rest-params */
/* eslint-disable func-names */
/* eslint-disable no-restricted-globals */

// -----------------------------------------------------------------
// регистрируем событие onlocationchange, которое возникает на любое изменение адреса страницы
//
// пример использования:
//      window.addEventListener('locationchange', () => {
//          console.log('onlocationchange event occurred!');
//      });
//
// оригинал взят отсюда:
// https://dirask.com/posts/JavaScript-on-location-changed-event-on-url-changed-event-DKeyZj
// -----------------------------------------------------------------

(function () {
    const { pushState } = history;
    const { replaceState } = history;

    history.pushState = function () {
        pushState.apply(history, arguments);
        window.dispatchEvent(new Event('pushstate'));
        window.dispatchEvent(new Event('locationchange'));
    };

    history.replaceState = function () {
        replaceState.apply(history, arguments);
        window.dispatchEvent(new Event('replacestate'));
        window.dispatchEvent(new Event('locationchange'));
    };

    window.addEventListener('popstate', () => {
        window.dispatchEvent(new Event('locationchange'));
    });
}());
