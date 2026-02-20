import { createContext, useState, useEffect } from "react";
import { getProfile } from "../../../api/auth.api";

export const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem("accessToken");
    const storedUser = localStorage.getItem("bidmatrix_user");

    if (token && storedUser) {
      setUser(JSON.parse(storedUser));
      // Optionally refresh user data from server
      getProfile()
        .then((data) => {
          setUser(data);
          localStorage.setItem("bidmatrix_user", JSON.stringify(data));
        })
        .catch(() => {
          // Token expired or invalid
          localStorage.removeItem("accessToken");
          localStorage.removeItem("bidmatrix_user");
          setUser(null);
        })
        .finally(() => setLoading(false));
    } else {
      setLoading(false);
    }
  }, []);

  const login = (userData, token) => {
    setUser(userData);
    localStorage.setItem("accessToken", token);
    localStorage.setItem("bidmatrix_user", JSON.stringify(userData));
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("accessToken");
    localStorage.removeItem("bidmatrix_user");
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, loading }}>
      {children}
    </AuthContext.Provider>
  );
};