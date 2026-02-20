// src/pages/NotFound.jsx

import { Link } from "react-router-dom";
import { Home } from "lucide-react";
import { useTheme } from "../shared/context/ThemeContext";

const NotFound = () => {
    const { theme } = useTheme();
    const isDark = theme === "dark";

    return (
        <div className={`min-h-screen flex items-center justify-center px-4 ${isDark ? "bg-[#0B0F19]" : "bg-gray-50"}`}>
            <div className="text-center">
                <h1 className="text-8xl font-bold text-indigo-500 mb-4">404</h1>
                <h2 className={`text-2xl font-bold mb-2 ${isDark ? "text-white" : "text-gray-900"}`}>
                    Page Not Found
                </h2>
                <p className={`mb-8 max-w-md ${isDark ? "text-gray-400" : "text-gray-500"}`}>
                    The page you&apos;re looking for doesn&apos;t exist or has been moved.
                </p>
                <Link
                    to="/"
                    className="inline-flex items-center gap-2 px-6 py-3 bg-indigo-600 hover:bg-indigo-500 transition rounded-xl text-white font-medium"
                >
                    <Home size={18} />
                    Back to Home
                </Link>
            </div>
        </div>
    );
};

export default NotFound;
