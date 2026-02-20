// src/app/routes.jsx

import { Routes, Route } from "react-router-dom";

import LandingPage from "../landing/LandingPage";
import Login from "../features/auth/pages/Login";
import Register from "../features/auth/pages/Register";

import Auctions from "../features/auctions/pages/Auctions";
import AuctionDetails from "../features/auctions/pages/AuctionDetails";
import MyBids from "../features/auctions/pages/MyBids";

import Dashboard from "../features/seller/pages/Dashboard";
import CreateAuction from "../features/seller/pages/CreateAuction";
import MyAuctions from "../features/seller/pages/MyAuctions";

import CreateProduct from "../features/products/pages/CreateProduct";
import EditProduct from "../features/products/pages/EditProduct";

import ProtectedRoute from "../shared/components/ui/ProtectedRoute";
import NotFound from "../pages/NotFound";

const AppRoutes = () => {
  return (
    <Routes>
      {/* Public */}
      <Route path="/" element={<LandingPage />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

      {/* Auctions (public) */}
      <Route path="/auctions" element={<Auctions />} />
      <Route path="/auctions/:id" element={<AuctionDetails />} />

      {/* Buyer Protected */}
      <Route
        path="/my-bids"
        element={
          <ProtectedRoute>
            <MyBids />
          </ProtectedRoute>
        }
      />

      {/* Seller Protected */}
      <Route
        path="/dashboard"
        element={
          <ProtectedRoute role="seller">
            <Dashboard />
          </ProtectedRoute>
        }
      />

      <Route
        path="/products/create"
        element={
          <ProtectedRoute role="seller">
            <CreateProduct />
          </ProtectedRoute>
        }
      />

      <Route
        path="/products/:id/edit"
        element={
          <ProtectedRoute role="seller">
            <EditProduct />
          </ProtectedRoute>
        }
      />

      <Route
        path="/auctions/create"
        element={
          <ProtectedRoute role="seller">
            <CreateAuction />
          </ProtectedRoute>
        }
      />

      <Route
        path="/my-auctions"
        element={
          <ProtectedRoute role="seller">
            <MyAuctions />
          </ProtectedRoute>
        }
      />

      {/* 404 */}
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
};

export default AppRoutes;