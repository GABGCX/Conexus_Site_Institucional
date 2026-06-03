import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { trpc } from "@/lib/trpc";
import { useState } from "react";
import { toast } from "sonner";
import { Trash2, Plus } from "lucide-react";

export default function AdminBlog() {
  const { data: posts, refetch } = trpc.blogPosts.getAllAdmin.useQuery();
  const { data: categories } = trpc.blogCategories.getAll.useQuery();
  const createPost = trpc.blogPosts.create.useMutation();
  const updatePost = trpc.blogPosts.update.useMutation();
  const deletePost = trpc.blogPosts.delete.useMutation();

  const [isCreating, setIsCreating] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [formData, setFormData] = useState({
    title: "",
    slug: "",
    excerpt: "",
    content: "",
    image: "",
    categoryId: 0,
    author: "",
    published: 0,
    publishedAt: new Date().toISOString().split("T")[0],
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      if (editingId) {
        await updatePost.mutateAsync({
          id: editingId,
          ...formData,
          categoryId: parseInt(formData.categoryId.toString()),
          publishedAt: new Date(formData.publishedAt),
        });
        toast.success("Postagem atualizada com sucesso!");
      } else {
        await createPost.mutateAsync({
          ...formData,
          categoryId: parseInt(formData.categoryId.toString()),
          publishedAt: new Date(formData.publishedAt),
        });
        toast.success("Postagem criada com sucesso!");
      }

      setFormData({
        title: "",
        slug: "",
        excerpt: "",
        content: "",
        image: "",
        categoryId: 0,
        author: "",
        published: 0,
        publishedAt: new Date().toISOString().split("T")[0],
      });
      setEditingId(null);
      setIsCreating(false);
      refetch();
    } catch (error) {
      toast.error("Erro ao salvar postagem");
      console.error(error);
    }
  };

  const handleEdit = (post: any) => {
    setFormData({
      title: post.title,
      slug: post.slug,
      excerpt: post.excerpt || "",
      content: post.content,
      image: post.image || "",
      categoryId: post.categoryId,
      author: post.author || "",
      published: post.published || 0,
      publishedAt: post.publishedAt
        ? new Date(post.publishedAt).toISOString().split("T")[0]
        : new Date().toISOString().split("T")[0],
    });
    setEditingId(post.id);
    setIsCreating(true);
  };

  const handleDelete = async (id: number) => {
    if (confirm("Tem certeza que deseja deletar esta postagem?")) {
      try {
        await deletePost.mutateAsync({ id });
        toast.success("Postagem deletada com sucesso!");
        refetch();
      } catch (error) {
        toast.error("Erro ao deletar postagem");
      }
    }
  };

  return (
    <div className="space-y-6">
      {!isCreating ? (
        <Button onClick={() => setIsCreating(true)} className="btn-primary-conexus">
          <Plus className="w-4 h-4 mr-2" />
          Novo Artigo
        </Button>
      ) : (
        <Card className="card-elegant-conexus">
          <h3 className="text-xl font-bold mb-4">
            {editingId ? "Editar Artigo" : "Novo Artigo"}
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
                  placeholder="Título do artigo"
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
                  placeholder="artigo-slug"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Resumo</label>
              <Textarea
                value={formData.excerpt}
                onChange={(e) =>
                  setFormData({ ...formData, excerpt: e.target.value })
                }
                placeholder="Resumo breve do artigo"
                rows={2}
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">
                Conteúdo *
              </label>
              <Textarea
                value={formData.content}
                onChange={(e) =>
                  setFormData({ ...formData, content: e.target.value })
                }
                placeholder="Conteúdo completo do artigo"
                rows={8}
                required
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

            <div className="grid grid-cols-3 gap-4">
              <div>
                <label className="block text-sm font-medium mb-2">Autor</label>
                <Input
                  value={formData.author}
                  onChange={(e) =>
                    setFormData({ ...formData, author: e.target.value })
                  }
                  placeholder="Nome do autor"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">
                  Data de Publicação
                </label>
                <Input
                  type="date"
                  value={formData.publishedAt}
                  onChange={(e) =>
                    setFormData({ ...formData, publishedAt: e.target.value })
                  }
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Publicado</label>
                <select
                  value={formData.published}
                  onChange={(e) =>
                    setFormData({ ...formData, published: parseInt(e.target.value) })
                  }
                  className="w-full px-3 py-2 border border-border rounded-lg"
                >
                  <option value={0}>Não</option>
                  <option value={1}>Sim</option>
                </select>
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
                    excerpt: "",
                    content: "",
                    image: "",
                    categoryId: 0,
                    author: "",
                    published: 0,
                    publishedAt: new Date().toISOString().split("T")[0],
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
        {posts?.map((post) => (
          <Card key={post.id} className="card-elegant-conexus">
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <h4 className="font-bold text-lg">{post.title}</h4>
                <p className="text-muted-foreground mt-2">{post.excerpt || post.content.substring(0, 100)}...</p>
                <div className="flex gap-2 mt-2">
                  {post.published ? (
                    <span className="text-xs bg-green-100 text-green-800 px-2 py-1 rounded">
                      Publicado
                    </span>
                  ) : (
                    <span className="text-xs bg-yellow-100 text-yellow-800 px-2 py-1 rounded">
                      Rascunho
                    </span>
                  )}
                </div>
              </div>
              <div className="flex gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => handleEdit(post)}
                >
                  Editar
                </Button>
                <Button
                  variant="destructive"
                  size="sm"
                  onClick={() => handleDelete(post.id)}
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
