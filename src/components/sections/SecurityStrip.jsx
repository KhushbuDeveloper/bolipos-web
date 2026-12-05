import { ShieldCheck, CloudUpload, Download } from "lucide-react";

const points = [
  {
    icon: ShieldCheck,
    title: "Secure & encrypted",
    text: "Your billing and customer data is encrypted, always.",
  },
  {
    icon: CloudUpload,
    title: "Automatic cloud backup",
    text: "Nothing lives only on one phone. Your data is backed up as you go.",
  },
  {
    icon: Download,
    title: "Your data, your control",
    text: "Export your customers and sales records any time you need to.",
  },
];

export default function SecurityStrip() {
  return (
    <section className="bg-[#FAFBFA] py-12 sm:py-14 lg:py-16">
      <div className="container-xl">
        <div className="fade-up mx-auto max-w-[540px] text-center">
          <span className="text-[11px] font-bold uppercase tracking-wide text-brand">
            Built on trust
          </span>
          <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-ink sm:text-[32px]">
            Your data is always safe with BoliPOS
          </h2>
        </div>

        <div className="mt-9 grid grid-cols-1 gap-4 sm:grid-cols-3">
          {points.map(({ icon: Icon, title, text }) => (
            <div
              key={title}
              className="hover-lift flex flex-col items-start gap-3 rounded-2xl border border-line bg-white p-5 shadow-card transition-shadow duration-200 hover:shadow-soft"
            >
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-light text-brand">
                <Icon size={20} strokeWidth={2.2} />
              </span>
              <div>
                <p className="text-[14.5px] font-bold leading-tight text-ink">{title}</p>
                <p className="mt-1.5 text-[13px] leading-snug text-muted">{text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
