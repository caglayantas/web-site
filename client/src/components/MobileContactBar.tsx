import { Phone } from "lucide-react";
import { CONTACT } from "@/lib/contact";
import { useLanguage } from "@/lib/i18n";

/** Always-visible call and WhatsApp buttons at the bottom of small screens. */
export default function MobileContactBar() {
  const { lang } = useLanguage();
  return (
    <nav className="mobile-contact-bar" aria-label={lang === "en" ? "Quick contact" : "Hızlı iletişim"}>
      <a href={CONTACT.phoneUrl}><Phone size={18} aria-hidden="true" /> {lang === "en" ? "Call" : "Ara"}</a>
      <a href={CONTACT.whatsappUrl} target="_blank" rel="noreferrer">WhatsApp</a>
    </nav>
  );
}
