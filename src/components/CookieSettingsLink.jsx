import { useLanguage } from "../i18n/LanguageProvider";
import { cookieSettingsLabel } from "../marketing/meta-tracking.js";

export default function CookieSettingsLink() {
  const { language } = useLanguage();
  return (
    <a href="#ab-cookie-banner" className="ab-cookie-settings" aria-controls="ab-cookie-banner" data-no-translate>
      {cookieSettingsLabel(language)}
    </a>
  );
}
