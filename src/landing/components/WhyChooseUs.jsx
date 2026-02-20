import { Shield, Zap, Users, Award, Lock, BarChart3 } from "lucide-react";
import { useTheme } from "../../shared/context/ThemeContext";

const reasons = [
  {
    icon: Shield,
    title: "Trust & Transparency",
    desc: "Every bid is recorded and visible. No hidden fees, no surprises. What you see is what you get.",
    color: "indigo",
  },
  {
    icon: Zap,
    title: "Real-Time Bidding",
    desc: "Instant bid updates and live auction tracking keep you ahead of the competition at all times.",
    color: "yellow",
  },
  {
    icon: Users,
    title: "Verified Community",
    desc: "Both buyers and sellers go through verification. Read reviews and ratings before you engage.",
    color: "green",
  },
  {
    icon: Award,
    title: "Multiple Auction Types",
    desc: "Traditional, reverse, and sealed bid formats let you choose the strategy that works best for you.",
    color: "purple",
  },
  {
    icon: Lock,
    title: "Enterprise-Grade Security",
    desc: "End-to-end encrypted transactions, JWT authentication, and secure payment processing.",
    color: "red",
  },
  {
    icon: BarChart3,
    title: "Seller Analytics",
    desc: "Track your auctions, monitor bids, and optimize your listings with a comprehensive seller dashboard.",
    color: "cyan",
  },
];

const colorMap = {
  indigo: { dark: "bg-indigo-500/10 text-indigo-400 border-indigo-500/20", light: "bg-indigo-50 text-indigo-600 border-indigo-100" },
  yellow: { dark: "bg-yellow-500/10 text-yellow-400 border-yellow-500/20", light: "bg-yellow-50 text-yellow-600 border-yellow-100" },
  green: { dark: "bg-green-500/10 text-green-400 border-green-500/20", light: "bg-green-50 text-green-600 border-green-100" },
  purple: { dark: "bg-purple-500/10 text-purple-400 border-purple-500/20", light: "bg-purple-50 text-purple-600 border-purple-100" },
  red: { dark: "bg-red-500/10 text-red-400 border-red-500/20", light: "bg-red-50 text-red-600 border-red-100" },
  cyan: { dark: "bg-cyan-500/10 text-cyan-400 border-cyan-500/20", light: "bg-cyan-50 text-cyan-600 border-cyan-100" },
};

const WhyChooseUs = () => {
  const { theme } = useTheme();
  const isDark = theme === "dark";

  return (
    <section className={`py-28 ${isDark ? "bg-[#111827]" : "bg-gray-50"}`}>
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="grid lg:grid-cols-2 gap-12 items-end mb-16">
          <div>
            <span className={`inline-block px-4 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider mb-4 ${isDark ? "bg-purple-500/10 text-purple-400" : "bg-purple-100 text-purple-600"}`}>
              Why BidMatrix
            </span>
            <h2 className={`text-4xl md:text-5xl font-bold ${isDark ? "text-white" : "text-gray-900"}`}>
              Built for Serious
              <span className="bg-linear-to-r from-purple-500 to-pink-500 bg-clip-text text-transparent"> Buyers & Sellers</span>
            </h2>
          </div>
          <p className={`text-lg leading-relaxed ${isDark ? "text-gray-400" : "text-gray-600"}`}>
            We've designed every feature with fairness, speed, and trust in mind.
            Join thousands of users who choose BidMatrix for their auction needs.
          </p>
        </div>

        {/* Feature grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {reasons.map((item, i) => {
            const colors = colorMap[item.color];
            return (
              <div
                key={i}
                className={`group p-7 rounded-2xl border transition-all hover:-translate-y-1 ${isDark ? "bg-[#1F2937] border-[#374151] hover:border-indigo-500/30" : "bg-white border-gray-200 hover:border-indigo-200 shadow-sm hover:shadow-lg"}`}
              >
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-5 border ${isDark ? colors.dark : colors.light}`}>
                  <item.icon size={22} />
                </div>
                <h3 className={`text-lg font-semibold mb-3 ${isDark ? "text-white" : "text-gray-900"}`}>
                  {item.title}
                </h3>
                <p className={`text-sm leading-relaxed ${isDark ? "text-gray-400" : "text-gray-600"}`}>
                  {item.desc}
                </p>
              </div>
            );
          })}
        </div>

        {/* Bottom image banner */}
        <div className={`mt-16 relative rounded-2xl overflow-hidden ${isDark ? "shadow-2xl" : "shadow-xl"}`}>
          <img
            src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1200&q=80"
            alt="BidMatrix dashboard analytics"
            className="w-full h-64 object-cover"
          />
          <div className="absolute inset-0 bg-linear-to-r from-indigo-600/90 to-purple-600/80 flex items-center">
            <div className="px-12">
              <h3 className="text-white text-3xl font-bold mb-3">
                Powerful Dashboard for Sellers
              </h3>
              <p className="text-indigo-100 text-lg max-w-xl">
                Track bids, manage auctions, analyze performance, and close deals — all from one intuitive interface.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;