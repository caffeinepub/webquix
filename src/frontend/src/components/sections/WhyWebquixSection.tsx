import { Card, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Target, Zap, Search, MessageSquare, TrendingUp } from 'lucide-react';
import { useRevealOnScroll } from '../../hooks/useRevealOnScroll';

const highlights = [
  {
    icon: Target,
    title: 'Business-First Approach',
    description: 'Every decision we make is focused on driving real business results and ROI.'
  },
  {
    icon: Zap,
    title: 'Clean & Fast Websites',
    description: 'Lightning-fast, optimized websites that provide exceptional user experiences.'
  },
  {
    icon: Search,
    title: 'SEO-Ready Structure',
    description: 'Built from the ground up with search engine optimization best practices.'
  },
  {
    icon: MessageSquare,
    title: 'Transparent Communication',
    description: 'Clear, honest communication throughout every stage of your project.'
  },
  {
    icon: TrendingUp,
    title: 'Long-Term Growth Mindset',
    description: 'We build sustainable solutions that scale with your business over time.'
  }
];

export default function WhyWebquixSection() {
  const { ref, isVisible } = useRevealOnScroll();

  return (
    <section id="why-webquix" className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <div
          ref={ref}
          className={`text-center mb-16 transition-all duration-1000 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Why Webquix</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            We're not just another agency. Here's what sets us apart.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {highlights.map((highlight, index) => {
            const Icon = highlight.icon;
            return (
              <HighlightCard key={index} index={index}>
                <CardHeader>
                  <div className="w-12 h-12 rounded-lg bg-accent/10 flex items-center justify-center mb-4">
                    <Icon className="w-6 h-6 text-accent" />
                  </div>
                  <CardTitle className="text-lg mb-2">{highlight.title}</CardTitle>
                  <CardDescription className="text-base leading-relaxed">
                    {highlight.description}
                  </CardDescription>
                </CardHeader>
              </HighlightCard>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function HighlightCard({ children, index }: { children: React.ReactNode; index: number }) {
  const { ref, isVisible } = useRevealOnScroll();

  return (
    <div
      ref={ref}
      className={`transition-all duration-700 ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
      }`}
      style={{ transitionDelay: `${index * 100}ms` }}
    >
      <Card className="h-full hover:border-accent/50 transition-colors">{children}</Card>
    </div>
  );
}
