import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { caseStudies } from '../../content/caseStudies';
import { useNavigate } from '@tanstack/react-router';
import { useRevealOnScroll } from '../../hooks/useRevealOnScroll';

export default function FeaturedProjectsSection() {
  const navigate = useNavigate();
  const { ref, isVisible } = useRevealOnScroll();

  return (
    <section id="featured-projects" className="py-24 bg-card/30">
      <div className="container mx-auto px-4">
        <div
          ref={ref}
          className={`text-center mb-16 transition-all duration-1000 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Featured Projects</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Real results for real businesses. See how we've helped our clients succeed.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {caseStudies.map((project, index) => (
            <ProjectCard
              key={project.slug}
              project={project}
              index={index}
              onClick={() => navigate({ to: `/case-studies/${project.slug}` })}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

function ProjectCard({
  project,
  index,
  onClick
}: {
  project: (typeof caseStudies)[0];
  index: number;
  onClick: () => void;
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
      <Card
        className="h-full cursor-pointer hover:border-accent/50 transition-all hover:shadow-lg"
        onClick={onClick}
      >
        <CardHeader>
          <div className="flex items-start justify-between mb-2">
            <CardTitle className="text-xl">{project.name}</CardTitle>
            {project.isConcept && (
              <Badge variant="secondary" className="bg-accent/20 text-accent-foreground">
                Concept Project
              </Badge>
            )}
          </div>
          <CardDescription className="text-sm font-medium text-muted-foreground">
            {project.industry}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground leading-relaxed">{project.description}</p>
        </CardContent>
      </Card>
    </div>
  );
}
