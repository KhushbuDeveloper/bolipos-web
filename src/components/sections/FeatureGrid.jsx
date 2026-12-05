import {
  Mic,
  Package,
  HandCoins,
  CreditCard,
  Users,
  Percent,
  BarChart3,
  Store,
} from "lucide-react";
import FeatureCard from "../ui/FeatureCard";
import { featureGrid } from "../../data/siteData";

const ICONS = {
  "Voice Billing": Mic,
  "Inventory Management": Package,
  "Udhaar Tracking": HandCoins,
  Payments: CreditCard,
  "Customer Management": Users,
  "Offers & Discounts": Percent,
  "Reports & Analytics": BarChart3,
  "Multi-store Access": Store,
};

export default function FeatureGrid() {
  return (
    <section id="features" className="bg-[#FAFBFA] py-12 sm:py-14 lg:py-16">
      <div className="container-xl">
        <div className="fade-up mx-auto max-w-[540px] text-center">
          <span className="text-[11px] font-bold uppercase tracking-wide text-brand">
            Everything you need
          </span>
          <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-ink sm:text-[32px]">
            Everything you need to run your store
          </h2>
          <p className="mt-3 text-[15px] text-muted">
            One app. Every tool your neighbourhood store needs to grow faster.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {featureGrid.map((f) => (
            <FeatureCard
              key={f.title}
              icon={ICONS[f.title] || Mic}
              title={f.title}
              subtitle={f.subtitle}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
