// features/auctions/hooks/useAuctions.js

import { useEffect, useState, useCallback } from "react";
import { getAllAuctions, getAuctionById } from "../../../api/auction.api";

export const useAuctions = (auctionId, filters = {}) => {
  const [auctions, setAuctions] = useState([]);
  const [auction, setAuction] = useState(null);
  const [loading, setLoading] = useState(true);

  const fetchAuctions = useCallback(async () => {
    try {
      setLoading(true);
      const data = await getAllAuctions(filters);
      setAuctions(data);
    } catch (err) {
      console.error("Failed to fetch auctions:", err);
    } finally {
      setLoading(false);
    }
  }, [
    filters.category,
    filters.minPrice,
    filters.maxPrice,
    filters.auctionType,
    filters.minRating,
  ]);

  const fetchAuction = useCallback(async () => {
    try {
      setLoading(true);
      const data = await getAuctionById(auctionId);
      setAuction(data);
    } catch (err) {
      console.error("Failed to fetch auction:", err);
    } finally {
      setLoading(false);
    }
  }, [auctionId]);

  useEffect(() => {
    if (auctionId) {
      fetchAuction();
    } else {
      fetchAuctions();
    }
  }, [auctionId, fetchAuctions, fetchAuction]);

  return {
    auctions,
    auction,
    loading,
    refetch: auctionId ? fetchAuction : fetchAuctions,
  };
};
