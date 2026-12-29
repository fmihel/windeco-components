/* eslint-disable no-nested-ternary */
import React, { useState } from 'react';

function Edit({
    id,
    value,
    type = 'text',
    onChange = undefined,
    onKeyPress = undefined,
    onKeyUp = undefined,
    onKeyDown = undefined,

    className = '',
    style = {},

    placeholder = '',
    readonly = undefined,
    disabled = undefined,
    required = undefined,

    title = '',
    hint = '',
    visible = true,

    min = undefined, // for type = range or number
    max = undefined, // for type = range or number
    step = undefined, // for type = range or number
    minLength = 0,
    maxLength = 0,
    children,
    ...attrs
}) {
    const [focused, setFocused] = useState(false);
    const change = (o) => {
        if (onChange) {
            onChange({ id, value: o.target.value });
        } else {
            console.warn('Edit.onChange not set, define it..');
        }
    };
    const keyevent = (o, callback) => {
        if (callback) {
            callback({
                id,
                value: o.target.value,
                key: o.key,
                args: o,
            });
        }
    };

    // --------------------------------------------------------
    // Определяем итоговое значение для поля ввода напрямую из пропсов
    const displayValue = value !== undefined ? value : (children || '');
    const currentType = type === 'number' ? (focused ? 'number' : 'text') : type;
    const validationProps = {
        ...(min !== undefined && { min }),
        ...(max !== undefined && { max }),
        ...(step !== undefined && { step }),
        ...(minLength > 0 && { minLength }),
        ...(maxLength > 0 && { maxLength }),
    };
    // --------------------------------------------------------

    return (
        <>
            <input
                type={currentType}
                {...(id ? { id } : {})}
                className={`edit ${className}`}
                edit=''
                value={displayValue}
                onChange={change}
                onKeyUp={(e) => {
                    keyevent(e, onKeyUp);
                }}
                onKeyDown={(e) => {
                    keyevent(e, onKeyDown);
                    keyevent(e, onKeyPress);
                }}
                onFocus={() => setFocused(true)}
                onBlur = {() => setFocused(false)}
                style={{
                    ...style,
                    ...(visible ? {} : { display: 'none' }),
                }}
                {...(placeholder ? { placeholder } : {})}
                {...(disabled ? { disabled: true } : {})}
                {...(readonly ? { readOnly: 'readonly' } : {})}
                {...((required && `${value}`.length === 0) ? { required: true } : {})}

                {...validationProps}
                {...(title || hint ? { title: title || hint } : {})}
                {...('autoComplete' in attrs) ? {} : { autoComplete: 'off' }}
                {...attrs}

            />

        </>
    );
}

export default Edit;
