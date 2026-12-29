import React from 'react';
import display from '../js/display';
import prepareAttr from './js/prepareAttr';

function Comment({
    id,
    visible = true,
    className = '',
    style = {},
    text,
    children,
    ...attrs
}) {
    return (
        <div
            comment=''
            {...id ? { id } : {}}
            className={`comment ${className}`}

            style= {{
                ...style,
                ...display(visible && (text || children)),
            }}

            {...prepareAttr(attrs)}
        >
            {text || children}
        </div>
    );
}

export default Comment;
