'use client';

import { useEffect, useRef } from 'react';

function sanitizeCss(css) {
  // Prevent </style> breakout
  return css.replace(/<\/style>/gi, '');
}

export default function TemplateRenderer({ template }) {
  const ref = useRef(null);

  useEffect(() => {
    if (!ref.current) return;

    ref.current.querySelectorAll('.faq-btn').forEach((btn) => {
      if (btn.dataset.faqInit) return;
      btn.dataset.faqInit = '1';
      btn.addEventListener('click', () => {
        const body = btn.nextElementSibling;
        const isOpen = body.classList.contains('open');
        ref.current.querySelectorAll('.faq-body').forEach((b) => b.classList.remove('open'));
        ref.current.querySelectorAll('.faq-btn').forEach((b) => b.classList.remove('open'));
        if (!isOpen) { body.classList.add('open'); btn.classList.add('open'); }
      });
    });
  }, [template]);

  if (!template) return null;

  return (
    <>
      {template.css && (
        <style suppressHydrationWarning dangerouslySetInnerHTML={{ __html: sanitizeCss(template.css) }} />
      )}
      <div
        ref={ref}
        suppressHydrationWarning
        className="template-renderer"
        dangerouslySetInnerHTML={{ __html: template.html }}
      />
    </>
  );
}
