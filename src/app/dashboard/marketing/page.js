import { getResellersData } from '@/lib/actions';
import MarketingStudio from '@/components/marketing/MarketingStudio';

export const dynamic = 'force-dynamic';

export default async function DashboardMarketingPage() {
  const resellers = await getResellersData();
  return <MarketingStudio initialResellers={resellers} />;
}
