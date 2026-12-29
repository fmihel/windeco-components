import map from '../../js/map';
import setPure from '../../js/setPure';
/** в принцепе тоже что и setPure но предварительно преобразует значение true в пустую строку,
 * остальное приводит к строке */
export default (newAttrs, prevAttrs, setAttr) => {
    if (Object.keys(newAttrs).length) {
        setPure(
            map(newAttrs, (key, val) => (val === true ? '' : `${val}`)),
            prevAttrs,
            setAttr,
        );
    } else if (prevAttrs !== undefined) {
        setAttr(undefined);
    }
    return false;
};
