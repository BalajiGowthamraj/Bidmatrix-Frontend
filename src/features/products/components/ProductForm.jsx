// src/features/products/components/ProductForm.jsx

import { useState, useEffect, useRef } from "react";
import Input from "../../../shared/components/ui/Input";
import Button from "../../../shared/components/ui/Button";
import { CATEGORIES } from "../../../shared/utils/constants";
import { uploadMultipleImages } from "../../../api/upload.api";
import { ImagePlus, X, Loader2 } from "lucide-react";
import { useTheme } from "../../../shared/context/ThemeContext";
import toast from "react-hot-toast";

const MAX_IMAGES = 5;
const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5MB per image

const ProductForm = ({
    initialData = null,
    onSubmit,
    loading = false,
    submitLabel = "Create Product",
}) => {
    const fileInputRef = useRef(null);
    const [formData, setFormData] = useState({
        title: "",
        description: "",
        category: "",
    });

    // Existing Cloudinary URLs (when editing)
    const [existingImages, setExistingImages] = useState([]);
    // New File objects selected by the user (not yet uploaded)
    const [newFiles, setNewFiles] = useState([]);
    // Local preview URLs for new files
    const [newPreviews, setNewPreviews] = useState([]);
    // Upload state
    const [uploading, setUploading] = useState(false);
    const [uploadProgress, setUploadProgress] = useState("");

    useEffect(() => {
        if (initialData) {
            setFormData({
                title: initialData.title || "",
                description: initialData.description || "",
                category: initialData.category || "",
            });
            if (initialData.images?.length) {
                setExistingImages(initialData.images);
            }
        }
    }, [initialData]);

    // Cleanup blob URLs on unmount
    useEffect(() => {
        return () => {
            newPreviews.forEach((url) => URL.revokeObjectURL(url));
        };
    }, [newPreviews]);

    const totalImages = existingImages.length + newFiles.length;

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleImageSelect = (e) => {
        const files = Array.from(e.target.files);
        if (!files.length) return;

        const slots = MAX_IMAGES - totalImages;
        const selected = files.slice(0, slots);

        const validFiles = [];
        const validPreviews = [];

        for (const file of selected) {
            if (file.size > MAX_FILE_SIZE) {
                toast.error(`"${file.name}" exceeds 5MB limit.`);
                continue;
            }
            if (!file.type.startsWith("image/")) {
                toast.error(`"${file.name}" is not an image.`);
                continue;
            }
            validFiles.push(file);
            validPreviews.push(URL.createObjectURL(file));
        }

        setNewFiles((prev) => [...prev, ...validFiles]);
        setNewPreviews((prev) => [...prev, ...validPreviews]);

        if (fileInputRef.current) fileInputRef.current.value = "";
    };

    const removeExistingImage = (index) => {
        setExistingImages((prev) => prev.filter((_, i) => i !== index));
    };

    const removeNewImage = (index) => {
        URL.revokeObjectURL(newPreviews[index]);
        setNewFiles((prev) => prev.filter((_, i) => i !== index));
        setNewPreviews((prev) => prev.filter((_, i) => i !== index));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        let uploadedUrls = [];

        // Upload new files directly to Cloudinary
        if (newFiles.length > 0) {
            setUploading(true);
            setUploadProgress(`Uploading 0/${newFiles.length} images...`);
            try {
                uploadedUrls = await uploadMultipleImages(newFiles, (done, total) => {
                    setUploadProgress(`Uploading ${done}/${total} images...`);
                });
                toast.success(`${uploadedUrls.length} image(s) uploaded!`);
            } catch (err) {
                toast.error("Image upload failed. Please try again.");
                setUploading(false);
                setUploadProgress("");
                return;
            }
            setUploading(false);
            setUploadProgress("");
        }

        // Combine existing URLs + newly uploaded URLs
        const allImages = [...existingImages, ...uploadedUrls];

        onSubmit({
            ...formData,
            images: allImages,
        });
    };

    const isSubmitting = loading || uploading;

    const { theme } = useTheme();
    const isDark = theme === "dark";
    const labelText = isDark ? "text-gray-300" : "text-gray-700";
    const selectBg = isDark
        ? "bg-[#1F2937] border-[#374151] text-white"
        : "bg-white border-gray-300 text-gray-900";
    const imgCardBg = isDark ? "bg-[#1F2937] border-[#374151]" : "bg-gray-50 border-gray-200";
    const uploadZone = isDark
        ? "border-[#374151] hover:border-indigo-500 bg-[#1F2937]/50 hover:bg-[#1F2937] text-gray-400"
        : "border-gray-300 hover:border-indigo-500 bg-gray-50 hover:bg-gray-100 text-gray-500";

    return (
        <form onSubmit={handleSubmit} className="space-y-5">
            <Input
                label="Product Title"
                name="title"
                placeholder="e.g., Vintage Rolex Watch"
                value={formData.title}
                onChange={handleChange}
                required
            />

            <Input
                label="Description"
                type="textarea"
                name="description"
                placeholder="Describe your product in detail..."
                value={formData.description}
                onChange={handleChange}
                required
            />

            <div>
                <label className={`block text-sm font-medium ${labelText} mb-1.5`}>
                    Category
                </label>
                <select
                    name="category"
                    value={formData.category}
                    onChange={handleChange}
                    required
                    className={`w-full px-4 py-2.5 rounded-xl border ${selectBg} focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-colors`}
                >
                    <option value="">Select a category</option>
                    {CATEGORIES.map((cat) => (
                        <option key={cat} value={cat}>
                            {cat}
                        </option>
                    ))}
                </select>
            </div>

            {/* ── Image Upload Section ── */}
            <div>
                <label className={`block text-sm font-medium ${labelText} mb-1.5`}>
                    Product Images ({totalImages}/{MAX_IMAGES})
                </label>

                {/* Previews Grid */}
                {(existingImages.length > 0 || newPreviews.length > 0) && (
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mb-3">
                        {/* Existing Cloudinary images */}
                        {existingImages.map((url, idx) => (
                            <div
                                key={`existing-${idx}`}
                                className={`relative group rounded-xl overflow-hidden border ${imgCardBg} aspect-square`}
                            >
                                <img
                                    src={url}
                                    alt={`Product ${idx + 1}`}
                                    className="w-full h-full object-cover"
                                />
                                <button
                                    type="button"
                                    onClick={() => removeExistingImage(idx)}
                                    className="absolute top-1.5 right-1.5 bg-red-600 hover:bg-red-700 text-white rounded-full p-1 opacity-0 group-hover:opacity-100 transition-opacity"
                                >
                                    <X size={14} />
                                </button>
                                <span className="absolute bottom-1.5 left-1.5 text-[10px] bg-green-600/80 text-white px-1.5 py-0.5 rounded">
                                    Uploaded
                                </span>
                            </div>
                        ))}

                        {/* New file previews (not yet uploaded) */}
                        {newPreviews.map((url, idx) => (
                            <div
                                key={`new-${idx}`}
                                className={`relative group rounded-xl overflow-hidden border border-dashed border-indigo-500/50 ${isDark ? "bg-[#1F2937]" : "bg-gray-50"} aspect-square`}
                            >
                                <img
                                    src={url}
                                    alt={`New ${idx + 1}`}
                                    className="w-full h-full object-cover"
                                />
                                <button
                                    type="button"
                                    onClick={() => removeNewImage(idx)}
                                    className="absolute top-1.5 right-1.5 bg-red-600 hover:bg-red-700 text-white rounded-full p-1 opacity-0 group-hover:opacity-100 transition-opacity"
                                >
                                    <X size={14} />
                                </button>
                                <span className="absolute bottom-1.5 left-1.5 text-[10px] bg-indigo-600/80 text-white px-1.5 py-0.5 rounded">
                                    New
                                </span>
                            </div>
                        ))}
                    </div>
                )}

                {/* Upload Button */}
                {totalImages < MAX_IMAGES && (
                    <button
                        type="button"
                        onClick={() => fileInputRef.current?.click()}
                        disabled={isSubmitting}
                        className={`w-full flex items-center justify-center gap-2 px-4 py-8 rounded-xl border-2 border-dashed ${uploadZone} hover:text-indigo-500 transition-all cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed`}
                    >
                        <ImagePlus size={22} />
                        <span className="text-sm font-medium">
                            Click to add images ({MAX_IMAGES - totalImages} remaining)
                        </span>
                    </button>
                )}

                <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    multiple
                    onChange={handleImageSelect}
                    className="hidden"
                />

                <p className={`text-xs mt-1.5 ${isDark ? "text-gray-500" : "text-gray-400"}`}>
                    Max {MAX_IMAGES} images, up to 5MB each. Supported: JPG, PNG, WebP.
                </p>
            </div>

            {/* Upload progress */}
            {uploadProgress && (
                <div className="flex items-center gap-2 text-sm text-indigo-500">
                    <Loader2 size={16} className="animate-spin" />
                    {uploadProgress}
                </div>
            )}

            <Button type="submit" loading={isSubmitting} className="w-full">
                {uploading ? "Uploading Images..." : submitLabel}
            </Button>
        </form>
    );
};

export default ProductForm;
