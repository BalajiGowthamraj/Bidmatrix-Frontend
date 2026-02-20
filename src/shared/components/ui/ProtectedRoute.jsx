// src/shared/components/ui/ProtectedRoute.jsx

import { Navigate } from "react-router-dom";
import { useAuth } from "../../../features/auth/hooks/useAuth";
import Loader from "./Loader";

const ProtectedRoute = ({ children, role }) => {
    const { user, loading } = useAuth();

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-[#0B0F19]">
                <Loader text="Checking authentication..." />
            </div>
        );
    }

    if (!user) {
        return <Navigate to="/login" replace />;
    }

    if (role && user.role !== role) {
        return <Navigate to="/" replace />;
    }

    return children;
};

export default ProtectedRoute;
