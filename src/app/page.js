import { getPublicTemplateSettings, getPublishedPortfolio } from '@/lib/actions';
import LandingClient from '@/components/LandingClient';

export const dynamic = 'force-dynamic';

export default async function LandingPage() {
  const [templateSettings, portfolioItems] = await Promise.all([
    getPublicTemplateSettings(),
    getPublishedPortfolio(),
  ]);
  return <LandingClient templateSettings={templateSettings} portfolioItems={portfolioItems} />;
}