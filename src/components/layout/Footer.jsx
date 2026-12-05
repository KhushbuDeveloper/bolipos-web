import { FaWhatsapp } from "react-icons/fa";
import { whatsappLinks } from "../../lib/whatsapp";

const legalLinks = [
  { label: "Privacy Policy", href: "/legal/privacy-policy.html" },
  { label: "Terms & Conditions", href: "/legal/terms-conditions.html" },
  { label: "Refund Policy", href: "/legal/refund-policy.html" },
];

export default function Footer() {
  return (
    <footer className="border-t border-line bg-white">
      <div className="container-xl py-7">
        <div className="flex flex-col items-center gap-5 sm:flex-row sm:justify-between">
          {/* Logo */}
          <a href="#top" className="flex shrink-0 items-center">
            <img
              src="/images/brand/logo-full.png"
              alt="BoliPOS — Voice-enabled Billing"
              className="h-7 w-auto object-contain"
            />
          </a>

          {/* Legal links */}
          <nav className="flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1.5">
            {legalLinks.map((link, i) => (
              <span key={link.label} className="flex items-center gap-2.5">
                {i !== 0 && <span className="text-line">|</span>}
                <a
                  href={link.href}
                  className="text-[13px] font-medium text-ink/80 transition-colors hover:text-brand"
                >
                  {link.label}
                </a>
              </span>
            ))}
          </nav>

          {/* WhatsApp icon + copyright */}
          <div className="flex shrink-0 items-center gap-3">
            <a
              href={whatsappLinks.general}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp"
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-line text-ink/70 transition-colors hover:border-brand hover:text-brand"
            >
              <FaWhatsapp size={14} />
            </a>
            <p className="whitespace-nowrap text-[12.5px] text-muted">
              © 2026 BoliPOS. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
