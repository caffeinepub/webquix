import { Button } from '@/components/ui/button';
import { scrollToSection } from '../../utils/scrollToSection';
import { useRevealOnScroll } from '../../hooks/useRevealOnScroll';

export default function HeroSection() {
  const { ref, isVisible } = useRevealOnScroll();

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      <div className="absolute inset-0 z-0">
        <img
          src="/assets/generated/webquix-hero-bg.dim_2400x1350.png"
          alt=""
          className="w-full h-full object-cover opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-background via-background/95 to-accent/10 animate-gradient" />
      </div>

      <div
        ref={ref}
        className={`container mx-auto px-4 z-10 text-center transition-all duration-1000 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
        }`}
      >
        <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
          We Build Websites That
          <br />
          <span className="text-accent">Grow Your Business</span>
        </h1>
        <p className="text-xl md:text-2xl text-muted-foreground mb-12 max-w-3xl mx-auto leading-relaxed">
          Webquix is a full-service digital agency delivering websites, SEO, and marketing that
          convert visitors into customers.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button
            size="lg"
            className="bg-accent hover:bg-accent/90 text-lg px-8 py-6"
            onClick={() => scrollToSection('featured-projects')}
          >
            View Our Work
          </Button>
          <Button
            size="lg"
            variant="outline"
            className="text-lg px-8 py-6 border-2"
            onClick={() => scrollToSection('contact')}
          >
            Get Free Consultation
          </Button>
        </div>
      </div>
    </section>
  );
}
