// src/features/auctions/pages/MyBids.jsx

import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { getMyBids } from "../../../api/bid.api";
import MainLayout from "../../../shared/components/layout/MainLayout";
import Loader from "../../../shared/components/ui/Loader";
import { formatCurrency } from "../../../shared/utils/formatCurrency";
import { formatDateTime } from "../../../shared/utils/formatDate";
import { ShoppingBag } from "lucide-react";
import { useTheme } from "../../../shared/context/ThemeContext";
import toast from "react-hot-toast";

const MyBids = () => {
    const [bids, setBids] = useState([]);
    const [loading, setLoading] = useState(true);
    const { theme } = useTheme();
    const isDark = theme === "dark";

    useEffect(() => {
        const fetchBids = async () => {
            try {
                const data = await getMyBids();
                setBids(data);
            } catch (err) {
                toast.error("Failed to load bids");
            } finally {
                setLoading(false);
            }
        };

        fetchBids();
    }, []);

    const cardBg = isDark ? "bg-[#111827] border-[#1E293B]" : "bg-white border-gray-200 shadow-sm";
    const subText = isDark ? "text-gray-400" : "text-gray-500";
    const emptyIcon = isDark ? "text-gray-600" : "text-gray-300";

    return (
        <MainLayout>
            <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                <h1 className="text-3xl font-bold tracking-tight flex items-center gap-3 mb-2">
                    <div className="p-2 rounded-xl bg-gradient-to-br from-indigo-500 to-indigo-600 text-white shadow-lg">
                        <ShoppingBag size={22} />
                    </div>
                    My Bids
                </h1>
                <p className={`${subText} mb-8`}>Track all the bids you&apos;ve placed.</p>

                {loading ? (
                    <Loader text="Loading your bids..." />
                ) : bids.length === 0 ? (
                    <div className={`border rounded-2xl p-12 text-center ${cardBg}`}>
                        <div className={`w-16 h-16 mx-auto mb-4 rounded-2xl flex items-center justify-center ${isDark ? "bg-[#1F2937]" : "bg-gray-100"}`}>
                            <ShoppingBag size={28} className={emptyIcon} />
                        </div>
                        <p className={`${subText} text-lg mb-1`}>No bids yet</p>
                        <p className={`text-sm mt-1 mb-4 ${isDark ? "text-gray-500" : "text-gray-400"}`}>
                            Start bidding on auctions to see them here.
                        </p>
                        <Link
                            to="/auctions"
                            className="inline-block px-6 py-2 bg-indigo-600 hover:bg-indigo-500 transition rounded-xl text-sm font-medium text-white"
                        >
                            Browse Auctions
                        </Link>
                    </div>
                ) : (
                    <div className="space-y-4">
                        {bids.map((bid) => {
                            const auction = bid.auctionId;
                            const isActive =
                                auction && auction.status === "active" && new Date(auction.endTime) > new Date();

                            return (
                                <div
                                    key={bid._id}
                                    className={`border rounded-2xl p-5 ${cardBg} hover:border-indigo-500/30 transition-all duration-200`}
                                >
                                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
                                        <div>
                                            <div className="flex items-center gap-3 mb-1">
                                                {auction ? (
                                                    <Link
                                                        to={`/auctions/${auction._id}`}
                                                        className="font-semibold hover:text-indigo-500 transition"
                                                    >
                                                        Auction #{auction._id?.slice(-6)}
                                                    </Link>
                                                ) : (
                                                    <span className={`font-semibold ${isDark ? "text-gray-500" : "text-gray-400"}`}>
                                                        Auction removed
                                                    </span>
                                                )}
                                                {auction && (
                                                    <span
                                                        className={`text-xs px-2.5 py-1 rounded-full font-medium ${
                                                            isActive
                                                                ? "bg-emerald-500/10 text-emerald-500"
                                                                : "bg-red-500/10 text-red-400"
                                                        }`}
                                                    >
                                                        {isActive ? "Active" : "Ended"}
                                                    </span>
                                                )}
                                            </div>
                                            <p className={`text-sm ${isDark ? "text-gray-500" : "text-gray-400"}`}>
                                                Bid placed on {formatDateTime(bid.createdAt)}
                                            </p>
                                        </div>
                                        <div className="text-right">
                                            <p className="text-indigo-500 font-bold text-lg">
                                                {formatCurrency(bid.amount)}
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                )}
            </div>
        </MainLayout>
    );
};

export default MyBids;
