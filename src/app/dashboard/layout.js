import Sidebar from '@/components/Sidebar';

export default function DashboardLayout({ children }) {
  return (
    <div className="min-h-screen bg-slate-50 flex flex-col md:flex-row font-sans">
      <Sidebar />
      <div className="flex-1 min-w-0 md:h-screen md:overflow-y-auto">
        {children}
      </div>
    </div>
  );
}