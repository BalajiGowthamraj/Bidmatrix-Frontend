import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";
import { loginUser } from "../../../api/auth.api";
import Input from "../../../shared/components/ui/Input";
import Button from "../../../shared/components/ui/Button";
import { Gavel } from "lucide-react";
import { useTheme } from "../../../shared/context/ThemeContext";
import toast from "react-hot-toast";

const Login = () => {
  const { login } = useAuth();
  const navigate = useNavigate();
  const { theme } = useTheme();
  const isDark = theme === "dark";
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const data = await loginUser(formData);
      login(data.user, data.token);
      toast.success("Logged in successfully!");

      if (data.user.role === "seller") {
        navigate("/dashboard");
      } else {
        navigate("/auctions");
      }
    } catch (err) {
      const msg = err.response?.data?.message || "Login failed";
      setError(msg);
      toast.error(msg);
    } finally {
      setLoading(false);
    }
  };

  const cardBg = isDark ? "bg-[#111827] border-[#1E293B]" : "bg-white border-gray-200 shadow-lg";
  const subText = isDark ? "text-gray-400" : "text-gray-500";

  return (
    <div className={`min-h-screen flex items-center justify-center px-4 ${isDark ? "bg-[#0B0F19]" : "bg-gray-50"}`}>
      <div className="w-full max-w-md">
        {/* Logo */}
        <div className="text-center mb-8">
          <Link to="/" className="inline-flex items-center gap-2 text-2xl font-bold">
            <Gavel size={28} className="text-indigo-500" />
            <span className={isDark ? "text-white" : "text-gray-900"}>BidMatrix</span>
          </Link>
          <p className={`${subText} mt-2`}>Welcome back! Sign in to your account.</p>
        </div>

        {/* Form Card */}
        <div className={`border rounded-2xl p-8 ${cardBg}`}>
          <h2 className="text-2xl font-bold mb-6">Login</h2>

          {error && (
            <div className="mb-4 p-3 bg-red-500/10 border border-red-500/20 rounded-xl text-red-400 text-sm">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <Input
              label="Email"
              type="email"
              name="email"
              placeholder="you@example.com"
              value={formData.email}
              onChange={handleChange}
              required
            />

            <Input
              label="Password"
              type="password"
              name="password"
              placeholder="••••••••"
              value={formData.password}
              onChange={handleChange}
              required
            />

            <Button type="submit" loading={loading} className="w-full mt-2">
              Sign In
            </Button>
          </form>

          <p className={`${subText} text-sm text-center mt-6`}>
            Don&apos;t have an account?{" "}
            <Link to="/register" className="text-indigo-500 hover:text-indigo-400 font-medium">
              Register
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;