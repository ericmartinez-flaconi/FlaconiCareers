'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';

const NAV_HEIGHT = 80;

export default function Navbar({ lang, dict }) {
  const pathname = usePathname();
  const router = useRouter();

  const switchLanguage = (newLang) => {
    const newPathname = pathname.replace(new RegExp(`^/${lang}`), `/${newLang}`);
    router.push(newPathname);
  };

  if (!dict) return <div style={{ height: NAV_HEIGHT, background: '#fff', borderBottom: '1px solid #e5e5e5' }} />;

  const navLinks = [
    { name: dict.common.about,     href: `/${lang}/about` },
    { name: dict.common.locations, href: `/${lang}/locations` },
    { name: dict.common.life,      href: `/${lang}/life` },
    { name: dict.common.hire,      href: `/${lang}/how-we-hire` },
    { name: dict.common.jobs,      href: `/${lang}/jobs` },
  ];

  return (
    <header style={{ background: '#fff', borderBottom: '1px solid #e0e0e0', fontFamily: 'Inter, sans-serif' }}>
      {/* Top row: logo + social icons */}
      <div style={{ maxWidth: 1000, margin: '0 auto', padding: '12px 16px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <Link href={`/${lang}`} style={{ display: 'flex', alignItems: 'center', textDecoration: 'none' }}>
          <img src="/flaconi.svg" alt="flaconi" style={{ height: 28, display: 'block' }} />
        </Link>
        <div style={{ display: 'flex', gap: 16, alignItems: 'center' }}>
          <a href="https://www.facebook.com/flaconi.de/" target="_blank" rel="noopener noreferrer" style={{ color: '#1a1a1a', textDecoration: 'none' }}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
          </a>
          <a href="https://www.instagram.com/flaconi.de/" target="_blank" rel="noopener noreferrer" style={{ color: '#1a1a1a', textDecoration: 'none' }}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="2" y="2" width="20" height="20" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/></svg>
          </a>
          <a href="https://www.linkedin.com/connect-services/ads_experience/?session_redirect=https%3A%2F%2Fwww.linkedin.com%2Fcompany%2Fflaconi-gmbh%2F" target="_blank" rel="noopener noreferrer" style={{ color: '#1a1a1a', textDecoration: 'none' }}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2z"/><circle cx="4" cy="4" r="2"/></svg>
          </a>
        </div>
      </div>

      {/* Nav row */}
      <div>
        <div style={{ maxWidth: 1000, margin: '0 auto', padding: '0 16px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 40, position: 'relative' }}>
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              style={{
                display: 'block',
                padding: '12px 0',
                fontSize: 'var(--text-nav)',
                color: '#1a1a1a',
                textDecoration: 'none',
                borderBottom: pathname === link.href ? '2px solid #1a1a1a' : '2px solid transparent',
                fontWeight: 'var(--fw-bold)',
                whiteSpace: 'nowrap',
              }}
            >
              {link.name}
            </Link>
          ))}
          <div style={{ position: 'absolute', right: 16, display: 'flex', gap: 8, fontSize: 'var(--text-nav)' }}>
            <button
              onClick={() => switchLanguage('en')}
              style={{ background: 'none', border: 'none', cursor: 'pointer', fontWeight: lang === 'en' ? 'var(--fw-bold)' : 'var(--fw-regular)', color: '#1a1a1a', padding: '12px 4px' }}
            >EN</button>
            <span style={{ color: '#ccc', padding: '12px 0' }}>|</span>
            <button
              onClick={() => switchLanguage('de')}
              style={{ background: 'none', border: 'none', cursor: 'pointer', fontWeight: lang === 'de' ? 'var(--fw-bold)' : 'var(--fw-regular)', color: '#1a1a1a', padding: '12px 4px' }}
            >DE</button>
          </div>
        </div>
      </div>
    </header>
  );
}
