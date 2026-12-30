import React, { useState } from 'react';
import './styles.scss';
/**
 * Страница отладки компонента ./jsx/TEMPLATE_.jsx
 */
function TEMPLATE_Page() {
    return (
        <div className="dev-page">
            <h1>TEMPLATE_</h1>
            <p className="dev-note">
                Отладка компонента
                {' '}
                <code>./jsx/TEMPLATE_.jsx</code>
            </p>

            <section className="dev-section">
                <h2>header</h2>
                <div className="dev-row">
                    ...set objects in this
                </div>
            </section>
            <section className="dev-section">
                <h2>header</h2>
                <div className="dev-row">
                    ...set objects in this
                </div>
            </section>

            <p className="dev-note">
                ..note
            </p>
        </div>
    );
}

export { TEMPLATE_Page };
