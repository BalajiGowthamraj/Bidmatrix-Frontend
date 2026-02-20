import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { getAllAuctions } from "../../api/auction.api";
import { formatCurrency } from "../../shared/utils/formatCurrency";
import { timeRemaining } from "../../shared/utils/formatDate";
import { Clock, Package, ArrowRight, TrendingUp, Users, Timer } from "lucide-react";
import { useTheme } from "../../shared/context/ThemeContext";

const FeaturedAuctions = () => {
  const [auctions, setAuctions] = useState([]);
  const [loading, setLoading] = useState(true);
  const { theme } = useTheme();
  const isDark = theme === "dark";

  useEffect(() => {
    const fetchAuctions = async () => {
      try {
        const data = await getAllAuctions();
        const active = data.filter(
          (a) => a.status === "active" && new Date(a.endTime) > new Date()
        );
        setAuctions(active.slice(0, 6));
      } catch (err) {
        console.error("Failed to fetch auctions:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchAuctions();
  }, []);

  const typeLabels = {
    traditional: { label: "Traditional", color: "bg-indigo-500" },
    reverse: { label: "Reverse", color: "bg-emerald-500" },
    sealed: { label: "Sealed", color: "bg-amber-500" },
  };

  return (
    <section className={`py-28 ${isDark ? "bg-[#0B0F19]" : "bg-white"}`}>
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-16">
          <div>
            <span className={`inline-block px-4 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider mb-4 ${isDark ? "bg-green-500/10 text-green-400" : "bg-green-100 text-green-600"}`}>
              Live Now
            </span>
            <h2 className={`text-4xl md:text-5xl font-bold ${isDark ? "text-white" : "text-gray-900"}`}>
              Featured{" "}
              <span className="bg-linear-to-r from-indigo-500 to-cyan-500 bg-clip-text text-transparent">
                Auctions
              </span>
            </h2>
            <p className={`mt-3 text-lg ${isDark ? "text-gray-400" : "text-gray-600"}`}>
              Discover what's hot right now. Jump in before time runs out!
            </p>
          </div>
          <Link
            to="/auctions"
            className={`group flex items-center gap-2 font-medium transition ${isDark ? "text-indigo-400 hover:text-indigo-300" : "text-indigo-600 hover:text-indigo-500"}`}
          >
            View All Auctions
            <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        {/* Auction Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {loading
            ? Array.from({ length: 3 }).map((_, i) => (
              <div
                key={i}
                className={`rounded-2xl overflow-hidden border animate-pulse ${isDark ? "bg-[#1F2937] border-[#374151]" : "bg-gray-100 border-gray-200"}`}
              >
                <div className={`h-52 ${isDark ? "bg-[#111827]" : "bg-gray-200"}`} />
                <div className="p-6 space-y-4">
                  <div className={`h-5 rounded w-3/4 ${isDark ? "bg-[#111827]" : "bg-gray-200"}`} />
                  <div className={`h-4 rounded w-1/2 ${isDark ? "bg-[#111827]" : "bg-gray-200"}`} />
                  <div className={`h-11 rounded-xl ${isDark ? "bg-[#111827]" : "bg-gray-200"}`} />
                </div>
              </div>
            ))
            : auctions.length > 0
              ? auctions.map((auction) => {
                const typeInfo = typeLabels[auction.auctionType] || typeLabels.traditional;
                return (
                  <Link
                    key={auction._id}
                    to={`/auctions/${auction._id}`}
                    className={`group rounded-2xl overflow-hidden border transition-all hover:-translate-y-1 ${isDark ? "bg-[#1F2937] border-[#374151] hover:border-indigo-500/40 hover:shadow-xl hover:shadow-indigo-500/5" : "bg-white border-gray-200 hover:border-indigo-300 hover:shadow-xl hover:shadow-gray-200/50"}`}
                  >
                    {/* Image */}
                    <div className={`h-52 relative overflow-hidden ${isDark ? "bg-[#111827]" : "bg-gray-100"}`}>
                      {auction.productId?.images?.[0] ? (
                        <img
                          src={auction.productId.images[0]}
                          alt={auction.productId.title}
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center">
                          <Package size={48} className={isDark ? "text-gray-700" : "text-gray-300"} />
                        </div>
                      )}
                      {/* Auction type badge */}
                      <div className={`absolute top-3 left-3 px-2.5 py-1 rounded-lg text-white text-xs font-semibold ${typeInfo.color}`}>
                        {typeInfo.label}
                      </div>
                      {/* Timer badge */}
                      <div className="absolute top-3 right-3 px-2.5 py-1 rounded-lg bg-black/60 backdrop-blur-sm text-white text-xs font-medium flex items-center gap-1">
                        <Timer size={12} />
                        {timeRemaining(auction.endTime)}
                      </div>
                    </div>

                    {/* Content */}
                    <div className="p-5">
                      <h3 className={`text-lg font-semibold mb-1 ${isDark ? "text-white" : "text-gray-900"}`}>
                        {auction.productId?.title || "Premium Item"}
                      </h3>
                      <p className={`text-sm mb-4 line-clamp-1 ${isDark ? "text-gray-500" : "text-gray-500"}`}>
                        {auction.productId?.category || "General"}
                      </p>

                      <div className="flex items-center justify-between">
                        <div>
                          <p className={`text-xs ${isDark ? "text-gray-500" : "text-gray-400"}`}>Current Bid</p>
                          <p className="text-xl font-bold text-indigo-500">
                            {formatCurrency(auction.currentPrice)}
                          </p>
                        </div>
                        <div className={`flex items-center gap-1.5 text-xs ${isDark ? "text-gray-500" : "text-gray-400"}`}>
                          <TrendingUp size={14} />
                          <span>Active</span>
                        </div>
                      </div>

                      <div className={`mt-4 w-full py-2.5 rounded-xl text-center text-sm font-medium transition ${isDark ? "bg-indigo-600/20 text-indigo-400 group-hover:bg-indigo-600 group-hover:text-white" : "bg-indigo-50 text-indigo-600 group-hover:bg-indigo-600 group-hover:text-white"}`}>
                        Place Your Bid
                      </div>
                    </div>
                  </Link>
                );
              })
              : (
                <div className={`col-span-full text-center py-20 rounded-2xl border ${isDark ? "bg-[#1F2937] border-[#374151]" : "bg-gray-50 border-gray-200"}`}>
                  <Package size={48} className={`mx-auto mb-4 ${isDark ? "text-gray-600" : "text-gray-300"}`} />
                  <h3 className={`text-xl font-semibold mb-2 ${isDark ? "text-white" : "text-gray-900"}`}>No Active Auctions</h3>
                  <p className={`mb-6 ${isDark ? "text-gray-400" : "text-gray-500"}`}>
                    Check back soon or browse the full marketplace.
                  </p>
                  <Link
                    to="/auctions"
                    className="inline-flex items-center gap-2 px-6 py-3 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl font-medium transition"
                  >
                    Browse Auctions <ArrowRight size={18} />
                  </Link>
                </div>
              )}
        </div>
      </div>
    </section>
  );
};

export default FeaturedAuctions;