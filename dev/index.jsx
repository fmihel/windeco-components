import React from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';

// Стили библиотеки: переменные :root и агрегатор компонентов
import '../style/root.scss';
import '../style/index.scss';
// Стили самого отладочного приложения
import './styles/index.scss';

import App from './App.jsx';
import theme from '../js/theme.js';
import {Storage} from './common/Atorage.js';
const container = document.getElementById('root');
const root = createRoot(container   );


theme.set(Sto)
root.render(
    <BrowserRouter>
        <App />
    </BrowserRouter>,
);
