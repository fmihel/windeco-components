import React from 'react';
import display from '../js/display';
import prepareAttr from './js/prepareAttr';

function Description({
    caption = '',
    className,
    children,
    ...attrs
}) {
    return (
        <div
            className={`description ${className || ''}`}
            {...prepareAttr(attrs)}>
            <div caption='' style={{ ...display(caption) }}>{caption}</div>
            <div text=''>{children}</div>

        </div>
    );
}

export default Description;
