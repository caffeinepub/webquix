import { useParams, Link } from '@tanstack/react-router';
import { caseStudies } from '../content/caseStudies';
import { Button } from '@/components/ui/button';
import { ArrowLeft } from 'lucide-react';
import { useEffect } from 'react';

export default function CaseStudyPage() {
  const { slug } = useParams({ from: '/case-studies/$slug' });
  const caseStudy = caseStudies.find((cs) => cs.slug === slug);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  if (!caseStudy) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="text-center">
          <h1 className="text-4xl font-bold mb-4">Case Study Not Found</h1>
          <Link to="/">
            <Button>
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Home
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-border/50 sticky top-0 bg-background/95 backdrop-blur-sm z-50">
        <div className="container mx-auto px-4 py-4">
          <Link to="/">
            <Button variant="ghost" size="sm">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Home
            </Button>
          </Link>
        </div>
      </header>

      <main className="container mx-auto px-4 py-16 max-w-5xl">
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-4">
            <h1 className="text-4xl md:text-5xl font-bold">{caseStudy.name}</h1>
            {caseStudy.isConcept && (
              <span className="px-3 py-1 bg-accent/20 text-accent-foreground text-sm font-medium rounded-full">
                Concept Project
              </span>
            )}
          </div>
          <p className="text-xl text-muted-foreground">{caseStudy.industry}</p>
        </div>

        <section className="mb-16">
          <h2 className="text-3xl font-bold mb-4">Project Overview</h2>
          <p className="text-lg text-muted-foreground leading-relaxed">{caseStudy.overview}</p>
        </section>

        <section className="mb-16">
          <h2 className="text-3xl font-bold mb-4">Client Problem</h2>
          <p className="text-lg text-muted-foreground leading-relaxed">{caseStudy.problem}</p>
        </section>

        <section className="mb-16">
          <h2 className="text-3xl font-bold mb-4">Webquix Solution</h2>
          <p className="text-lg text-muted-foreground leading-relaxed">{caseStudy.solution}</p>
        </section>

        <section className="mb-16">
          <h2 className="text-3xl font-bold mb-6">Key Features</h2>
          <ul className="grid gap-4">
            {caseStudy.features.map((feature, index) => (
              <li key={index} className="flex items-start gap-3 text-lg">
                <span className="text-accent text-2xl">•</span>
                <span className="text-muted-foreground">{feature}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="mb-16">
          <h2 className="text-3xl font-bold mb-6">Mockups</h2>
          <div className="space-y-8">
            <div>
              <h3 className="text-xl font-semibold mb-4">Desktop View</h3>
              <img
                src="/assets/generated/webquix-mockup-desktop.dim_1600x1000.png"
                alt="Desktop mockup"
                className="w-full rounded-lg border border-border/50 shadow-2xl"
              />
            </div>
            <div>
              <h3 className="text-xl font-semibold mb-4">Mobile View</h3>
              <div className="flex justify-center">
                <img
                  src="/assets/generated/webquix-mockup-mobile.dim_900x1600.png"
                  alt="Mobile mockup"
                  className="max-w-sm w-full rounded-lg border border-border/50 shadow-2xl"
                />
              </div>
            </div>
          </div>
        </section>

        <section className="mb-16">
          <h2 className="text-3xl font-bold mb-4">Outcome & Results</h2>
          <p className="text-lg text-muted-foreground leading-relaxed mb-6">{caseStudy.outcome}</p>
          <div className="grid md:grid-cols-3 gap-6">
            {caseStudy.results.map((result, index) => (
              <div key={index} className="bg-card border border-border/50 rounded-lg p-6">
                <div className="text-3xl font-bold text-accent mb-2">{result.metric}</div>
                <div className="text-muted-foreground">{result.description}</div>
              </div>
            ))}
          </div>
        </section>

        <div className="text-center pt-8 border-t border-border/50">
          <Link to="/">
            <Button size="lg" className="bg-accent hover:bg-accent/90">
              View More Projects
            </Button>
          </Link>
        </div>
      </main>
    </div>
  );
}
