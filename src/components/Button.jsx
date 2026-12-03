const variants = {
  solid: "bg-brand text-white hover:bg-brand-dark shadow-card",
  outline:
    "bg-white text-brand-dark border border-line hover:border-brand hover:bg-brand-lighter",
};

const sizes = {
  sm: "min-h-[48px] px-4 py-2 text-sm",
  md: "min-h-[48px] px-5 py-3 text-sm sm:text-base",
};

export default function Button({
  children,
  variant = "solid",
  size = "md",
  className = "",
  ...props
}) {
  return (
    <button
      className={`inline-flex items-center justify-center gap-2 rounded-pill font-semibold transition-all duration-200 active:scale-[0.98] ${variants[variant]} ${sizes[size]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
