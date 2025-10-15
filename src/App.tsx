import { Navigation } from './components/Navigation';
import { Hero } from './components/Hero';
import { Features } from './components/Features';
import { Stats } from './components/Stats';
import { Pricing } from './components/Pricing';
import { Testimonials } from './components/Testimonials';
import { CTA } from './components/CTA';
import { Footer } from './components/Footer';
import { InteractiveBackground } from './components/InteractiveBackground';
import { FloatingAction } from './components/FloatingAction';
import { ProductPreview } from './components/ProductPreview';
import { FAQ } from './components/FAQ';
import { ParallaxSection } from './components/ParallaxSection';
import { Partners } from './components/Partners';

export default function App() {
  return (
    <div className="min-h-screen bg-background">
      {/* Custom Scrollbar */}
      <style>{`
        ::-webkit-scrollbar {
          width: 8px;
        }
        ::-webkit-scrollbar-track {
          background: hsl(var(--muted));
        }
        ::-webkit-scrollbar-thumb {
          background: linear-gradient(to bottom, #3b82f6, #a855f7);
          border-radius: 4px;
        }
        ::-webkit-scrollbar-thumb:hover {
          background: linear-gradient(to bottom, #2563eb, #9333ea);
        }
        
        html {
          scroll-behavior: smooth;
        }
      `}</style>

      {/* Interactive gradient background that follows cursor */}
      <InteractiveBackground />

      <Navigation />
      <main>
        <Hero />
        <Features />
        <ProductPreview />
        <Stats />
        <Partners />
        <ParallaxSection />
        <Pricing />
        <Testimonials />
        <FAQ />
        <CTA />
      </main>
      <Footer />

      {/* Floating help button */}
      <FloatingAction />
    </div>
  );
}
