// src/shared/components/layout/Navbar.jsx

import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../../features/auth/hooks/useAuth";
import { useTheme } from "../../context/ThemeContext";
import { Gavel, LogOut, LayoutDashboard, ShoppingBag, Menu, X, Sun, Moon } from "lucide-react";
import { useState } from "react";

const Navbar = () => {
    const { user, logout } = useAuth();
    const { theme, toggleTheme } = useTheme();
    const isDark = theme === "dark";
    const navigate = useNavigate();
    const [mobileOpen, setMobileOpen] = useState(false);

    const handleLogout = () => {
        logout();
        navigate("/");
    };

    return (
        <nav className={`sticky top-0 z-40 backdrop-blur-xl border-b ${isDark ? "bg-[#0B0F19]/80 border-[#1E293B]" : "bg-white/80 border-gray-200"}`}>
            <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
                {/* Logo */}
                <Link to="/" className="flex items-center gap-2 text-xl font-bold">
                    <Gavel size={24} className="text-indigo-500" />
                    <span className={isDark ? "text-white" : "text-gray-900"}>BidMatrix</span>
                </Link>

                {/* Desktop Navigation */}
                <div className="hidden md:flex items-center gap-6">
                    <Link
                        to="/auctions"
                        className={`hover:text-indigo-500 transition text-sm font-medium ${isDark ? "text-gray-400" : "text-gray-600"}`}
                    >
                        Auctions
                    </Link>

                    {user ? (
                        <>
                            {user.role === "seller" && (
                                <Link
                                    to="/dashboard"
                                    className={`hover:text-indigo-500 transition text-sm font-medium flex items-center gap-1 ${isDark ? "text-gray-400" : "text-gray-600"}`}
                                >
                                    <LayoutDashboard size={16} />
                                    Dashboard
                                </Link>
                            )}

                            {user.role === "user" && (
                                <Link
                                    to="/my-bids"
                                    className={`hover:text-indigo-500 transition text-sm font-medium flex items-center gap-1 ${isDark ? "text-gray-400" : "text-gray-600"}`}
                                >
                                    <ShoppingBag size={16} />
                                    My Bids
                                </Link>
                            )}

                            <div className={`flex items-center gap-3 ml-4 pl-4 border-l ${isDark ? "border-[#1E293B]" : "border-gray-200"}`}>
                                {/* Theme toggle */}
                                <button
                                    onClick={toggleTheme}
                                    className={`p-2 rounded-lg transition ${isDark ? "text-gray-400 hover:text-yellow-400 hover:bg-[#1F2937]" : "text-gray-500 hover:text-indigo-600 hover:bg-gray-100"}`}
                                    title={isDark ? "Light mode" : "Dark mode"}
                                >
                                    {isDark ? <Sun size={18} /> : <Moon size={18} />}
                                </button>

                                <div className="text-sm">
                                    <p className={`font-medium ${isDark ? "text-white" : "text-gray-900"}`}>{user.name}</p>
                                    <p className={`text-xs capitalize ${isDark ? "text-gray-500" : "text-gray-400"}`}>{user.role}</p>
                                </div>
                                <button
                                    onClick={handleLogout}
                                    className={`p-2 rounded-lg transition ${isDark ? "text-gray-400 hover:text-red-400 hover:bg-[#1F2937]" : "text-gray-400 hover:text-red-500 hover:bg-gray-100"}`}
                                    title="Logout"
                                >
                                    <LogOut size={18} />
                                </button>
                            </div>
                        </>
                    ) : (
                        <div className="flex items-center gap-3">
                            {/* Theme toggle */}
                            <button
                                onClick={toggleTheme}
                                className={`p-2 rounded-lg transition ${isDark ? "text-gray-400 hover:text-yellow-400 hover:bg-[#1F2937]" : "text-gray-500 hover:text-indigo-600 hover:bg-gray-100"}`}
                                title={isDark ? "Light mode" : "Dark mode"}
                            >
                                {isDark ? <Sun size={18} /> : <Moon size={18} />}
                            </button>
                            <Link
                                to="/login"
                                className={`hover:text-indigo-500 transition text-sm font-medium ${isDark ? "text-gray-400" : "text-gray-600"}`}
                            >
                                Login
                            </Link>
                            <Link
                                to="/register"
                                className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 transition rounded-xl text-sm font-medium text-white"
                            >
                                Register
                            </Link>
                        </div>
                    )}
                </div>

                {/* Mobile Toggle */}
                <div className="md:hidden flex items-center gap-2">
                    <button
                        onClick={toggleTheme}
                        className={`p-2 rounded-lg transition ${isDark ? "text-gray-400 hover:text-yellow-400" : "text-gray-500 hover:text-indigo-600"}`}
                    >
                        {isDark ? <Sun size={20} /> : <Moon size={20} />}
                    </button>
                    <button
                        onClick={() => setMobileOpen(!mobileOpen)}
                        className={`hover:text-indigo-500 ${isDark ? "text-gray-400" : "text-gray-600"}`}
                    >
                        {mobileOpen ? <X size={24} /> : <Menu size={24} />}
                    </button>
                </div>
            </div>

            {/* Mobile Menu */}
            {mobileOpen && (
                <div className={`md:hidden border-t px-6 py-4 space-y-3 ${isDark ? "border-[#1E293B] bg-[#0B0F19]" : "border-gray-200 bg-white"}`}>
                    <Link
                        to="/auctions"
                        onClick={() => setMobileOpen(false)}
                        className={`block py-2 transition ${isDark ? "text-gray-400 hover:text-white" : "text-gray-600 hover:text-gray-900"}`}
                    >
                        Auctions
                    </Link>

                    {user ? (
                        <>
                            {user.role === "seller" && (
                                <Link
                                    to="/dashboard"
                                    onClick={() => setMobileOpen(false)}
                                    className={`block py-2 transition ${isDark ? "text-gray-400 hover:text-white" : "text-gray-600 hover:text-gray-900"}`}
                                >
                                    Dashboard
                                </Link>
                            )}
                            {user.role === "user" && (
                                <Link
                                    to="/my-bids"
                                    onClick={() => setMobileOpen(false)}
                                    className={`block py-2 transition ${isDark ? "text-gray-400 hover:text-white" : "text-gray-600 hover:text-gray-900"}`}
                                >
                                    My Bids
                                </Link>
                            )}
                            <button
                                onClick={() => {
                                    handleLogout();
                                    setMobileOpen(false);
                                }}
                                className="block text-red-400 hover:text-red-300 transition py-2"
                            >
                                Logout
                            </button>
                        </>
                    ) : (
                        <>
                            <Link
                                to="/login"
                                onClick={() => setMobileOpen(false)}
                                className={`block py-2 transition ${isDark ? "text-gray-400 hover:text-white" : "text-gray-600 hover:text-gray-900"}`}
                            >
                                Login
                            </Link>
                            <Link
                                to="/register"
                                onClick={() => setMobileOpen(false)}
                                className="block text-indigo-500 hover:text-indigo-400 transition py-2"
                            >
                                Register
                            </Link>
                        </>
                    )}
                </div>
            )}
        </nav>
    );
};

export default Navbar;
