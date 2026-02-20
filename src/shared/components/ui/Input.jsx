// src/shared/components/ui/Input.jsx

import { useTheme } from "../../context/ThemeContext";

const Input = ({
    label,
    error,
    type = "text",
    className = "",
    ...props
}) => {
    const { theme } = useTheme();
    const isDark = theme === "dark";

    const baseClasses = `
        w-full px-4 py-2.5 rounded-xl
        ${isDark ? "bg-[#1F2937] border-[#374151] text-white placeholder-gray-500" : "bg-white border-gray-300 text-gray-900 placeholder-gray-400"}
        border focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500
        transition-colors duration-200
        ${error ? "border-red-500" : ""}
        ${className}
    `;

    return (
        <div className="w-full">
            {label && (
                <label className={`block text-sm font-medium mb-1.5 ${isDark ? "text-gray-300" : "text-gray-700"}`}>
                    {label}
                </label>
            )}

            {type === "textarea" ? (
                <textarea className={baseClasses} rows={4} {...props} />
            ) : type === "select" ? (
                <select className={baseClasses} {...props} />
            ) : (
                <input type={type} className={baseClasses} {...props} />
            )}

            {error && <p className="mt-1 text-sm text-red-400">{error}</p>}
        </div>
    );
};

export default Input;
