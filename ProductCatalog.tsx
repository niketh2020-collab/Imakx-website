import { useState, useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Plus, Check, Filter, ChevronDown } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useCart } from '@/context/CartContext';
import { products } from '@/data/products';
import type { Product } from '@/types';

gsap.registerPlugin(ScrollTrigger);

export default function ProductCatalog() {
  const [activeCategory, setActiveCategory] = useState<'all' | 'door' | 'plywood'>('all');
  const [addedProducts, setAddedProducts] = useState<Set<string>>(new Set());
  const { addToCart } = useCart();
  const sectionRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);

  const filteredProducts = products.filter(
    (product) => activeCategory === 'all' || product.category === activeCategory
  );

  const handleAddToCart = (product: Product) => {
    addToCart(product);
    setAddedProducts((prev) => new Set(prev).add(product.id));
    
    // Reset the added state after 2 seconds
    setTimeout(() => {
      setAddedProducts((prev) => {
        const newSet = new Set(prev);
        newSet.delete(product.id);
        return newSet;
      });
    }, 2000);
  };

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Section heading animation
      gsap.fromTo(
        '.catalog-heading',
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

      // Cards stagger animation
      gsap.fromTo(
        '.product-card',
        { y: 80, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: cardsRef.current,
            start: 'top 80%',
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, [filteredProducts]);

  return (
    <section
      id="catalog"
      ref={sectionRef}
      className="relative py-24 lg:py-32 bg-black"
    >
      {/* Background accent */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1/2 h-px bg-gradient-to-r from-transparent via-cyan-50/30 to-transparent" />

      <div className="w-full px-6 lg:px-16 xl:px-24">
        {/* Section Header */}
        <div className="catalog-heading flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-16">
          <div>
            <Badge
              variant="outline"
              className="mb-4 border-cyan-50/30 text-cyan-50 uppercase tracking-wider"
            >
              Our Products
            </Badge>
            <h2 className="font-teko text-5xl sm:text-6xl lg:text-7xl font-bold text-white tracking-tight">
              PREMIUM <span className="text-gradient">COLLECTION</span>
            </h2>
            <p className="mt-4 text-gray-400 max-w-xl">
              Explore our extensive range of high-quality doors and plywood products, 
              crafted with precision and designed for durability.
            </p>
          </div>

          {/* Category Filter */}
          <div className="flex items-center gap-2">
            <Filter className="h-4 w-4 text-gray-400 mr-2" />
            {(['all', 'door', 'plywood'] as const).map((category) => (
              <Button
                key={category}
                variant={activeCategory === category ? 'default' : 'outline'}
                size="sm"
                onClick={() => setActiveCategory(category)}
                className={`capitalize ${
                  activeCategory === category
                    ? 'bg-cyan-50 text-black hover:bg-cyan-100'
                    : 'border-white/20 text-white hover:bg-white/10'
                }`}
              >
                {category === 'all' ? 'All Products' : category + 's'}
              </Button>
            ))}
          </div>
        </div>

        {/* Products Grid */}
        <div
          ref={cardsRef}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8"
        >
          {filteredProducts.map((product) => (
            <div
              key={product.id}
              className="product-card group relative bg-gradient-to-b from-white/5 to-transparent rounded-xl overflow-hidden border border-white/10 hover:border-cyan-50/30 transition-all duration-500 hover:shadow-glow"
            >
              {/* Image Container */}
              <div className="relative aspect-[3/4] overflow-hidden">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                
                {/* Overlay gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent opacity-60" />

                {/* Category badge */}
                <Badge
                  className="absolute top-4 left-4 bg-black/50 backdrop-blur-sm text-white border-0 uppercase text-xs tracking-wider"
                >
                  {product.category}
                </Badge>

                {/* Add to cart button */}
                <Button
                  size="sm"
                  onClick={() => handleAddToCart(product)}
                  className={`absolute bottom-4 right-4 transition-all duration-300 ${
                    addedProducts.has(product.id)
                      ? 'bg-green-500 text-white'
                      : 'bg-cyan-50 text-black hover:bg-cyan-100'
                  }`}
                >
                  {addedProducts.has(product.id) ? (
                    <>
                      <Check className="h-4 w-4 mr-1" />
                      Added
                    </>
                  ) : (
                    <>
                      <Plus className="h-4 w-4 mr-1" />
                      Add
                    </>
                  )}
                </Button>
              </div>

              {/* Content */}
              <div className="p-6">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h3 className="font-teko text-2xl font-semibold text-white group-hover:text-cyan-50 transition-colors">
                      {product.name}
                    </h3>
                    <p className="text-sm text-gray-500 uppercase tracking-wider">
                      {product.subcategory}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="font-teko text-2xl font-bold text-cyan-50">
                      ₹{product.price.toLocaleString('en-IN')}
                    </p>
                  </div>
                </div>

                <p className="mt-3 text-sm text-gray-400 line-clamp-2">
                  {product.description}
                </p>

                {/* Specifications preview */}
                <div className="mt-4 pt-4 border-t border-white/10">
                  <div className="flex items-center gap-2 text-xs text-gray-500">
                    <ChevronDown className="h-3 w-3" />
                    <span>Hover for specifications</span>
                  </div>
                  
                  {/* Specs overlay on hover */}
                  <div className="absolute inset-x-0 bottom-0 bg-black/95 backdrop-blur-xl p-6 translate-y-full group-hover:translate-y-0 transition-transform duration-500 border-t border-cyan-50/20">
                    <h4 className="text-sm font-semibold text-cyan-50 mb-3 uppercase tracking-wider">
                      Specifications
                    </h4>
                    <div className="grid grid-cols-2 gap-2 text-xs">
                      {Object.entries(product.specifications).slice(0, 4).map(([key, value]) => (
                        <div key={key} className="flex justify-between">
                          <span className="text-gray-500">{key}:</span>
                          <span className="text-white">{value}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
