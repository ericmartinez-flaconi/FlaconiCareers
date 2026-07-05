import { getHtmlTemplate } from '@/lib/templateLoader';
import TemplateRenderer from '@/components/TemplateRenderer';

export default async function Page({ params }) {
  const { lang } = await params;
  const template = await getHtmlTemplate('home', lang);

  return (
    <main>
      <TemplateRenderer template={template} />
    </main>
  );
}
