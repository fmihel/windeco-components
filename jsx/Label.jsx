import React from 'react';
import prepareAttr from './js/prepareAttr';
// import setAttrPure from './js/setAttrPure';

function Label({
    forId,
    className = '',
    caption = '',
    style = {},
    children,
    ...attrs
}) {
    return (
        <div
            id={`label-${forId}`}
            className={`label ${className}`}
            style={style}
            {...prepareAttr(attrs)}
        >
            <label htmlFor={forId}>
                {caption}
            </label>
            <div labeled=''>
                {children}
            </div>
        </div>

    );
}

export default Label;
