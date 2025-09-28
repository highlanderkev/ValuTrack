import { GameDashboard } from '@/components/game-dashboard';
import { Header } from '@/components/header';

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground">
      <Header />
      <main className="flex-1 container mx-auto p-4 md:p-8">
        <GameDashboard />
      </main>
    </div>
  );
}
