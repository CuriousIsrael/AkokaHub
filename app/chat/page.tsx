import { ChatInterface } from '@/components/chat-interface';
import { MainNav } from '@/components/main-nav';

export const metadata = {
  title: 'Chat with Campus AI',
  description: 'Get help finding food, transport, and academic resources at UNILAG',
};

export default function ChatPage() {
  return (
    <>
      <MainNav />
      <div className="h-screen flex flex-col">
        <header className="border-b border-border bg-card p-4">
          <h1 className="text-2xl font-bold text-foreground">Chat with Campus AI</h1>
          <p className="text-sm text-muted-foreground">
            Ask about food, transport, or study resources
          </p>
        </header>
        <main className="flex-1 overflow-hidden">
          <ChatInterface />
        </main>
      </div>
    </>
  );
}
