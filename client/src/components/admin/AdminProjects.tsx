import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { trpc } from "@/lib/trpc";
import { useState } from "react";
import { toast } from "sonner";
import { Trash2, Plus } from "lucide-react";

export default function AdminProjects() {
  const { data: projects, refetch } = trpc.projects.getAll.useQuery();
  const { data: categories } = trpc.projectCategories.getAll.useQuery();
  const createProject = trpc.projects.create.useMutation();
  const updateProject = trpc.projects.update.useMutation();
  const deleteProject = trpc.projects.delete.useMutation();

  const [isCreating, setIsCreating] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [formData, setFormData] = useState({
    title: "",
    slug: "",
    description: "",
    fullDescription: "",
    image: "",
    categoryId: 0,
    technologies: "",
    link: "",
    featured: 0,
    order: 0,
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      if (editingId) {
        await updateProject.mutateAsync({
          id: editingId,
          ...formData,
          categoryId: parseInt(formData.categoryId.toString()),
        });
        toast.success("Projeto atualizado com sucesso!");
      } else {
        await createProject.mutateAsync({
          ...formData,
          categoryId: parseInt(formData.categoryId.toString()),
        });
        toast.success("Projeto criado com sucesso!");
      }

      setFormData({
        title: "",
        slug: "",
        description: "",
        fullDescription: "",
        image: "",
        categoryId: 0,
        technologies: "",
        link: "",
        featured: 0,
        order: 0,
      });
      setEditingId(null);
      setIsCreating(false);
      refetch();
    } catch (error) {
      toast.error("Erro ao salvar projeto");
      console.error(error);
    }
  };

  const handleEdit = (project: any) => {
    setFormData({
      title: project.title,
      slug: project.slug,
      description: project.description,
      fullDescription: project.fullDescription || "",
      image: project.image || "",
      categoryId: project.categoryId,
      technologies: project.technologies || "",
      link: project.link || "",
      featured: project.featured || 0,
      order: project.order || 0,
    });
    setEditingId(project.id);
    setIsCreating(true);
  };

  const handleDelete = async (id: number) => {
    if (confirm("Tem certeza que deseja deletar este projeto?")) {
      try {
        await deleteProject.mutateAsync({ id });
        toast.success("Projeto deletado com sucesso!");
        refetch();
      } catch (error) {
        toast.error("Erro ao deletar projeto");
      }
    }
  };

  return (
    <div className="space-y-6">
      {!isCreating ? (
        <Button onClick={() => setIsCreating(true)} className="btn-primary-conexus">
          <Plus className="w-4 h-4 mr-2" />
          Novo Projeto
        </Button>
      ) : (
        <Card className="card-elegant-conexus">
          <h3 className="text-xl font-bold mb-4">
            {editingId ? "Editar Projeto" : "Novo Projeto"}
          </h3>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-2">Título *</label>
                <Input
                  value={formData.title}
                  onChange={(e) =>
                    setFormData({ ...formData, title: e.target.value })
                  }
                  placeholder="Título do projeto"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Slug *</label>
                <Input
                  value={formData.slug}
                  onChange={(e) =>
                    setFormData({ ...formData, slug: e.target.value })
                  }
                  placeholder="projeto-slug"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">
                Descrição Curta *
              </label>
              <Textarea
                value={formData.description}
                onChange={(e) =>
                  setFormData({ ...formData, description: e.target.value })
                }
                placeholder="Descrição breve do projeto"
                rows={2}
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">
                Descrição Completa
              </label>
              <Textarea
                value={formData.fullDescription}
                onChange={(e) =>
                  setFormData({ ...formData, fullDescription: e.target.value })
                }
                placeholder="Descrição detalhada do projeto"
                rows={4}
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-2">
                  Categoria *
                </label>
                <select
                  value={formData.categoryId}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      categoryId: parseInt(e.target.value),
                    })
                  }
                  className="w-full px-3 py-2 border border-border rounded-lg"
                  required
                >
                  <option value={0}>Selecione uma categoria</option>
                  {categories?.map((cat) => (
                    <option key={cat.id} value={cat.id}>
                      {cat.name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Imagem URL</label>
                <Input
                  value={formData.image}
                  onChange={(e) =>
                    setFormData({ ...formData, image: e.target.value })
                  }
                  placeholder="https://exemplo.com/imagem.jpg"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-2">
                  Tecnologias
                </label>
                <Input
                  value={formData.technologies}
                  onChange={(e) =>
                    setFormData({ ...formData, technologies: e.target.value })
                  }
                  placeholder="React, Node.js, PostgreSQL"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Link</label>
                <Input
                  value={formData.link}
                  onChange={(e) =>
                    setFormData({ ...formData, link: e.target.value })
                  }
                  placeholder="https://projeto.com"
                />
              </div>
            </div>

            <div className="grid grid-cols-3 gap-4">
              <div>
                <label className="block text-sm font-medium mb-2">Destaque</label>
                <select
                  value={formData.featured}
                  onChange={(e) =>
                    setFormData({ ...formData, featured: parseInt(e.target.value) })
                  }
                  className="w-full px-3 py-2 border border-border rounded-lg"
                >
                  <option value={0}>Não</option>
                  <option value={1}>Sim</option>
                </select>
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
                  setFormData({
                    title: "",
                    slug: "",
                    description: "",
                    fullDescription: "",
                    image: "",
                    categoryId: 0,
                    technologies: "",
                    link: "",
                    featured: 0,
                    order: 0,
                  });
                }}
              >
                Cancelar
              </Button>
            </div>
          </form>
        </Card>
      )}

      <div className="grid gap-4">
        {projects?.map((project) => (
          <Card key={project.id} className="card-elegant-conexus">
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <h4 className="font-bold text-lg">{project.title}</h4>
                <p className="text-muted-foreground mt-2">{project.description}</p>
              </div>
              <div className="flex gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => handleEdit(project)}
                >
                  Editar
                </Button>
                <Button
                  variant="destructive"
                  size="sm"
                  onClick={() => handleDelete(project.id)}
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
