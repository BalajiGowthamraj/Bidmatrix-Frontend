// src/api/auction.api.js

import API from "./axios";

export const createAuction = async (data) => {
  const res = await API.post("/auctions", data);
  return res.data;
};

export const getAllAuctions = async (filters = {}) => {
  const params = new URLSearchParams();
  if (filters.category) params.append("category", filters.category);
  if (filters.minPrice) params.append("minPrice", filters.minPrice);
  if (filters.maxPrice) params.append("maxPrice", filters.maxPrice);
  if (filters.auctionType) params.append("auctionType", filters.auctionType);
  if (filters.minRating) params.append("minRating", filters.minRating);

  const res = await API.get(`/auctions?${params.toString()}`);
  return res.data;
};

export const getAuctionById = async (id) => {
  const res = await API.get(`/auctions/${id}`);
  return res.data;
};

export const getMyAuctions = async () => {
  const res = await API.get("/auctions/my");
  return res.data;
};

export const closeAuction = async (id) => {
  const res = await API.patch(`/auctions/${id}/close`);
  return res.data;
};
