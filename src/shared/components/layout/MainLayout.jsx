// src/shared/components/layout/MainLayout.jsx

import Navbar from "./Navbar";
import Footer from "./Footer";
import { Toaster } from "react-hot-toast";
import { useTheme } from "../../context/ThemeContext";

const MainLayout = ({ children }) => {
    const { theme } = useTheme();
    const isDark = theme === "dark";

    return (
        <div className={`min-h-screen flex flex-col ${isDark ? "bg-[#0B0F19] text-[#F9FAFB]" : "bg-gray-50 text-gray-900"}`}>
            <Toaster
                position="top-right"
                toastOptions={{
                    style: isDark
                        ? { background: "#1F2937", color: "#F9FAFB", border: "1px solid #374151" }
                        : { background: "#fff", color: "#111827", border: "1px solid #E5E7EB" },
                }}
            />
            <Navbar />
            <main className="flex-1">{children}</main>
            <Footer />
        </div>
    );
};

export default MainLayout;
