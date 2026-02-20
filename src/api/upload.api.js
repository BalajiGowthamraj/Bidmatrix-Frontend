// src/api/upload.api.js

import API from "./axios";
import axios from "axios";

/**
 * Get a signed upload signature from the backend.
 */
export const getUploadSignature = async () => {
  const res = await API.get("/upload/signature");
  return res.data;
};

/**
 * Upload a single image file directly to Cloudinary using a signed upload.
 * Returns the Cloudinary secure_url.
 */
export const uploadImageToCloudinary = async (file) => {
  // 1. Get signature from our backend
  const { signature, timestamp, folder, apiKey, cloudName } =
    await getUploadSignature();

  // 2. Build FormData for Cloudinary
  const formData = new FormData();
  formData.append("file", file);
  formData.append("api_key", apiKey);
  formData.append("timestamp", timestamp);
  formData.append("signature", signature);
  formData.append("folder", folder);

  // 3. Upload directly to Cloudinary (no auth header needed)
  const res = await axios.post(
    `https://api.cloudinary.com/v1_1/${cloudName}/image/upload`,
    formData,
  );

  return res.data.secure_url;
};

/**
 * Upload multiple image files to Cloudinary.
 * Returns an array of Cloudinary URLs.
 */
export const uploadMultipleImages = async (files, onProgress) => {
  const urls = [];
  for (let i = 0; i < files.length; i++) {
    const url = await uploadImageToCloudinary(files[i]);
    urls.push(url);
    if (onProgress) onProgress(i + 1, files.length);
  }
  return urls;
};
