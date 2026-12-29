import React from 'react';
import prepareAttr from './js/prepareAttr.js';

function Check({
    id,
    className = '',
    style = {},
    disabled,
    onClick,
    checked = false,
    ...attrs
}) {
    const doClick = () => {
        if (onClick && !disabled) {
            onClick({
                id,
                checked: !checked,
            });
        }
    };

    return (
        <div
            {...id ? { id } : {}}
            className={`check ${className}`}
            {...style ? { style: { ...style } } : {}}
            state={checked ? 'checked' : 'unchecked'}
            {...disabled ? { disabled: 'disabled' } : {}}
            {...prepareAttr(attrs)}
            onClick={doClick}
        >
            <div marker=''/>
        </div>
    );
}

export default Check;
