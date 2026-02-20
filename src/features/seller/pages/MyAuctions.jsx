// src/features/seller/pages/MyAuctions.jsx

import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { getMyAuctions, closeAuction } from "../../../api/auction.api";
import MainLayout from "../../../shared/components/layout/MainLayout";
import Loader from "../../../shared/components/ui/Loader";
import Button from "../../../shared/components/ui/Button";
import { formatCurrency } from "../../../shared/utils/formatCurrency";
import { formatDateTime, timeRemaining } from "../../../shared/utils/formatDate";
import { Plus, Gavel, Clock, Trophy, CheckCircle } from "lucide-react";
import { useTheme } from "../../../shared/context/ThemeContext";
import toast from "react-hot-toast";

const MyAuctions = () => {
    const [auctions, setAuctions] = useState([]);
    const [loading, setLoading] = useState(true);
    const [filter, setFilter] = useState("all");
    const { theme } = useTheme();
    const isDark = theme === "dark";

    useEffect(() => {
        fetchAuctions();
    }, []);

    const fetchAuctions = async () => {
        setLoading(true);
        try {
            const data = await getMyAuctions();
            setAuctions(data);
        } catch (err) {
            toast.error("Failed to load auctions");
        } finally {
            setLoading(false);
        }
    };

    const handleCloseAuction = async (id) => {
        if (!confirm("Are you sure you want to close this auction and finalize the winner? An email will be sent to the winning bidder.")) return;

        try {
            const result = await closeAuction(id);
            toast.success(result.message || "Auction closed successfully");
            if (result.emailSent) {
                toast.success("Winner notification email sent!", { icon: "📧" });
            } else if (result.emailError) {
                toast.error(`Auction closed but email failed: ${result.emailError}`);
            }
            fetchAuctions();
        } catch (err) {
            toast.error(err.response?.data?.message || "Failed to close auction");
        }
    };

    const filtered = auctions.filter((a) => {
        if (filter === "active") return a.status === "active";
        if (filter === "ended") return a.status === "ended";
        return true;
    });

    const cardBg = isDark ? "bg-[#111827] border-[#1E293B]" : "bg-white border-gray-200 shadow-sm";
    const subText = isDark ? "text-gray-400" : "text-gray-500";
    const emptyIcon = isDark ? "text-gray-600" : "text-gray-300";

    return (
        <MainLayout>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                {/* Header */}
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
                    <div>
                        <h1 className="text-3xl font-bold tracking-tight flex items-center gap-3">
                            <div className="p-2 rounded-xl bg-linear-to-br from-indigo-500 to-indigo-600 text-white shadow-lg">
                                <Gavel size={22} />
                            </div>
                            My Auctions
                        </h1>
                        <p className={`${subText} mt-1`}>
                            Manage and track your auction listings
                        </p>
                    </div>
                    <Link to="/auctions/create">
                        <Button>
                            <Plus size={16} />
                            New Auction
                        </Button>
                    </Link>
                </div>

                {/* Filter Tabs */}
                <div className="flex gap-2 mb-6">
                    {["all", "active", "ended"].map((tab) => (
                        <button
                            key={tab}
                            onClick={() => setFilter(tab)}
                            className={`px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200 ${
                                filter === tab
                                    ? "bg-indigo-500/10 text-indigo-500 border border-indigo-500/30"
                                    : isDark
                                        ? "text-gray-400 hover:text-white border border-[#374151] hover:border-gray-500"
                                        : "text-gray-500 hover:text-gray-900 border border-gray-200 hover:border-gray-400"
                            }`}
                        >
                            {tab.charAt(0).toUpperCase() + tab.slice(1)}
                            {tab !== "all" && (
                                <span className="ml-1.5 text-xs">
                                    ({auctions.filter((a) =>
                                        tab === "active" ? a.status === "active" : a.status === "ended"
                                    ).length})
                                </span>
                            )}
                        </button>
                    ))}
                </div>

                {/* Content */}
                {loading ? (
                    <Loader text="Loading your auctions..." />
                ) : filtered.length === 0 ? (
                    <div className={`border rounded-2xl p-12 text-center ${cardBg}`}>
                        <div className={`w-16 h-16 mx-auto mb-4 rounded-2xl flex items-center justify-center ${isDark ? "bg-[#1F2937]" : "bg-gray-100"}`}>
                            <Gavel size={28} className={emptyIcon} />
                        </div>
                        <p className={`${subText} text-lg mb-1`}>No auctions found</p>
                        <p className={`text-sm ${isDark ? "text-gray-500" : "text-gray-400"} mb-4`}>
                            {filter !== "all" ? `No ${filter} auctions` : "Create your first auction to get started"}
                        </p>
                        <Link to="/auctions/create">
                            <Button variant="outline" size="sm">
                                Create Auction
                            </Button>
                        </Link>
                    </div>
                ) : (
                    <div className="space-y-4">
                        {filtered.map((auction) => {
                            const isActive =
                                auction.status === "active" && new Date(auction.endTime) > new Date();

                            return (
                                <div
                                    key={auction._id}
                                    className={`border rounded-2xl p-6 ${cardBg} hover:border-indigo-500/30 transition-all duration-200`}
                                >
                                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                                        <div className="flex-1">
                                            <div className="flex items-center gap-3 mb-2">
                                                <Link
                                                    to={`/auctions/${auction._id}`}
                                                    className="text-lg font-semibold hover:text-indigo-500 transition"
                                                >
                                                    {auction.productId?.title || "Untitled"}
                                                </Link>
                                                <span
                                                    className={`text-xs px-2.5 py-1 rounded-full font-medium ${
                                                        isActive
                                                            ? "bg-emerald-500/10 text-emerald-500"
                                                            : "bg-red-500/10 text-red-400"
                                                    }`}
                                                >
                                                    {isActive ? "Live" : "Ended"}
                                                </span>
                                                <span className={`text-xs px-2.5 py-1 rounded-full capitalize ${isDark ? "bg-[#1F2937] text-gray-400" : "bg-gray-100 text-gray-500"}`}>
                                                    {auction.auctionType}
                                                </span>
                                            </div>

                                            <div className={`flex flex-wrap gap-x-6 gap-y-1 text-sm ${subText}`}>
                                                <span>
                                                    Starting: {formatCurrency(auction.startingPrice)}
                                                </span>
                                                <span className="text-indigo-500 font-medium">
                                                    Current: {formatCurrency(auction.currentPrice)}
                                                </span>
                                                <span className="flex items-center gap-1">
                                                    <Clock size={14} />
                                                    {isActive
                                                        ? timeRemaining(auction.endTime)
                                                        : `Ended ${formatDateTime(auction.endTime)}`}
                                                </span>
                                            </div>

                                            {/* Winner Info */}
                                            {!isActive && auction.winnerId && (
                                                <div className="mt-3 flex items-center gap-2 text-sm">
                                                    <Trophy size={14} className="text-yellow-500" />
                                                    <span className="text-yellow-500 font-medium">
                                                        Winner: {auction.winnerId?.name || "Bidder"}
                                                    </span>
                                                    <span className={isDark ? "text-gray-500" : "text-gray-300"}>•</span>
                                                    <span className="text-emerald-500 font-medium">
                                                        {formatCurrency(auction.winningBid)}
                                                    </span>
                                                    <span className="flex items-center gap-1 text-emerald-400 text-xs ml-1">
                                                        <CheckCircle size={12} />
                                                        Email sent
                                                    </span>
                                                </div>
                                            )}
                                            {!isActive && !auction.winnerId && (
                                                <div className={`mt-3 text-sm ${isDark ? "text-gray-500" : "text-gray-400"}`}>
                                                    No bids were placed
                                                </div>
                                            )}
                                        </div>

                                        <div className="flex gap-2">
                                            <Link to={`/auctions/${auction._id}`}>
                                                <Button variant="secondary" size="sm">
                                                    View
                                                </Button>
                                            </Link>
                                            {isActive && (
                                                <Button
                                                    variant="danger"
                                                    size="sm"
                                                    onClick={() => handleCloseAuction(auction._id)}
                                                >
                                                    <CheckCircle size={14} />
                                                    Finalize
                                                </Button>
                                            )}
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

export default MyAuctions;
