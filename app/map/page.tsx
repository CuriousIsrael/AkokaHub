import dynamic from 'next/dynamic';
import { MainNav } from '@/components/main-nav';

const VendorMap = dynamic(() => import('@/components/vendor-map').then(mod => ({ default: mod.VendorMap })), {
  ssr: false,
  loading: () => (
    <div className="flex items-center justify-center h-full">
      <p className="text-muted-foreground">Loading map...</p>
    </div>
  ),
});

export const metadata = {
  title: 'Food Vendors Map',
  description: 'Find affordable food vendors around UNILAG campus',
};

export default function MapPage() {
  return (
    <>
      <MainNav />
      <div className="h-screen flex flex-col">
        <header className="border-b border-border bg-card p-4">
          <h1 className="text-2xl font-bold text-foreground">Food Vendors Map</h1>
          <p className="text-sm text-muted-foreground">
            Click on markers to see vendor details
          </p>
        </header>
        <main className="flex-1 overflow-hidden p-4">
          <VendorMap />
        </main>
      </div>
    </>
  );
}
