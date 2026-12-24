import { getPortfolioAdminData, getResellersData } from '@/lib/actions';
import MarketingStudio from '@/components/marketing/MarketingStudio';

export const dynamic = 'force-dynamic';

export default async function DashboardMarketingPage() {
  const [resellers, portfolio] = await Promise.all([
    getResellersData(),
    getPortfolioAdminData(),
  ]);
  return (
    <MarketingStudio
      initialResellers={resellers}
      portfolioItems={portfolio?.items || []}
    />
  );
}
