import { X, Check, ArrowRight } from "lucide-react";
import { whyReplace } from "../data/siteData";

function LedgerIllustration() {
  return (
    <svg
      viewBox="0 0 160 140"
      className="mx-auto h-24 w-28 shrink-0 sm:mx-0 sm:h-28 sm:w-32"
      aria-hidden
    >
      <rect x="27" y="22" width="108" height="94" rx="7" fill="#EDEFF2" stroke="#D7DBE0" strokeWidth="1.5" transform="rotate(-7 81 69)" />
      <rect x="22" y="17" width="108" height="94" rx="7" fill="#F6F7F8" stroke="#D7DBE0" strokeWidth="1.5" transform="rotate(-3 81 64)" />
      <rect x="18" y="12" width="112" height="98" rx="7" fill="#FFFFFF" stroke="#C9CFD6" strokeWidth="1.5" />
      <line x1="44" y1="12" x2="44" y2="110" stroke="#F3B9B9" strokeWidth="1.5" />
      {[28, 42, 56, 70, 84, 98].map((y) => (
        <line key={y} x1="50" y1={y} x2="120" y2={y} stroke="#DFE3E8" strokeWidth="1.5" />
      ))}
    </svg>
  );
}

function PhoneIllustration() {
  return (
    <div className="relative mx-auto w-[128px] shrink-0 sm:mx-0 sm:w-[142px]">
      <div className="overflow-hidden rounded-[26px] border-[5px] border-ink bg-ink shadow-elevated">
        <div className="flex h-[225px] w-full flex-col items-center justify-center gap-3 bg-white px-2 text-center sm:h-[248px]">
          <span className="flex h-12 w-12 items-center justify-center rounded-full bg-brand text-white shadow-card">
            <Check size={24} strokeWidth={3} />
          </span>
          <div className="flex items-center justify-center text-[12px] font-bold leading-tight text-ink">
            <span>Bill Generated 🎉</span>
          </div>
        </div>
      </div>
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
