import React, { useEffect, useState } from 'react';
import { faTimes } from '@fortawesome/free-solid-svg-icons';
import ModalPanel from './ModalPanel.jsx';
import Toolbar from './Toolbar.jsx';
import prepareAttr from './js/prepareAttr';

export default ({
    id = 'dialog',
    className = '',
    style = {},
    visible = true,
    onClickClose = undefined,
    onClickFooter = undefined,
    header = false, // string || function || false
    footer = false, // object || array || false

    // footer = {
    //     ok: 'press me ..',
    //     cancel: { caption: 'cancel', icon: faDoorClosed },
    // },
    children,
    ...attrs
}) => {
    const doClickClose = () => {
        if (onClickClose) {
            onClickClose();
        }
    };
    const doClickFooter = (...o) => {
        if (onClickFooter) {
            onClickFooter(...o);
        }
    };

    return (
        <ModalPanel
            id={id}
            visible={visible}
            className={`modal-dialog ${className}`}
            style={{ ...style }}
            onClickShadow={doClickClose}
            {...prepareAttr(attrs)}
        >
            {(header !== false && typeof header === 'string') && <Toolbar
                buttons={{ close: { icon: faTimes, className: 'no-border flat ' } }}
                onClick={doClickClose}
                toolbar= 'top'
            >
                {header}
            </Toolbar>}

            {(header !== false && typeof header === 'function') && header()}

            <div dialog-content=''>
                {children}
            </div>
            {(footer !== false) && <Toolbar
                buttons = {footer}
                onClick={doClickFooter}
                toolbar='bottom'
            />}
        </ModalPanel>
    );
};
