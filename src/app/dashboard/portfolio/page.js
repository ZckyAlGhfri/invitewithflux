import { getPortfolioAdminData } from '@/lib/actions';
import PortfolioManager from '@/components/PortfolioManager';

export const dynamic = 'force-dynamic';

export default async function DashboardPortfolioPage() {
  const { items, missingColumns } = await getPortfolioAdminData();
  return <PortfolioManager initialItems={items} missingColumns={missingColumns} />;
}
