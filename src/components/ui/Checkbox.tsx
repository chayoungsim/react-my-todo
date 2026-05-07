interface CheckboxProps {
    id: string;
    checked: boolean;
    onChange: () => void;
    label?: React.ReactNode;
    disabled?: boolean;
    className?: string;
}

export default function Checkbox({ id, checked, onChange, label, disabled, className }: CheckboxProps) {
    return (
        <div className={`form-check ${className ?? ""}`.trim()}>
            <input
                type="checkbox"
                id={id}
                checked={checked}
                onChange={onChange}
                disabled={disabled}
            />
            <label htmlFor={id}>{label}</label>
        </div>
    );
}
