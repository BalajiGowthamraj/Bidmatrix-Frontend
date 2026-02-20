// src/features/seller/pages/Dashboard.jsx

import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { getSellerProducts, deleteProduct } from "../../../api/product.api";
import { getMyAuctions } from "../../../api/auction.api";
import ProductCard from "../../products/components/ProductCard";
import MainLayout from "../../../shared/components/layout/MainLayout";
import Loader from "../../../shared/components/ui/Loader";
import Button from "../../../shared/components/ui/Button";
import { Plus, Package, Gavel, TrendingUp, ArrowRight, BarChart3 } from "lucide-react";
import { formatCurrency } from "../../../shared/utils/formatCurrency";
import { useTheme } from "../../../shared/context/ThemeContext";
import toast from "react-hot-toast";

const Dashboard = () => {
    const [products, setProducts] = useState([]);
    const [auctions, setAuctions] = useState([]);
    const [loading, setLoading] = useState(true);
    const { theme } = useTheme();
    const isDark = theme === "dark";

    useEffect(() => {
        fetchData();
    }, []);

    const fetchData = async () => {
        setLoading(true);
        try {
            const [productsData, auctionsData] = await Promise.all([
                getSellerProducts(),
                getMyAuctions(),
            ]);
            setProducts(productsData);
            setAuctions(auctionsData);
        } catch (err) {
            console.error("Failed to fetch dashboard data:", err);
        } finally {
            setLoading(false);
        }
    };

    const handleDeleteProduct = async (id) => {
        if (!confirm("Are you sure you want to delete this product?")) return;

        try {
            await deleteProduct(id);
            toast.success("Product deleted");
            setProducts(products.filter((p) => p._id !== id));
        } catch (err) {
            toast.error(err.response?.data?.message || "Failed to delete product");
        }
    };

    const handleEditProduct = (product) => {
        window.location.href = `/products/${product._id}/edit`;
    };

    const activeAuctions = auctions.filter((a) => a.status === "active");
    const endedAuctions = auctions.filter((a) => a.status === "ended");
    const totalRevenue = endedAuctions.reduce((sum, a) => sum + a.currentPrice, 0);

    const cardBg = isDark ? "bg-[#111827] border-[#1E293B]" : "bg-white border-gray-200 shadow-sm";
    const subText = isDark ? "text-gray-400" : "text-gray-500";
    const emptyIcon = isDark ? "text-gray-600" : "text-gray-300";

    if (loading) {
        return (
            <MainLayout>
                <Loader text="Loading dashboard..." />
            </MainLayout>
        );
    }

    const stats = [
        { label: "Products", value: products.length, icon: Package, color: "indigo", gradient: "from-indigo-500 to-indigo-600" },
        { label: "Active Auctions", value: activeAuctions.length, icon: Gavel, color: "emerald", gradient: "from-emerald-500 to-emerald-600" },
        { label: "Ended Auctions", value: endedAuctions.length, icon: BarChart3, color: "amber", gradient: "from-amber-500 to-amber-600" },
        { label: "Total Revenue", value: formatCurrency(totalRevenue), icon: TrendingUp, color: "purple", gradient: "from-purple-500 to-purple-600" },
    ];

    return (
        <MainLayout>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                {/* Header */}
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
                    <div>
                        <h1 className="text-3xl font-bold tracking-tight">Seller Dashboard</h1>
                        <p className={`${subText} mt-1`}>Manage your products and auctions</p>
                    </div>

                    <div className="flex gap-3">
                        <Link to="/products/create">
                            <Button variant="secondary" size="md">
                                <Plus size={16} />
                                New Product
                            </Button>
                        </Link>
                        <Link to="/auctions/create">
                            <Button size="md">
                                <Plus size={16} />
                                New Auction
                            </Button>
                        </Link>
                    </div>
                </div>

                {/* Stats Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
                    {stats.map((stat) => (
                        <div key={stat.label} className={`border rounded-2xl p-5 ${cardBg} transition-all duration-200 hover:scale-[1.02]`}>
                            <div className="flex items-center gap-4">
                                <div className={`p-3 rounded-xl bg-linear-to-br ${stat.gradient} text-white shadow-lg`}>
                                    <stat.icon size={22} />
                                </div>
                                <div>
                                    <p className="text-2xl font-bold tracking-tight">{stat.value}</p>
                                    <p className={`text-sm ${subText}`}>{stat.label}</p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {/* My Products */}
                <div className="mb-10">
                    <div className="flex items-center justify-between mb-6">
                        <h2 className="text-xl font-semibold">My Products</h2>
                        <Link to="/products/create" className="text-indigo-500 hover:text-indigo-400 text-sm font-medium flex items-center gap-1">
                            Add Product <Plus size={14} />
                        </Link>
                    </div>

                    {products.length === 0 ? (
                        <div className={`border rounded-2xl p-12 text-center ${cardBg}`}>
                            <div className={`w-16 h-16 mx-auto mb-4 rounded-2xl flex items-center justify-center ${isDark ? "bg-[#1F2937]" : "bg-gray-100"}`}>
                                <Package size={28} className={emptyIcon} />
                            </div>
                            <p className={`${subText} mb-1`}>No products yet</p>
                            <p className={`text-sm ${isDark ? "text-gray-500" : "text-gray-400"} mb-4`}>Start by creating your first product to auction</p>
                            <Link to="/products/create">
                                <Button variant="outline" size="sm">
                                    Create Your First Product
                                </Button>
                            </Link>
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {products.map((product) => (
                                <ProductCard
                                    key={product._id}
                                    product={product}
                                    showActions
                                    onEdit={handleEditProduct}
                                    onDelete={handleDeleteProduct}
                                />
                            ))}
                        </div>
                    )}
                </div>

                {/* Recent Auctions */}
                <div>
                    <div className="flex items-center justify-between mb-6">
                        <h2 className="text-xl font-semibold">Recent Auctions</h2>
                        <Link to="/my-auctions" className="text-indigo-500 hover:text-indigo-400 text-sm font-medium flex items-center gap-1">
                            View All <ArrowRight size={14} />
                        </Link>
                    </div>

                    {auctions.length === 0 ? (
                        <div className={`border rounded-2xl p-12 text-center ${cardBg}`}>
                            <div className={`w-16 h-16 mx-auto mb-4 rounded-2xl flex items-center justify-center ${isDark ? "bg-[#1F2937]" : "bg-gray-100"}`}>
                                <Gavel size={28} className={emptyIcon} />
                            </div>
                            <p className={`${subText} mb-1`}>No auctions yet</p>
                            <p className={`text-sm ${isDark ? "text-gray-500" : "text-gray-400"} mb-4`}>Create an auction to start selling</p>
                            <Link to="/auctions/create">
                                <Button variant="outline" size="sm">
                                    Create Your First Auction
                                </Button>
                            </Link>
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                            {auctions.slice(0, 6).map((auction) => (
                                <Link
                                    key={auction._id}
                                    to={`/auctions/${auction._id}`}
                                    className={`border rounded-2xl p-5 ${cardBg} hover:border-indigo-500/40 transition-all duration-200 group`}
                                >
                                    <div className="flex items-center justify-between mb-3">
                                        <h3 className="font-medium truncate pr-3">
                                            {auction.productId?.title || "Untitled"}
                                        </h3>
                                        <span
                                            className={`text-xs px-2.5 py-1 rounded-full font-medium shrink-0 ${
                                                auction.status === "active"
                                                    ? "bg-emerald-500/10 text-emerald-500"
                                                    : "bg-red-500/10 text-red-400"
                                            }`}
                                        >
                                            {auction.status}
                                        </span>
                                    </div>
                                    <p className="text-indigo-500 font-bold text-lg">
                                        {formatCurrency(auction.currentPrice)}
                                    </p>
                                    <p className={`text-xs mt-2 ${subText} group-hover:text-indigo-400 transition-colors`}>
                                        View details →
                                    </p>
                                </Link>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </MainLayout>
    );
};

export default Dashboard;
