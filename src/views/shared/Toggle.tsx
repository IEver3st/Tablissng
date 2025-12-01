import React from "react";

interface Props {
    checked: boolean;
    onChange: (checked: boolean) => void;
    label?: React.ReactNode;
    className?: string;
}

const Toggle: React.FC<Props> = ({ checked, onChange, label, className = "" }) => {
    return (
        <label className={`toggle-switch ${className}`}>
            <input
                type="checkbox"
                checked={checked}
                onChange={(e) => onChange(e.target.checked)}
            />
            <span className="slider round"></span>
            {label && <span className="toggle-label">{label}</span>}
        </label>
    );
};

export default Toggle;
