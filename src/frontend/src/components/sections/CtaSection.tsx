import { Button } from '@/components/ui/button';
import { scrollToSection } from '../../utils/scrollToSection';
import { useRevealOnScroll } from '../../hooks/useRevealOnScroll';

export default function CtaSection() {
  const { ref, isVisible } = useRevealOnScroll();

  return (
    <section className="py-24 bg-accent/5">
      <div
        ref={ref}
        className={`container mx-auto px-4 text-center transition-all duration-1000 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
        }`}
      >
        <h2 className="text-4xl md:text-5xl font-bold mb-6 max-w-3xl mx-auto leading-tight">
          Let's Build Something That Works for Your Business
        </h2>
        <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
          Ready to take your online presence to the next level? Let's talk about your project.
        </p>
        <Button
          size="lg"
          className="bg-accent hover:bg-accent/90 text-lg px-8 py-6"
          onClick={() => scrollToSection('contact')}
        >
          Book a Free Strategy Call
        </Button>
      </div>
    </section>
  );
}
