import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { 
  Facebook, 
  Instagram, 
  Linkedin, 
  Twitter, 
  Mail, 
  Phone, 
  MapPin,
  ArrowUpRight
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { toast } from 'sonner';

gsap.registerPlugin(ScrollTrigger);

export default function Footer() {
  const footerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.footer-content',
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: footerRef.current,
            start: 'top 90%',
          },
        }
      );
    }, footerRef);

    return () => ctx.revert();
  }, []);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success('Thank you for subscribing!');
  };

  const quickLinks = [
    { label: 'Home', href: '#home' },
    { label: 'Products', href: '#catalog' },
    { label: 'Catalogs', href: '#catalogs' },
    { label: 'About Us', href: '#about' },
  ];

  const productLinks = [
    { label: 'Interior Doors', href: '#catalog' },
    { label: 'Exterior Doors', href: '#catalog' },
    { label: 'Premium Plywood', href: '#catalog' },
    { label: 'Custom Designs', href: '#catalog' },
  ];

  const socialLinks = [
    { icon: Facebook, href: '#', label: 'Facebook' },
    { icon: Instagram, href: '#', label: 'Instagram' },
    { icon: Linkedin, href: '#', label: 'LinkedIn' },
    { icon: Twitter, href: '#', label: 'Twitter' },
  ];

  return (
    <footer
      id="footer"
      ref={footerRef}
      className="relative bg-gray-950 border-t border-white/10"
    >
      <div className="w-full px-6 lg:px-16 xl:px-24 py-16 lg:py-24">
        <div className="footer-content grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
          {/* Brand Column */}
          <div className="lg:col-span-1">
            <a href="#home" className="inline-block">
              <span className="font-teko text-4xl font-bold text-white tracking-wider">
                DOOR<span className="text-cyan-50">CRAFT</span>
              </span>
            </a>
            <p className="mt-4 text-gray-400 leading-relaxed">
              Crafting premium doors and plywood products since 1994. 
              Quality, innovation, and customer satisfaction are our priorities.
            </p>
            
            {/* Social Links */}
            <div className="flex items-center gap-3 mt-6">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  onClick={(e) => {
                    e.preventDefault();
                    toast.info(`${social.label} link coming soon`);
                  }}
                  className="w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center text-gray-400 hover:bg-cyan-50/20 hover:text-cyan-50 transition-all duration-300"
                  aria-label={social.label}
                >
                  <social.icon className="h-5 w-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-teko text-xl text-white mb-6 uppercase tracking-wider">
              Quick Links
            </h3>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      document.querySelector(link.href)?.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className="text-gray-400 hover:text-cyan-50 transition-colors duration-300 flex items-center gap-2 group"
                  >
                    <span>{link.label}</span>
                    <ArrowUpRight className="h-3 w-3 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Products */}
          <div>
            <h3 className="font-teko text-xl text-white mb-6 uppercase tracking-wider">
              Products
            </h3>
            <ul className="space-y-3">
              {productLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      document.querySelector(link.href)?.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className="text-gray-400 hover:text-cyan-50 transition-colors duration-300 flex items-center gap-2 group"
                  >
                    <span>{link.label}</span>
                    <ArrowUpRight className="h-3 w-3 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter & Contact */}
          <div>
            <h3 className="font-teko text-xl text-white mb-6 uppercase tracking-wider">
              Stay Updated
            </h3>
            <p className="text-gray-400 text-sm mb-4">
              Subscribe to our newsletter for latest products and offers.
            </p>
            
            <form onSubmit={handleSubscribe} className="flex gap-2 mb-6">
              <Input
                type="email"
                placeholder="Your email"
                className="bg-white/5 border-white/10 text-white placeholder:text-gray-500 focus:border-cyan-50/50"
                required
              />
              <Button
                type="submit"
                className="bg-cyan-50 text-black hover:bg-cyan-100 px-4"
              >
                <Mail className="h-4 w-4" />
              </Button>
            </form>

            {/* Contact Info */}
            <div className="space-y-3">
              <a
                href="tel:+919876543210"
                className="flex items-center gap-3 text-gray-400 hover:text-cyan-50 transition-colors"
              >
                <Phone className="h-4 w-4" />
                <span className="text-sm">+91 98765 43210</span>
              </a>
              <a
                href="mailto:imakx@gmail.com"
                className="flex items-center gap-3 text-gray-400 hover:text-cyan-50 transition-colors"
              >
                <Mail className="h-4 w-4" />
                <span className="text-sm">imakx@gmail.com</span>
              </a>
              <div className="flex items-start gap-3 text-gray-400">
                <MapPin className="h-4 w-4 mt-0.5" />
                <span className="text-sm">Patel Saw Mill, Shengottai, Tamil Nadu - 627809</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-16 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-gray-500">
            © {new Date().getFullYear()} DoorCraft Factory. All rights reserved.
          </p>
          <div className="flex items-center gap-6 text-sm text-gray-500">
            <a href="#" onClick={(e) => { e.preventDefault(); toast.info('Privacy Policy coming soon'); }} className="hover:text-cyan-50 transition-colors">
              Privacy Policy
            </a>
            <a href="#" onClick={(e) => { e.preventDefault(); toast.info('Terms of Service coming soon'); }} className="hover:text-cyan-50 transition-colors">
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
