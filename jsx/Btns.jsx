import React, { useEffect, useState } from 'react';
import Btn from './Btn.jsx';
import prepareAttr from './js/prepareAttr.js';
// import { profile } from '../js/profile.js';

const normalize = (btns) => {
    if (Array.isArray(btns)) {
        return btns.map((f, i) => ({
            ...f,
            id: f.id || `btn-${i}`,
            caption: f.caption || (f.icon ? false : (f.id || `btn-${i}`)),
        }));
    } if (typeof btns === 'object') {
        return Object.keys(btns).map((key) => {
            let f = btns[key];
            if (typeof f === 'string') {
                f = { caption: f };
            } else if (typeof f !== 'object') {
                f = { caption: '-undefined-' };
            }
            const id = f.id || key;
            return {
                ...f,
                id,
                caption: f.caption || (f.icon ? false : id),
            };
        });
    }
    return [];
};

// const profileNormalize = profile((data) => normalize(data), 'normalize');

function Btns({
    id = '',
    className = '',
    style = {},
    buttons: outerButtons = [],
    onClick = undefined,
    ...attrs
}) {
    // const buttons = profileNormalize(outerButtons);
    const buttons = normalize(outerButtons);
    const doClick = (o) => {
        const item = buttons.find((b) => b.id === o.id);

        if (item.onClick) {
            item.onClick({ ...o, item });
        } else if (onClick) {
            onClick({ ...o, item });
        }
    };
    // useEffect(() => {
    //     setButtons(normalize(outerButtons));
    // }, [outerButtons]);

    return (
        <div
            {...id ? { id } : {}}
            className={`btns ${className}`}
            btns=''
            style={style}
            {...prepareAttr(attrs)}
        >
            {buttons.map((b) => <Btn
                key={b.id}
                id={b.id}
                icon={b.icon}
                className={b.className}
                caption={b.caption}
                onClick={doClick}
                visible={b.visible === undefined ? true : b.visible}
                disabled={b.disabled === undefined ? false : b.disabled}
                title={b.title || ''}
            />)}
        </div>
    );
}

export default Btns;
