interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: "primary" | "outline" | "secondary" | "danger" | "filter" | "link";
    size?: "sm" | "md" | "lg";
}

export default function Button({ variant, size, className, children, ...rest }: ButtonProps) {
    const cls = [
        variant ? `btn-${variant}` : "",
        size    ? `btn-${size}`    : "",
        className ?? "",
    ].filter(Boolean).join(" ");

    return (
        <button {...rest} className={cls}>
            {children}
        </button>
    );
}
