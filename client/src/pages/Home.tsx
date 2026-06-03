import { useAuth } from "@/_core/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Link } from "wouter";
import { ArrowRight, Zap, Shield, Gauge, Users, Lightbulb, Code } from "lucide-react";
import { trpc } from "@/lib/trpc";

export default function Home() {
  const { user, isAuthenticated } = useAuth();
  const { data: services } = trpc.services.getAll.useQuery();
  const { data: featuredProjects } = trpc.projects.getFeatured.useQuery({ limit: 3 });

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="gradient-hero-conexus text-white py-20 md:py-32">
        <div className="container">
          <div className="max-w-3xl animate-fade-in">
            <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">
              Tecnologia que conecta processos, dados e pessoas
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-blue-100">
              Soluções digitais inovadoras para transformar sua empresa
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="/contact">
                <Button className="btn-primary-conexus w-full sm:w-auto">
                  Começar Agora <ArrowRight className="ml-2 w-4 h-4" />
                </Button>
              </Link>
              <Link href="/about">
                <Button variant="outline" className="w-full sm:w-auto border-white text-white hover:bg-white/10">
                  Saiba Mais
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Mission, Vision, Values */}
      <section className="py-16 md:py-24 bg-background">
        <div className="container">
          <h2 className="section-title text-center mb-12">Quem Somos</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <Card className="card-elegant-conexus animate-slide-in-left">
              <div className="flex items-center gap-3 mb-4">
                <Lightbulb className="w-6 h-6 text-[oklch(0.65_0.15_200)]" />
                <h3 className="text-xl font-bold">Missão</h3>
              </div>
              <p className="text-muted-foreground">
                Desenvolver soluções digitais que transformam processos complexos em operações simples e organizadas, ajudando empresas a tomar decisões mais inteligentes.
              </p>
            </Card>

            <Card className="card-elegant-conexus animate-fade-in">
              <div className="flex items-center gap-3 mb-4">
                <Zap className="w-6 h-6 text-[oklch(0.65_0.15_200)]" />
                <h3 className="text-xl font-bold">Visão</h3>
              </div>
              <p className="text-muted-foreground">
                Ser referência em inovação tecnológica, criando sistemas que conectam dados, processos e pessoas para apoiar transformação digital nas organizações.
              </p>
            </Card>

            <Card className="card-elegant-conexus animate-slide-in-right">
              <div className="flex items-center gap-3 mb-4">
                <Users className="w-6 h-6 text-[oklch(0.65_0.15_200)]" />
                <h3 className="text-xl font-bold">Valores</h3>
              </div>
              <p className="text-muted-foreground">
                Inovação, excelência técnica, transparência e impacto social. Acreditamos que tecnologia existe para resolver problemas reais e melhorar vidas.
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* Services Preview */}
      {services && services.length > 0 && (
        <section className="py-16 md:py-24 bg-muted/30">
          <div className="container">
            <h2 className="section-title text-center mb-12">Nossos Serviços</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
              {services.slice(0, 6).map((service, idx) => (
                <Card key={service.id} className="card-elegant-conexus hover:border-[oklch(0.65_0.15_200)] transition-colors" style={{ animationDelay: `${idx * 100}ms` }}>
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-lg bg-[oklch(0.65_0.15_200)]/10 flex items-center justify-center flex-shrink-0">
                      <Code className="w-6 h-6 text-[oklch(0.65_0.15_200)]" />
                    </div>
                    <div>
                      <h3 className="font-bold mb-2">{service.name}</h3>
                      <p className="text-sm text-muted-foreground">{service.description}</p>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
            <div className="text-center">
              <Link href="/services">
                <Button className="btn-secondary-conexus">
                  Ver Todos os Serviços <ArrowRight className="ml-2 w-4 h-4" />
                </Button>
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* Featured Projects */}
      {featuredProjects && featuredProjects.length > 0 && (
        <section className="py-16 md:py-24 bg-background">
          <div className="container">
            <h2 className="section-title text-center mb-12">Projetos em Destaque</h2>
            <div className="grid md:grid-cols-3 gap-8 mb-12">
              {featuredProjects.map((project) => (
                <Link key={project.id} href={`/portfolio/${project.slug}`}>
                  <Card className="card-elegant-conexus cursor-pointer h-full hover:shadow-lg transition-all">
                    {project.image && (
                      <div className="w-full h-48 bg-muted rounded-lg mb-4 overflow-hidden">
                        <img src={project.image} alt={project.title} className="w-full h-full object-cover" />
                      </div>
                    )}
                    <h3 className="font-bold text-lg mb-2">{project.title}</h3>
                    <p className="text-sm text-muted-foreground mb-4 line-clamp-2">{project.description}</p>
                    <div className="flex items-center text-[oklch(0.65_0.15_200)] font-semibold">
                      Ver Projeto <ArrowRight className="ml-2 w-4 h-4" />
                    </div>
                  </Card>
                </Link>
              ))}
            </div>
            <div className="text-center">
              <Link href="/portfolio">
                <Button className="btn-secondary-conexus">
                  Ver Todo o Portfólio <ArrowRight className="ml-2 w-4 h-4" />
                </Button>
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* CTA Section */}
      <section className="py-16 md:py-24 gradient-hero-conexus text-white">
        <div className="container text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">Pronto para transformar sua empresa?</h2>
          <p className="text-xl mb-8 text-blue-100 max-w-2xl mx-auto">
            Entre em contato conosco e descubra como nossas soluções podem impulsionar seu negócio
          </p>
          <Link href="/contact">
            <Button className="bg-white text-[oklch(0.35_0.15_260)] hover:bg-blue-50 px-8 py-6 text-lg font-semibold">
              Solicitar Orçamento <ArrowRight className="ml-2 w-4 h-4" />
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
