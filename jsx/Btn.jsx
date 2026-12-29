import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import display from '../js/display';
import prepareAttr from './js/prepareAttr';

function Btn({
    id,
    caption,
    className = '',
    style = {},
    onClick,
    icon = undefined,
    disabled = false,
    visible = true,
    children,
    ...attrs

}) {
    const doClick = (e) => {
        if (onClick && !disabled) {
            onClick({ id, caption: caption || children });
        }
        e.stopPropagation();
    };

    return (
        <div
            {...id ? { id } : {}}
            className={`btn ${className}`}
            style={{ ...style, ...display(visible) }}

            {...disabled ? { disabled: 'disabled' } : {}}
            onClick={doClick}
            onKeyDown={doClick}
            tabIndex="0"
            {...prepareAttr(attrs)}
        >
            {(icon) && <div icon=''><FontAwesomeIcon icon={icon}/></div>}
            {((icon) && (caption || children)) && <div gap=''/>}
            {(caption || children) && <div caption=''>{caption || children}  </div>}
        </div>
    );
}

export default Btn;
