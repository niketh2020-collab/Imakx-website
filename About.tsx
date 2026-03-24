import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, Award, Users, Globe } from 'lucide-react';
import { Button } from '@/components/ui/button';

gsap.registerPlugin(ScrollTrigger);

export default function About() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const imagesRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.about-heading',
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

      const images = gsap.utils.toArray<HTMLElement>('.gallery-image');
      
      images.forEach((img, i) => {
        const isLeft = i === 0;
        const isRight = i === 2;
        const isCenter = i === 1;

        gsap.fromTo(
          img,
          {
            rotateY: isLeft ? 15 : isRight ? -15 : 0,
            x: isLeft ? -50 : isRight ? 50 : 0,
            scale: isCenter ? 1.1 : 1,
            opacity: 0,
          },
          {
            rotateY: 0,
            x: 0,
            scale: 1,
            opacity: 1,
            duration: 1,
            delay: i * 0.2,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: imagesRef.current,
              start: 'top 80%',
            },
          }
        );
      });

      gsap.fromTo(
        '.about-content',
        { x: 50, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.about-content',
            start: 'top 80%',
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative py-24 lg:py-32 bg-black overflow-hidden"
    >
      <div className="absolute top-1/2 left-0 w-1/3 h-px bg-gradient-to-r from-cyan-50/20 to-transparent" />

      <div className="w-full px-6 lg:px-16 xl:px-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div
            ref={imagesRef}
            className="relative"
            style={{ perspective: '1000px' }}
          >
            <div className="grid grid-cols-3 gap-4 items-center">
              <div
                className="gallery-image relative aspect-[3/4] rounded-lg overflow-hidden"
                style={{ transformStyle: 'preserve-3d' }}
              >
                <img
                  src="/about-door-1.jpg"
                  alt="Modern door design"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
              </div>

              <div
                className="gallery-image relative aspect-[3/4] rounded-lg overflow-hidden z-10"
                style={{ transformStyle: 'preserve-3d' }}
              >
                <img
                  src="/about-door-2.jpg"
                  alt="Premium door craftsmanship"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                
                <div className="absolute bottom-4 left-4 right-4 glass-effect rounded-lg p-3 text-center">
                  <p className="font-teko text-lg text-cyan-50">Since 1994</p>
                </div>
              </div>

              <div
                className="gallery-image relative aspect-[3/4] rounded-lg overflow-hidden"
                style={{ transformStyle: 'preserve-3d' }}
              >
                <img
                  src="/about-door-3.jpg"
                  alt="Contemporary door style"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
              </div>
            </div>

            <div className="absolute -bottom-4 -left-4 w-24 h-24 border border-cyan-50/20 rounded-lg" />
            <div className="absolute -top-4 -right-4 w-16 h-16 bg-cyan-50/10 rounded-lg" />
          </div>

          <div className="about-content space-y-8">
            <div>
              <h2 className="about-heading font-teko text-5xl sm:text-6xl lg:text-7xl font-bold text-white tracking-tight leading-none">
                BUILDING <span className="text-gradient">TRUST</span>
              </h2>
              <h3 className="font-teko text-3xl text-gray-400 mt-2">
                ONE DOOR AT A TIME
              </h3>
            </div>

            <div className="space-y-4 text-gray-400 leading-relaxed">
              <p>
                Welcome to IMAKX - the premium brand of Patel Saw Mill, Shengottai. 
                For over three decades, we have been the trusted name in membrane doors, 
                PVC doors, flush doors, and quality plywood in Tamil Nadu.
              </p>
              <p>
                Located in Shengottai (627809), we serve customers across Tirunelveli, 
                Tenkasi, and surrounding districts. Our products are crafted with precision 
                using the finest materials, ensuring durability and elegance for every home 
                and commercial project.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              {[
                { icon: Award, label: 'ISI Certified', desc: 'Quality assured' },
                { icon: Users, label: 'Expert Team', desc: '30+ years experience' },
                { icon: Globe, label: 'TN Coverage', desc: 'All districts served' },
              ].map((item) => (
                <div key={item.label} className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-lg bg-cyan-50/10 flex items-center justify-center flex-shrink-0">
                    <item.icon className="h-5 w-5 text-cyan-50" />
                  </div>
                  <div>
                    <p className="font-semibold text-white">{item.label}</p>
                    <p className="text-sm text-gray-500">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <Button
              onClick={() => document.getElementById('footer')?.scrollIntoView({ behavior: 'smooth' })}
              className="group bg-cyan-50 text-black hover:bg-cyan-100 px-8 py-6 text-lg font-semibold tracking-wider transition-all duration-300 hover:shadow-glow"
            >
              GET IN TOUCH
              <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
