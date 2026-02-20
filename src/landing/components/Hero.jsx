import { useNavigate } from "react-router-dom";
import { ArrowRight, Play } from "lucide-react";
import { useAuth } from "../../features/auth/hooks/useAuth";
import { useTheme } from "../../shared/context/ThemeContext";

const Hero = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const { theme } = useTheme();
  const isDark = theme === "dark";

  const handleExplore = () => {
    if (!user) return navigate("/login");
    navigate("/auctions");
  };

  const handleSell = () => {
    if (!user) return navigate("/register");
    if (user.role !== "seller") return alert("Upgrade to seller account");
    navigate("/dashboard");
  };

  return (
    <section className={`relative min-h-screen flex items-center overflow-hidden ${isDark ? "bg-[#0B0F19]" : "bg-white"}`}>
      {/* Background decorative elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className={`absolute -top-40 -right-40 w-96 h-96 rounded-full blur-3xl ${isDark ? "bg-indigo-600/10" : "bg-indigo-100/60"}`} />
        <div className={`absolute -bottom-40 -left-40 w-96 h-96 rounded-full blur-3xl ${isDark ? "bg-purple-600/10" : "bg-purple-100/40"}`} />
        <div className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-200 h-200 rounded-full blur-3xl ${isDark ? "bg-indigo-500/5" : "bg-indigo-50/50"}`} />
      </div>

      <div className="relative max-w-7xl mx-auto px-6 py-20 grid lg:grid-cols-2 gap-16 items-center">
        {/* Left Content */}
        <div className="max-w-xl">
          {/* Badge */}
          <div className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium mb-8 ${isDark ? "bg-indigo-500/10 text-indigo-400 border border-indigo-500/20" : "bg-indigo-50 text-indigo-600 border border-indigo-100"}`}>
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
            </span>
            Live Auctions Happening Now
          </div>

          <h1 className={`text-5xl md:text-6xl lg:text-7xl font-bold leading-[1.1] tracking-tight ${isDark ? "text-white" : "text-gray-900"}`}>
            The Smarter Way
            <br />
            to{" "}
            <span className="bg-linear-to-r from-indigo-500 via-purple-500 to-pink-500 bg-clip-text text-transparent">
              Bid & Win
            </span>
          </h1>

          <p className={`mt-6 text-lg leading-relaxed ${isDark ? "text-gray-400" : "text-gray-600"}`}>
            BidMatrix is a modern auction platform where buyers discover
            exclusive deals and sellers reach competitive markets. Transparent
            bidding, real-time updates, and secure transactions — all in one place.
          </p>

          {/* Stats row */}
          <div className="flex gap-8 mt-8">
            {[
              { value: "10K+", label: "Active Users" },
              { value: "5K+", label: "Auctions Completed" },
              { value: "99%", label: "Satisfaction Rate" },
            ].map((stat) => (
              <div key={stat.label}>
                <p className={`text-2xl font-bold ${isDark ? "text-white" : "text-gray-900"}`}>{stat.value}</p>
                <p className="text-xs mt-0.5 text-gray-500">{stat.label}</p>
              </div>
            ))}
          </div>

          {/* CTA buttons */}
          <div className="mt-10 flex flex-wrap gap-4">
            <button
              onClick={handleExplore}
              className="group px-7 py-3.5 bg-indigo-600 hover:bg-indigo-500 text-white transition-all rounded-xl flex items-center gap-2.5 font-medium shadow-lg shadow-indigo-600/25 hover:shadow-indigo-600/40 hover:-translate-y-0.5"
            >
              Explore Auctions
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </button>

            <button
              onClick={handleSell}
              className={`px-7 py-3.5 border rounded-xl font-medium transition-all hover:-translate-y-0.5 flex items-center gap-2 ${isDark ? "border-gray-700 text-gray-300 hover:border-indigo-500 hover:text-white" : "border-gray-300 text-gray-700 hover:border-indigo-500 hover:text-indigo-600"}`}
            >
              <Play size={16} />
              Start Selling
            </button>
          </div>
        </div>

        {/* Right Visual */}
        <div className="relative hidden lg:block">
          {/* Main auction card visual */}
          <div className={`relative rounded-2xl overflow-hidden shadow-2xl ${isDark ? "shadow-indigo-500/10" : "shadow-gray-300/50"}`}>
            <img
              src="https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800&q=80"
              alt="Online auction marketplace"
              className="w-full h-120 object-cover"
            />
            <div className="absolute inset-0 bg-linear-to-t from-black/70 via-black/20 to-transparent" />

            {/* Overlay content */}
            <div className="absolute bottom-0 left-0 right-0 p-8">
              <div className="flex items-end justify-between">
                <div>
                  <p className="text-gray-300 text-sm font-medium mb-1">Currently Bidding</p>
                  <h3 className="text-white text-2xl font-bold">Vintage Collection</h3>
                  <p className="text-gray-400 text-sm mt-1">Premium rare collectibles</p>
                </div>
                <div className="text-right">
                  <p className="text-gray-400 text-xs">Current Bid</p>
                  <p className="text-3xl font-bold text-indigo-400">₹24,500</p>
                </div>
              </div>
            </div>
          </div>

          {/* Floating card - top right */}
          <div className={`absolute -top-4 -right-4 p-4 rounded-xl shadow-lg backdrop-blur-md ${isDark ? "bg-[#1F2937]/90 border border-[#374151]" : "bg-white/90 border border-gray-200"}`}>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-green-500/20 flex items-center justify-center">
                <span className="text-green-400 text-lg">↑</span>
              </div>
              <div>
                <p className={`text-sm font-semibold ${isDark ? "text-white" : "text-gray-900"}`}>Bid Placed!</p>
                <p className={`text-xs ${isDark ? "text-gray-400" : "text-gray-500"}`}>₹24,500 by Rahul</p>
              </div>
            </div>
          </div>

          {/* Floating card - bottom left */}
          <div className={`absolute -bottom-4 -left-4 p-4 rounded-xl shadow-lg backdrop-blur-md ${isDark ? "bg-[#1F2937]/90 border border-[#374151]" : "bg-white/90 border border-gray-200"}`}>
            <div className="flex items-center gap-3">
              <div className="flex -space-x-2">
                <div className={`w-8 h-8 rounded-full bg-indigo-500 flex items-center justify-center text-white text-xs font-bold border-2 ${isDark ? "border-[#1F2937]" : "border-white"}`}>A</div>
                <div className={`w-8 h-8 rounded-full bg-purple-500 flex items-center justify-center text-white text-xs font-bold border-2 ${isDark ? "border-[#1F2937]" : "border-white"}`}>K</div>
                <div className={`w-8 h-8 rounded-full bg-pink-500 flex items-center justify-center text-white text-xs font-bold border-2 ${isDark ? "border-[#1F2937]" : "border-white"}`}>R</div>
              </div>
              <div>
                <p className={`text-sm font-semibold ${isDark ? "text-white" : "text-gray-900"}`}>15 Bidders</p>
                <p className={`text-xs ${isDark ? "text-gray-400" : "text-gray-500"}`}>competing now</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;