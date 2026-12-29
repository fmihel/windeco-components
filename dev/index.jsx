import React from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';

// Стили библиотеки: переменные :root и агрегатор компонентов
import '../style/root.scss';
import '../style/index.scss';
// Стили самого отладочного приложения
import './styles/dev.scss';

import App from './App.jsx';

const container = document.getElementById('root');
const root = createRoot(container);

root.render(
    <BrowserRouter>
        <App />
    </BrowserRouter>,
);
