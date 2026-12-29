import DOM from './DOM';
import abs from './abs';
import timer from './timer';

/** скролинг DOM элементов */
class scroll {
    static private = {
        story: {},
    };

    /** возвращает значение скролинга объекта или -1
     *  @param {string || DOM} селектор или объект DOM
     *  @returns {int} величина скролинга или -1 если не найден DOMs
    */
    static get(outer) {
        const dom = DOM(outer);

        return dom ? dom.scrollTop : -1;
    }

    /** скролирует элемент до значения value
     *  @param {string || DOM} селектор или объект DOM
     *  @param {int} величина скролинга
    */
    static to(outer, value) {
        const dom = DOM(outer);
        if (dom) {
            dom.scrollTop = value;
        }
    }

    /** скролирует элемент на самый верх
     *  @param {string || DOM} селектор или объект DOM
    */
    static top(outer) {
        scroll.to(outer, 0);
    }

    /** скролирует элемент в самый низ
     *  @param {string || DOM} селектор или объект DOM
    */
    static bottom(outer, params = {}) {
        const param = {
            animate: 0,
            onAfter: undefined,
            ...params,
        };
        const dom = DOM(outer);
        if (dom) {
            if (!param.animate) {
                dom.scrollTop = dom.scrollHeight;
                if (param.onAfter) {
                    param.onAfter({ scrollTop: dom.scrollTop });
                }
            } else {
                timer.step({
                    timeMSec: param.animate,
                    deltaMSec: 10,
                    changeParams: {
                        scrl: { from: dom.scrollTop, to: dom.scrollHeight },
                    },
                    onStep({ scrl }) {
                        dom.scrollTop = scrl;
                    },
                    onStop() {
                        if (param.onAfter) {
                            param.onAfter({ scrollTop: dom.scrollTop });
                        }
                    },
                });
            }
        }
    }

    /** сохраняет значение скролинга
     *  @param {string} селектор
    */
    static story(selector) {
        const dom = DOM(selector);
        if (dom) {
            scroll.private.story[selector] = dom.scrollTop;
        }
    }

    /** восстанавливает значение скролинга
     *  @param {string} селектор
    */
    static restory(selector) {
        const dom = DOM(selector);
        if (dom && selector in scroll.private.story) {
            scroll.to(dom, scroll.private.story[selector]);
        }
    }

    /** скролирует объект outer до момента, пока inner не окажется в области видимости */
    static toViewPort(outer, inner, param = {}) {
        const a = {
            off: 0,
            narrow: 0,
            marginTop: 0, // отступ от верхней границе внешней области (эффект смещения если outerTopOff>0 и outerBotomOff<0, или  сужени outerTopOff>0 и outerBotomOff>0 области видимости)
            marginBottom: 0, // отступ от нижней границе внешней области
            ...param,
        };
        const outerDOM = DOM(outer);
        const innerDOM = DOM(inner);
        if (outerDOM && innerDOM) {
            const posInner = abs(innerDOM);
            const posOuter = abs(outerDOM);

            posOuter.y += a.marginTop;
            posOuter.h -= a.marginBottom + a.marginTop;

            if (posInner.y < posOuter.y || posInner.y > (posOuter.y + posOuter.h - a.narrow)) {
                const delta = posInner.y - posOuter.y + scroll.get(outerDOM) - a.off;
                scroll.to(outerDOM, delta);
            }
        }
    }

    /** возвращает объект с признаками наличия/отсутствия горизонтальной и вертикальной полосы прокрутки
     * @param {object} DOM object
     * @return {vert:<bool>,horiz:<bool>}
     *
    */
    static haveScrollBar(dom) {
        return {
            horiz: dom.scrollWidth > dom.clientWidth,
            vert: dom.scrollHeight > dom.clientHeight,
        };
    }

    static getBottomMax(outer) {
        const dom = DOM(outer);
        return dom.scrollHeight - dom.clientHeight - 1;
    }

    static isBottom(outer, delta = 10) {
        const dom = DOM(outer);
        return scroll.getBottomMax(dom) - scroll.get(dom) <= delta;
    }

    static isTop(outer, delta = 10) {
        return scroll.get(outer) <= delta;
    }
}

export default scroll;
