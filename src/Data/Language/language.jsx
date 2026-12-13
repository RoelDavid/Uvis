import { createContext, useContext, useState } from "react";

const LanguageContext = createContext();

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState(
    () => localStorage.getItem("language") || "eng",
  );

  function toggleLanguage() {
    const newLang = lang === "eng" ? "esp" : "eng";

    setLang(newLang);
    localStorage.setItem("language", newLang);
  }

  return (
    <LanguageContext.Provider value={{ lang, toggleLanguage }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}
