// src/features/products/pages/CreateProduct.jsx

import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { createProduct } from "../../../api/product.api";
import ProductForm from "../components/ProductForm";
import MainLayout from "../../../shared/components/layout/MainLayout";
import { ArrowLeft } from "lucide-react";
import { useTheme } from "../../../shared/context/ThemeContext";
import toast from "react-hot-toast";

const CreateProduct = () => {
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);
    const { theme } = useTheme();
    const isDark = theme === "dark";

    const handleSubmit = async (formData) => {
        setLoading(true);
        try {
            await createProduct(formData);
            toast.success("Product created successfully!");
            navigate("/dashboard");
        } catch (err) {
            toast.error(err.response?.data?.message || "Failed to create product");
        } finally {
            setLoading(false);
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
                    <h1 className="text-2xl font-bold mb-6">Create New Product</h1>
                    <ProductForm
                        onSubmit={handleSubmit}
                        loading={loading}
                        submitLabel="Create Product"
                    />
                </div>
            </div>
        </MainLayout>
    );
};

export default CreateProduct;
