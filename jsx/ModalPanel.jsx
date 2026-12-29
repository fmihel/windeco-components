import React from 'react';
import Modal from './Modal.jsx';

export default ({
    id = 'modal-panel',
    className = '',
    style = {},
    visible = true,
    onClickShadow = undefined,
    children,
    ...attrs
}) => {
    const doClickShadow = (...o) => {
        if (onClickShadow) {
            onClickShadow(...o);
        }
    };
    const doClick = (e) => {
        e.stopPropagation();
        // e.preventDefault();
        // return false;
    };
    return (
        <Modal
            id={id}
            visible={visible}
            className={className}
            onClick={doClickShadow}
            {...attrs}
        >
            <div
                modal-panel=''
                style={{ ...style }}
                onClick={doClick}
                onMouseDown={doClick}
            >
                {children}
            </div>
        </Modal>
    );
};
