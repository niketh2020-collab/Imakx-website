import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { FileText, Download, Eye, X, ChevronLeft, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { catalogs } from '@/data/products';
import { toast } from 'sonner';

gsap.registerPlugin(ScrollTrigger);

export default function PDFCatalogs() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [selectedCatalog, setSelectedCatalog] = useState<string | null>(null);
  const [currentPage, setCurrentPage] = useState(1);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.catalogs-heading',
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

      gsap.fromTo(
        '.catalog-card',
        { y: 60, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          stagger: 0.15,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.catalogs-grid',
            start: 'top 80%',
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleDownload = (catalog: typeof catalogs[0]) => {
    // Simulate download
    toast.success(`Downloading ${catalog.title}...`);
    
    // In a real app, this would download the actual PDF
    setTimeout(() => {
      toast.info('PDF catalogs are demo versions');
    }, 1500);
  };

  const activeCatalog = catalogs.find((c) => c.id === selectedCatalog);

  return (
    <section
      id="catalogs"
      ref={sectionRef}
      className="relative py-24 lg:py-32 bg-gradient-to-b from-black to-gray-950"
    >
      {/* Background accent */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1/2 h-px bg-gradient-to-r from-transparent via-cyan-50/30 to-transparent" />

      <div className="w-full px-6 lg:px-16 xl:px-24">
        {/* Section Header */}
        <div className="catalogs-heading text-center mb-16">
          <Badge
            variant="outline"
            className="mb-4 border-cyan-50/30 text-cyan-50 uppercase tracking-wider"
          >
            Documentation
          </Badge>
          <h2 className="font-teko text-5xl sm:text-6xl lg:text-7xl font-bold text-white tracking-tight">
            PRODUCT <span className="text-gradient">CATALOGS</span>
          </h2>
          <p className="mt-4 text-gray-400 max-w-2xl mx-auto">
            Download our comprehensive catalogs to explore our full range of products, 
            specifications, and pricing information.
          </p>
        </div>

        {/* Catalogs Grid */}
        <div className="catalogs-grid grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {catalogs.map((catalog) => (
            <div
              key={catalog.id}
              className="catalog-card group relative bg-gradient-to-b from-white/5 to-transparent rounded-xl overflow-hidden border border-white/10 hover:border-cyan-50/30 transition-all duration-500 hover:shadow-glow"
            >
              {/* Thumbnail */}
              <div className="relative aspect-[4/3] overflow-hidden">
                <img
                  src={catalog.thumbnail}
                  alt={catalog.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent" />
                
                {/* PDF Icon overlay */}
                <div className="absolute top-4 right-4 w-10 h-10 rounded-full bg-cyan-50/20 backdrop-blur-sm flex items-center justify-center">
                  <FileText className="h-5 w-5 text-cyan-50" />
                </div>

                {/* Category badge */}
                <Badge
                  className="absolute top-4 left-4 bg-black/50 backdrop-blur-sm text-white border-0 uppercase text-xs tracking-wider"
                >
                  {catalog.category}
                </Badge>
              </div>

              {/* Content */}
              <div className="p-5">
                <h3 className="font-teko text-xl font-semibold text-white group-hover:text-cyan-50 transition-colors line-clamp-1">
                  {catalog.title}
                </h3>
                <p className="mt-2 text-sm text-gray-400 line-clamp-2">
                  {catalog.description}
                </p>

                {/* Actions */}
                <div className="mt-4 flex gap-2">
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => setSelectedCatalog(catalog.id)}
                    className="flex-1 border-white/20 text-white hover:bg-white/10"
                  >
                    <Eye className="h-4 w-4 mr-2" />
                    Preview
                  </Button>
                  <Button
                    size="sm"
                    onClick={() => handleDownload(catalog)}
                    className="bg-cyan-50 text-black hover:bg-cyan-100"
                  >
                    <Download className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Info note */}
        <div className="mt-12 text-center">
          <p className="text-sm text-gray-500">
            Need a custom catalog?{' '}
            <a
              href="#footer"
              onClick={(e) => {
                e.preventDefault();
                document.getElementById('footer')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="text-cyan-50 hover:underline"
            >
              Contact our sales team
            </a>{' '}
            for specialized product lists.
          </p>
        </div>
      </div>

      {/* PDF Preview Dialog */}
      <Dialog open={!!selectedCatalog} onOpenChange={() => setSelectedCatalog(null)}>
        <DialogContent className="max-w-4xl w-full bg-black border border-white/10 p-0 overflow-hidden">
          <DialogHeader className="p-6 border-b border-white/10">
            <DialogTitle className="flex items-center justify-between">
              <span className="font-teko text-2xl text-white">
                {activeCatalog?.title}
              </span>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setSelectedCatalog(null)}
                className="text-gray-400 hover:text-white"
              >
                <X className="h-5 w-5" />
              </Button>
            </DialogTitle>
          </DialogHeader>

          <div className="p-6">
            {/* PDF Viewer Simulation */}
            <div className="aspect-[4/3] bg-gray-900 rounded-lg overflow-hidden relative">
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center">
                  <FileText className="h-16 w-16 text-cyan-50/30 mx-auto mb-4" />
                  <p className="text-gray-400">PDF Preview</p>
                  <p className="text-sm text-gray-600 mt-2">
                    {activeCatalog?.title}
                  </p>
                </div>
              </div>

              {/* Page indicator */}
              <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-4 bg-black/50 backdrop-blur-sm rounded-full px-4 py-2">
                <button
                  onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
                  className="text-white hover:text-cyan-50 transition-colors"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <span className="text-sm text-white">
                  Page {currentPage} of 12
                </span>
                <button
                  onClick={() => setCurrentPage(Math.min(12, currentPage + 1))}
                  className="text-white hover:text-cyan-50 transition-colors"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </div>
            </div>

            {/* Actions */}
            <div className="mt-6 flex justify-between items-center">
              <p className="text-sm text-gray-500">
                {activeCatalog?.description}
              </p>
              <Button
                onClick={() => activeCatalog && handleDownload(activeCatalog)}
                className="bg-cyan-50 text-black hover:bg-cyan-100"
              >
                <Download className="h-4 w-4 mr-2" />
                Download PDF
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </section>
  );
}
