import { Check, Phone, FileText } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import { pricingPlans } from "../data/siteData";
import { WHATSAPP_NUMBER, whatsappLinks } from "../lib/whatsapp";

export default function Pricing() {
  return (
    <section id="pricing" className="bg-white py-12 sm:py-14 lg:py-16">
      <div className="container-xl">
        <div className="fade-up mx-auto max-w-[620px] text-center">
          <span className="text-[11px] font-bold uppercase tracking-wide text-brand">
            1-month free trial first
          </span>
          <h2 className="mt-2 font-serif text-[28px] font-bold tracking-tight text-ink sm:text-[34px]">
            Choose a plan only
            <br />
            when you're ready
          </h2>
          <p className="mt-3 text-[14.5px] text-muted">
            Start with full access, no upfront payment and no card. You only
            choose a paid plan after your free month.
          </p>
        </div>

        <div className="mx-auto mt-12 grid max-w-[980px] grid-cols-1 gap-5 sm:mt-14 sm:grid-cols-3 lg:mt-16">
          {pricingPlans.map((plan) => (
            <div
              key={plan.name}
              className={`hover-lift relative flex flex-col rounded-2xl border bg-white p-6 transition-transform duration-200 ${
                plan.highlighted
                  ? "border-2 border-brand shadow-elevated lg:-translate-y-2"
                  : "border-line"
              }`}
            >
              {plan.badge && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-pill bg-brand-dark px-3.5 py-1.5 text-[10px] font-bold uppercase tracking-wide text-white">
                  {plan.badge}
                </span>
              )}
              <h3 className="text-lg font-extrabold text-ink">{plan.name}</h3>
              <p className="mt-1 text-[13px] text-muted">{plan.tagline}</p>
              <p className="mt-4">
                <span className="text-[30px] font-extrabold text-ink">{plan.price}</span>
                <span className="text-sm font-medium text-muted"> / month</span>
              </p>

              <ul className="mt-5 flex-1 space-y-2.5">
                {plan.perks.map((perk) => (
                  <li key={perk} className="flex items-start gap-2.5 text-[13px] text-ink/80">
                    <Check size={15} strokeWidth={2.6} className="mt-0.5 shrink-0 text-brand" />
                    <span>{perk}</span>
                  </li>
                ))}
              </ul>

              <a
                href="#contact"
                className={`mt-6 flex min-h-[46px] items-center justify-center rounded-pill px-5 text-[14px] font-bold transition-colors duration-200 ${
                  plan.highlighted
                    ? "bg-brand text-white hover:bg-brand-dark"
                    : "border border-line text-ink hover:border-brand hover:bg-brand-lighter"
                }`}
              >
                {plan.cta}
              </a>
            </div>
          ))}
        </div>

        {/* Custom plan contact row */}
        <div className="mx-auto mt-5 flex max-w-[980px] flex-col items-start gap-4 rounded-2xl border border-line bg-white p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
          <div className="flex items-center gap-3.5">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-light text-brand">
              <FileText size={20} strokeWidth={2.2} />
            </span>
            <div>
              <p className="text-[15px] font-bold leading-tight text-ink">
                Need something custom?
              </p>
              <p className="mt-0.5 text-[12.5px] leading-snug text-muted">
                Unlimited stores, custom pricing and a dedicated account manager.
              </p>
            </div>
          </div>
          <div className="flex shrink-0 gap-2.5">
            <a
              href={`tel:+${WHATSAPP_NUMBER}`}
              className="flex items-center gap-2 rounded-pill border border-line px-4 py-2.5 text-[13px] font-bold text-ink transition-colors hover:border-brand hover:bg-brand-lighter"
            >
              <Phone size={14} strokeWidth={2.4} />
              Call us
            </a>
            <a
              href={whatsappLinks.general}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 rounded-pill border border-line-green px-4 py-2.5 text-[13px] font-bold text-brand-dark transition-colors hover:bg-brand-light"
            >
              <FaWhatsapp size={14} />
              WhatsApp us
            </a>
          </div>
        </div>

        <p className="mt-6 text-center text-[13px] text-muted">
          All plans start with a 1-month free trial. No payment required to start.
        </p>
      </div>
    </section>
  );
}
