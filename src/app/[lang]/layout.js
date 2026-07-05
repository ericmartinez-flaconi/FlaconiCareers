import '@/app/globals.css';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { Inter } from 'next/font/google';
import { getDictionary } from '@/lib/dictionary';

const inter = Inter({ subsets: ['latin'], display: 'swap' });

export async function generateStaticParams() {
  return [{ lang: 'en' }, { lang: 'de' }];
}

export default async function LangLayout({ children, params }) {
  const { lang } = await params;
  const dict = await getDictionary(lang);

  return (
    <html lang={lang} style={{ margin: 0, padding: 0 }}>
      <body className={inter.className} style={{ margin: 0, padding: 0 }}>
        <Navbar lang={lang} dict={dict} />
        <div className="min-h-[80vh]">
          {children}
        </div>
        <Footer lang={lang} />
      </body>
    </html>
  );
}
