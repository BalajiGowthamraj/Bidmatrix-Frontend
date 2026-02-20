// features/auctions/components/AuctionCard.jsx

import { Link } from "react-router-dom";
import { formatCurrency } from "../../../shared/utils/formatCurrency";
import { timeRemaining } from "../../../shared/utils/formatDate";
import { Clock, TrendingUp, TrendingDown, Lock, Package } from "lucide-react";
import { useTheme } from "../../../shared/context/ThemeContext";

const typeConfig = {
  traditional: { label: "Traditional", icon: TrendingUp, color: "text-emerald-500 bg-emerald-500/10" },
  reverse: { label: "Reverse", icon: TrendingDown, color: "text-orange-500 bg-orange-500/10" },
  sealed: { label: "Sealed", icon: Lock, color: "text-purple-500 bg-purple-500/10" },
};

const AuctionCard = ({ auction }) => {
  const { theme } = useTheme();
  const isDark = theme === "dark";
  const product = auction.productId;
  const seller = auction.sellerId;
  const isEnded = auction.status === "ended" || new Date(auction.endTime) < new Date();
  const config = typeConfig[auction.auctionType] || typeConfig.traditional;
  const TypeIcon = config.icon;

  return (
    <Link to={`/auctions/${auction._id}`}>
      <div className={`border rounded-2xl overflow-hidden hover:border-indigo-500/30 hover:shadow-xl hover:shadow-indigo-500/5 transition-all duration-300 group ${
        isDark ? "bg-[#1F2937] border-[#1E293B]" : "bg-white border-gray-200 shadow-sm"
      }`}>
        {/* Image */}
        <div className={`h-48 relative overflow-hidden ${isDark ? "bg-[#111827]" : "bg-gray-100"}`}>
          {product?.images && product.images.length > 0 ? (
            <img
              src={product.images[0]}
              alt={product?.title}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center">
              <Package size={40} className={isDark ? "text-gray-600" : "text-gray-300"} />
            </div>
          )}

          <div className={`absolute top-3 right-3 text-xs font-medium px-2.5 py-1 rounded-full ${isEnded ? "bg-red-500/90 text-white" : "bg-emerald-500/90 text-white"}`}>
            {isEnded ? "Ended" : "Live"}
          </div>

          <div className={`absolute top-3 left-3 text-xs font-medium px-2.5 py-1 rounded-full flex items-center gap-1 backdrop-blur-sm ${config.color}`}>
            <TypeIcon size={12} />
            {config.label}
          </div>
        </div>

        {/* Content */}
        <div className="p-5">
          <h3 className={`text-lg font-semibold mb-1 truncate ${isDark ? "text-white" : "text-gray-900"}`}>
            {product?.title || "Untitled Product"}
          </h3>

          <p className={`text-xs mb-3 ${isDark ? "text-gray-500" : "text-gray-400"}`}>
            by {seller?.name || "Unknown Seller"}
          </p>

          <div className="flex items-center justify-between">
            <div>
              <p className={`text-xs ${isDark ? "text-gray-500" : "text-gray-400"}`}>Current Price</p>
              <p className="text-indigo-500 font-bold text-lg">
                {formatCurrency(auction.currentPrice)}
              </p>
            </div>

            {!isEnded && (
              <div className={`flex items-center gap-1 text-xs ${isDark ? "text-gray-400" : "text-gray-500"}`}>
                <Clock size={14} />
                {timeRemaining(auction.endTime)}
              </div>
            )}
          </div>
        </div>
      </div>
    </Link>
  );
};

export default AuctionCard;