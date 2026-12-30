import React, { useState } from 'react';
import './styles.scss';
import { Edit } from '../../../jsx/Edit';
import Description from '../../../jsx/Description';
/**
 * Страница отладки компонента ./jsx/Edit.jsx
 */
function EditPage() {
    const [values, setValues] = useState({
        e1: '', e2: '', e3: '',
    });
    const doChange = (o) => {
        setValues((prev) => ({ ...prev, [o.id]: o.value }));
    };
    return (
        <div className="dev-page">
            <h1>Edit</h1>
            <p className="dev-note">
                Отладка компонента
                {' '}
                <code>./jsx/Edit.jsx</code>
            </p>

            <section className="dev-section">
                <h2>состояниея</h2>
                <div className="dev-row">
                    <Edit id="e1" onChange={doChange} value={values.e1} placeholder='type text'/>
                    <Edit id="e2" onChange={doChange} value={values.e2} disabled={true} placeholder='disabled'/>
                    <Edit id="e3" onChange={doChange} value={values.e3} required={true} placeholder='required'/>
                </div>
            </section>

            <section className="dev-section">
                <h2>description</h2>
                <div className="dev-row">
                    <Description caption='text with description...'>
                        <Edit id="e4" onChange={doChange} value={values.e1} placeholder='type text'/>
                    </Description>
                </div>
            </section>
        </div>
    );
}

export { EditPage };
