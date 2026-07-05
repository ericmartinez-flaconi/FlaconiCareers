'use client';

import { useState, useEffect } from 'react';
import { getDictionary } from '@/lib/dictionary';

export default function CookieBanner({ lang }) {
  const [isVisible, setIsVisible] = useState(false);
  const [dict, setDict] = useState(null);

  useEffect(() => {
    const consent = localStorage.getItem('cookie-consent');
    if (!consent) {
      setIsVisible(true);
    }
    getDictionary(lang).then(setDict);
  }, [lang]);

  const accept = () => {
    localStorage.setItem('cookie-consent', 'true');
    setIsVisible(false);
  };

  if (!isVisible || !dict) return null;

  return (
    <div className="fixed bottom-4 left-4 right-4 z-[100] bg-white border border-flaconi-border p-6 shadow-2xl md:max-w-md md:left-auto">
      <p className="text-sm text-flaconi-dark mb-4 leading-relaxed">
        {dict.common.cookie_text}
      </p>
      <button
        onClick={accept}
        className="w-full btn-pink !py-2"
      >
        {dict.common.cookie_accept}
      </button>
    </div>
  );
}
