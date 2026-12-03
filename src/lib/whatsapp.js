// Update this with your real WhatsApp-enabled business number (country code, no + or spaces).
export const WHATSAPP_NUMBER = "919876543210";

function buildLink(message) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export const whatsappLinks = {
  demo: buildLink("Hi BoliPOS, I'd like to book a demo for my store."),
  trial: buildLink("Hi BoliPOS, I'd like to start my free trial."),
  general: buildLink("Hi BoliPOS, I have a question."),
};

export function openWhatsApp(type = "general") {
  window.open(whatsappLinks[type] || whatsappLinks.general, "_blank", "noopener,noreferrer");
}
