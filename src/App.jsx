import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";
import Hero from "./components/sections/Hero";
import FeatureGrid from "./components/sections/FeatureGrid";
import StoreTypes from "./components/sections/StoreTypes";
import WhyReplace from "./components/sections/WhyReplace";
import HowItWorks from "./components/sections/HowItWorks";
import SecurityStrip from "./components/sections/SecurityStrip";
import Pricing from "./components/sections/Pricing";
import FinalCTA from "./components/sections/FinalCTA";

export default function App() {
  return (
    <div id="top" className="min-h-screen bg-white">
      <Navbar />
      <main>
        <Hero />
        <FeatureGrid />
        <StoreTypes />
        <WhyReplace />
        <HowItWorks />
        <SecurityStrip />
        <Pricing />
        <FinalCTA />
      </main>
      <Footer />
    </div>
  );
}
