import { Header } from '@/components/Header';
import { HeroSection } from '@/components/Hero';
import { WhyChooseUs } from '@/components/WhyChooseUs';
import { AboutSection } from '@/components/About';
import { Footer } from '@/components/Footer';

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <HeroSection />
        <WhyChooseUs />
        <AboutSection />
      </main>
      <Footer />
    </div>
  );
}