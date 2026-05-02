import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { MainNav } from '@/components/main-nav';

export default function Home() {
  return (
    <>
      <MainNav />
      <main className="min-h-screen bg-background">
        <div className="max-w-6xl mx-auto px-4 py-20">
          <div className="space-y-12">
            {/* Hero Section */}
            <section className="text-center space-y-6">
              <h1 className="text-5xl lg:text-6xl font-bold text-balance">
                Welcome to <span className="text-primary">Campus AI</span>
              </h1>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto text-balance">
                Your 24/7 enterprise-grade AI assistant for affordable food, transport, scholarships, side hustles, travel opportunities, and academic resources at UNILAG
              </p>
              <div className="flex gap-4 justify-center pt-4">
                <Button
                  asChild
                  className="bg-primary hover:bg-secondary text-lg px-8 py-6"
                >
                  <Link href="/chat">Start Chatting</Link>
                </Button>
                <Button
                  asChild
                  variant="outline"
                  className="text-lg px-8 py-6"
                >
                  <Link href="/map">Find Food</Link>
                </Button>
              </div>
            </section>

            {/* Features Section */}
            <section className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-12">
              <Card className="p-6 bg-card border-border hover:border-primary transition-colors">
                <div className="space-y-3">
                  <div className="text-2xl">💬</div>
                  <h3 className="text-lg font-semibold text-foreground">
                    AI Chat Assistant
                  </h3>
                  <p className="text-muted-foreground text-sm">
                    Ask about food, transport, scholarships, side hustles, travel opportunities, and study resources. Get personalized AI-powered recommendations available 24/7.
                  </p>
                  <Button
                    asChild
                    variant="ghost"
                    className="text-primary hover:text-secondary"
                  >
                    <Link href="/chat">Start Chatting →</Link>
                  </Button>
                </div>
              </Card>

              <Card className="p-6 bg-card border-border hover:border-primary transition-colors">
                <div className="space-y-3">
                  <div className="text-2xl">🗺️</div>
                  <h3 className="text-lg font-semibold text-foreground">
                    Vendor Map & Transport
                  </h3>
                  <p className="text-muted-foreground text-sm">
                    Find food vendors and car parks on interactive map. View locations, prices, ratings, opening hours, and transport options.
                  </p>
                  <Button
                    asChild
                    variant="ghost"
                    className="text-primary hover:text-secondary"
                  >
                    <Link href="/map">Explore Map →</Link>
                  </Button>
                </div>
              </Card>

              <Card className="p-6 bg-card border-border hover:border-primary transition-colors">
                <div className="space-y-3">
                  <div className="text-2xl">📚</div>
                  <h3 className="text-lg font-semibold text-foreground">
                    Academic Resources
                  </h3>
                  <p className="text-muted-foreground text-sm">
                    Access curated free learning platforms: Khan Academy, OpenStax, Coursera, Google Scholar, and UNILAG library portal.
                  </p>
                  <Button
                    asChild
                    variant="ghost"
                    className="text-primary hover:text-secondary"
                  >
                    <Link href="/resources">Browse Resources →</Link>
                  </Button>
                </div>
              </Card>

              <Card className="p-6 bg-card border-border hover:border-primary transition-colors">
                <div className="space-y-3">
                  <div className="text-2xl">🎯</div>
                  <h3 className="text-lg font-semibold text-foreground">
                    More Features
                  </h3>
                  <p className="text-muted-foreground text-sm">
                    Ask in chat about scholarships, competitions, side hustles, part-time opportunities, and travel abroad programs for Nigerian students.
                  </p>
                  <Button
                    asChild
                    variant="ghost"
                    className="text-primary hover:text-secondary"
                  >
                    <Link href="/chat">Ask Campus AI →</Link>
                  </Button>
                </div>
              </Card>
            </section>

            {/* Info Section */}
            <section className="bg-card border border-border rounded-lg p-8 space-y-4">
              <h2 className="text-2xl font-bold text-foreground">Campus AI - Enterprise-Grade Solution</h2>
              <p className="text-muted-foreground">
                Campus AI is an enterprise-grade AI assistant built exclusively for UNILAG students. Available 24/7, it provides accurate, up-to-date information on affordable food, transport, scholarships, side hustles, travel opportunities, and academic resources.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <ul className="space-y-2 text-muted-foreground">
                  <li className="flex gap-2">
                    <span className="text-primary">✓</span>
                    <span>24/7 availability with zero downtime</span>
                  </li>
                  <li className="flex gap-2">
                    <span className="text-primary">✓</span>
                    <span>100% free - no credit card required</span>
                  </li>
                  <li className="flex gap-2">
                    <span className="text-primary">✓</span>
                    <span>Powered by Groq AI for fast responses</span>
                  </li>
                  <li className="flex gap-2">
                    <span className="text-primary">✓</span>
                    <span>Real-time, accurate, up-to-date data</span>
                  </li>
                </ul>
                <ul className="space-y-2 text-muted-foreground">
                  <li className="flex gap-2">
                    <span className="text-primary">✓</span>
                    <span>Mobile-optimized for campus access</span>
                  </li>
                  <li className="flex gap-2">
                    <span className="text-primary">✓</span>
                    <span>Professional code quality & reliability</span>
                  </li>
                  <li className="flex gap-2">
                    <span className="text-primary">✓</span>
                    <span>Deployed on Vercel for global access</span>
                  </li>
                  <li className="flex gap-2">
                    <span className="text-primary">✓</span>
                    <span>No errors - ultra-functional solution</span>
                  </li>
                </ul>
              </div>
            </section>
          </div>
        </div>
      </main>
    </>
  );
}
