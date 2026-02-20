// src/api/review.api.js

import API from "./axios";

export const createReview = async (data) => {
  const res = await API.post("/reviews", data);
  return res.data;
};

export const getSellerReviews = async (sellerId) => {
  const res = await API.get(`/reviews/seller/${sellerId}`);
  return res.data;
};
