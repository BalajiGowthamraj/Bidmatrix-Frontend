// src/shared/components/ui/Button.jsx

import { useTheme } from "../../context/ThemeContext";

const darkVariants = {
    primary: "bg-indigo-600 hover:bg-indigo-500 text-white shadow-lg shadow-indigo-500/20",
    secondary: "bg-[#1F2937] hover:bg-[#374151] text-white border border-[#374151]",
    outline: "border border-gray-600 hover:border-indigo-500 text-gray-300 hover:text-white",
    danger: "bg-red-600 hover:bg-red-500 text-white",
    ghost: "text-gray-400 hover:text-white hover:bg-[#1F2937]",
};

const lightVariants = {
    primary: "bg-indigo-600 hover:bg-indigo-500 text-white shadow-lg shadow-indigo-500/20",
    secondary: "bg-gray-100 hover:bg-gray-200 text-gray-800 border border-gray-200",
    outline: "border border-gray-300 hover:border-indigo-500 text-gray-600 hover:text-indigo-600",
    danger: "bg-red-600 hover:bg-red-500 text-white",
    ghost: "text-gray-500 hover:text-gray-900 hover:bg-gray-100",
};

const sizes = {
    sm: "px-3 py-1.5 text-sm",
    md: "px-5 py-2.5 text-sm",
    lg: "px-6 py-3 text-base",
};

const Button = ({
    children,
    variant = "primary",
    size = "md",
    className = "",
    disabled = false,
    loading = false,
    ...props
}) => {
    const { theme } = useTheme();
    const variantStyles = theme === "dark" ? darkVariants : lightVariants;

    return (
        <button
            className={`
                ${variantStyles[variant]}
                ${sizes[size]}
                rounded-xl font-medium transition-all duration-200
                disabled:opacity-50 disabled:cursor-not-allowed
                flex items-center justify-center gap-2
                ${className}
            `}
            disabled={disabled || loading}
            {...props}
        >
            {loading && (
                <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24" fill="none">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                </svg>
            )}
            {children}
        </button>
    );
};

export default Button;
