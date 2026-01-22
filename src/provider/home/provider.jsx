'use client';

import React, { createContext, useContext, useState, useMemo, useEffect } from "react";
import { translations } from "./dictionary";

const LanguageContext = createContext();
export const useLanguage = () => useContext(LanguageContext);

export const LanguageProvider = ({ children }) => {
  const [darkmode, setdarkmode] = useState(false);
  const [lang, setLang] = useState('en');

  // مقداردهی فقط در کلاینت
  useEffect(() => {
    if (typeof window !== "undefined") {
      const storedDark = localStorage.getItem("darkmode");
      setdarkmode(storedDark !== null ? storedDark === "true" : window.matchMedia("(prefers-color-scheme: dark)").matches);

      const storedLang = localStorage.getItem("lang");
      if (storedLang) setLang(storedLang);
    }
  }, []);

  const t = useMemo(() => translations[lang], [lang]);
  const dir = lang === "en" ? "ltr" : "rtl";

  // ذخیره تغییرات
  useEffect(() => {
    if (typeof window !== "undefined") localStorage.setItem("lang", lang);
  }, [lang]);

  useEffect(() => {
    if (typeof window !== "undefined") {
      const root = document.documentElement;
      darkmode ? root.classList.add("dark") : root.classList.remove("dark");
      localStorage.setItem("darkmode", darkmode);
    }
  }, [darkmode]);

  const toggledarkmode = () => setdarkmode(prev => !prev);

  return (
    <LanguageContext.Provider value={{ lang, setLang, t, dir, darkmode, setdarkmode, toggledarkmode }}>
      {children}
    </LanguageContext.Provider>
  );
};
