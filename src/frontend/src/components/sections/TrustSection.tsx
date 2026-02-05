import { useRevealOnScroll } from '../../hooks/useRevealOnScroll';

export default function TrustSection() {
  const { ref, isVisible } = useRevealOnScroll();

  return (
    <section className="py-16 border-y border-border/50 bg-card/30">
      <div
        ref={ref}
        className={`container mx-auto px-4 text-center transition-all duration-1000 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
        }`}
      >
        <p className="text-lg text-muted-foreground mb-8">
          Trusted by startups, creators, and growing businesses
        </p>
        <div className="flex justify-center">
          <img
            src="/assets/generated/webquix-trust-logos.dim_1600x320.png"
            alt="Trusted by leading companies"
            className="max-w-4xl w-full opacity-60"
          />
        </div>
      </div>
    </section>
  );
}
