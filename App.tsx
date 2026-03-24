import { useEffect } from 'react';
import { Toaster } from '@/components/ui/sonner';
import { CartProvider } from '@/context/CartContext';
import Navigation from '@/sections/Navigation';
import Hero from '@/sections/Hero';
import ProductCatalog from '@/sections/ProductCatalog';
import Cart from '@/sections/Cart';
import PDFCatalogs from '@/sections/PDFCatalogs';
import Features from '@/sections/Features';
import About from '@/sections/About';
import Testimonials from '@/sections/Testimonials';
import CTA from '@/sections/CTA';
import Footer from '@/sections/Footer';
import './App.css';

function App() {
  useEffect(() => {
    // Smooth scroll polyfill for older browsers
    document.documentElement.style.scrollBehavior = 'smooth';
    
    return () => {
      document.documentElement.style.scrollBehavior = 'auto';
    };
  }, []);

  return (
    <CartProvider>
      <div className="relative min-h-screen bg-black text-white overflow-x-hidden">
        {/* Global grain overlay */}
        <div className="fixed inset-0 pointer-events-none z-50 opacity-[0.015]">
          <div 
            className="w-full h-full"
            style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
            }}
          />
        </div>

        {/* Navigation */}
        <Navigation />

        {/* Main Content */}
        <main>
          <section id="home">
            <Hero />
          </section>
          
          <Features />
          
          <ProductCatalog />
          
          <PDFCatalogs />
          
          <About />
          
          <Testimonials />
          
          <CTA />
        </main>

        {/* Footer */}
        <Footer />

        {/* Shopping Cart Slide-out */}
        <Cart />

        {/* Toast notifications */}
        <Toaster 
          position="bottom-right"
          toastOptions={{
            style: {
              background: '#1a1a1a',
              color: '#fff',
              border: '1px solid rgba(255,255,255,0.1)',
            },
          }}
        />
      </div>
    </CartProvider>
  );
}

export default App;
