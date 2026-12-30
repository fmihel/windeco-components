import React, { useEffect } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';

import Header from './Header.jsx';
import pages from './pages.js';

/**
 * Корневой layout отладочного приложения.
 * Роуты строятся автоматически из карты dev/pages.js.
 */
function App() {
    const entries = Object.entries(pages);
    
    return (
        <div className="dev-app">
            <Header />

            <main className="dev-content">
                <Routes>
                    {entries.map(([path, { ReactComponent }]) => (
                        <Route
                            key={path}
                            path={path}
                            element={<ReactComponent />}
                        />
                    ))}

                    {/* неизвестный путь -> на главную */}
                    <Route path="*" element={<Navigate to="/" replace />} />
                </Routes>
            </main>
        </div>
    );
}

export default App;
