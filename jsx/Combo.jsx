import React, { useEffect, useRef, useState } from 'react';
import ModalPanel from './ModalPanel.jsx';
import abs from '../js/abs.js';
import Item from './combo/Item.jsx';
import screen from '../js/screen.js';
import empty from '../js/empty';
import prepareAttr from './js/prepareAttr.js';

function Combo({
    id,
    className = '',
    style = {},
    list = [],
    onChange,
    select = [],
    heightItem = 33,
    placeholder = '- select -',
    ...attrs

}) {
    const [showList, setShowList] = useState(false);
    const [listPosition, setListPosition] = useState(false);
    const [currentText, setCurrentText] = useState(false);
    const ref = useRef();

    const reculcListPosition = () => {
        const coord = abs(ref.current);
        const scr = screen();
        const maxHeight = heightItem * list.length;
        const gap = 12;
        const outline = 2;

        const left = coord.x;
        let top = coord.y + coord.h;
        const width = coord.w;
        let height = maxHeight;

        if (top + maxHeight > scr.height) {
            if (coord.y - maxHeight > 0) {
                top = coord.y - maxHeight;
            } else if (scr.height - (coord.y + coord.h) > coord.y) {
                height = scr.height - (coord.y + coord.h);
            } else {
                top = 0;
                height = coord.y;
            }
        }

        if (top <= 0) {
            top += gap;
            height -= gap;
        } else if (top + height >= scr.height) {
            height -= gap;
        }

        top += outline * (top > coord.y ? 1 : -1);

        setListPosition({
            left, top, width, height,
        });
    };

    const doShowList = () => {
        if (list.length) {
            setShowList(true);
        }
    };
    const doHideList = () => {
        if (list.length) {
            setShowList(false);
        }
    };
    const doSelect = (o) => {
        if (onChange) {
            onChange(o);
        }
        doHideList();
    };
    useEffect(() => {
        if (showList) {
            if (ref.current && list) {
                reculcListPosition();
                window.addEventListener('resize', reculcListPosition);
                return () => {
                    window.removeEventListener('resize', reculcListPosition);
                };
            }
        } else {
            setListPosition(false);
        }
    }, [showList, ref, list]);

    useEffect(() => {
        if (list.length && select.length) {
            const find = list.find((it) => it.id === select[0]);
            if (!empty(find)) {
                setCurrentText(find.caption);
            }
        } else {
            setCurrentText(false);
        }
    }, [select, list]);

    return (
        <>
            <div
                ref={ref}
                {...id ? { id } : {}}
                className={`combo ${className}`}
                {...style ? { style: { ...style } } : {}}
                {...showList ? { opened: '' } : {}}
                {...select.length ? {} : { noselect: '' }}
                {...prepareAttr(attrs)}
                onClick={doShowList}
            >
                <div current='' >
                    {currentText === false ? placeholder : currentText}
                </div>
                <div btn-open-list=''>{'›'}</div>
            </div>
            <ModalPanel
                id={`combo-list${id ? `-${id}` : ''}`}
                className='combo-list'
                visible={showList}
                onClickShadow={doHideList}
                style={{
                    ...listPosition || { opacity: 0 },
                    position: 'absolute',
                }}
            >
                {list.map((item) => <Item
                    key={item.id}
                    id={item.id}
                    caption={item.caption}
                    item={item}
                    active={select.length && (select[0] === item.id)}
                    onClick = {doSelect}
                />)}
            </ModalPanel>
        </>
    );
}

export default Combo;
