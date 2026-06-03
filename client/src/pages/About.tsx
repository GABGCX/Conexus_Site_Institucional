import { Card } from "@/components/ui/card";
import { Users, Target, Lightbulb } from "lucide-react";

export default function About() {
  return (
    <div className="min-h-screen bg-background">
      {/* Hero */}
      <section className="gradient-hero-conexus text-white py-16 md:py-24">
        <div className="container">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">Sobre a Conexus Tech</h1>
          <p className="text-xl text-blue-100 max-w-2xl">
            Uma empresa especializada em transformar desafios tecnológicos em oportunidades de crescimento
          </p>
        </div>
      </section>

      {/* Company Story */}
      <section className="py-16 md:py-24 bg-background">
        <div className="container">
          <div className="max-w-3xl">
            <h2 className="section-title mb-6">Nossa História</h2>
            <p className="text-lg text-muted-foreground mb-4">
              A Conexus Tech nasceu da visão de criar soluções tecnológicas que realmente fazem diferença. Somos uma empresa de tecnologia especializada no desenvolvimento de software, plataformas SaaS e soluções digitais para gestão e organização de processos.
            </p>
            <p className="text-lg text-muted-foreground mb-4">
              Desenvolvemos sistemas que ajudam empresas a centralizar informações, automatizar rotinas e transformar dados em decisões estratégicas. Nosso foco é criar tecnologia que conecta processos, dados e pessoas.
            </p>
            <p className="text-lg text-muted-foreground">
              Com experiência em transformação digital e engenharia de software, estamos comprometidos em apoiar organizações de todos os tamanhos em sua jornada tecnológica.
            </p>
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-16 md:py-24 bg-muted/30">
        <div className="container">
          <h2 className="section-title text-center mb-12">Nossa Equipe</h2>
          <div className="grid md:grid-cols-2 gap-8 max-w-2xl mx-auto">
            <Card className="card-elegant-conexus text-center">
              <div className="w-24 h-24 bg-gradient-to-br from-[oklch(0.35_0.15_260)] to-[oklch(0.65_0.15_200)] rounded-full mx-auto mb-4"></div>
              <h3 className="font-bold text-lg mb-2">Lívia Mello</h3>
              <p className="text-muted-foreground">Co-fundadora & Product Manager</p>
            </Card>
            <Card className="card-elegant-conexus text-center">
              <div className="w-24 h-24 bg-gradient-to-br from-[oklch(0.65_0.15_200)] to-[oklch(0.35_0.15_260)] rounded-full mx-auto mb-4"></div>
              <h3 className="font-bold text-lg mb-2">Glauber Farias</h3>
              <p className="text-muted-foreground">Co-fundador & Lead Developer</p>
            </Card>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-16 md:py-24 bg-background">
        <div className="container">
          <h2 className="section-title text-center mb-12">Nossos Valores</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <Card className="card-elegant-conexus">
              <div className="flex items-center gap-3 mb-4">
                <Lightbulb className="w-6 h-6 text-[oklch(0.65_0.15_200)]" />
                <h3 className="font-bold">Inovação</h3>
              </div>
              <p className="text-muted-foreground">
                Buscamos constantemente novas formas de resolver problemas e criar soluções que façam diferença real.
              </p>
            </Card>

            <Card className="card-elegant-conexus">
              <div className="flex items-center gap-3 mb-4">
                <Target className="w-6 h-6 text-[oklch(0.65_0.15_200)]" />
                <h3 className="font-bold">Excelência Técnica</h3>
              </div>
              <p className="text-muted-foreground">
                Desenvolvemos sistemas bem construídos que transformam processos complexos em operações simples.
              </p>
            </Card>

            <Card className="card-elegant-conexus">
              <div className="flex items-center gap-3 mb-4">
                <Users className="w-6 h-6 text-[oklch(0.65_0.15_200)]" />
                <h3 className="font-bold">Impacto Social</h3>
              </div>
              <p className="text-muted-foreground">
                Acreditamos que tecnologia deve servir para melhorar vidas e apoiar causas sociais importantes.
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* Specialties */}
      <section className="py-16 md:py-24 bg-muted/30">
        <div className="container">
          <h2 className="section-title text-center mb-12">Nossas Especialidades</h2>
          <div className="grid md:grid-cols-2 gap-4 max-w-2xl mx-auto">
            {[
              "Desenvolvimento de Software",
              "Plataformas SaaS",
              "Automação de Processos",
              "Sistemas de Gestão",
              "Engenharia de Software",
              "Gestão de Dados",
              "Transformação Digital",
              "Arquitetura de Sistemas",
              "Soluções Tecnológicas para Empresas",
              "Desenvolvimento de Sistemas Web",
            ].map((specialty, idx) => (
              <div key={idx} className="flex items-center gap-3 p-4 bg-background rounded-lg border border-border">
                <div className="w-2 h-2 rounded-full bg-[oklch(0.65_0.15_200)]"></div>
                <span className="font-medium">{specialty}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
