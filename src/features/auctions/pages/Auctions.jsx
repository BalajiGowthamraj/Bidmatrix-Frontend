// features/auctions/pages/Auctions.jsx

import { useState, useMemo } from "react";
import AuctionCard from "../components/AuctionCard";
import AuctionFilters from "../components/AuctionFilters";
import { useAuctions } from "../hooks/useAuctions";
import MainLayout from "../../../shared/components/layout/MainLayout";
import Loader from "../../../shared/components/ui/Loader";
import { useDebounce } from "../../../shared/hooks/useDebounce";
import { useTheme } from "../../../shared/context/ThemeContext";
import { Gavel } from "lucide-react";

const Auctions = () => {
  const { theme } = useTheme();
  const isDark = theme === "dark";
  const [filters, setFilters] = useState({
    category: "",
    auctionType: "",
    minPrice: "",
    maxPrice: "",
    search: "",
  });

  const debouncedSearch = useDebounce(filters.search, 300);

  const apiFilters = useMemo(
    () => ({
      category: filters.category,
      auctionType: filters.auctionType,
      minPrice: filters.minPrice,
      maxPrice: filters.maxPrice,
    }),
    [filters.category, filters.auctionType, filters.minPrice, filters.maxPrice]
  );

  const { auctions, loading } = useAuctions(null, apiFilters);

  const filteredAuctions = useMemo(() => {
    if (!debouncedSearch) return auctions;
    const term = debouncedSearch.toLowerCase();
    return auctions.filter(
      (a) =>
        a.productId?.title?.toLowerCase().includes(term) ||
        a.productId?.category?.toLowerCase().includes(term)
    );
  }, [auctions, debouncedSearch]);

  const subText = isDark ? "text-gray-400" : "text-gray-500";
  const emptyIcon = isDark ? "text-gray-600" : "text-gray-300";

  return (
    <MainLayout>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold tracking-tight flex items-center gap-3">
            <div className="p-2 rounded-xl bg-gradient-to-br from-indigo-500 to-indigo-600 text-white shadow-lg">
              <Gavel size={22} />
            </div>
            Explore Auctions
          </h1>
          <p className={`${subText} mt-2`}>
            Discover and bid on premium items across categories.
          </p>
        </div>

        {/* Filters */}
        <AuctionFilters filters={filters} setFilters={setFilters} />

        {/* Results */}
        {loading ? (
          <Loader text="Loading auctions..." />
        ) : filteredAuctions.length === 0 ? (
          <div className="text-center py-16">
            <div className={`w-16 h-16 mx-auto mb-4 rounded-2xl flex items-center justify-center ${isDark ? "bg-[#1F2937]" : "bg-gray-100"}`}>
              <Gavel size={28} className={emptyIcon} />
            </div>
            <p className={`${subText} text-lg`}>No auctions found</p>
            <p className={`text-sm mt-1 ${isDark ? "text-gray-500" : "text-gray-400"}`}>
              Try adjusting your filters or check back later.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-6">
            {filteredAuctions.map((auction) => (
              <AuctionCard key={auction._id} auction={auction} />
            ))}
          </div>
        )}
      </div>
    </MainLayout>
  );
};

export default Auctions;