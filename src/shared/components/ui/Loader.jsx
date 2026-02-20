// src/shared/components/ui/Loader.jsx

import { useTheme } from "../../context/ThemeContext";

const Loader = ({ size = "md", text = "Loading..." }) => {
    const { theme } = useTheme();
    const isDark = theme === "dark";

    const sizes = {
        sm: "h-6 w-6",
        md: "h-10 w-10",
        lg: "h-16 w-16",
    };

    return (
        <div className="flex flex-col items-center justify-center py-12 gap-4">
            <div
                className={`${sizes[size]} animate-spin rounded-full border-4 border-t-indigo-500 ${isDark ? "border-[#1F2937]" : "border-gray-200"}`}
            />
            {text && <p className={`text-sm ${isDark ? "text-gray-400" : "text-gray-500"}`}>{text}</p>}
        </div>
    );
};

export default Loader;
