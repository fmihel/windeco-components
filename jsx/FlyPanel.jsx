/* eslint-disable consistent-return */
import React, {
    useLayoutEffect, useState, useRef, useCallback,
} from 'react';
import { createPortal } from 'react-dom';
import display from '../js/display';

export const FlyPanel = ({
    id,
    className = '',
    style = {},
    align = 'custom',
    width = 'auto',
    height = 'auto',
    left = 0,
    top = 0,
    stickTo,
    visible = true,
    children,
}) => {
    const panelRef = useRef(null);
    const [coords, setCoords] = useState({});

    // Оптимизация вызова через requestAnimationFrame, чтобы избежать скачков
    const updatePosition = useCallback(() => {
        if (align === 'custom') {
            setCoords({
                position: 'absolute',
                left,
                top,
                width: width === 'auto' ? undefined : width,
                height: height === 'auto' ? undefined : height,
            });
            return;
        }

        if (!stickTo) return;
        const target = document.querySelector(stickTo);
        if (!target) return;

        const rect = target.getBoundingClientRect();
        const { scrollX, scrollY } = window;
        const computedStyle = { position: 'absolute' };

        switch (align) {
        case 'stickOnTop':
            computedStyle.top = `${scrollY + rect.top - (panelRef.current?.offsetHeight || 0)}px`;
            computedStyle.left = `${scrollX + rect.left}px`;
            computedStyle.width = width === 'auto' ? `${rect.width}px` : width;
            computedStyle.height = height === 'auto' ? undefined : height;
            break;

        case 'stickOnBottom':
            computedStyle.top = `${scrollY + rect.bottom}px`;
            computedStyle.left = `${scrollX + rect.left}px`;
            computedStyle.width = width === 'auto' ? `${rect.width}px` : width;
            computedStyle.height = height === 'auto' ? undefined : height;
            break;

        case 'stickOnLeft':
            computedStyle.top = `${scrollY + rect.top}px`;
            computedStyle.left = `${scrollX + rect.left - (panelRef.current?.offsetWidth || 0)}px`;
            computedStyle.width = width === 'auto' ? undefined : width;
            computedStyle.height = height === 'auto' ? `${rect.height}px` : height;
            break;

        case 'stickOnRight':
            computedStyle.top = `${scrollY + rect.top}px`;
            computedStyle.left = `${scrollX + rect.right}px`;
            computedStyle.width = width === 'auto' ? undefined : width;
            computedStyle.height = height === 'auto' ? `${rect.height}px` : height;
            break;

        default:
            break;
        }

        setCoords(computedStyle);
    }, [align, left, top, width, height, stickTo]);

    useLayoutEffect(() => {
        updatePosition();

        if (align === 'custom' || !stickTo) return;

        const target = document.querySelector(stickTo);
        if (!target) return;

        let animationFrameId;
        // Защита от Loop Limit Exceeded в ResizeObserver
        const handleResize = () => {
            cancelAnimationFrame(animationFrameId);
            animationFrameId = requestAnimationFrame(() => {
                updatePosition();
            });
        };

        const resizeObserver = new ResizeObserver(handleResize);
        resizeObserver.observe(target);

        // Отслеживаем также ближайшего общего родителя, который может двигать stickTo
        if (target.parentElement) {
            resizeObserver.observe(target.parentElement);
        }
        if (panelRef.current) {
            resizeObserver.observe(panelRef.current);
        }

        // MutationObserver следит за изменением атрибутов и классов (например, свертывание соседних блоков)
        const mutationObserver = new MutationObserver(handleResize);
        mutationObserver.observe(document.body, {
            attributes: true,
            childList: true,
            subtree: true,
            attributeFilter: ['class', 'style'],
        });

        window.addEventListener('scroll', handleResize, { passive: true, capture: true });
        window.addEventListener('resize', handleResize);

        return () => {
            cancelAnimationFrame(animationFrameId);
            resizeObserver.disconnect();
            mutationObserver.disconnect();
            window.removeEventListener('scroll', handleResize, { capture: true });
            window.removeEventListener('resize', handleResize);
        };
    }, [align, stickTo, updatePosition, children]);

    const mergedStyle = {
        ...coords,
        ...style,
        ...display(visible),
    };

    return createPortal(
        <div id={id} ref={panelRef} className={`fly-panel ${className}`} style={mergedStyle}>
            {children}
        </div>,
        document.body,
    );
};
