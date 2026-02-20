// src/features/products/components/ProductCard.jsx

import { formatDate } from "../../../shared/utils/formatDate";
import { Trash2, Edit, Package } from "lucide-react";
import { useTheme } from "../../../shared/context/ThemeContext";

const ProductCard = ({ product, onEdit, onDelete, showActions = false }) => {
    const { theme } = useTheme();
    const isDark = theme === "dark";

    const cardBg = isDark
        ? "bg-[#1F2937] border-[#1E293B]"
        : "bg-white border-gray-200 shadow-sm";
    const imgBg = isDark ? "bg-[#111827]" : "bg-gray-100";
    const subText = isDark ? "text-gray-400" : "text-gray-500";
    const actionHover = isDark ? "hover:bg-[#374151]" : "hover:bg-gray-100";

    return (
        <div className={`border rounded-2xl overflow-hidden hover:border-indigo-500/30 transition-all duration-300 group ${cardBg}`}>
            {/* Image */}
            <div className={`h-48 relative overflow-hidden ${imgBg}`}>
                {product.images && product.images.length > 0 ? (
                    <img
                        src={product.images[0]}
                        alt={product.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                ) : (
                    <div className="w-full h-full flex items-center justify-center">
                        <Package size={40} className={isDark ? "text-gray-600" : "text-gray-300"} />
                    </div>
                )}

                {product.isSold && (
                    <div className="absolute top-3 right-3 bg-red-500/90 text-white text-xs font-medium px-2.5 py-1 rounded-full">
                        Sold
                    </div>
                )}

                <div className={`absolute top-3 left-3 backdrop-blur-sm text-xs font-medium px-2.5 py-1 rounded-full text-indigo-400 ${isDark ? "bg-[#0B0F19]/80" : "bg-white/80"}`}>
                    {product.category}
                </div>
            </div>

            {/* Content */}
            <div className="p-5">
                <h3 className={`text-lg font-semibold mb-1 truncate ${isDark ? "text-white" : "text-gray-900"}`}>
                    {product.title}
                </h3>
                <p className={`${subText} text-sm line-clamp-2 mb-3`}>
                    {product.description}
                </p>

                <div className="flex items-center justify-between">
                    <span className={`text-xs ${isDark ? "text-gray-500" : "text-gray-400"}`}>
                        {formatDate(product.createdAt)}
                    </span>

                    {showActions && (
                        <div className="flex gap-2">
                            <button
                                onClick={() => onEdit?.(product)}
                                className={`p-2 rounded-lg ${actionHover} ${subText} hover:text-indigo-500 transition`}
                                title="Edit"
                            >
                                <Edit size={16} />
                            </button>
                            <button
                                onClick={() => onDelete?.(product._id)}
                                className={`p-2 rounded-lg ${actionHover} ${subText} hover:text-red-400 transition`}
                                title="Delete"
                            >
                                <Trash2 size={16} />
                            </button>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default ProductCard;
