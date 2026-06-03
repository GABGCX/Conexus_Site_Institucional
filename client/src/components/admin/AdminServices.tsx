import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { trpc } from "@/lib/trpc";
import { useState } from "react";
import { toast } from "sonner";
import { Trash2, Plus } from "lucide-react";

export default function AdminServices() {
  const { data: services, refetch } = trpc.services.getAll.useQuery();
  const createService = trpc.services.create.useMutation();
  const updateService = trpc.services.update.useMutation();
  const deleteService = trpc.services.delete.useMutation();

  const [isCreating, setIsCreating] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    icon: "",
    order: 0,
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      if (editingId) {
        await updateService.mutateAsync({
          id: editingId,
          ...formData,
        });
        toast.success("Serviço atualizado com sucesso!");
      } else {
        await createService.mutateAsync(formData);
        toast.success("Serviço criado com sucesso!");
      }

      setFormData({ name: "", description: "", icon: "", order: 0 });
      setEditingId(null);
      setIsCreating(false);
      refetch();
    } catch (error) {
      toast.error("Erro ao salvar serviço");
      console.error(error);
    }
  };

  const handleEdit = (service: any) => {
    setFormData({
      name: service.name,
      description: service.description,
      icon: service.icon || "",
      order: service.order || 0,
    });
    setEditingId(service.id);
    setIsCreating(true);
  };

  const handleDelete = async (id: number) => {
    if (confirm("Tem certeza que deseja deletar este serviço?")) {
      try {
        await deleteService.mutateAsync({ id });
        toast.success("Serviço deletado com sucesso!");
        refetch();
      } catch (error) {
        toast.error("Erro ao deletar serviço");
      }
    }
  };

  return (
    <div className="space-y-6">
      {!isCreating ? (
        <Button onClick={() => setIsCreating(true)} className="btn-primary-conexus">
          <Plus className="w-4 h-4 mr-2" />
          Novo Serviço
        </Button>
      ) : (
        <Card className="card-elegant-conexus">
          <h3 className="text-xl font-bold mb-4">
            {editingId ? "Editar Serviço" : "Novo Serviço"}
          </h3>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-2">Nome *</label>
              <Input
                value={formData.name}
                onChange={(e) =>
                  setFormData({ ...formData, name: e.target.value })
                }
                placeholder="Nome do serviço"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">
                Descrição *
              </label>
              <Textarea
                value={formData.description}
                onChange={(e) =>
                  setFormData({ ...formData, description: e.target.value })
                }
                placeholder="Descrição do serviço"
                rows={4}
                required
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-2">Ícone</label>
                <Input
                  value={formData.icon}
                  onChange={(e) =>
                    setFormData({ ...formData, icon: e.target.value })
                  }
                  placeholder="Nome do ícone"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Ordem</label>
                <Input
                  type="number"
                  value={formData.order}
                  onChange={(e) =>
                    setFormData({ ...formData, order: parseInt(e.target.value) })
                  }
                />
              </div>
            </div>

            <div className="flex gap-2">
              <Button type="submit" className="btn-primary-conexus">
                {editingId ? "Atualizar" : "Criar"}
              </Button>
              <Button
                type="button"
                variant="outline"
                onClick={() => {
                  setIsCreating(false);
                  setEditingId(null);
                  setFormData({ name: "", description: "", icon: "", order: 0 });
                }}
              >
                Cancelar
              </Button>
            </div>
          </form>
        </Card>
      )}

      <div className="grid gap-4">
        {services?.map((service) => (
          <Card key={service.id} className="card-elegant-conexus">
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <h4 className="font-bold text-lg">{service.name}</h4>
                <p className="text-muted-foreground mt-2">{service.description}</p>
              </div>
              <div className="flex gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => handleEdit(service)}
                >
                  Editar
                </Button>
                <Button
                  variant="destructive"
                  size="sm"
                  onClick={() => handleDelete(service.id)}
                >
                  <Trash2 className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
