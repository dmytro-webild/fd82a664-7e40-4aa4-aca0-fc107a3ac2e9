import React, { useEffect, useState } from 'react';
import { translations, type Language, type TranslationKey } from '@/utils/translations';
import { LanguageContext } from './LanguageContext';

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguageState] = useState<Language>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('webnex_lang') as Language;
      if (saved === 'mk' || saved === 'en') return saved;
    }
    return 'mk';
  });

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    if (typeof window !== 'undefined') {
      localStorage.setItem('webnex_lang', lang);
    }
  };

  useEffect(() => {
    if (typeof document === 'undefined') return;

    document.documentElement.lang = language;

    if (language === 'mk') {
      document.title = "WEBNEX — Дигитална агенција | Стратегија, веб развој и маркетинг";
      updateMetaDescription("WEBNEX е креативна дигитална агенција за стратегија, веб развој, SEO и социјални мрежи во Македонија.");
    } else {
      document.title = "WEBNEX — Creative Digital Agency | Strategy, Web & Marketing";
      updateMetaDescription("WEBNEX is a creative digital agency offering strategy, web development, SEO, and social media marketing.");
    }

    updateHreflangTags();
  }, [language]);

  const t = (key: TranslationKey): string => {
    return translations[language][key] || translations['en'][key] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

function updateMetaDescription(description: string) {
  let meta = document.querySelector('meta[name="description"]');
  if (!meta) {
    meta = document.createElement('meta');
    meta.setAttribute('name', 'description');
    document.head.appendChild(meta);
  }
  meta.setAttribute('content', description);
}

function updateHreflangTags() {
  let mkTag = document.querySelector('link[hreflang="mk"]') as HTMLLinkElement | null;
  if (!mkTag) {
    mkTag = document.createElement('link');
    mkTag.setAttribute('rel', 'alternate');
    mkTag.setAttribute('hreflang', 'mk');
    document.head.appendChild(mkTag);
  }
  mkTag.setAttribute('href', window.location.origin + window.location.pathname);

  let enTag = document.querySelector('link[hreflang="en"]') as HTMLLinkElement | null;
  if (!enTag) {
    enTag = document.createElement('link');
    enTag.setAttribute('rel', 'alternate');
    enTag.setAttribute('hreflang', 'en');
    document.head.appendChild(enTag);
  }
  enTag.setAttribute('href', window.location.origin + window.location.pathname + '?lang=en');
}
