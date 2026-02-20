// src/features/reviews/components/ReviewForm.jsx

import { useState } from "react";
import { createReview } from "../../../api/review.api";
import Button from "../../../shared/components/ui/Button";
import { Star } from "lucide-react";
import { useTheme } from "../../../shared/context/ThemeContext";
import toast from "react-hot-toast";

const ReviewForm = ({ sellerId, sellerName, onSubmitted }) => {
    const [rating, setRating] = useState(0);
    const [hovered, setHovered] = useState(0);
    const [comment, setComment] = useState("");
    const [loading, setLoading] = useState(false);
    const [submitted, setSubmitted] = useState(false);
    const { theme } = useTheme();
    const isDark = theme === "dark";

    const cardBg = isDark ? "bg-[#111827] border-[#1E293B]" : "bg-white border-gray-200 shadow-sm";
    const inputBg = isDark
        ? "bg-[#1F2937] border-[#374151] text-white placeholder-gray-500"
        : "bg-white border-gray-300 text-gray-900 placeholder-gray-400";

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (rating === 0) {
            return toast.error("Please select a rating");
        }

        setLoading(true);
        try {
            await createReview({ sellerId, rating, comment });
            toast.success("Review submitted!");
            setSubmitted(true);
            if (onSubmitted) onSubmitted();
        } catch (err) {
            toast.error(err.response?.data?.message || "Failed to submit review");
        } finally {
            setLoading(false);
        }
    };

    if (submitted) {
        return (
            <div className={`border rounded-2xl p-5 text-center ${cardBg}`}>
                <p className="text-emerald-500 font-medium">Thank you for your review!</p>
            </div>
        );
    }

    return (
        <div className={`border rounded-2xl p-5 ${cardBg}`}>
            <h3 className="text-lg font-semibold mb-1">Rate Seller</h3>
            <p className={`text-sm mb-4 ${isDark ? "text-gray-500" : "text-gray-400"}`}>
                How was your experience with {sellerName || "this seller"}?
            </p>

            <form onSubmit={handleSubmit} className="space-y-4">
                {/* Star Rating */}
                <div className="flex gap-1">
                    {[1, 2, 3, 4, 5].map((star) => (
                        <button
                            key={star}
                            type="button"
                            onClick={() => setRating(star)}
                            onMouseEnter={() => setHovered(star)}
                            onMouseLeave={() => setHovered(0)}
                            className="p-1 transition-transform hover:scale-110"
                        >
                            <Star
                                size={24}
                                className={
                                    star <= (hovered || rating)
                                        ? "text-yellow-400 fill-yellow-400"
                                        : isDark ? "text-gray-600" : "text-gray-300"
                                }
                            />
                        </button>
                    ))}
                    {rating > 0 && (
                        <span className={`ml-2 text-sm self-center ${isDark ? "text-gray-400" : "text-gray-500"}`}>
                            {rating}/5
                        </span>
                    )}
                </div>

                {/* Comment */}
                <textarea
                    placeholder="Share your experience (optional)..."
                    value={comment}
                    onChange={(e) => setComment(e.target.value)}
                    rows={3}
                    className={`w-full px-4 py-2.5 rounded-xl border ${inputBg} focus:outline-none focus:border-indigo-500 transition-colors resize-none`}
                />

                <Button type="submit" loading={loading} className="w-full">
                    Submit Review
                </Button>
            </form>
        </div>
    );
};

export default ReviewForm;
