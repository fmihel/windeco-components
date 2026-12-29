import React, { useEffect, useState } from 'react';
import prepareAttr from './js/prepareAttr';

function Text({
    id,
    className = '',
    style = {},
    value = '',
    onChange,
    ...attrs
}) {
    const doChange = (o) => {
        if (onChange) {
            onChange({ id, value: o.target.value });
        }
    };

    return (
        <textarea
            {...id ? { id } : {}}
            className={`text ${className}`}
            {...style ? { style: { ...style } } : {}}
            value={value}
            onChange={doChange}
            {...prepareAttr(attrs)}
        />

    );
}

export default Text;
