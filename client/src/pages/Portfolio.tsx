import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { trpc } from "@/lib/trpc";
import { useParams, Link } from "wouter";
import { ArrowLeft, ExternalLink } from "lucide-react";
import { useState } from "react";

export default function Portfolio() {
  const { slug } = useParams<{ slug?: string }>();
  const [selectedCategory, setSelectedCategory] = useState<number | null>(null);

  const { data: categories } = trpc.projectCategories.getAll.useQuery();
  const { data: allProjects } = trpc.projects.getAll.useQuery();
  const { data: projectDetail } = trpc.projects.getBySlug.useQuery(
    { slug: slug || "" },
    { enabled: !!slug }
  );

  // Filter projects by category if selected
  const filteredProjects = selectedCategory
    ? allProjects?.filter((p) => p.categoryId === selectedCategory)
    : allProjects;

  if (slug && projectDetail) {
    return (
      <div className="min-h-screen bg-background">
        {/* Project Detail */}
        <section className="py-16 md:py-24 bg-background">
          <div className="container">
            <Link href="/portfolio">
              <a className="inline-flex items-center gap-2 text-[oklch(0.65_0.15_200)] hover:text-[oklch(0.6_0.15_200)] mb-8 font-semibold">
                <ArrowLeft className="w-4 h-4" />
                Voltar ao Portfólio
              </a>
            </Link>

            <div className="max-w-4xl">
              {projectDetail.image && (
                <div className="w-full h-96 bg-muted rounded-lg mb-8 overflow-hidden">
                  <img
                    src={projectDetail.image}
                    alt={projectDetail.title}
                    className="w-full h-full object-cover"
                  />
                </div>
              )}

              <h1 className="text-5xl font-bold mb-4">{projectDetail.title}</h1>

              <div className="flex flex-wrap gap-2 mb-8">
                {projectDetail.technologies &&
                  JSON.parse(projectDetail.technologies || "[]").map((tech: string, idx: number) => (
                    <span
                      key={idx}
                      className="px-3 py-1 bg-[oklch(0.65_0.15_200)]/10 text-[oklch(0.65_0.15_200)] rounded-full text-sm font-medium"
                    >
                      {tech}
                    </span>
                  ))}
              </div>

              <p className="text-xl text-muted-foreground mb-8">{projectDetail.description}</p>

              {projectDetail.fullDescription && (
                <div className="prose prose-sm max-w-none mb-8">
                  <p className="text-muted-foreground whitespace-pre-wrap">
                    {projectDetail.fullDescription}
                  </p>
                </div>
              )}

              {projectDetail.link && (
                <a href={projectDetail.link} target="_blank" rel="noopener noreferrer">
                  <Button className="btn-secondary-conexus">
                    Visitar Projeto <ExternalLink className="ml-2 w-4 h-4" />
                  </Button>
                </a>
              )}
            </div>
          </div>
        </section>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Hero */}
      <section className="gradient-hero-conexus text-white py-16 md:py-24">
        <div className="container">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">Nosso Portfólio</h1>
          <p className="text-xl text-blue-100 max-w-2xl">
            Projetos que transformaram empresas através de tecnologia inovadora
          </p>
        </div>
      </section>

      {/* Filters */}
      <section className="py-8 bg-muted/30 border-b border-border">
        <div className="container">
          <div className="flex flex-wrap gap-3">
            <Button
              variant={selectedCategory === null ? "default" : "outline"}
              size="sm"
              onClick={() => setSelectedCategory(null)}
              className={selectedCategory === null ? "btn-primary-conexus" : ""}
            >
              Todos
            </Button>
            {categories?.map((category) => (
              <Button
                key={category.id}
                variant={selectedCategory === category.id ? "default" : "outline"}
                size="sm"
                onClick={() => setSelectedCategory(category.id)}
                className={selectedCategory === category.id ? "btn-primary-conexus" : ""}
              >
                {category.name}
              </Button>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-16 md:py-24 bg-background">
        <div className="container">
          {filteredProjects && filteredProjects.length > 0 ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredProjects.map((project, idx) => (
                <Link key={project.id} href={`/portfolio/${project.slug}`}>
                  <a className="block">
                    <Card className="card-elegant-conexus h-full hover:shadow-lg transition-all cursor-pointer" style={{ animationDelay: `${idx * 100}ms` }}>
                      {project.image && (
                        <div className="w-full h-48 bg-muted rounded-lg mb-4 overflow-hidden">
                          <img
                            src={project.image}
                            alt={project.title}
                            className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                          />
                        </div>
                      )}
                      <h3 className="font-bold text-lg mb-2">{project.title}</h3>
                      <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
                        {project.description}
                      </p>
                      <div className="flex items-center text-[oklch(0.65_0.15_200)] font-semibold text-sm">
                        Ver Detalhes →
                      </div>
                    </Card>
                  </a>
                </Link>
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <p className="text-muted-foreground">
                {selectedCategory ? "Nenhum projeto nesta categoria." : "Nenhum projeto disponível no momento."}
              </p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
