import {
  ShoppingBasket,
  Utensils,
  Candy,
  Nut,
  Croissant,
  Popcorn,
} from "lucide-react";
import { storeTypes } from "../data/siteData";

const ICONS = {
  "Kirana Store": ShoppingBasket,
  "Farsan Shop": Utensils,
  "Sweet Shop": Candy,
  "Dry Fruit Store": Nut,
  Bakery: Croissant,
  "Snack Store": Popcorn,
};

export default function StoreTypes() {
  return (
    <section id="stores" className="bg-white py-12 sm:py-14 lg:py-16">
      <div className="container-xl">
        <div className="fade-up mx-auto max-w-[540px] text-center">
          <span className="text-[11px] font-bold uppercase tracking-wide text-brand">
            Built for every store
          </span>
          <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-ink sm:text-[32px]">
            Built for every neighbourhood store
          </h2>
          <p className="mt-3 text-[15px] text-muted">
            From kirana to bakery — BoliPOS works for every kind of Indian retail store.
          </p>
        </div>

        <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
          {storeTypes.map(({ label }) => {
            const Icon = ICONS[label] || ShoppingBasket;
            return (
              <div
                key={label}
                className="hover-lift group flex cursor-default items-center gap-3 rounded-pill border border-line bg-[#FAFBFB] py-2.5 pl-2.5 pr-5 transition-colors hover:border-line-green hover:bg-brand-light"
              >
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-brand-light text-brand transition-transform duration-200 group-hover:scale-105">
                  <Icon size={17} strokeWidth={2.2} />
                </span>
                <span className="whitespace-nowrap text-[13.5px] font-bold leading-tight text-ink">
                  {label}
                </span>
              </div>
            );
          })}
        </div>
        <p className="mt-8 text-center text-[13.5px] font-medium text-muted">
          …and many more store categories, all across India
        </p>
      </div>
    </section>
  );
}
