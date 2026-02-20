// src/features/products/pages/EditProduct.jsx

import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { getSellerProducts, updateProduct } from "../../../api/product.api";
import ProductForm from "../components/ProductForm";
import MainLayout from "../../../shared/components/layout/MainLayout";
import Loader from "../../../shared/components/ui/Loader";
import { ArrowLeft } from "lucide-react";
import { useTheme } from "../../../shared/context/ThemeContext";
import toast from "react-hot-toast";

const EditProduct = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { theme } = useTheme();
    const isDark = theme === "dark";
    const [product, setProduct] = useState(null);
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);

    useEffect(() => {
        const fetchProduct = async () => {
            try {
                const products = await getSellerProducts();
                const found = products.find((p) => p._id === id);
                if (found) {
                    setProduct(found);
                } else {
                    toast.error("Product not found");
                    navigate("/dashboard");
                }
            } catch (err) {
                toast.error("Failed to load product");
                navigate("/dashboard");
            } finally {
                setLoading(false);
            }
        };

        fetchProduct();
    }, [id, navigate]);

    const handleSubmit = async (formData) => {
        setSaving(true);
        try {
            await updateProduct(id, formData);
            toast.success("Product updated successfully!");
            navigate("/dashboard");
        } catch (err) {
            toast.error(err.response?.data?.message || "Failed to update product");
        } finally {
            setSaving(false);
        }
    };

    const cardBg = isDark ? "bg-[#111827] border-[#1E293B]" : "bg-white border-gray-200 shadow-sm";
    const subText = isDark ? "text-gray-400" : "text-gray-500";

    return (
        <MainLayout>
            <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
                <button
                    onClick={() => navigate(-1)}
                    className={`flex items-center gap-2 ${subText} hover:${isDark ? "text-white" : "text-gray-900"} transition mb-6`}
                >
                    <ArrowLeft size={18} />
                    Back
                </button>

                <div className={`border rounded-2xl p-8 ${cardBg}`}>
                    <h1 className="text-2xl font-bold mb-6">Edit Product</h1>

                    {loading ? (
                        <Loader text="Loading product..." />
                    ) : (
                        <ProductForm
                            initialData={product}
                            onSubmit={handleSubmit}
                            loading={saving}
                            submitLabel="Save Changes"
                        />
                    )}
                </div>
            </div>
        </MainLayout>
    );
};

export default EditProduct;
