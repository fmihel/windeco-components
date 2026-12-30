import React from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';

// Стили самого отладочного приложения
import './styles/index.scss';

import App from './App.jsx';
import { theme } from '../js/theme.js';

import { Storage } from './common/Storage.js';

const container = document.getElementById('root');

const root = createRoot(container);
theme.set(Storage.theme());

root.render(
    <BrowserRouter>
        <App />
    </BrowserRouter>,
);
