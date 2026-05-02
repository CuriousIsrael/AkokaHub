import { ResourcesDirectory } from '@/components/resources-directory';
import { MainNav } from '@/components/main-nav';

export const metadata = {
  title: 'Academic Resources',
  description: 'Free study resources and learning platforms for UNILAG students',
};

export default function ResourcesPage() {
  return (
    <>
      <MainNav />
      <div className="min-h-screen bg-background">
        <header className="border-b border-border bg-card p-4">
          <h1 className="text-2xl font-bold text-foreground">Academic Resources</h1>
          <p className="text-sm text-muted-foreground">
            Free learning platforms and study materials
          </p>
        </header>
        <main className="max-w-4xl mx-auto p-6">
          <ResourcesDirectory />
        </main>
      </div>
    </>
  );
}
