export default function FeatureCard({ icon: Icon, title, subtitle }) {
  return (
    <div className="hover-lift flex items-center gap-4 rounded-2xl border border-line bg-white p-4 shadow-card transition-shadow duration-200 hover:shadow-soft sm:p-5">
      <div className="flex min-w-0 items-center gap-3.5 sm:gap-4">
        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-light text-brand sm:h-12 sm:w-12">
          <Icon size={21} strokeWidth={2.2} />
        </span>
        <div className="min-w-0">
          <h3 className="text-[14.5px] font-bold leading-tight text-ink sm:text-[15.5px]">
            {title}
          </h3>
          <p className="mt-1 truncate text-[12.5px] leading-snug text-muted sm:text-[13px]">
            {subtitle}
          </p>
        </div>
      </div>
    </div>
  );
}
