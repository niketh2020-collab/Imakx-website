import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, Phone, Mail, MapPin } from 'lucide-react';
import { Button } from '@/components/ui/button';

gsap.registerPlugin(ScrollTrigger);

export default function CTA() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Text wave animation
      const chars = textRef.current?.querySelectorAll('.wave-char');
      if (chars) {
        gsap.fromTo(
          chars,
          { y: 50, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.6,
            stagger: 0.03,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 80%',
            },
          }
        );

        // Continuous wave effect
        gsap.to(chars, {
          y: '+=8',
          duration: 1.5,
          ease: 'sine.inOut',
          yoyo: true,
          repeat: -1,
          stagger: {
            each: 0.05,
            from: 'center',
          },
        });
      }

      // Content fade in
      gsap.fromTo(
        '.cta-content',
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.cta-content',
            start: 'top 85%',
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const headingText = "READY TO TRANSFORM YOUR SPACE?";

  return (
    <section
      ref={sectionRef}
      className="relative py-24 lg:py-32 bg-black overflow-hidden"
    >
      {/* Spotlight gradient that follows mouse would go here */}
      <div className="absolute inset-0 bg-gradient-radial from-cyan-50/5 via-transparent to-transparent opacity-50" />

      {/* Grid pattern */}
      <div 
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage: `linear-gradient(rgba(231, 251, 252, 0.1) 1px, transparent 1px),
                           linear-gradient(90deg, rgba(231, 251, 252, 0.1) 1px, transparent 1px)`,
          backgroundSize: '40px 40px',
        }}
      />

      <div className="w-full px-6 lg:px-16 xl:px-24 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          {/* Animated heading */}
          <h2
            ref={textRef}
            className="font-teko text-5xl sm:text-6xl lg:text-8xl font-bold text-white tracking-tight mb-8"
          >
            {headingText.split('').map((char, index) => (
              <span
                key={index}
                className={`wave-char inline-block ${char === ' ' ? 'w-4' : ''} ${
                  index >= 6 && index <= 15 ? 'text-gradient' : ''
                }`}
              >
                {char === ' ' ? '\u00A0' : char}
              </span>
            ))}
          </h2>

          <div className="cta-content space-y-8">
            <p className="text-xl text-gray-400 max-w-2xl mx-auto">
              Let's discuss your project and find the perfect doors and plywood 
              solutions for your needs. Our team is ready to help.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button
                onClick={() => document.getElementById('footer')?.scrollIntoView({ behavior: 'smooth' })}
                className="group bg-cyan-50 text-black hover:bg-cyan-100 px-10 py-7 text-lg font-semibold tracking-wider transition-all duration-300 hover:shadow-glow-lg"
              >
                GET A QUOTE
                <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
              </Button>
              <Button
                variant="outline"
                onClick={() => window.open('tel:+919876543210', '_self')}
                className="border-white/20 text-white hover:bg-white/10 px-10 py-7 text-lg font-semibold"
              >
                <Phone className="mr-2 h-5 w-5" />
                CALL US
              </Button>
            </div>

            {/* Quick contact info */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-8 pt-8 text-gray-400">
              <a
                href="mailto:imakx@gmail.com"
                className="flex items-center gap-2 hover:text-cyan-50 transition-colors"
              >
                <Mail className="h-4 w-4" />
                <span>imakx@gmail.com</span>
              </a>
              <a
                href="https://maps.google.com/?q=Shengottai+Tamil+Nadu+627809"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 hover:text-cyan-50 transition-colors"
              >
                <MapPin className="h-4 w-4" />
                <span>Patel Saw Mill, Shengottai, TN - 627809</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
