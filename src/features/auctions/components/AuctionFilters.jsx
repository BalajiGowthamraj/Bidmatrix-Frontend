// features/auctions/components/AuctionFilters.jsx

import { CATEGORIES, AUCTION_TYPES } from "../../../shared/utils/constants";
import { Search, SlidersHorizontal } from "lucide-react";
import { useTheme } from "../../../shared/context/ThemeContext";

const AuctionFilters = ({ filters, setFilters }) => {
  const { theme } = useTheme();
  const isDark = theme === "dark";

  const handleChange = (key, value) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
  };

  const clearFilters = () => {
    setFilters({
      category: "",
      auctionType: "",
      minPrice: "",
      maxPrice: "",
      search: "",
    });
  };

  const hasActiveFilters =
    filters.category || filters.auctionType || filters.minPrice || filters.maxPrice;

  const cardBg = isDark ? "bg-[#111827] border-[#1E293B]" : "bg-white border-gray-200 shadow-sm";
  const inputBg = isDark
    ? "bg-[#1F2937] border-[#374151] text-white placeholder-gray-500"
    : "bg-gray-50 border-gray-200 text-gray-900 placeholder-gray-400";
  const subText = isDark ? "text-gray-400" : "text-gray-500";

  return (
    <div className={`border rounded-2xl p-5 ${cardBg}`}>
      {/* Search */}
      <div className="relative mb-4">
        <Search size={18} className={`absolute left-3 top-1/2 -translate-y-1/2 ${isDark ? "text-gray-500" : "text-gray-400"}`} />
        <input
          type="text"
          placeholder="Search auctions..."
          value={filters.search || ""}
          onChange={(e) => handleChange("search", e.target.value)}
          className={`w-full pl-10 pr-4 py-2.5 rounded-xl border ${inputBg} focus:outline-none focus:border-indigo-500 transition-colors`}
        />
      </div>

      {/* Filter Row */}
      <div className="flex flex-wrap gap-3 items-center">
        <div className={`flex items-center gap-2 text-sm ${subText}`}>
          <SlidersHorizontal size={16} />
          Filters:
        </div>

        <select
          value={filters.category || ""}
          onChange={(e) => handleChange("category", e.target.value)}
          className={`px-3 py-2 rounded-xl border text-sm ${inputBg} focus:outline-none focus:border-indigo-500 transition-colors`}
        >
          <option value="">All Categories</option>
          {CATEGORIES.map((cat) => (
            <option key={cat} value={cat}>{cat}</option>
          ))}
        </select>

        <select
          value={filters.auctionType || ""}
          onChange={(e) => handleChange("auctionType", e.target.value)}
          className={`px-3 py-2 rounded-xl border text-sm ${inputBg} focus:outline-none focus:border-indigo-500 transition-colors`}
        >
          <option value="">All Types</option>
          {AUCTION_TYPES.map((t) => (
            <option key={t.value} value={t.value}>{t.label}</option>
          ))}
        </select>

        <input
          type="number"
          placeholder="Min Price"
          value={filters.minPrice || ""}
          onChange={(e) => handleChange("minPrice", e.target.value)}
          className={`w-28 px-3 py-2 rounded-xl border text-sm ${inputBg} focus:outline-none focus:border-indigo-500 transition-colors`}
        />

        <input
          type="number"
          placeholder="Max Price"
          value={filters.maxPrice || ""}
          onChange={(e) => handleChange("maxPrice", e.target.value)}
          className={`w-28 px-3 py-2 rounded-xl border text-sm ${inputBg} focus:outline-none focus:border-indigo-500 transition-colors`}
        />

        {hasActiveFilters && (
          <button
            onClick={clearFilters}
            className="text-xs text-indigo-500 hover:text-indigo-400 transition font-medium"
          >
            Clear Filters
          </button>
        )}
      </div>
    </div>
  );
};

export default AuctionFilters;