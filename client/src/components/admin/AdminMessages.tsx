import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { trpc } from "@/lib/trpc";
import { useState } from "react";
import { toast } from "sonner";
import { Trash2, Mail, Phone } from "lucide-react";

export default function AdminMessages() {
  const { data: messages, refetch } = trpc.contactMessages.getAll.useQuery();
  const markAsRead = trpc.contactMessages.markAsRead.useMutation();
  const deleteMessage = trpc.contactMessages.delete.useMutation();
  const [selectedId, setSelectedId] = useState<number | null>(null);

  const handleMarkAsRead = async (id: number) => {
    try {
      await markAsRead.mutateAsync({ id });
      toast.success("Marcado como lido");
      refetch();
    } catch (error) {
      toast.error("Erro ao marcar como lido");
    }
  };

  const handleDelete = async (id: number) => {
    if (confirm("Tem certeza que deseja deletar esta mensagem?")) {
      try {
        await deleteMessage.mutateAsync({ id });
        toast.success("Mensagem deletada com sucesso!");
        setSelectedId(null);
        refetch();
      } catch (error) {
        toast.error("Erro ao deletar mensagem");
      }
    }
  };

  const selectedMessage = messages?.find((m) => m.id === selectedId);

  return (
    <div className="grid md:grid-cols-3 gap-6">
      {/* Messages List */}
      <div className="md:col-span-1">
        <div className="space-y-2">
          {messages && messages.length > 0 ? (
            messages.map((message) => (
              <Card
                key={message.id}
                className={`card-elegant-conexus cursor-pointer transition-all ${
                  selectedId === message.id
                    ? "border-[oklch(0.65_0.15_200)] bg-[oklch(0.65_0.15_200)]/5"
                    : ""
                } ${message.read ? "opacity-60" : ""}`}
                onClick={() => setSelectedId(message.id)}
              >
                <div className="flex items-start gap-2">
                  <div className="flex-1 min-w-0">
                    <h4 className="font-bold text-sm truncate">{message.name}</h4>
                    <p className="text-xs text-muted-foreground truncate">
                      {message.subject}
                    </p>
                    <p className="text-xs text-muted-foreground mt-1">
                      {new Date(message.createdAt).toLocaleDateString("pt-BR")}
                    </p>
                  </div>
                  {!message.read && (
                    <div className="w-2 h-2 rounded-full bg-[oklch(0.65_0.15_200)] flex-shrink-0"></div>
                  )}
                </div>
              </Card>
            ))
          ) : (
            <p className="text-muted-foreground text-center py-8">
              Nenhuma mensagem
            </p>
          )}
        </div>
      </div>

      {/* Message Detail */}
      <div className="md:col-span-2">
        {selectedMessage ? (
          <Card className="card-elegant-conexus h-full">
            <div className="flex items-start justify-between mb-6">
              <div>
                <h3 className="text-2xl font-bold">{selectedMessage.name}</h3>
                <p className="text-muted-foreground">
                  {new Date(selectedMessage.createdAt).toLocaleDateString(
                    "pt-BR",
                    {
                      year: "numeric",
                      month: "long",
                      day: "numeric",
                      hour: "2-digit",
                      minute: "2-digit",
                    }
                  )}
                </p>
              </div>
              {!selectedMessage.read && (
                <span className="px-3 py-1 bg-yellow-100 text-yellow-800 text-xs font-medium rounded-full">
                  Não lido
                </span>
              )}
            </div>

            <div className="space-y-4 mb-6 pb-6 border-b border-border">
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-[oklch(0.65_0.15_200)]" />
                <a
                  href={`mailto:${selectedMessage.email}`}
                  className="text-[oklch(0.65_0.15_200)] hover:underline"
                >
                  {selectedMessage.email}
                </a>
              </div>
              {selectedMessage.phone && (
                <div className="flex items-center gap-2">
                  <Phone className="w-4 h-4 text-[oklch(0.65_0.15_200)]" />
                  <a
                    href={`tel:${selectedMessage.phone}`}
                    className="text-[oklch(0.65_0.15_200)] hover:underline"
                  >
                    {selectedMessage.phone}
                  </a>
                </div>
              )}
            </div>

            <div className="mb-6">
              <h4 className="font-bold mb-2">Assunto</h4>
              <p className="text-foreground">{selectedMessage.subject}</p>
            </div>

            <div className="mb-6">
              <h4 className="font-bold mb-2">Mensagem</h4>
              <p className="text-foreground whitespace-pre-wrap">
                {selectedMessage.message}
              </p>
            </div>

            <div className="flex gap-2">
              {!selectedMessage.read && (
                <Button
                  variant="outline"
                  onClick={() => handleMarkAsRead(selectedMessage.id)}
                >
                  Marcar como Lido
                </Button>
              )}
              <Button
                variant="destructive"
                onClick={() => handleDelete(selectedMessage.id)}
              >
                <Trash2 className="w-4 h-4 mr-2" />
                Deletar
              </Button>
            </div>
          </Card>
        ) : (
          <Card className="card-elegant-conexus h-full flex items-center justify-center">
            <p className="text-muted-foreground text-center">
              Selecione uma mensagem para visualizar os detalhes
            </p>
          </Card>
        )}
      </div>
    </div>
  );
}
