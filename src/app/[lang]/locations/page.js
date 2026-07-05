import { getHtmlTemplate as getTemplate } from '@/lib/templateLoader';
import TemplateRenderer from '@/components/TemplateRenderer';

export default async function Page({ params }) {
  const { lang } = await params;
  const template = await getTemplate('locations', lang);

  return (
    <main>
      <TemplateRenderer template={template} />
    </main>
  );
}
