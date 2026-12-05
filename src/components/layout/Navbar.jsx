import { useState } from "react";
import { Menu, X } from "lucide-react";
import Button from "../ui/Button";
import { navLinks } from "../../data/siteData";
import { openWhatsApp } from "../../lib/whatsapp";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-white/90 shadow-sm backdrop-blur">
      <div className="container-xl flex h-[76px] items-center justify-between">
        {/* Logo */}
        <a href="#top" className="flex shrink-0 items-center">
          <img
            src="/images/brand/logo-full.png"
            alt="BoliPOS — Voice-enabled Billing"
            className="h-9 w-auto object-contain sm:h-10"
          />
        </a>

        {/* Center nav - desktop */}
        <nav className="hidden lg:flex lg:items-center lg:gap-9">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-[15px] font-medium text-ink/80 transition-colors hover:text-brand"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Right buttons - desktop */}
        <div className="hidden items-center gap-3 lg:flex">
          <Button variant="outline" size="sm" onClick={() => openWhatsApp("demo")}>
            Book a Demo
          </Button>
          <Button variant="solid" size="sm" onClick={() => openWhatsApp("trial")}>
            Start Free Trial
          </Button>
        </div>

        {/* Mobile/tablet right side */}
        <div className="flex items-center gap-2.5 lg:hidden">
          <Button
            variant="solid"
            size="sm"
            className="hidden sm:inline-flex"
            onClick={() => openWhatsApp("trial")}
          >
            Start Free Trial
          </Button>
          <button
            className="flex h-11 w-11 items-center justify-center rounded-lg border border-line text-ink"
            onClick={() => setOpen((v) => !v)}
            aria-label="Toggle menu"
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="border-t border-line bg-white px-5 pb-6 pt-2 lg:hidden">
          <nav className="flex flex-col gap-1">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setOpen(false)}
                className="flex min-h-[44px] items-center rounded-lg px-2 py-2.5 text-[15px] font-medium text-ink/80 hover:bg-brand-light hover:text-brand"
              >
                {link.label}
              </a>
            ))}
          </nav>
          <div className="mt-4 flex flex-col gap-3">
            <Button
              variant="outline"
              className="w-full"
              onClick={() => {
                setOpen(false);
                openWhatsApp("demo");
              }}
            >
              Book a Demo
            </Button>
            <Button
              variant="solid"
              className="w-full"
              onClick={() => {
                setOpen(false);
                openWhatsApp("trial");
              }}
            >
              Start Free Trial
            </Button>
          </div>
        </div>
      )}
    </header>
  );
}
