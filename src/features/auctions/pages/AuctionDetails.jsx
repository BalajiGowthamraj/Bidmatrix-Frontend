// features/auctions/pages/AuctionDetails.jsx

import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useAuctions } from "../hooks/useAuctions";
import { getAuctionBids, updateBid, deleteBid } from "../../../api/bid.api";
import { getSellerReviews } from "../../../api/review.api";
import { closeAuction } from "../../../api/auction.api";
import BidForm from "../components/BidForm";
import ReviewForm from "../../reviews/components/ReviewForm";
import ReviewCard from "../../reviews/components/ReviewCard";
import MainLayout from "../../../shared/components/layout/MainLayout";
import Loader from "../../../shared/components/ui/Loader";
import Button from "../../../shared/components/ui/Button";
import { formatCurrency } from "../../../shared/utils/formatCurrency";
import { formatDateTime, timeRemaining } from "../../../shared/utils/formatDate";
import { useAuth } from "../../auth/hooks/useAuth";
import { useTheme } from "../../../shared/context/ThemeContext";
import toast from "react-hot-toast";
import {
  ArrowLeft,
  Clock,
  User,
  Tag,
  TrendingUp,
  TrendingDown,
  Lock,
  Package,
  Trophy,
  Star,
  CheckCircle,
  Mail,
  Pencil,
  Trash2,
  X,
  Check,
} from "lucide-react";

const typeLabels = {
  traditional: { label: "Traditional Auction", icon: TrendingUp, desc: "Highest bid wins" },
  reverse: { label: "Reverse Auction", icon: TrendingDown, desc: "Lowest bid wins" },
  sealed: { label: "Sealed Bid", icon: Lock, desc: "Bids are hidden until end" },
};

const AuctionDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const { theme } = useTheme();
  const isDark = theme === "dark";
  const { auction, loading, refetch } = useAuctions(id);
  const [bids, setBids] = useState([]);
  const [bidsLoading, setBidsLoading] = useState(false);
  const [reviews, setReviews] = useState([]);
  const [reviewsLoading, setReviewsLoading] = useState(false);
  const [closing, setClosing] = useState(false);
  const [editingBidId, setEditingBidId] = useState(null);
  const [editAmount, setEditAmount] = useState("");
  const [editLoading, setEditLoading] = useState(false);

  const isEnded = auction && (auction.status === "ended" || new Date(auction.endTime) < new Date());
  const isSeller = user && auction && user._id === auction.sellerId?._id;
  const isSealed = auction?.auctionType === "sealed";
  const hasWinner = auction?.winnerId;

  const cardBg = isDark ? "bg-[#111827] border-[#1E293B]" : "bg-white border-gray-200 shadow-sm";
  const subText = isDark ? "text-gray-400" : "text-gray-500";
  const divider = isDark ? "border-[#1E293B]" : "border-gray-200";

  useEffect(() => {
    if (id && !isSealed) {
      fetchBids();
    }
  }, [id]);

  useEffect(() => {
    if (auction?.sellerId?._id) {
      fetchReviews();
    }
  }, [auction?.sellerId?._id]);

  const fetchBids = async () => {
    setBidsLoading(true);
    try {
      const data = await getAuctionBids(id);
      setBids(data);
    } catch (err) {
      console.error("Failed to fetch bids:", err);
    } finally {
      setBidsLoading(false);
    }
  };

  const fetchReviews = async () => {
    setReviewsLoading(true);
    try {
      const data = await getSellerReviews(auction.sellerId._id);
      setReviews(data);
    } catch (err) {
      console.error("Failed to fetch reviews:", err);
    } finally {
      setReviewsLoading(false);
    }
  };

  const handleBidPlaced = () => {
    refetch();
    if (!isSealed) fetchBids();
  };

  const handleCloseAuction = async () => {
    if (!confirm("Are you sure you want to close this auction and finalize the winner? An email will be sent to the winning bidder.")) return;

    setClosing(true);
    try {
      const result = await closeAuction(id);
      toast.success(result.message || "Auction closed!");
      if (result.emailSent) {
        toast.success("Winner notification email sent successfully!", { icon: "📧" });
      } else if (result.emailError) {
        toast.error(`Auction closed but email failed: ${result.emailError}`);
      }
      refetch();
      fetchBids();
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to close auction");
    } finally {
      setClosing(false);
    }
  };

  const handleReviewSubmitted = () => {
    fetchReviews();
  };

  const handleEditBid = (bid) => {
    setEditingBidId(bid._id);
    setEditAmount(bid.amount.toString());
  };

  const handleCancelEdit = () => {
    setEditingBidId(null);
    setEditAmount("");
  };

  const handleSaveEdit = async (bidId) => {
    const newAmount = Number(editAmount);
    if (!newAmount || newAmount <= 0) {
      return toast.error("Enter a valid amount");
    }
    setEditLoading(true);
    try {
      await updateBid(bidId, newAmount);
      toast.success("Bid updated!");
      setEditingBidId(null);
      setEditAmount("");
      refetch();
      fetchBids();
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to update bid");
    } finally {
      setEditLoading(false);
    }
  };

  const handleDeleteBid = async (bidId) => {
    if (!confirm("Are you sure you want to delete this bid?")) return;
    try {
      await deleteBid(bidId);
      toast.success("Bid deleted!");
      refetch();
      fetchBids();
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to delete bid");
    }
  };

  if (loading) {
    return (
      <MainLayout>
        <Loader text="Loading auction..." />
      </MainLayout>
    );
  }

  if (!auction) {
    return (
      <MainLayout>
        <div className="text-center py-16">
          <p className={`${subText} text-lg`}>Auction not found</p>
        </div>
      </MainLayout>
    );
  }

  const product = auction.productId;
  const seller = auction.sellerId;
  const winner = auction.winnerId;
  const typeConfig = typeLabels[auction.auctionType];
  const TypeIcon = typeConfig?.icon || TrendingUp;

  return (
    <MainLayout>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Back button */}
        <button
          onClick={() => navigate("/auctions")}
          className={`flex items-center gap-2 ${subText} hover:${isDark ? "text-white" : "text-gray-900"} transition mb-6`}
        >
          <ArrowLeft size={18} />
          Back to Auctions
        </button>

        <div className="grid lg:grid-cols-5 gap-8">
          {/* Left column (3/5) */}
          <div className="lg:col-span-3 space-y-6">
            {/* Product Images */}
            <div className={`border rounded-2xl overflow-hidden ${cardBg}`}>
              {product?.images && product.images.length > 0 ? (
                <img
                  src={product.images[0]}
                  alt={product?.title}
                  className="w-full h-80 object-cover"
                />
              ) : (
                <div className={`w-full h-80 flex items-center justify-center ${isDark ? "" : "bg-gray-50"}`}>
                  <Package size={64} className={isDark ? "text-gray-600" : "text-gray-300"} />
                </div>
              )}
              {product?.images && product.images.length > 1 && (
                <div className={`flex gap-2 p-3 ${isDark ? "bg-[#0B0F19]" : "bg-gray-50"}`}>
                  {product.images.slice(1).map((img, idx) => (
                    <img
                      key={idx}
                      src={img}
                      alt={`${product.title} ${idx + 2}`}
                      className={`w-20 h-20 object-cover rounded-lg border ${isDark ? "border-[#374151]" : "border-gray-200"}`}
                    />
                  ))}
                </div>
              )}
            </div>

            {/* Product Info */}
            <div className={`border rounded-2xl p-6 ${cardBg}`}>
              <div className="flex items-center gap-2 mb-2">
                <Tag size={16} className="text-indigo-500" />
                <span className="text-indigo-500 text-sm font-medium">{product?.category}</span>
              </div>
              <h1 className="text-2xl font-bold mb-3">{product?.title}</h1>
              <p className={`${subText} leading-relaxed`}>{product?.description}</p>
            </div>

            {/* Winner Banner */}
            {isEnded && hasWinner && (
              <div className="bg-linear-to-r from-yellow-500/10 to-amber-500/10 border border-yellow-500/30 rounded-2xl p-6">
                <div className="flex items-center gap-3 mb-3">
                  <Trophy size={24} className="text-yellow-500" />
                  <h3 className="text-lg font-bold text-yellow-500">Auction Winner</h3>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-yellow-500/20 flex items-center justify-center">
                    <User size={20} className="text-yellow-500" />
                  </div>
                  <div>
                    <p className="font-semibold text-lg">{winner?.name || "Unknown"}</p>
                    <p className={`${subText} text-sm`}>{winner?.email}</p>
                  </div>
                  <div className="ml-auto text-right">
                    <p className={`text-sm ${subText}`}>Winning Bid</p>
                    <p className="text-xl font-bold text-yellow-500">
                      {formatCurrency(auction.winningBid)}
                    </p>
                  </div>
                </div>
                <div className="mt-3 flex items-center gap-2 text-sm text-emerald-500">
                  <Mail size={14} />
                  <span>Confirmation email sent to the winner</span>
                </div>
              </div>
            )}

            {/* Bid History */}
            {(!isSealed || isEnded) && (
              <div className={`border rounded-2xl p-6 ${cardBg}`}>
                <h3 className="text-lg font-semibold mb-4">
                  {isSealed && isEnded ? "All Bids (Revealed)" : "Bid History"}
                </h3>
                {bidsLoading ? (
                  <Loader size="sm" text="Loading bids..." />
                ) : bids.length === 0 ? (
                  <p className={`${isDark ? "text-gray-500" : "text-gray-400"} text-sm`}>No bids were placed.</p>
                ) : (
                  <div className="space-y-3 max-h-80 overflow-y-auto">
                    {bids
                      .sort((a, b) =>
                        auction.auctionType === "reverse"
                          ? a.amount - b.amount
                          : b.amount - a.amount
                      )
                      .map((bid, i) => {
                        const isWinner = hasWinner && bid.userId?._id === winner?._id && bid.amount === auction.winningBid;
                        const isOwnBid = user && bid.userId?._id === user._id;
                        const canModify = isOwnBid && !isEnded;
                        const isEditing = editingBidId === bid._id;

                        return (
                          <div
                            key={bid._id}
                            className={`p-3 rounded-xl ${isWinner
                              ? "bg-yellow-500/10 border border-yellow-500/30"
                              : isOwnBid
                                ? "bg-indigo-500/5 border border-indigo-500/20"
                                : i === 0
                                  ? "bg-indigo-500/10 border border-indigo-500/20"
                                  : isDark ? "bg-[#1F2937]" : "bg-gray-50 border border-gray-100"
                              }`}
                          >
                            <div className="flex items-center justify-between">
                              <div className="flex items-center gap-3">
                                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold ${isWinner
                                  ? "bg-yellow-500/20 text-yellow-500"
                                  : isDark ? "bg-[#374151] text-indigo-400" : "bg-gray-200 text-indigo-600"
                                  }`}>
                                  {isWinner ? <Trophy size={14} /> : i + 1}
                                </div>
                                <div>
                                  <p className="text-sm font-medium flex items-center gap-1.5">
                                    {bid.userId?.name || "Anonymous"}
                                    {isOwnBid && (
                                      <span className="text-[10px] bg-indigo-500/20 text-indigo-500 px-1.5 py-0.5 rounded font-medium">
                                        YOU
                                      </span>
                                    )}
                                    {isWinner && (
                                      <span className="text-[10px] bg-yellow-500/20 text-yellow-500 px-1.5 py-0.5 rounded font-medium">
                                        WINNER
                                      </span>
                                    )}
                                  </p>
                                  <p className={`text-xs ${isDark ? "text-gray-500" : "text-gray-400"}`}>
                                    {formatDateTime(bid.createdAt)}
                                  </p>
                                </div>
                              </div>

                              <div className="flex items-center gap-2">
                                {isEditing ? (
                                  <div className="flex items-center gap-1.5">
                                    <div className="relative">
                                      <span className={`absolute left-2 top-1/2 -translate-y-1/2 text-xs ${isDark ? "text-gray-500" : "text-gray-400"}`}>₹</span>
                                      <input
                                        type="number"
                                        value={editAmount}
                                        onChange={(e) => setEditAmount(e.target.value)}
                                        className={`w-28 pl-6 pr-2 py-1.5 rounded-lg border border-indigo-500 text-sm focus:outline-none ${isDark ? "bg-[#0B0F19] text-white" : "bg-white text-gray-900"}`}
                                        autoFocus
                                        min="1"
                                      />
                                    </div>
                                    <button
                                      onClick={() => handleSaveEdit(bid._id)}
                                      disabled={editLoading}
                                      className="p-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white transition disabled:opacity-50"
                                      title="Save"
                                    >
                                      <Check size={14} />
                                    </button>
                                    <button
                                      onClick={handleCancelEdit}
                                      className="p-1.5 rounded-lg bg-gray-600 hover:bg-gray-500 text-white transition"
                                      title="Cancel"
                                    >
                                      <X size={14} />
                                    </button>
                                  </div>
                                ) : (
                                  <>
                                    <p className={`font-semibold ${isWinner
                                      ? "text-yellow-500"
                                      : i === 0
                                        ? "text-indigo-500"
                                        : isDark ? "text-gray-300" : "text-gray-700"
                                      }`}>
                                      {formatCurrency(bid.amount)}
                                    </p>

                                    {canModify && (
                                      <div className="flex items-center gap-1 ml-2">
                                        <button
                                          onClick={() => handleEditBid(bid)}
                                          className={`p-1.5 rounded-lg ${isDark ? "hover:bg-[#374151]" : "hover:bg-gray-200"} ${subText} hover:text-indigo-500 transition`}
                                          title="Edit bid"
                                        >
                                          <Pencil size={13} />
                                        </button>
                                        <button
                                          onClick={() => handleDeleteBid(bid._id)}
                                          className={`p-1.5 rounded-lg ${isDark ? "hover:bg-[#374151]" : "hover:bg-gray-200"} ${subText} hover:text-red-500 transition`}
                                          title="Delete bid"
                                        >
                                          <Trash2 size={13} />
                                        </button>
                                      </div>
                                    )}
                                  </>
                                )}
                              </div>
                            </div>
                          </div>
                        );
                      })}
                  </div>
                )}
              </div>
            )}

            {/* Seller Reviews Section */}
            <div className={`border rounded-2xl p-6 ${cardBg}`}>
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold flex items-center gap-2">
                  <Star size={18} className="text-yellow-400" />
                  Seller Reviews
                  {reviews.length > 0 && (
                    <span className={`text-sm font-normal ${subText}`}>
                      ({reviews.length})
                    </span>
                  )}
                </h3>
                {seller?.averageRating > 0 && (
                  <div className="flex items-center gap-1 text-sm">
                    <span className="text-yellow-400">★</span>
                    <span className="font-medium">{seller.averageRating.toFixed(1)}</span>
                    <span className={isDark ? "text-gray-500" : "text-gray-400"}>/ 5</span>
                  </div>
                )}
              </div>

              {reviewsLoading ? (
                <Loader size="sm" text="Loading reviews..." />
              ) : reviews.length === 0 ? (
                <p className={`${isDark ? "text-gray-500" : "text-gray-400"} text-sm`}>
                  No reviews yet for this seller.
                </p>
              ) : (
                <div className="space-y-3 max-h-96 overflow-y-auto">
                  {reviews.map((review) => (
                    <ReviewCard key={review._id} review={review} />
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Right column (2/5) */}
          <div className="lg:col-span-2 space-y-6">
            {/* Auction Info */}
            <div className={`border rounded-2xl p-6 space-y-4 ${cardBg}`}>
              <div className="flex items-center gap-2">
                <TypeIcon size={18} className="text-indigo-500" />
                <span className="font-medium">{typeConfig?.label}</span>
                <span className={`ml-auto text-xs font-medium px-2.5 py-1 rounded-full ${isEnded ? "bg-red-500/10 text-red-400" : "bg-emerald-500/10 text-emerald-500"
                  }`}>
                  {isEnded ? "Ended" : "Live"}
                </span>
              </div>
              <p className={`text-sm ${isDark ? "text-gray-500" : "text-gray-400"}`}>{typeConfig?.desc}</p>

              <div className={`border-t ${divider} pt-4 space-y-3`}>
                <div className="flex justify-between">
                  <span className={`${subText} text-sm`}>Starting Price</span>
                  <span className="font-medium">{formatCurrency(auction.startingPrice)}</span>
                </div>
                <div className="flex justify-between">
                  <span className={`${subText} text-sm`}>Current Price</span>
                  <span className="text-indigo-500 font-bold text-xl">
                    {formatCurrency(auction.currentPrice)}
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className={`${subText} text-sm flex items-center gap-1`}>
                    <Clock size={14} />
                    {isEnded ? "Ended at" : "Ends at"}
                  </span>
                  <span className="text-sm">{formatDateTime(auction.endTime)}</span>
                </div>
                {!isEnded && (
                  <div className="text-center py-2 bg-indigo-500/10 rounded-xl text-indigo-500 font-medium">
                    {timeRemaining(auction.endTime)}
                  </div>
                )}
              </div>
            </div>

            {/* Seller Info */}
            <div className={`border rounded-2xl p-6 ${cardBg}`}>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-indigo-500/20 flex items-center justify-center">
                  <User size={18} className="text-indigo-500" />
                </div>
                <div>
                  <p className="font-medium">{seller?.name || "Unknown"}</p>
                  <p className={`text-xs ${isDark ? "text-gray-500" : "text-gray-400"}`}>{seller?.email}</p>
                </div>
              </div>
              {seller?.averageRating > 0 && (
                <div className={`mt-3 flex items-center gap-1 text-sm ${subText}`}>
                  <span className="text-yellow-400">★</span>
                  {seller.averageRating.toFixed(1)} ({seller.totalReviews} reviews)
                </div>
              )}
            </div>

            {/* Seller Close Auction Button */}
            {isSeller && !isEnded && (
              <div className={`border rounded-2xl p-5 ${cardBg}`}>
                <h3 className="font-semibold mb-2 flex items-center gap-2">
                  <CheckCircle size={18} className="text-emerald-500" />
                  Finalize Auction
                </h3>
                <p className={`text-sm ${subText} mb-4`}>
                  Close this auction and accept the current winning bid. An email notification will be sent to the winning bidder.
                </p>
                <Button
                  variant="primary"
                  className="w-full"
                  onClick={handleCloseAuction}
                  loading={closing}
                >
                  <CheckCircle size={16} />
                  Close Auction & Notify Winner
                </Button>
              </div>
            )}

            {/* Seller: auction ended info */}
            {isSeller && isEnded && (
              <div className={`border rounded-2xl p-5 ${isDark ? "bg-[#111827] border-green-500/20" : "bg-emerald-50 border-green-200"}`}>
                <div className="flex items-center gap-2 text-emerald-500 mb-2">
                  <CheckCircle size={18} />
                  <h3 className="font-semibold">Auction Finalized</h3>
                </div>
                {hasWinner ? (
                  <div className={`text-sm ${subText}`}>
                    <p>Winner: <span className={`font-medium ${isDark ? "text-white" : "text-gray-900"}`}>{winner?.name}</span></p>
                    <p>Email: <span className={isDark ? "text-white" : "text-gray-900"}>{winner?.email}</span></p>
                    <p>Winning Bid: <span className="text-emerald-500 font-medium">{formatCurrency(auction.winningBid)}</span></p>
                    <p className="mt-2 text-emerald-500/80 text-xs flex items-center gap-1">
                      <Mail size={12} /> Notification email was sent to the winner
                    </p>
                  </div>
                ) : (
                  <p className={`text-sm ${subText}`}>No bids were placed on this auction.</p>
                )}
              </div>
            )}

            {/* Bid Form */}
            {!isEnded && !isSeller && user && (
              <BidForm
                auctionId={auction._id}
                currentPrice={auction.currentPrice}
                auctionType={auction.auctionType}
                onBidPlaced={handleBidPlaced}
              />
            )}

            {!user && !isEnded && (
              <div className={`border rounded-2xl p-5 text-center ${cardBg}`}>
                <p className={`${subText} text-sm mb-3`}>Login to place a bid</p>
                <button
                  onClick={() => navigate("/login")}
                  className="px-6 py-2 bg-indigo-600 hover:bg-indigo-500 rounded-xl transition text-sm font-medium text-white"
                >
                  Login
                </button>
              </div>
            )}

            {isEnded && !isSeller && !hasWinner && (
              <div className={`border rounded-2xl p-5 text-center ${cardBg}`}>
                <p className={`${subText} text-sm`}>This auction has ended.</p>
              </div>
            )}

            {/* Review Form */}
            {isEnded && user && !isSeller && seller && (
              <ReviewForm
                sellerId={seller._id}
                sellerName={seller.name}
                onSubmitted={handleReviewSubmitted}
              />
            )}
          </div>
        </div>
      </div>
    </MainLayout>
  );
};

export default AuctionDetails;