import React, { useEffect, useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';

import { theme } from '../js/theme.js';
import { FastIcon } from '../jsx/FastIcon.jsx';
import { fiSun } from '../icons/Sun.js';
import { fiMoon } from '../icons/Moon.js';

import { pages } from './pages.js';
import { Storage } from './common/Storage.js';

/**
 * Верхняя панель отладочного приложения:
 *  - раскрывающийся список навигации по страницам (dev/pages.js)
 *  - кнопка переключения темы (js/theme.js)
 */
function Header() {
    const navigate = useNavigate();
    const location = useLocation('');

    const [currentTheme, setCurrentTheme] = useState(theme.get());

    useEffect(() => theme.onChange((name) => setCurrentTheme(name)), []);

    const nav = (e) => {
        navigate(e.target.value);
    };

    const toggleTheme = () => {
        Storage.theme(theme.toggle());
    };

    const entries = Object.entries(pages);

    return (
        <header className="dev-header">
            <div className="dev-brand">
                windeco-components
                <span className="dev-brand-tag">dev</span>
            </div>

            <select
                className="dev-nav"
                value={location.pathname}
                onChange={nav}
                title="Навигация по страницам"
            >
                {entries.map(([path, { caption }]) => (
                    <option key={path} value={path}>
                        {caption}
                    </option>
                ))}
            </select>

            <button
                type="button"
                className="dev-theme-btn"
                onClick={toggleTheme}
                title={`Тема: ${currentTheme}`}
            >
                <FastIcon icon={currentTheme === 'dark' ? fiMoon : fiSun} />
            </button>
        </header>
    );
}

export default Header;
