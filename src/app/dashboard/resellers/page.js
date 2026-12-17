import { getResellersData } from '@/lib/actions';
import ResellersManager from '@/components/ResellersManager';

export const dynamic = 'force-dynamic';

export default async function ResellerPage() {
  const resellers = await getResellersData();
  return <ResellersManager initialResellers={resellers} />;
}