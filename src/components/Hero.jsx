import { ArrowRight } from "lucide-react";
import { openWhatsApp } from "../lib/whatsapp";

export default function Hero() {
  return (
    <section
      id="product"
      className="overflow-hidden bg-gradient-to-br from-brand-lighter via-white to-brand-light pb-8 pt-10 sm:pb-10 sm:pt-14 lg:pb-12 lg:pt-16"
    >
      <div className="container-xl grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-10">
        {/* Left column */}
        <div className="fade-up">
          <h1 className="font-serif text-[32px] font-bold leading-[1.18] tracking-tight text-ink sm:text-[42px] lg:text-[48px] lg:leading-[1.14]">
            Voice billing that keeps
            <br />
            your store running
            <br />
            <span className="font-serif italic font-semibold text-brand">smoothly.</span>
          </h1>

          <p className="mt-6 max-w-[480px] text-[15px] leading-relaxed text-muted sm:text-base">
            Bill by voice in seconds. Manage inventory, track payments,
            Udhaar, and see daily insights — all in one simple app built for
            Indian retailers.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
            <button
              onClick={() => openWhatsApp("trial")}
              className="hover-lift flex min-h-[54px] items-center justify-center rounded-pill bg-brand-dark px-7 text-[15px] font-bold text-white shadow-card transition-colors duration-200 hover:bg-brand"
            >
              Start Free Trial
            </button>

            <a
              href="#how-it-works"
              className="hover-lift flex min-h-[54px] items-center justify-center gap-2 rounded-pill border border-line bg-white px-6 text-[15px] font-bold text-ink transition-colors duration-200 hover:border-brand hover:bg-brand-lighter"
            >
              See how it works
              <ArrowRight size={16} strokeWidth={2.4} />
            </a>
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-x-2.5 gap-y-2 text-[13.5px] font-bold text-ink">
            <span>1 month free trial</span>
            <span className="text-brand">&bull;</span>
            <span>No card required</span>
            <span className="text-brand">&bull;</span>
            <span>Live in 2 minutes</span>
          </div>
        </div>

        {/* Right column */}
        <div className="fade-up-2 fade-up relative flex h-[420px] items-center justify-center sm:h-[480px] lg:h-[520px] lg:justify-end lg:-mr-4 xl:-mr-8">
          {/* Radial glow */}
          <div
            aria-hidden
            className="pointer-events-none absolute right-0 top-1/2 h-[85%] w-[85%] -translate-y-1/2 rounded-full bg-brand/15 blur-[70px]"
          />

          {/* Back phone */}
          <div className="absolute right-[8%] top-[6%] w-[190px] rotate-[4deg] overflow-hidden rounded-[32px] border-[6px] border-ink bg-ink shadow-elevated sm:w-[210px] lg:right-[2%]">
            <img
              src="/images/app/billing.png"
              alt="BoliPOS billing screen"
              className="aspect-[9/20] w-full object-cover object-top"
            />
          </div>

          {/* Front phone */}
          <div className="absolute right-[26%] top-[16%] w-[190px] -rotate-[6deg] overflow-hidden rounded-[32px] border-[6px] border-ink bg-ink shadow-elevated sm:w-[210px] lg:right-[24%]">
            <img
              src="/images/app/home.png"
              alt="BoliPOS home dashboard screen"
              className="aspect-[9/20] w-full object-cover object-top"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
