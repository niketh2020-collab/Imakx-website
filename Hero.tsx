import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function Hero() {
  const heroRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const subheadingRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Image mask reveal animation
      gsap.fromTo(
        imageRef.current,
        { clipPath: 'inset(0 100% 0 0)' },
        {
          clipPath: 'inset(0 0% 0 0)',
          duration: 1.4,
          ease: 'power4.out',
          delay: 0.2,
        }
      );

      // Heading animation
      gsap.fromTo(
        headingRef.current?.querySelectorAll('.heading-part') || [],
        { y: '100%', opacity: 0 },
        {
          y: '0%',
          opacity: 1,
          duration: 1,
          stagger: 0.1,
          ease: 'power4.out',
          delay: 0.4,
        }
      );

      // Subheading animation
      gsap.fromTo(
        subheadingRef.current,
        { x: -50, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 0.8,
          ease: 'power3.out',
          delay: 0.8,
        }
      );

      // CTA animation
      gsap.fromTo(
        ctaRef.current,
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          ease: 'power3.out',
          delay: 1,
        }
      );
    }, heroRef);

    return () => ctx.revert();
  }, []);

  // Mouse move parallax effect
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!imageRef.current) return;
      const { clientX, clientY } = e;
      const { innerWidth, innerHeight } = window;
      const x = (clientX / innerWidth - 0.5) * 10;
      const y = (clientY / innerHeight - 0.5) * 10;
      
      gsap.to(imageRef.current, {
        rotateY: x,
        rotateX: -y,
        duration: 0.5,
        ease: 'power2.out',
      });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const scrollToCatalog = () => {
    document.getElementById('catalog')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      ref={heroRef}
      className="relative min-h-screen w-full overflow-hidden bg-black"
    >
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-black via-black to-gray-900" />
      
      {/* Grid pattern overlay */}
      <div 
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage: `linear-gradient(rgba(231, 251, 252, 0.1) 1px, transparent 1px),
                           linear-gradient(90deg, rgba(231, 251, 252, 0.1) 1px, transparent 1px)`,
          backgroundSize: '50px 50px',
        }}
      />

      <div className="relative z-10 flex min-h-screen items-center">
        <div className="w-full px-6 lg:px-16 xl:px-24">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center">
            {/* Left content */}
            <div className="order-2 lg:order-1 space-y-8">
              <h1
                ref={headingRef}
                className="font-teko text-7xl sm:text-8xl lg:text-9xl xl:text-[10rem] font-bold leading-none tracking-tighter"
              >
                <span className="overflow-hidden block">
                  <span className="heading-part block text-gradient">IMA</span>
                </span>
                <span className="overflow-hidden block">
                  <span className="heading-part block text-white">KX</span>
                </span>
              </h1>

              <p
                ref={subheadingRef}
                className="text-lg sm:text-xl text-gray-400 max-w-md font-light tracking-wide"
              >
                Premium Membrane Doors, Plywood & Wood Solutions. 
                Patel Saw Mill, Shengottai - Crafting Quality Since 1994.
              </p>

              <div ref={ctaRef} className="flex flex-wrap gap-4">
                <Button
                  onClick={scrollToCatalog}
                  className="group bg-cyan-50 text-black hover:bg-cyan-100 px-8 py-6 text-lg font-semibold tracking-wider transition-all duration-300 hover:shadow-glow"
                >
                  EXPLORE COLLECTION
                  <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
                </Button>
                <Button
                  variant="outline"
                  onClick={() => document.getElementById('catalogs')?.scrollIntoView({ behavior: 'smooth' })}
                  className="border-white/20 text-white hover:bg-white/10 px-8 py-6 text-lg font-semibold tracking-wider"
                >
                  VIEW CATALOGS
                </Button>
              </div>
            </div>

            {/* Right content - Hero Image */}
            <div className="order-1 lg:order-2 relative" style={{ perspective: '1000px' }}>
              <div
                ref={imageRef}
                className="relative aspect-[3/4] lg:aspect-[4/5] overflow-hidden rounded-lg"
                style={{ transformStyle: 'preserve-3d' }}
              >
                <img
                  src="/hero-door.jpg"
                  alt="Modern Door"
                  className="w-full h-full object-cover"
                />
                
                {/* Glow overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
                
                {/* Border glow effect */}
                <div className="absolute inset-0 rounded-lg border border-cyan-50/20 shadow-glow" />
              </div>

              {/* Floating stats */}
              <div className="absolute -bottom-6 -left-6 glass-effect rounded-lg p-4 animate-float">
                <div className="text-3xl font-teko font-bold text-cyan-50">30+</div>
                <div className="text-xs text-gray-400 uppercase tracking-wider">Years Experience</div>
              </div>

              <div className="absolute -top-6 -right-6 glass-effect rounded-lg p-4 animate-float animation-delay-200">
                <div className="text-3xl font-teko font-bold text-cyan-50">10000+</div>
                <div className="text-xs text-gray-400 uppercase tracking-wider">Doors Sold</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom gradient fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-black to-transparent" />
    </section>
  );
}
