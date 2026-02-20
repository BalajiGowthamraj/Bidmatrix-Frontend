// features/auctions/components/BidForm.jsx

import { useState } from "react";
import { placeBid } from "../../../api/bid.api";
import Button from "../../../shared/components/ui/Button";
import { formatCurrency } from "../../../shared/utils/formatCurrency";
import { useTheme } from "../../../shared/context/ThemeContext";
import toast from "react-hot-toast";

const BidForm = ({ auctionId, currentPrice, auctionType, onBidPlaced }) => {
  const [amount, setAmount] = useState("");
  const [loading, setLoading] = useState(false);
  const { theme } = useTheme();
  const isDark = theme === "dark";

  const getHelpText = () => {
    if (auctionType === "traditional") return `Bid must be higher than ${formatCurrency(currentPrice)}`;
    if (auctionType === "reverse") return `Bid must be lower than ${formatCurrency(currentPrice)}`;
    if (auctionType === "sealed") return "Enter your sealed bid amount";
    return "";
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const bidAmount = Number(amount);

    if (!bidAmount || bidAmount <= 0) {
      return toast.error("Enter a valid bid amount");
    }

    if (auctionType === "traditional" && bidAmount <= currentPrice) {
      return toast.error("Bid must be higher than current price");
    }

    if (auctionType === "reverse" && bidAmount >= currentPrice) {
      return toast.error("Bid must be lower than current price");
    }

    setLoading(true);
    try {
      await placeBid({ auctionId, amount: bidAmount });
      toast.success("Bid placed successfully!");
      setAmount("");
      onBidPlaced?.();
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to place bid");
    } finally {
      setLoading(false);
    }
  };

  const cardBg = isDark ? "bg-[#111827] border-[#1E293B]" : "bg-white border-gray-200 shadow-sm";
  const inputBg = isDark
    ? "bg-[#1F2937] border-[#374151] text-white placeholder-gray-500"
    : "bg-gray-50 border-gray-200 text-gray-900 placeholder-gray-400";

  return (
    <div className={`border rounded-2xl p-5 ${cardBg}`}>
      <h3 className="text-lg font-semibold mb-1">Place Your Bid</h3>
      <p className={`text-sm mb-4 ${isDark ? "text-gray-500" : "text-gray-400"}`}>{getHelpText()}</p>

      <form onSubmit={handleSubmit} className="flex gap-3">
        <div className="relative flex-1">
          <span className={`absolute left-3 top-1/2 -translate-y-1/2 ${isDark ? "text-gray-500" : "text-gray-400"}`}>₹</span>
          <input
            type="number"
            placeholder="Enter amount"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            className={`w-full pl-8 pr-4 py-2.5 rounded-xl border ${inputBg} focus:outline-none focus:border-indigo-500 transition-colors`}
            required
            min="1"
          />
        </div>

        <Button type="submit" loading={loading}>
          Place Bid
        </Button>
      </form>
    </div>
  );
};

export default BidForm;