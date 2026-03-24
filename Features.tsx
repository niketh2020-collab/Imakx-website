import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { TreePine, Hammer, Palette } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const features = [
  {
    icon: TreePine,
    title: 'Premium Materials',
    description: 'We use only ISI-certified plywood and high-grade membrane materials sourced from trusted suppliers across India.',
    offset: 'lg:translate-y-0',
  },
  {
    icon: Hammer,
    title: 'Expert Craftsmanship',
    description: '30+ years of experience in door and plywood manufacturing. Every product is crafted with precision at Patel Saw Mill.',
    offset: 'lg:translate-y-12',
  },
  {
    icon: Palette,
    title: 'Wide Selection',
    description: 'From membrane doors to BWP plywood, we offer a comprehensive range to meet all your construction and interior needs.',
    offset: 'lg:translate-y-24',
  },
];

export default function Features() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Heading animation
      gsap.fromTo(
        '.features-heading',
        { y: 50, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 80%',
          },
        }
      );

      // Cards stagger animation with floating effect
      const cards = gsap.utils.toArray<HTMLElement>('.feature-card');
      cards.forEach((card, i) => {
        gsap.fromTo(
          card,
          { y: 100, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.8,
            delay: i * 0.15,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: cardsRef.current,
              start: 'top 80%',
            },
          }
        );

        // Continuous floating animation
        gsap.to(card, {
          y: '+=10',
          duration: 2 + i * 0.5,
          ease: 'sine.inOut',
          yoyo: true,
          repeat: -1,
        });
      });

      // SVG connector line animation
      gsap.fromTo(
        '.connector-line',
        { strokeDashoffset: 1000 },
        {
          strokeDashoffset: 0,
          duration: 2,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: cardsRef.current,
            start: 'top 70%',
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative py-24 lg:py-32 bg-black overflow-hidden"
    >
      {/* Background grid */}
      <div 
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage: `linear-gradient(rgba(231, 251, 252, 0.1) 1px, transparent 1px),
                           linear-gradient(90deg, rgba(231, 251, 252, 0.1) 1px, transparent 1px)`,
          backgroundSize: '60px 60px',
        }}
      />

      <div className="w-full px-6 lg:px-16 xl:px-24 relative z-10">
        {/* Section Header */}
        <div className="features-heading text-center mb-20">
          <h2 className="font-teko text-5xl sm:text-6xl lg:text-7xl font-bold text-white tracking-tight">
            QUALITY IN <span className="text-gradient">EVERY DETAIL</span>
          </h2>
          <p className="mt-4 text-gray-400 max-w-2xl mx-auto">
            Our commitment to excellence is reflected in every aspect of our work, 
            from material selection to final delivery.
          </p>
        </div>

        {/* Features Grid with Connectors */}
        <div ref={cardsRef} className="relative">
          {/* SVG Connector Line (Desktop only) */}
          <svg
            className="absolute top-1/2 left-0 w-full h-20 -translate-y-1/2 hidden lg:block pointer-events-none"
            viewBox="0 0 1200 80"
            fill="none"
            preserveAspectRatio="none"
          >
            <path
              className="connector-line"
              d="M 100 40 Q 300 10, 400 40 T 700 40 T 1100 40"
              stroke="rgba(231, 251, 252, 0.2)"
              strokeWidth="2"
              strokeDasharray="1000"
              fill="none"
            />
          </svg>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12">
            {features.map((feature, index) => (
              <div
                key={feature.title}
                className={`feature-card relative ${feature.offset}`}
              >
                <div className="group relative bg-gradient-to-b from-white/10 to-white/5 rounded-2xl p-8 border border-white/10 hover:border-cyan-50/30 transition-all duration-500 hover:shadow-glow">
                  {/* Icon */}
                  <div className="relative mb-6">
                    <div className="w-16 h-16 rounded-xl bg-cyan-50/10 flex items-center justify-center group-hover:bg-cyan-50/20 transition-colors duration-500">
                      <feature.icon className="h-8 w-8 text-cyan-50" />
                    </div>
                    {/* Step number */}
                    <div className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-cyan-50 text-black text-xs font-bold flex items-center justify-center">
                      {index + 1}
                    </div>
                  </div>

                  {/* Content */}
                  <h3 className="font-teko text-2xl font-semibold text-white mb-3 group-hover:text-cyan-50 transition-colors">
                    {feature.title}
                  </h3>
                  <p className="text-gray-400 leading-relaxed">
                    {feature.description}
                  </p>

                  {/* Decorative corner */}
                  <div className="absolute top-0 right-0 w-20 h-20 overflow-hidden rounded-tr-2xl">
                    <div className="absolute top-0 right-0 w-full h-full bg-gradient-to-bl from-cyan-50/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Stats Row */}
        <div className="mt-24 grid grid-cols-2 lg:grid-cols-4 gap-8">
          {[
            { value: '30+', label: 'Years Experience' },
            { value: '10000+', label: 'Doors Sold' },
            { value: 'ISI', label: 'Certified Products' },
            { value: '100+', label: 'Design Options' },
          ].map((stat, index) => (
            <div
              key={stat.label}
              className="text-center animate-fade-in"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="font-teko text-4xl lg:text-5xl font-bold text-cyan-50">
                {stat.value}
              </div>
              <div className="text-sm text-gray-500 uppercase tracking-wider mt-1">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
