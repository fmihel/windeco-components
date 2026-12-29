import React, { useEffect, useState } from 'react';
import setAttrPure from './js/setAttrPure';
import prepareAttr from './js/prepareAttr';

function Group({
    caption = '',
    className = '',
    visible = true,
    children,
    ...attrs
}) {
    return (
        <div
            className={`group ${className || ''}`}
            group=''
            {...prepareAttr(attrs)}
            style={{ ...visible ? {} : { display: 'none' } }}
        >
            {(caption) && <div caption=''><span>{caption}</span></div>}
            <div content=''>{children}</div>
        </div>
    );
}

export default Group;
