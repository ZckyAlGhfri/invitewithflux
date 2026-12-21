import { getPublicTemplateSettings } from '@/lib/actions';
import LandingClient from '@/components/LandingClient';

export const dynamic = 'force-dynamic';

export default async function LandingPage() {
  const templateSettings = await getPublicTemplateSettings();
  return <LandingClient templateSettings={templateSettings} />;
}