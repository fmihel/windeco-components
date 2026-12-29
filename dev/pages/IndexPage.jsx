import React from 'react';

/**
 * Стартовая страница отладочного проекта.
 */
function IndexPage() {
    return (
        <div className="dev-page">
            <h1>windeco-components — dev</h1>
            <p>
                Отладочный проект для react-компонентов из папки
                {' '}
                <code>./jsx</code>
                .
            </p>
            <p>
                Выберите компонент в раскрывающемся списке навигации сверху.
                Каждому компоненту соответствует страница в
                {' '}
                <code>./dev/pages</code>
                .
            </p>
        </div>
    );
}

export default IndexPage;
