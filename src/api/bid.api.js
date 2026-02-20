// src/api/bid.api.js

import API from "./axios";

export const placeBid = async (data) => {
  const res = await API.post("/bids", data);
  return res.data;
};

export const updateBid = async (bidId, amount) => {
  const res = await API.put(`/bids/${bidId}`, { amount });
  return res.data;
};

export const deleteBid = async (bidId) => {
  const res = await API.delete(`/bids/${bidId}`);
  return res.data;
};

export const getAuctionBids = async (auctionId) => {
  const res = await API.get(`/bids/auction/${auctionId}`);
  return res.data;
};

export const getMyBids = async () => {
  const res = await API.get("/bids/my");
  return res.data;
};
