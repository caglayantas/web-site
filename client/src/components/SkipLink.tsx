import { useLanguage } from "@/lib/i18n";

export default function SkipLink() {
  const { lang } = useLanguage();
  return <a className="skip-link" href="#main-content">{lang === "en" ? "Skip to main content" : "Ana içeriğe geç"}</a>;
}
