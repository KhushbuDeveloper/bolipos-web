import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import FeatureGrid from "./components/FeatureGrid";
import StoreTypes from "./components/StoreTypes";
import WhyReplace from "./components/WhyReplace";
import HowItWorks from "./components/HowItWorks";
import SecurityStrip from "./components/SecurityStrip";
import Pricing from "./components/Pricing";
import FinalCTA from "./components/FinalCTA";
import Footer from "./components/Footer";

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
