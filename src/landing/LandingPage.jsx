import Navbar from "../shared/components/layout/Navbar";
import Footer from "../shared/components/layout/Footer";
import Hero from "./components/Hero";
import HowItWorks from "./components/HowItWorks";
import FeaturedAuctions from "./components/FeaturedAuctions";
import WhyChooseUs from "./components/WhyChooseUs";
import CTASection from "./components/CTASection";
import { Toaster } from "react-hot-toast";
import { useTheme } from "../shared/context/ThemeContext";

const LandingPage = () => {
  const { theme } = useTheme();
  const isDark = theme === "dark";

  return (
    <div className={`${isDark ? "bg-[#0B0F19] text-[#F9FAFB]" : "bg-white text-gray-900"}`}>
      <Toaster
        position="top-right"
        toastOptions={{
          style: isDark
            ? { background: "#1F2937", color: "#F9FAFB", border: "1px solid #374151" }
            : { background: "#fff", color: "#111827", border: "1px solid #E5E7EB" },
        }}
      />
      <Navbar />
      <Hero />
      <HowItWorks />
      <FeaturedAuctions />
      <WhyChooseUs />
      <CTASection />
      <Footer />
    </div>
  );
};

export default LandingPage;