import Image from 'next/image';
import JobBoard from './_components/JobBoard';
import { getHtmlTemplate } from '@/lib/templateLoader';

export default async function Page({ params }) {
  const { lang } = await params;
  const shared = await getHtmlTemplate('__shared_only__', lang);

  return (
    <main>
      {shared?.css && <style dangerouslySetInnerHTML={{ __html: shared.css }} />}

      {/* Banner */}
      <div style={{ maxWidth: 1000, margin: '0 auto 48px', borderRadius: 8, overflow: 'hidden' }}>
        <Image
          src="/assets/images/JOBS_Banner.png"
          alt="flaconi careers"
          width={1400}
          height={300}
          style={{ width: '100%', height: 'auto', display: 'block' }}
          priority
        />
      </div>

      <JobBoard lang={lang} />
    </main>
  );
}
