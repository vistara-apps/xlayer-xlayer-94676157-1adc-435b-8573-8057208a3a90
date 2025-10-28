import { Header } from '@/components/Header';
import { Hero } from '@/components/Hero';
import { Features } from '@/components/Features';
import { Leaderboard } from '@/components/Leaderboard';
import { Footer } from '@/components/Footer';

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-950">
      <Header />
      <main>
        <Hero />
        <Features />
        <Leaderboard />
      </main>
      <Footer />
    </div>
  );
}
