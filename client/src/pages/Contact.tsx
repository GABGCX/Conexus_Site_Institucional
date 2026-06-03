import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { trpc } from "@/lib/trpc";
import { useState } from "react";
import { Mail, Phone, MapPin, Send } from "lucide-react";
import { toast } from "sonner";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const createMessage = trpc.contactMessages.create.useMutation();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      await createMessage.mutateAsync({
        name: formData.name,
        email: formData.email,
        phone: formData.phone || undefined,
        subject: formData.subject,
        message: formData.message,
      });

      toast.success("Mensagem enviada com sucesso! Entraremos em contato em breve.");
      setFormData({
        name: "",
        email: "",
        phone: "",
        subject: "",
        message: "",
      });
    } catch (error) {
      toast.error("Erro ao enviar mensagem. Tente novamente.");
      console.error(error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Hero */}
      <section className="gradient-hero-conexus text-white py-16 md:py-24">
        <div className="container">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">Entre em Contato</h1>
          <p className="text-xl text-blue-100 max-w-2xl">
            Estamos prontos para ajudar você a transformar sua empresa
          </p>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-16 md:py-24 bg-background">
        <div className="container">
          <div className="grid md:grid-cols-3 gap-8 mb-16">
            {/* Contact Info */}
            <Card className="card-elegant-conexus">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 rounded-lg bg-[oklch(0.65_0.15_200)]/10 flex items-center justify-center">
                  <Mail className="w-6 h-6 text-[oklch(0.65_0.15_200)]" />
                </div>
                <h3 className="font-bold">Email</h3>
              </div>
              <p className="text-muted-foreground mb-2">contato@conexustech.com</p>
              <p className="text-sm text-muted-foreground">
                Responderemos em até 24 horas
              </p>
            </Card>

            <Card className="card-elegant-conexus">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 rounded-lg bg-[oklch(0.65_0.15_200)]/10 flex items-center justify-center">
                  <Phone className="w-6 h-6 text-[oklch(0.65_0.15_200)]" />
                </div>
                <h3 className="font-bold">Telefone</h3>
              </div>
              <p className="text-muted-foreground mb-2">+55 (31) 9 9999-9999</p>
              <p className="text-sm text-muted-foreground">
                Seg-Sex, 09:00 - 18:00
              </p>
            </Card>

            <Card className="card-elegant-conexus">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 rounded-lg bg-[oklch(0.65_0.15_200)]/10 flex items-center justify-center">
                  <MapPin className="w-6 h-6 text-[oklch(0.65_0.15_200)]" />
                </div>
                <h3 className="font-bold">Localização</h3>
              </div>
              <p className="text-muted-foreground mb-2">
                Belo Horizonte, Minas Gerais
              </p>
              <p className="text-sm text-muted-foreground">
                Brasil
              </p>
            </Card>
          </div>

          {/* Contact Form */}
          <div className="max-w-2xl mx-auto">
            <Card className="card-elegant-conexus">
              <h2 className="text-2xl font-bold mb-6">Envie uma Mensagem</h2>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium mb-2">
                      Nome *
                    </label>
                    <Input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Seu nome"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">
                      Email *
                    </label>
                    <Input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="seu@email.com"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">
                    Telefone
                  </label>
                  <Input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="(31) 9 9999-9999"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">
                    Assunto *
                  </label>
                  <Input
                    type="text"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    placeholder="Qual é o assunto?"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">
                    Mensagem *
                  </label>
                  <Textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Descreva sua mensagem aqui..."
                    rows={6}
                    required
                  />
                </div>

                <Button
                  type="submit"
                  disabled={isSubmitting}
                  className="btn-primary-conexus w-full"
                >
                  {isSubmitting ? "Enviando..." : "Enviar Mensagem"}
                  <Send className="ml-2 w-4 h-4" />
                </Button>
              </form>
            </Card>
          </div>
        </div>
      </section>

      {/* Map or Additional Info */}
      <section className="py-16 md:py-24 bg-muted/30">
        <div className="container text-center">
          <h2 className="section-title mb-6">Horário de Atendimento</h2>
          <div className="grid md:grid-cols-3 gap-8 max-w-2xl mx-auto">
            <div>
              <h3 className="font-bold mb-2">Segunda a Sexta</h3>
              <p className="text-muted-foreground">09:00 - 18:00</p>
            </div>
            <div>
              <h3 className="font-bold mb-2">Sábado</h3>
              <p className="text-muted-foreground">10:00 - 14:00</p>
            </div>
            <div>
              <h3 className="font-bold mb-2">Domingo</h3>
              <p className="text-muted-foreground">Fechado</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
