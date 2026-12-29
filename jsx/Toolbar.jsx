import React from 'react';
import Btns from './Btns.jsx';
import display from '../js/display.js';
import prepareAttr from './js/prepareAttr.js';

function Toolbar({
    id,
    caption = '',
    className = '',
    buttons = [],
    onClick,
    children,
    ...attrs

}) {
    return (
        <div
            {...id ? { id } : {}}
            toolbar=''
            className={`toolbar ${className}`}
            {...prepareAttr(attrs)}
        >
            <div caption='' style={{ ...display(caption !== false) }}>
                {caption || children }
            </div>

            {buttons !== false && <Btns
                buttons={buttons}
                onClick={onClick}
            />}
        </div>
    );
}

export default Toolbar;
