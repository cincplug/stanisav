import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { setSelectedLocale, translate, defaultLocale } from "../i18n/runtime";

const I18nContext = createContext(null);

// List of RTL ISO 639-3 codes supported by the app
const RTL_LOCALES = new Set(["ara", "heb", "fas", "urd"]); // Arabic, Hebrew, Persian, Urdu

const setMetaContent = (selector, content) => {
  const element = document.querySelector(selector);
  if (element) {
    element.setAttribute("content", content);
  }
};

const updateDocumentMetadata = () => {
  const title = translate("title");
  const description = translate("description");

  document.title = title;
  setMetaContent('meta[name="description"]', description);
  setMetaContent('meta[property="og:title"]', title);
  setMetaContent('meta[property="og:description"]', description);
  setMetaContent('meta[property="og:image:alt"]', description);
  setMetaContent('meta[name="twitter:title"]', title);
  setMetaContent('meta[name="twitter:description"]', description);
  setMetaContent('meta[name="twitter:image:alt"]', description);
};

export const I18nProvider = ({ children }) => {
  const [locale, setLocale] = useState(defaultLocale);
  const [isLocaleReady, setIsLocaleReady] = useState(true);

  const [isRtl, setIsRtl] = useState(RTL_LOCALES.has(locale));
  useEffect(() => {
    let cancelled = false;
    setIsLocaleReady(false);
    setSelectedLocale(locale).then(() => {
      if (!cancelled) {
        const lang = new Intl.Locale(locale).language;
        document.documentElement.lang = lang;
        const rtl = RTL_LOCALES.has(locale);
        setIsRtl(rtl);
        document.documentElement.dir = rtl ? "rtl" : "ltr";
        document.documentElement.classList.toggle("rtl", rtl);
        updateDocumentMetadata();
        setIsLocaleReady(true);
      }
    });
    return () => {
      cancelled = true;
    };
  }, [locale]);

  const value = useMemo(
    () => ({
      locale,
      setLocale,
      t: translate,
      isLocaleReady,
      isRtl,
    }),
    [locale, isLocaleReady, isRtl],
  );

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
};

export const useI18nContext = () => {
  const context = useContext(I18nContext);
  if (!context) {
    throw new Error("useI18nContext must be used within an I18nProvider");
  }
  return context;
};
