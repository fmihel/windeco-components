import React from 'react';

const FastIcon = React.forwardRef(({ icon, onClick, className = '' }, ref) => (
    <svg
        aria-hidden="true"
        focusable="false"
        data-prefix="fas"
        data-icon={icon['data-icon']}
        className={`fast-icon svg-inline--fa ${icon.className} ${className}`} // сохраняем классы FA для стилей
        role="img"
        xmlns="http://www.w3.org/2000/svg"
        viewBox={icon.viewBox} // стандартный viewBox для faCaretDown
        width="1em" // подстраивается под fontSize как и FA
        height="1em"
        onClick={onClick}
        ref={ref}
        // style={{ cursor: 'pointer', display: 'inline-block', verticalAlign: '-0.125em' }}
    >
        {/* Структрура faCaretDown.icon[4] содержит строку Path */}
        <path
            fill="currentColor"
            d={icon.d}
        />
    </svg>
));

export { FastIcon };
