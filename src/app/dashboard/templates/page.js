import { getTemplateSettings } from '@/lib/actions';
import TemplatesManager from '@/components/TemplatesManager';

export const dynamic = 'force-dynamic';

export default async function TemplatesGalleryPage() {
  const settings = await getTemplateSettings();
  return <TemplatesManager initialSettings={settings} />;
}