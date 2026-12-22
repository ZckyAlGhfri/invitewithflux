import { getTemplateSettings, getMasterDemoForAdmin } from '@/lib/actions';
import TemplatesManager from '@/components/TemplatesManager';

export const dynamic = 'force-dynamic';

export default async function TemplatesGalleryPage() {
  const [settings, masterDemo] = await Promise.all([
    getTemplateSettings(),
    getMasterDemoForAdmin(),
  ]);
  return <TemplatesManager initialSettings={settings} masterDemo={masterDemo} />;
}