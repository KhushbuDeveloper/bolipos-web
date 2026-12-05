export const navLinks = [
  { label: "Product", href: "#product" },
  { label: "Features", href: "#features" },
  { label: "Stores", href: "#stores" },
  { label: "Pricing", href: "#pricing" },
  { label: "Contact", href: "#contact" },
];

export const featureGrid = [
  { title: "Voice Billing", subtitle: "Speak items & get bill in seconds" },
  { title: "Inventory Management", subtitle: "Real-time stock, low stock alerts" },
  { title: "Udhaar Tracking", subtitle: "Track, remind & collect easily" },
  { title: "Payments", subtitle: "Cash, UPI, Pay Later & card" },
  { title: "Customer Management", subtitle: "Add customers & view history" },
  { title: "Offers & Discounts", subtitle: "Run schemes & boost sales" },
  { title: "Reports & Analytics", subtitle: "Sales, profit & stock insights" },
  { title: "Multi-store Access", subtitle: "Manage multiple stores in one app" },
];

export const whyReplace = [
  {
    key: "ledger",
    name: "Paper Ledger",
    badge: "Old Way",
    intro: "Handwriting & scribbles, torn pages, torn reminders and zero visibility into profit.",
    points: ["Slow at rush hour", "Stock tracked by guesswork", "Udhaar forgotten"],
  },
  {
    key: "bolipos",
    name: "BoliPOS AI",
    highlighted: true,
    badge: "Why BoliPOS?",
    intro: "Visual billing, automatic reminders and live insights on any phone.",
    points: [
      "Speak the items, bill is ready",
      "Udhaar + WhatsApp reminders",
      "Cloud backup, zero setup cost",
    ],
  },
];

export const storeTypes = [
  { label: "Kirana Store" },
  { label: "Farsan Shop" },
  { label: "Sweet Shop" },
  { label: "Dry Fruit Store" },
  { label: "Bakery" },
  { label: "Snack Store" },
];

export const howItWorks = [
  {
    number: 1,
    title: "Speak the order",
    text: "Just tell BoliPOS what the customer is buying, in Hindi, English or your own language. No typing, no searching through menus.",
    image: "/images/sections/how-it-works/step-1-speaking.webp",
  },
  {
    number: 2,
    title: "Review the bill",
    text: "BoliPOS instantly lists the items, quantity and total. Check it once, and it's ready to print or share with the customer.",
    image: "/images/sections/how-it-works/step-2-bill-summary.webp",
  },
  {
    number: 3,
    title: "Choose payment",
    text: "Collect payment by cash, UPI or card, or let trusted customers pay later as Udhaar. Mix multiple payment types on the same bill.",
    image: "/images/sections/how-it-works/step-3-payment-options.webp",
  },
  {
    number: 4,
    title: "Stock updates automatically",
    text: "Inventory drops the moment a sale is made. Your stock levels and sales reports update in real time, with zero manual entry.",
    image: "/images/sections/how-it-works/step-4-stock-updated.webp",
  },
];

export const pricingPlans = [
  {
    name: "Starter",
    tagline: "For small stores",
    price: "₹249",
    perks: [
      "Voice Billing",
      "Inventory Management",
      "Udhaar Tracking",
      "Payments (Cash, UPI & card)",
      "Customer Management",
    ],
    cta: "Start Free Trial",
    highlighted: false,
  },
  {
    name: "Growth",
    tagline: "For growing stores",
    price: "₹999",
    perks: [
      "Everything in Starter",
      "Offers & Discounts",
      "Reports & Analytics",
      "Low-stock alerts",
      "WhatsApp reminders",
    ],
    cta: "Start Free Trial",
    highlighted: true,
    badge: "Most Popular",
  },
  {
    name: "Enterprise",
    tagline: "For multiple stores",
    price: "₹1,999",
    perks: [
      "Everything in Growth",
      "Multi-store Access",
      "Priority support",
      "Dedicated onboarding",
    ],
    cta: "Talk to Sales",
    highlighted: false,
  },
];
