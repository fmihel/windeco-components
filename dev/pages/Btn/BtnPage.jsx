import React, { useState } from 'react';
import { faStar, faPrint, faDownload } from '@fortawesome/free-solid-svg-icons';

import { Btn } from '../../../jsx/Btn.jsx';
import { Btns } from '../../../jsx/Btns.jsx';
import './styles.scss';
/**
 * Страница отладки компонента ./jsx/Btn.jsx
 */
function BtnPage() {
    const [last, setLast] = useState('-');

    const onClick = ({ id, caption }) => {
        setLast(`${id || caption}`);
    };

    return (
        <div className="dev-page">
            <h1>Btn</h1>
            <p className="dev-note">
                Отладка компонента
                {' '}
                <code>./jsx/Btn.jsx</code>
            </p>

            <section className="dev-section">
                <h2>Простая кнопка</h2>
                <div className="dev-row">
                    <Btn id="btn1" caption="Кнопка" onClick={onClick} />
                    <Btn id="btn2" caption="С иконкой" icon={faStar} onClick={onClick} />
                    <Btn id="btn3" caption="Иконка без текста" icon={faPrint} onClick={onClick} />
                </div>
            </section>

            <section className="dev-section">
                <h2>Состояния</h2>
                <div className="dev-row">
                    <Btn id="btn-disabled" caption="Disabled" disabled onClick={onClick} />
                    <Btn id="btn-hidden" caption="Hidden" visible={false} onClick={onClick} />
                    <Btn id="btn-primary" caption="primary" className="primary" onClick={onClick} />
                    <Btn id="btn-danger" caption="danger" className="danger" onClick={onClick} />
                    <Btn id="btn-flat" caption="flat" className="primary flat" icon={faDownload} onClick={onClick} />
                </div>
            </section>

            <section className="dev-section">
                <h2>Группа Btns</h2>
                <Btns
                    buttons={[
                        { id: 'b1', caption: 'Один', icon: faStar },
                        { id: 'b2', caption: 'Два' },
                        { id: 'b3', caption: 'Три', className: 'primary' },
                        { id: 'b4', caption: 'Off', disabled: true },
                    ]}
                    onClick={onClick}
                />
            </section>

            <p className="dev-note">
                Последний клик:
                {' '}
                <b>{last}</b>
            </p>
        </div>
    );
}

export { BtnPage };
