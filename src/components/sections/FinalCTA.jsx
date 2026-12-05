import { Play, Calendar } from "lucide-react";
import { FaWhatsapp, FaApple } from "react-icons/fa";
import { openWhatsApp, whatsappLinks } from "../../lib/whatsapp";

export default function FinalCTA() {
  return (
    <section id="contact" className="pb-10 sm:pb-12 lg:pb-14">
      <div className="container-xl">
        <div className="fade-up relative overflow-hidden rounded-card bg-brand-light px-6 py-8 sm:px-10 sm:py-10">
          {/* Decorative glow */}
          <div
            aria-hidden
            className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-brand/15 blur-[70px]"
          />

          <div className="relative flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-[480px]">
              <span className="text-[11px] font-extrabold uppercase tracking-widest text-brand-dark">
                Get the app
              </span>
              <h2 className="mt-2 text-[28px] font-extrabold leading-[1.15] tracking-tight text-ink sm:text-[34px]">
                Ready to run your
                <br />
                store faster?
              </h2>
              <p className="mt-4 text-[14.5px] leading-relaxed text-ink/70">
                Join thousands of retailers who trust BoliPOS every day. Bill by voice, track
                inventory and manage payments — all from one simple app built for Indian
                shopkeepers.
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-4">
                <a
                  href="#"
                  className="hover-lift inline-flex items-center gap-2.5 rounded-pill bg-brand px-5 py-3 text-[14.5px] font-bold text-white shadow-card transition-colors duration-200 hover:bg-brand-dark"
                >
                  <Play size={16} strokeWidth={2.4} className="fill-white text-white" />
                  Get it on Google Play
                </a>
              </div>

              <p className="mt-4 flex items-center gap-2 text-[13.5px] font-bold text-ink">
                <span className="font-medium text-muted">Coming soon:</span>
                <FaApple size={14} />
                iPhone
              </p>

              <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-2">
                <button
                  onClick={() => openWhatsApp("demo")}
                  className="flex items-center gap-1.5 text-[13px] font-bold text-brand-dark hover:underline"
                >
                  <Calendar size={14} strokeWidth={2.4} />
                  Book a Demo
                </button>
                <a
                  href={whatsappLinks.general}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1.5 text-[13px] font-bold text-brand-dark hover:underline"
                >
                  <FaWhatsapp size={14} />
                  Ask us on WhatsApp
                </a>
              </div>
            </div>

            <div className="flex shrink-0 flex-col items-center rounded-2xl bg-white p-5 shadow-soft">
              <img
                src="/images/sections/final-cta/qr-code.webp"
                alt="Scan to install the BoliPOS app from the Google Play Store"
                className="h-[140px] w-[140px] object-contain"
              />
              <p className="mt-3 text-[12.5px] font-bold text-ink">Scan to install</p>
            </div>
          </div>

          <div className="relative mt-8 border-t border-line-green pt-5">
            <p className="text-center text-[13px] text-muted">
              The app is optional. You can also bill using BoliPOS right from your phone's browser.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
