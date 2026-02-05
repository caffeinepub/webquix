import { Card, CardContent } from '@/components/ui/card';
import { Quote } from 'lucide-react';
import { useRevealOnScroll } from '../../hooks/useRevealOnScroll';

const testimonials = [
  {
    quote:
      'Webquix transformed our online presence completely. Our website traffic increased by 300% in just three months, and our conversion rate doubled. Their team truly understands digital marketing.',
    author: 'Sarah Mitchell',
    role: 'CEO',
    company: 'TechStart Solutions'
  },
  {
    quote:
      'Working with Webquix was a game-changer for our e-commerce business. They built us a beautiful, fast website that our customers love. Sales are up 150% since launch.',
    author: 'Raj Patel',
    role: 'Founder',
    company: 'Urban Lifestyle Co.'
  },
  {
    quote:
      'The team at Webquix is professional, responsive, and delivers exceptional results. They took the time to understand our business and created a solution that perfectly fits our needs.',
    author: 'Emily Chen',
    role: 'Marketing Director',
    company: 'GreenLeaf Organics'
  }
];

export default function TestimonialsSection() {
  const { ref, isVisible } = useRevealOnScroll();

  return (
    <section id="testimonials" className="py-24 bg-card/30">
      <div className="container mx-auto px-4">
        <div
          ref={ref}
          className={`text-center mb-16 transition-all duration-1000 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">What Our Clients Say</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Don't just take our word for it. Here's what our clients have to say.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {testimonials.map((testimonial, index) => (
            <TestimonialCard key={index} testimonial={testimonial} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}

function TestimonialCard({
  testimonial,
  index
}: {
  testimonial: (typeof testimonials)[0];
  index: number;
}) {
  const { ref, isVisible } = useRevealOnScroll();

  return (
    <div
      ref={ref}
      className={`transition-all duration-700 ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
      }`}
      style={{ transitionDelay: `${index * 100}ms` }}
    >
      <Card className="h-full hover:border-accent/50 transition-colors">
        <CardContent className="pt-6">
          <Quote className="w-8 h-8 text-accent mb-4" />
          <p className="text-muted-foreground leading-relaxed mb-6">{testimonial.quote}</p>
          <div className="border-t border-border/50 pt-4">
            <p className="font-semibold">{testimonial.author}</p>
            <p className="text-sm text-muted-foreground">
              {testimonial.role}, {testimonial.company}
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
