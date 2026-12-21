import i18n from ".";
import en from "./locales/en/admin.json";
import fa from "./locales/fa/admin.json";

// The admin panel's own texts, added to the shared i18n instance (namespace "admin").
i18n.addResourceBundle("en", "admin", en, true, true);
i18n.addResourceBundle("fa", "admin", fa, true, true);
