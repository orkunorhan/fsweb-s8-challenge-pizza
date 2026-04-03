// src/components/Checkbox.jsx
import React from 'react';

function Checkbox({ label, value, checked, onChange }) {
    return (
        <label className="container-checkbox">
            {label}
            <input
                type="checkbox"
                value={value}
                checked={checked}
                onChange={onChange}
            />
            <span className="checkmark-checkbox"></span>
        </label>
    );
}

export default Checkbox;
