/* eslint-disable prefer-destructuring */
import React, { useEffect, useState } from 'react';
import ReactDOM from 'react-dom';
import getScreenSize from '../js/screen';
import getRoot from './js/getRoot';
import display from '../js/display';
import prepareAttr from './js/prepareAttr';

function Modal({
    id,
    visible = true,
    className = '',
    onClick = undefined,
    children,
    ...attrs
}) {
    // const [attr, setAttr] = useState(undefined);
    const [screen, setScreen] = useState(getScreenSize());
    const [element] = useState(document.createElement('div'));

    const moveTop = () => {
        element.parentElement.insertBefore(element, null);
    };

    const resize = () => {
        if (visible) {
            setScreen(getScreenSize());
        }
    };

    const hideContextMenu = (e) => {
        e.preventDefault();
        return false;
    };

    useEffect(() => {
        getRoot().appendChild(element);
        return () => {
            getRoot().removeChild(element);
        };
    }, []);

    useEffect(() => {
        window.addEventListener('resize', resize);
        resize();

        if (visible) {
            moveTop();
        }
        return () => {
            window.removeEventListener('resize', resize);
        };
    }, [visible]);

    return ReactDOM.createPortal(
        <div
            id = {id}
            className={`modal ${className}`}
            style={{
                position: 'absolute',
                left: 0,
                top: 0,
                ...screen,
                ...display(visible),
            }}
            {...(visible ? { state: 'show' } : { state: 'hide' })}
            {...prepareAttr(attrs)}
            onContextMenu={ hideContextMenu }
        >
            <div
                shadow=''
                style={{
                    position: 'absolute',
                    left: 0,
                    top: 0,
                    ...screen,
                }}
                // onMouseUp={onClick}
                // onContextMenu={ hideContextMenu }
            >
            </div>
            <div
                modal-workplace=''
                style={{
                    position: 'absolute',
                    left: 0,
                    top: 0,
                    ...screen,
                }}
                onMouseDown={onClick}
                onContextMenu={ hideContextMenu }
            >
                {children}
            </div>
        </div>,
        element,
    );
}

export default Modal;
