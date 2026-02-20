// src/shared/components/layout/Footer.jsx

import { Link } from "react-router-dom";
import { Gavel } from "lucide-react";
import { useTheme } from "../../context/ThemeContext";

const Footer = () => {
    const { theme } = useTheme();
    const isDark = theme === "dark";

    return (
        <footer className={`border-t py-16 ${isDark ? "bg-[#111827] border-[#1E293B]" : "bg-gray-50 border-gray-200"}`}>
            <div className="max-w-7xl mx-auto px-6">
                <div className="grid md:grid-cols-4 gap-10 mb-12">
                    {/* Brand */}
                    <div className="md:col-span-1">
                        <Link to="/" className="flex items-center gap-2 text-lg font-bold mb-4">
                            <Gavel size={20} className="text-indigo-500" />
                            <span className={isDark ? "text-white" : "text-gray-900"}>BidMatrix</span>
                        </Link>
                        <p className={`text-sm leading-relaxed ${isDark ? "text-gray-500" : "text-gray-500"}`}>
                            The modern auction platform built for transparent, competitive, and secure bidding experiences.
                        </p>
                    </div>

                    {/* Platform */}
                    <div>
                        <h4 className={`text-sm font-semibold uppercase tracking-wider mb-4 ${isDark ? "text-gray-300" : "text-gray-700"}`}>Platform</h4>
                        <ul className="space-y-2.5">
                            {[
                                { label: "Browse Auctions", to: "/auctions" },
                                { label: "How It Works", to: "/" },
                                { label: "Sell on BidMatrix", to: "/register" },
                            ].map((link) => (
                                <li key={link.label}>
                                    <Link to={link.to} className={`text-sm transition ${isDark ? "text-gray-500 hover:text-indigo-400" : "text-gray-500 hover:text-indigo-600"}`}>
                                        {link.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Support */}
                    <div>
                        <h4 className={`text-sm font-semibold uppercase tracking-wider mb-4 ${isDark ? "text-gray-300" : "text-gray-700"}`}>Support</h4>
                        <ul className="space-y-2.5">
                            {["Help Center", "Contact Us", "Privacy Policy", "Terms of Service"].map((item) => (
                                <li key={item}>
                                    <span className={`text-sm cursor-default ${isDark ? "text-gray-500" : "text-gray-500"}`}>{item}</span>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Connect */}
                    <div>
                        <h4 className={`text-sm font-semibold uppercase tracking-wider mb-4 ${isDark ? "text-gray-300" : "text-gray-700"}`}>Connect</h4>
                        <ul className="space-y-2.5">
                            {["Twitter", "LinkedIn", "GitHub", "Discord"].map((item) => (
                                <li key={item}>
                                    <span className={`text-sm cursor-default ${isDark ? "text-gray-500" : "text-gray-500"}`}>{item}</span>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>

                {/* Bottom bar */}
                <div className={`pt-8 border-t flex flex-col md:flex-row justify-between items-center gap-4 ${isDark ? "border-[#1E293B]" : "border-gray-200"}`}>
                    <p className={`text-sm ${isDark ? "text-gray-600" : "text-gray-400"}`}>
                        &copy; {new Date().getFullYear()} BidMatrix. All rights reserved.
                    </p>
                    <p className={`text-xs ${isDark ? "text-gray-700" : "text-gray-400"}`}>
                        Crafted with care for the auction community
                    </p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
