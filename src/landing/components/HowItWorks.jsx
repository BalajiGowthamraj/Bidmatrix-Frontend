import { Search, Gavel, ShieldCheck, Trophy, CreditCard, Bell } from "lucide-react";
import { useTheme } from "../../shared/context/ThemeContext";

const steps = [
  {
    icon: Search,
    step: "01",
    title: "Browse & Discover",
    desc: "Explore thousands of listings across electronics, fashion, collectibles, and more. Use filters to find exactly what you want.",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400&q=80",
  },
  {
    icon: Gavel,
    step: "02",
    title: "Place Your Bid",
    desc: "Set your price and bid confidently. Choose from traditional, reverse, or sealed auction formats based on your strategy.",
    image: "https://plus.unsplash.com/premium_photo-1661342528756-7d26d0a77e02?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8YmlkfGVufDB8fDB8fHww",
  },
  {
    icon: Trophy,
    step: "03",
    title: "Win & Celebrate",
    desc: "Get notified instantly when you win. The seller finalizes the deal and you receive confirmation via email.",
    image: "https://images.unsplash.com/photo-1579532537598-459ecdaf39cc?w=400&q=80",
  },
];

const features = [
  {
    icon: ShieldCheck,
    title: "Verified Sellers",
    desc: "Every seller is verified ensuring safe transactions.",
  },
  {
    icon: Bell,
    title: "Real-Time Alerts",
    desc: "Get notified when outbid or when auctions end.",
  },
  {
    icon: CreditCard,
    title: "Secure Payments",
    desc: "All transactions are encrypted and protected.",
  },
];

const HowItWorks = () => {
  const { theme } = useTheme();
  const isDark = theme === "dark";

  return (
    <section className={`py-28 ${isDark ? "bg-[#111827]" : "bg-gray-50"}`}>
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-20">
          <span className={`inline-block px-4 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider mb-4 ${isDark ? "bg-indigo-500/10 text-indigo-400" : "bg-indigo-100 text-indigo-600"}`}>
            How It Works
          </span>
          <h2 className={`text-4xl md:text-5xl font-bold ${isDark ? "text-white" : "text-gray-900"}`}>
            Three Simple Steps to
            <span className="bg-linear-to-r from-indigo-500 to-purple-500 bg-clip-text text-transparent"> Start Bidding</span>
          </h2>
          <p className={`mt-4 text-lg ${isDark ? "text-gray-400" : "text-gray-600"}`}>
            Getting started on BidMatrix is quick and easy. Here's how the journey unfolds.
          </p>
        </div>

        {/* Steps */}
        <div className="space-y-20">
          {steps.map((item, i) => (
            <div
              key={i}
              className={`grid lg:grid-cols-2 gap-12 items-center ${i % 2 === 1 ? "lg:direction-rtl" : ""}`}
            >
              {/* Content */}
              <div className={`${i % 2 === 1 ? "lg:order-2" : ""}`}>
                <div className={`inline-flex items-center gap-2 mb-4`}>
                  <span className={`text-sm font-bold px-3 py-1 rounded-lg ${isDark ? "bg-indigo-500/20 text-indigo-400" : "bg-indigo-100 text-indigo-600"}`}>
                    Step {item.step}
                  </span>
                </div>
                <h3 className={`text-3xl font-bold mb-4 ${isDark ? "text-white" : "text-gray-900"}`}>
                  {item.title}
                </h3>
                <p className={`text-lg leading-relaxed ${isDark ? "text-gray-400" : "text-gray-600"}`}>
                  {item.desc}
                </p>
                <div className={`mt-6 flex items-center gap-3 ${isDark ? "text-indigo-400" : "text-indigo-600"}`}>
                  <item.icon size={20} />
                  <span className="text-sm font-medium">
                    {i === 0 ? "Advanced search & filters" : i === 1 ? "Multiple auction formats" : "Email notifications included"}
                  </span>
                </div>
              </div>

              {/* Image */}
              <div className={`${i % 2 === 1 ? "lg:order-1" : ""}`}>
                <div className={`relative group rounded-2xl overflow-hidden ${isDark ? "shadow-2xl shadow-indigo-500/5" : "shadow-xl shadow-gray-200/50"}`}>
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-72 object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className={`absolute inset-0 ${isDark ? "bg-linear-to-t from-[#111827]/60 to-transparent" : "bg-linear-to-t from-gray-900/30 to-transparent"}`} />
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Mini features */}
        <div className={`mt-24 grid md:grid-cols-3 gap-6`}>
          {features.map((item, i) => (
            <div
              key={i}
              className={`p-6 rounded-xl border text-center group hover:-translate-y-1 transition-all ${isDark ? "bg-[#1F2937] border-[#374151] hover:border-indigo-500/40" : "bg-white border-gray-200 hover:border-indigo-300 shadow-sm hover:shadow-md"}`}
            >
              <div className={`w-12 h-12 mx-auto rounded-xl flex items-center justify-center mb-4 ${isDark ? "bg-indigo-500/10" : "bg-indigo-50"}`}>
                <item.icon size={22} className="text-indigo-500" />
              </div>
              <h4 className={`font-semibold mb-2 ${isDark ? "text-white" : "text-gray-900"}`}>{item.title}</h4>
              <p className={`text-sm ${isDark ? "text-gray-400" : "text-gray-600"}`}>{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;