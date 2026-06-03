import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { trpc } from "@/lib/trpc";
import { useParams, Link } from "wouter";
import { ArrowLeft, Search, Calendar, User } from "lucide-react";
import { useState } from "react";

export default function Blog() {
  const { slug } = useParams<{ slug?: string }>();
  const [searchQuery, setSearchQuery] = useState("");

  const { data: categories } = trpc.blogCategories.getAll.useQuery();
  const { data: allPosts } = trpc.blogPosts.getAll.useQuery();
  const { data: postDetail } = trpc.blogPosts.getBySlug.useQuery(
    { slug: slug || "" },
    { enabled: !!slug }
  );
  const { data: searchResults } = trpc.blogPosts.search.useQuery(
    { query: searchQuery },
    { enabled: !!searchQuery }
  );

  const displayPosts = searchQuery ? searchResults : allPosts;

  if (slug && postDetail) {
    return (
      <div className="min-h-screen bg-background">
        {/* Post Detail */}
        <section className="py-16 md:py-24 bg-background">
          <div className="container">
            <Link href="/blog">
              <a className="inline-flex items-center gap-2 text-[oklch(0.65_0.15_200)] hover:text-[oklch(0.6_0.15_200)] mb-8 font-semibold">
                <ArrowLeft className="w-4 h-4" />
                Voltar ao Blog
              </a>
            </Link>

            <div className="max-w-3xl">
              {postDetail.image && (
                <div className="w-full h-96 bg-muted rounded-lg mb-8 overflow-hidden">
                  <img
                    src={postDetail.image}
                    alt={postDetail.title}
                    className="w-full h-full object-cover"
                  />
                </div>
              )}

              <h1 className="text-5xl font-bold mb-4">{postDetail.title}</h1>

              <div className="flex flex-wrap items-center gap-4 text-muted-foreground mb-8 pb-8 border-b border-border">
                {postDetail.author && (
                  <div className="flex items-center gap-2">
                    <User className="w-4 h-4" />
                    <span>{postDetail.author}</span>
                  </div>
                )}
                {postDetail.publishedAt && (
                  <div className="flex items-center gap-2">
                    <Calendar className="w-4 h-4" />
                    <span>
                      {new Date(postDetail.publishedAt).toLocaleDateString("pt-BR")}
                    </span>
                  </div>
                )}
              </div>

              <div className="prose prose-sm max-w-none">
                <p className="text-muted-foreground whitespace-pre-wrap">
                  {postDetail.content}
                </p>
              </div>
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
          <h1 className="text-5xl md:text-6xl font-bold mb-6">Blog</h1>
          <p className="text-xl text-blue-100 max-w-2xl">
            Artigos, dicas e insights sobre tecnologia e transformação digital
          </p>
        </div>
      </section>

      {/* Search */}
      <section className="py-8 bg-muted/30 border-b border-border">
        <div className="container">
          <div className="relative max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              placeholder="Buscar artigos..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>
        </div>
      </section>

      {/* Posts Grid */}
      <section className="py-16 md:py-24 bg-background">
        <div className="container">
          {displayPosts && displayPosts.length > 0 ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {displayPosts.map((post, idx) => (
                <Link key={post.id} href={`/blog/${post.slug}`}>
                  <a className="block">
                    <Card className="card-elegant-conexus h-full hover:shadow-lg transition-all cursor-pointer" style={{ animationDelay: `${idx * 100}ms` }}>
                      {post.image && (
                        <div className="w-full h-48 bg-muted rounded-lg mb-4 overflow-hidden">
                          <img
                            src={post.image}
                            alt={post.title}
                            className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                          />
                        </div>
                      )}
                      <h3 className="font-bold text-lg mb-2">{post.title}</h3>
                      {post.excerpt && (
                        <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
                          {post.excerpt}
                        </p>
                      )}
                      <div className="flex items-center justify-between text-xs text-muted-foreground">
                        {post.author && <span>{post.author}</span>}
                        {post.publishedAt && (
                          <span>
                            {new Date(post.publishedAt).toLocaleDateString("pt-BR")}
                          </span>
                        )}
                      </div>
                    </Card>
                  </a>
                </Link>
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <p className="text-muted-foreground">
                {searchQuery
                  ? "Nenhum artigo encontrado com essa busca."
                  : "Nenhum artigo disponível no momento."}
              </p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
