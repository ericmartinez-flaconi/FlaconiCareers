import { getHtmlTemplate } from '@/lib/templateLoader';
import TemplateRenderer from '@/components/TemplateRenderer';
import { notFound } from 'next/navigation';

const ALLOWED_SLUGS = [
  'cv-interview-guide',
  'using-ai-in-interviews',
];

export async function generateStaticParams() {
  return ['en', 'de'].flatMap((lang) =>
    ALLOWED_SLUGS.map((slug) => ({ lang, slug }))
  );
}

export default async function BlogPost({ params }) {
  const { lang, slug } = await params;

  if (!ALLOWED_SLUGS.includes(slug)) notFound();

  const template = await getHtmlTemplate(`blog/${slug}`, lang);

  if (!template || !template.html) notFound();

  return (
    <main>
      <TemplateRenderer template={template} />
    </main>
  );
}
