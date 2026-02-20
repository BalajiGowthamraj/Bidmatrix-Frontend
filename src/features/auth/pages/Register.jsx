import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";
import { registerUser } from "../../../api/auth.api";
import Input from "../../../shared/components/ui/Input";
import Button from "../../../shared/components/ui/Button";
import { Gavel } from "lucide-react";
import { ROLES } from "../../../shared/utils/constants";
import { useTheme } from "../../../shared/context/ThemeContext";
import toast from "react-hot-toast";

const Register = () => {
  const { login } = useAuth();
  const navigate = useNavigate();
  const { theme } = useTheme();
  const isDark = theme === "dark";
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    contact: "",
    role: "user",
  });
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
      const data = await registerUser(formData);
      login(data.user, data.token);
      toast.success("Account created successfully!");

      if (data.user.role === "seller") {
        navigate("/dashboard");
      } else {
        navigate("/auctions");
      }
    } catch (err) {
      const msg =
        err.response?.data?.message ||
        err.response?.data?.errors?.[0]?.message ||
        "Registration failed";
      setError(msg);
      toast.error(msg);
    } finally {
      setLoading(false);
    }
  };

  const cardBg = isDark ? "bg-[#111827] border-[#1E293B]" : "bg-white border-gray-200 shadow-lg";
  const subText = isDark ? "text-gray-400" : "text-gray-500";
  const labelText = isDark ? "text-gray-300" : "text-gray-700";

  return (
    <div className={`min-h-screen flex items-center justify-center px-4 py-12 ${isDark ? "bg-[#0B0F19]" : "bg-gray-50"}`}>
      <div className="w-full max-w-md">
        {/* Logo */}
        <div className="text-center mb-8">
          <Link to="/" className="inline-flex items-center gap-2 text-2xl font-bold">
            <Gavel size={28} className="text-indigo-500" />
            <span className={isDark ? "text-white" : "text-gray-900"}>BidMatrix</span>
          </Link>
          <p className={`${subText} mt-2`}>Create your account to get started.</p>
        </div>

        {/* Form Card */}
        <div className={`border rounded-2xl p-8 ${cardBg}`}>
          <h2 className="text-2xl font-bold mb-6">Register</h2>

          {error && (
            <div className="mb-4 p-3 bg-red-500/10 border border-red-500/20 rounded-xl text-red-400 text-sm">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <Input
              label="Full Name"
              name="name"
              placeholder="John Doe"
              value={formData.name}
              onChange={handleChange}
              required
            />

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
              placeholder="Min. 6 characters"
              value={formData.password}
              onChange={handleChange}
              required
            />

            <Input
              label="Contact Number"
              name="contact"
              placeholder="10-digit phone number"
              value={formData.contact}
              onChange={handleChange}
              required
            />

            <div>
              <label className={`block text-sm font-medium ${labelText} mb-1.5`}>
                Account Type
              </label>
              <div className="grid grid-cols-2 gap-3">
                {ROLES.map((r) => (
                  <button
                    key={r.value}
                    type="button"
                    onClick={() => setFormData({ ...formData, role: r.value })}
                    className={`px-4 py-2.5 rounded-xl border text-sm font-medium transition-all ${
                      formData.role === r.value
                        ? "border-indigo-500 bg-indigo-500/10 text-indigo-500"
                        : isDark
                          ? "border-[#374151] bg-[#1F2937] text-gray-400 hover:border-gray-500"
                          : "border-gray-200 bg-gray-50 text-gray-500 hover:border-gray-400"
                    }`}
                  >
                    {r.label}
                  </button>
                ))}
              </div>
            </div>

            <Button type="submit" loading={loading} className="w-full mt-2">
              Create Account
            </Button>
          </form>

          <p className={`${subText} text-sm text-center mt-6`}>
            Already have an account?{" "}
            <Link to="/login" className="text-indigo-500 hover:text-indigo-400 font-medium">
              Login
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Register;