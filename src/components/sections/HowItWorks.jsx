import { Play } from "lucide-react";
import { useState } from "react";
import { howItWorks } from "../../data/siteData";

export default function HowItWorks() {
  const [playing, setPlaying] = useState(false);

  return (
    <section id="how-it-works" className="pb-12 pt-5 sm:pb-14 sm:pt-6 lg:pb-16 lg:pt-8">
      <div className="container-xl">
        <h2 className="fade-up text-center text-xl font-extrabold tracking-tight text-ink sm:text-2xl">
          How it works
        </h2>
        <p className="fade-up mt-2 text-center text-sm text-muted sm:text-base">
          Get started in 4 simple steps
        </p>

        <div className="mt-9 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {howItWorks.map((step) => (
            <div key={step.number} className="fade-up">
              <div className="hover-lift flex h-full flex-col overflow-hidden rounded-card border border-line bg-white shadow-card">
                <div className="h-40 sm:h-44">
                  <img src={step.image} alt="" className="h-full w-full object-cover" />
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <h3 className="text-[15.5px] font-bold leading-tight text-ink">{step.title}</h3>
                  <p className="mt-2 text-[13px] leading-relaxed text-muted">{step.text}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Demo video */}
        <div className="fade-up relative mx-auto mt-10 max-w-[760px]">
          <div
            aria-hidden
            className="pointer-events-none absolute -inset-x-10 -inset-y-6 -z-10 rounded-[40px] bg-brand/10 blur-3xl"
          />
          <div className="relative overflow-hidden rounded-card border border-line-green bg-ink shadow-elevated">
            <div className="aspect-video w-full">
              {playing ? (
                <video
                  className="h-full w-full object-cover"
                  src="/videos/bolipos-intro.mp4"
                  poster="/videos/bolipos-intro-poster.jpg"
                  controls
                  autoPlay
                />
              ) : (
                <button
                  onClick={() => setPlaying(true)}
                  className="group relative block h-full w-full"
                  aria-label="Play BoliPOS demo video"
                >
                  <img
                    src="/videos/bolipos-intro-poster.jpg"
                    alt="BoliPOS demo video preview"
                    className="h-full w-full object-cover opacity-90 transition-opacity group-hover:opacity-100"
                  />
                  <span className="absolute inset-0 flex items-center justify-center bg-ink/25 transition-colors group-hover:bg-ink/15">
                    <span className="flex h-16 w-16 items-center justify-center rounded-full bg-white shadow-elevated transition-transform group-hover:scale-105">
                      <Play size={24} className="ml-1 fill-brand text-brand" />
                    </span>
                  </span>
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
