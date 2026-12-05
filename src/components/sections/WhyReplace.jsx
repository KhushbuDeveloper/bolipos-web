import { X, Check, ArrowRight } from "lucide-react";
import { whyReplace } from "../../data/siteData";

function LedgerIllustration() {
  return (
    <img
      src="/images/sections/why-replace/paper-ledger.png"
      alt="Open paper ledger book with handwritten entries"
      className="mx-auto w-[190px] shrink-0 object-contain sm:mx-0 sm:w-[210px]"
    />
  );
}

function PhoneIllustration() {
  return (
    <div className="relative mx-auto w-[128px] shrink-0 sm:mx-0 sm:w-[142px]">
      <img
        src="/images/sections/why-replace/bill-generated.png"
        alt="BoliPOS voice billing screen generating a bill"
        className="w-full object-contain drop-shadow-xl"
      />
      <div aria-hidden className="absolute -right-2.5 -top-2.5 flex -rotate-12 gap-[3px]">
        <span className="h-3 w-[2px] rounded-full bg-brand/50" />
        <span className="h-4 w-[2px] rounded-full bg-brand/70" />
        <span className="h-3 w-[2px] rounded-full bg-brand/50" />
      </div>
    </div>
  );
}

export default function WhyReplace() {
  return (
    <section className="relative overflow-hidden bg-[#FAFBFA] pb-12 pt-5 sm:pb-14 sm:pt-6 lg:pb-16 lg:pt-8">
      <div className="container-xl relative">
        <div className="fade-up mx-auto max-w-[560px] text-center">
          <span className="text-[11px] font-bold uppercase tracking-wide text-brand">
            Old way vs BoliPOS
          </span>
          <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-ink sm:text-[32px]">
            Replace your paper ledger with one voice-first app
          </h2>
        </div>

        <div className="relative mx-auto mt-12 max-w-[1040px]">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-2 lg:gap-12">
            {whyReplace.map((card) => (
              <div
                key={card.key}
                className={`hover-lift relative flex flex-col gap-5 overflow-visible rounded-3xl border p-6 pt-9 shadow-elevated sm:flex-row sm:items-center sm:p-8 sm:pt-10 ${
                  card.highlighted
                    ? "border-line-green bg-gradient-to-br from-white to-brand-light"
                    : "border-line bg-white"
                }`}
              >
                {card.badge && (
                  <span
                    className={`absolute -top-4 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-pill px-5 py-2 text-[13px] font-extrabold text-white shadow-card ${
                      card.highlighted ? "bg-brand" : "bg-ink/80"
                    }`}
                  >
                    {card.badge}
                  </span>
                )}

                {card.key === "ledger" ? <LedgerIllustration /> : <PhoneIllustration />}

                <div className="min-w-0 flex-1">
                  <h3 className="text-[22px] font-extrabold leading-tight text-ink sm:text-[26px]">
                    {card.name}
                  </h3>
                  <p className="mt-2.5 text-[14px] leading-relaxed text-ink/70">{card.intro}</p>

                  <ul className="mt-5 space-y-3">
                    {card.points.map((point) => (
                      <li key={point} className="flex items-center gap-3">
                        <span
                          className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full ${
                            card.highlighted ? "bg-brand text-white" : "bg-red-100 text-red-500"
                          }`}
                        >
                          {card.highlighted ? (
                            <Check size={13} strokeWidth={3} />
                          ) : (
                            <X size={12} strokeWidth={3} />
                          )}
                        </span>
                        <span className="text-[14.5px] font-medium leading-snug text-ink/85">
                          {point}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>

          {/* Connecting arrow between the two cards, with breathing room on both sides */}
          <div
            aria-hidden
            className="pointer-events-none absolute left-1/2 top-1/2 z-10 hidden -translate-x-1/2 -translate-y-1/2 lg:flex"
          >
            <span className="flex h-14 w-14 items-center justify-center rounded-full bg-white text-brand shadow-elevated">
              <ArrowRight size={22} strokeWidth={2.6} />
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
