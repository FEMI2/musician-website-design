import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Projects } from './components/Projects';
import { Tours } from './components/Tours';
import { PremiumSocials } from './components/PremiumSocials';
import { Gallery } from './components/Gallery';
import { ThankYou } from './components/ThankYou';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { Toaster } from './components/ui/sonner';

export default function App() {
  return (
    <div className="min-h-screen bg-black">
      <Header />
      <main>
        <Hero />
        <About />
        <Projects />
        <Tours />
        <PremiumSocials />
        <Gallery />
        <ThankYou />
        <Contact />
      </main>
      <Footer />
      <Toaster />
    </div>
  );
}