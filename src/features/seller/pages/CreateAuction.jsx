// src/features/seller/pages/CreateAuction.jsx

import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { createAuction } from "../../../api/auction.api";
import { getSellerProducts } from "../../../api/product.api";
import Input from "../../../shared/components/ui/Input";
import Button from "../../../shared/components/ui/Button";
import MainLayout from "../../../shared/components/layout/MainLayout";
import Loader from "../../../shared/components/ui/Loader";
import { AUCTION_TYPES } from "../../../shared/utils/constants";
import { ArrowLeft } from "lucide-react";
import { useTheme } from "../../../shared/context/ThemeContext";
import toast from "react-hot-toast";

const CreateAuction = () => {
    const navigate = useNavigate();
    const { theme } = useTheme();
    const isDark = theme === "dark";
    const [products, setProducts] = useState([]);
    const [loadingProducts, setLoadingProducts] = useState(true);
    const [loading, setLoading] = useState(false);
    const [formData, setFormData] = useState({
        productId: "",
        auctionType: "traditional",
        startingPrice: "",
        endTime: "",
    });

    useEffect(() => {
        const fetchProducts = async () => {
            try {
                const data = await getSellerProducts();
                setProducts(data.filter((p) => !p.isSold));
            } catch (err) {
                toast.error("Failed to load products");
            } finally {
                setLoadingProducts(false);
            }
        };

        fetchProducts();
    }, []);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!formData.productId) {
            return toast.error("Please select a product");
        }

        const endDate = new Date(formData.endTime);
        if (endDate <= new Date()) {
            return toast.error("End time must be in the future");
        }

        setLoading(true);
        try {
            await createAuction({
                ...formData,
                startingPrice: Number(formData.startingPrice),
                endTime: formData.endTime,
            });
            toast.success("Auction created successfully!");
            navigate("/my-auctions");
        } catch (err) {
            toast.error(err.response?.data?.message || "Failed to create auction");
        } finally {
            setLoading(false);
        }
    };

    const getMinDateTime = () => {
        const now = new Date();
        now.setHours(now.getHours() + 1);
        return now.toISOString().slice(0, 16);
    };

    const cardBg = isDark ? "bg-[#111827] border-[#1E293B]" : "bg-white border-gray-200 shadow-sm";
    const subText = isDark ? "text-gray-400" : "text-gray-500";
    const labelText = isDark ? "text-gray-300" : "text-gray-700";
    const selectBg = isDark ? "bg-[#1F2937] border-[#374151] text-white" : "bg-white border-gray-300 text-gray-900";

    return (
        <MainLayout>
            <div className="max-w-2xl mx-auto px-4 sm:px-6 py-10">
                <button
                    onClick={() => navigate(-1)}
                    className={`flex items-center gap-2 ${subText} hover:${isDark ? "text-white" : "text-gray-900"} transition mb-6`}
                >
                    <ArrowLeft size={18} />
                    Back
                </button>

                <div className={`border rounded-2xl p-8 ${cardBg}`}>
                    <h1 className="text-2xl font-bold tracking-tight mb-6">Create New Auction</h1>

                    {loadingProducts ? (
                        <Loader text="Loading your products..." />
                    ) : products.length === 0 ? (
                        <div className="text-center py-8">
                            <p className={`${subText} mb-4`}>
                                You need to create a product first before creating an auction.
                            </p>
                            <Button onClick={() => navigate("/products/create")}>
                                Create Product
                            </Button>
                        </div>
                    ) : (
                        <form onSubmit={handleSubmit} className="space-y-5">
                            {/* Product Selection */}
                            <div>
                                <label className={`block text-sm font-medium ${labelText} mb-1.5`}>
                                    Select Product
                                </label>
                                <select
                                    name="productId"
                                    value={formData.productId}
                                    onChange={handleChange}
                                    required
                                    className={`w-full px-4 py-2.5 rounded-xl border ${selectBg} focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-colors`}
                                >
                                    <option value="">Choose a product</option>
                                    {products.map((product) => (
                                        <option key={product._id} value={product._id}>
                                            {product.title} ({product.category})
                                        </option>
                                    ))}
                                </select>
                            </div>

                            {/* Auction Type */}
                            <div>
                                <label className={`block text-sm font-medium ${labelText} mb-1.5`}>
                                    Auction Type
                                </label>
                                <div className="grid grid-cols-1 gap-3">
                                    {AUCTION_TYPES.map((type) => (
                                        <button
                                            key={type.value}
                                            type="button"
                                            onClick={() =>
                                                setFormData({ ...formData, auctionType: type.value })
                                            }
                                            className={`px-4 py-3 rounded-xl border text-sm font-medium text-left transition-all ${
                                                formData.auctionType === type.value
                                                    ? "border-indigo-500 bg-indigo-500/10 text-indigo-500"
                                                    : isDark
                                                        ? "border-[#374151] bg-[#1F2937] text-gray-400 hover:border-gray-500"
                                                        : "border-gray-200 bg-gray-50 text-gray-500 hover:border-gray-400"
                                            }`}
                                        >
                                            {type.label}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            {/* Starting Price */}
                            <Input
                                label="Starting Price (₹)"
                                type="number"
                                name="startingPrice"
                                placeholder="e.g., 5000"
                                value={formData.startingPrice}
                                onChange={handleChange}
                                required
                                min="1"
                            />

                            {/* End Time */}
                            <Input
                                label="End Time"
                                type="datetime-local"
                                name="endTime"
                                value={formData.endTime}
                                onChange={handleChange}
                                required
                                min={getMinDateTime()}
                            />

                            <Button type="submit" loading={loading} className="w-full">
                                Create Auction
                            </Button>
                        </form>
                    )}
                </div>
            </div>
        </MainLayout>
    );
};

export default CreateAuction;
