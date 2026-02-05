import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { Code, Search, TrendingUp, Share2, Palette, Wrench } from 'lucide-react';
import { useRevealOnScroll } from '../../hooks/useRevealOnScroll';

const services = [
  {
    icon: Code,
    title: 'Website Development',
    description:
      'Custom business websites, portfolios, e-commerce platforms, and high-converting landing pages built with modern technologies.'
  },
  {
    icon: Search,
    title: 'SEO Optimization',
    description:
      'Comprehensive on-page, technical, and local SEO strategies to boost your search rankings and organic traffic.'
  },
  {
    icon: TrendingUp,
    title: 'Digital Marketing',
    description:
      'Performance-focused campaigns designed to generate quality leads and maximize your ROI across all channels.'
  },
  {
    icon: Share2,
    title: 'Social Media Marketing',
    description:
      'Strategic social media management and content creation to build your brand and engage your audience.'
  },
  {
    icon: Palette,
    title: 'UI/UX Design',
    description:
      'Conversion-driven interface design that creates intuitive, beautiful experiences your users will love.'
  },
  {
    icon: Wrench,
    title: 'Website Maintenance & Support',
    description:
      'Ongoing technical support, updates, and optimization to keep your website secure, fast, and performing at its best.'
  }
];

export default function ServicesSection() {
  const { ref, isVisible } = useRevealOnScroll();

  return (
    <section id="services" className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <div
          ref={ref}
          className={`text-center mb-16 transition-all duration-1000 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Our Services</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Comprehensive digital solutions to help your business thrive online
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <ServiceCard key={index} index={index}>
                <CardHeader>
                  <div className="w-12 h-12 rounded-lg bg-accent/10 flex items-center justify-center mb-4">
                    <Icon className="w-6 h-6 text-accent" />
                  </div>
                  <CardTitle className="text-xl">{service.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-base leading-relaxed">
                    {service.description}
                  </CardDescription>
                </CardContent>
              </ServiceCard>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function ServiceCard({ children, index }: { children: React.ReactNode; index: number }) {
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
