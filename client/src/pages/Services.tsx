import { Card } from "@/components/ui/card";
import { trpc } from "@/lib/trpc";
import { Code, Cloud, Shield, Gauge, Zap, Users } from "lucide-react";

const iconMap: Record<string, React.ReactNode> = {
  "Cloud": <Cloud className="w-8 h-8" />,
  "Development": <Code className="w-8 h-8" />,
  "Security": <Shield className="w-8 h-8" />,
  "Analytics": <Gauge className="w-8 h-8" />,
  "Integration": <Zap className="w-8 h-8" />,
  "Support": <Users className="w-8 h-8" />,
};

export default function Services() {
  const { data: services, isLoading } = trpc.services.getAll.useQuery();

  return (
    <div className="min-h-screen bg-background">
      {/* Hero */}
      <section className="gradient-hero-conexus text-white py-16 md:py-24">
        <div className="container">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">Nossos Serviços</h1>
          <p className="text-xl text-blue-100 max-w-2xl">
            Soluções completas para transformar sua empresa através da tecnologia
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-16 md:py-24 bg-background">
        <div className="container">
          {isLoading ? (
            <div className="text-center py-12">
              <p className="text-muted-foreground">Carregando serviços...</p>
            </div>
          ) : services && services.length > 0 ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {services.map((service, idx) => (
                <Card key={service.id} className="card-elegant-conexus hover:shadow-lg transition-all" style={{ animationDelay: `${idx * 100}ms` }}>
                  <div className="flex items-start gap-4 mb-4">
                    <div className="w-14 h-14 rounded-lg bg-gradient-to-br from-[oklch(0.35_0.15_260)] to-[oklch(0.65_0.15_200)] flex items-center justify-center text-white flex-shrink-0">
                      {iconMap[service.name?.split(" ")[0]] || <Code className="w-8 h-8" />}
                    </div>
                    <h3 className="font-bold text-lg">{service.name}</h3>
                  </div>
                  <p className="text-muted-foreground">{service.description}</p>
                </Card>
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <p className="text-muted-foreground">Nenhum serviço disponível no momento.</p>
            </div>
          )}
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-16 md:py-24 bg-muted/30">
        <div className="container">
          <h2 className="section-title text-center mb-12">Por Que Nos Escolher</h2>
          <div className="grid md:grid-cols-3 gap-8 max-w-3xl mx-auto">
            <Card className="card-elegant-conexus text-center">
              <div className="text-4xl font-bold text-[oklch(0.65_0.15_200)] mb-4">+50</div>
              <h3 className="font-bold mb-2">Projetos Entregues</h3>
              <p className="text-sm text-muted-foreground">
                Experiência comprovada em diversos segmentos
              </p>
            </Card>
            <Card className="card-elegant-conexus text-center">
              <div className="text-4xl font-bold text-[oklch(0.65_0.15_200)] mb-4">100%</div>
              <h3 className="font-bold mb-2">Satisfação</h3>
              <p className="text-sm text-muted-foreground">
                Clientes satisfeitos com nossas soluções
              </p>
            </Card>
            <Card className="card-elegant-conexus text-center">
              <div className="text-4xl font-bold text-[oklch(0.65_0.15_200)] mb-4">24/7</div>
              <h3 className="font-bold mb-2">Suporte</h3>
              <p className="text-sm text-muted-foreground">
                Equipe disponível para ajudar sempre
              </p>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
}
