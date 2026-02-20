// src/features/reviews/components/ReviewCard.jsx

import { formatDate } from "../../../shared/utils/formatDate";
import { Star, User } from "lucide-react";
import { useTheme } from "../../../shared/context/ThemeContext";

const ReviewCard = ({ review }) => {
    const { theme } = useTheme();
    const isDark = theme === "dark";

    const cardBg = isDark ? "bg-[#1F2937] border-[#1E293B]" : "bg-white border-gray-200 shadow-sm";

    return (
        <div className={`border rounded-2xl p-5 ${cardBg}`}>
            <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-full bg-indigo-500/20 flex items-center justify-center">
                        <User size={16} className="text-indigo-500" />
                    </div>
                    <div>
                        <p className="font-medium text-sm">
                            {review.userId?.name || "Anonymous"}
                        </p>
                        <p className={`text-xs ${isDark ? "text-gray-500" : "text-gray-400"}`}>
                            {formatDate(review.createdAt)}
                        </p>
                    </div>
                </div>

                {/* Star Rating */}
                <div className="flex items-center gap-0.5">
                    {[1, 2, 3, 4, 5].map((star) => (
                        <Star
                            key={star}
                            size={14}
                            className={
                                star <= review.rating
                                    ? "text-yellow-400 fill-yellow-400"
                                    : isDark ? "text-gray-600" : "text-gray-300"
                            }
                        />
                    ))}
                </div>
            </div>

            {review.comment && (
                <p className={`text-sm leading-relaxed ${isDark ? "text-gray-300" : "text-gray-600"}`}>
                    {review.comment}
                </p>
            )}
        </div>
    );
};

export default ReviewCard;
