import { getTemplateSettings, getDemoInvitationsForAdmin } from '@/lib/actions';
import TemplatesManager from '@/components/TemplatesManager';

export const dynamic = 'force-dynamic';

export default async function TemplatesGalleryPage() {
  const [settings, demoMap] = await Promise.all([
    getTemplateSettings(),
    getDemoInvitationsForAdmin(),
  ]);
  return <TemplatesManager initialSettings={settings} demoMap={demoMap} />;
}