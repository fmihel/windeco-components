import React, { useState } from 'react';

import { FastIcon } from '../../../jsx/FastIcon.jsx';

import { fiCaretDown } from '../../../icons/CaretDown.js';
import { fiChevronLeft } from '../../../icons/ChevronLeft.js';
import { fiCloudDownloadAlt } from '../../../icons/CloudDownloadAlt.js';
import { fiDownload } from '../../../icons/Download.js';
import { fiEllipsisH } from '../../../icons/EllipsisH.js';
import { fiExternalLinkAlt } from '../../../icons/ExternalLinkAlt.js';
import { fiExternalLinkSquareAlt } from '../../../icons/ExternalLinkSquareAlt.js';
import { fiPrint } from '../../../icons/Print.js';
import { fiShare } from '../../../icons/Share.js';
import { fiStar } from '../../../icons/Star.js';
import { fiSun } from '../../../icons/Sun.js';
import { fiMoon } from '../../../icons/Moon.js';
import './styles.scss';

const icons = {
    CaretDown: fiCaretDown,
    ChevronLeft: fiChevronLeft,
    CloudDownloadAlt: fiCloudDownloadAlt,
    Download: fiDownload,
    EllipsisH: fiEllipsisH,
    ExternalLinkAlt: fiExternalLinkAlt,
    ExternalLinkSquareAlt: fiExternalLinkSquareAlt,
    Print: fiPrint,
    Share: fiShare,
    Star: fiStar,
    Sun: fiSun,
    Moon: fiMoon,
};

/**
 * Страница отладки компонента ./jsx/FastIcon.jsx
 * Иконки берутся из папки ./icons
 */
function FastIconPage() {
    const [last, setLast] = useState('-');

    return (
        <div className="dev-page">
            <h1>FastIcon</h1>
            <p className="dev-note">
                Отладка компонента
                {' '}
                <code>./jsx/FastIcon.jsx</code>
                , иконки из
                {' '}
                <code>./icons</code>
            </p>

            <section className="dev-section">
                <h2>Все иконки</h2>
                <div className="dev-icons">
                    {Object.entries(icons).map(([name, icon]) => (
                        <div key={name} className="dev-icon-cell">
                            <FastIcon
                                icon={icon}
                                onClick={() => setLast(name)}
                            />
                            <span className="dev-icon-name">{name}</span>
                        </div>
                    ))}
                </div>
            </section>

            <section className="dev-section">
                <h2>Размеры (font-size)</h2>
                <div className="dev-row dev-sizes">
                    <span style={{ fontSize: '1rem' }}><FastIcon icon={fiStar} /></span>
                    <span style={{ fontSize: '1.5rem' }}><FastIcon icon={fiStar} /></span>
                    <span style={{ fontSize: '2rem' }}><FastIcon icon={fiStar} /></span>
                    <span style={{ fontSize: '3rem' }}><FastIcon icon={fiStar} /></span>
                </div>
            </section>

            <p className="dev-note">
                Последний клик:
                {' '}
                <b>{last}</b>
            </p>
        </div>
    );
}

export { FastIconPage };
