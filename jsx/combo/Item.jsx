import React from 'react';

function Item({
    id,
    caption,
    active,
    item,
    onClick,
}) {
    const doClick = () => {
        if (onClick) {
            onClick({ id, item });
        }
    };
    return (
        <div
            className='combo-item'
            combo-item=''
            {...active ? { active: '' } : {}}
            onClick={doClick}
        >
            {caption}
        </div>
    );
}
export default Item;
