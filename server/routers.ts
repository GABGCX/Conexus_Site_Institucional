import { COOKIE_NAME } from "@shared/const";
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { publicProcedure, protectedProcedure, router } from "./_core/trpc";
import { z } from "zod";
import * as db from "./db";
import { TRPCError } from "@trpc/server";

// Helper to check if user is admin
const adminProcedure = protectedProcedure.use(({ ctx, next }) => {
  if (ctx.user.role !== 'admin') {
    throw new TRPCError({ code: 'FORBIDDEN', message: 'Admin access required' });
  }
  return next({ ctx });
});

export const appRouter = router({
  system: systemRouter,
  auth: router({
    me: publicProcedure.query(opts => opts.ctx.user),
    logout: publicProcedure.mutation(({ ctx }) => {
      const cookieOptions = getSessionCookieOptions(ctx.req);
      ctx.res.clearCookie(COOKIE_NAME, { ...cookieOptions, maxAge: -1 });
      return {
        success: true,
      } as const;
    }),
  }),

  // ============ Services ============
  services: router({
    getAll: publicProcedure.query(async () => {
      return db.getAllServices();
    }),

    create: adminProcedure
      .input(z.object({
        name: z.string().min(1),
        description: z.string().min(1),
        icon: z.string().optional(),
        order: z.number().optional(),
      }))
      .mutation(async ({ input }) => {
        return db.createService({
          name: input.name,
          description: input.description,
          icon: input.icon || null,
          order: input.order || 0,
        });
      }),

    update: adminProcedure
      .input(z.object({
        id: z.number(),
        name: z.string().optional(),
        description: z.string().optional(),
        icon: z.string().optional(),
        order: z.number().optional(),
      }))
      .mutation(async ({ input }) => {
        const { id, ...data } = input;
        return db.updateService(id, data);
      }),

    delete: adminProcedure
      .input(z.object({ id: z.number() }))
      .mutation(async ({ input }) => {
        await db.deleteService(input.id);
        return { success: true };
      }),
  }),

  // ============ Project Categories ============
  projectCategories: router({
    getAll: publicProcedure.query(async () => {
      return db.getAllProjectCategories();
    }),

    create: adminProcedure
      .input(z.object({
        name: z.string().min(1),
        slug: z.string().min(1),
      }))
      .mutation(async ({ input }) => {
        return db.createProjectCategory(input);
      }),
  }),

  // ============ Projects ============
  projects: router({
    getAll: publicProcedure.query(async () => {
      return db.getAllProjects();
    }),

    getByCategory: publicProcedure
      .input(z.object({ categoryId: z.number() }))
      .query(async ({ input }) => {
        return db.getProjectsByCategory(input.categoryId);
      }),

    getBySlug: publicProcedure
      .input(z.object({ slug: z.string() }))
      .query(async ({ input }) => {
        return db.getProjectBySlug(input.slug);
      }),

    getFeatured: publicProcedure
      .input(z.object({ limit: z.number().optional() }))
      .query(async ({ input }) => {
        return db.getFeaturedProjects(input.limit);
      }),

    create: adminProcedure
      .input(z.object({
        title: z.string().min(1),
        slug: z.string().min(1),
        description: z.string().min(1),
        fullDescription: z.string().optional(),
        image: z.string().optional(),
        categoryId: z.number(),
        technologies: z.string().optional(),
        link: z.string().optional(),
        featured: z.number().optional(),
        order: z.number().optional(),
      }))
      .mutation(async ({ input }) => {
        return db.createProject({
          title: input.title,
          slug: input.slug,
          description: input.description,
          fullDescription: input.fullDescription || null,
          image: input.image || null,
          categoryId: input.categoryId,
          technologies: input.technologies || null,
          link: input.link || null,
          featured: input.featured || 0,
          order: input.order || 0,
        });
      }),

    update: adminProcedure
      .input(z.object({
        id: z.number(),
        title: z.string().optional(),
        slug: z.string().optional(),
        description: z.string().optional(),
        fullDescription: z.string().optional(),
        image: z.string().optional(),
        categoryId: z.number().optional(),
        technologies: z.string().optional(),
        link: z.string().optional(),
        featured: z.number().optional(),
        order: z.number().optional(),
      }))
      .mutation(async ({ input }) => {
        const { id, ...data } = input;
        const cleanData: any = {};
        Object.entries(data).forEach(([key, value]) => {
          if (value !== undefined) {
            if (key === 'fullDescription' || key === 'image' || key === 'technologies' || key === 'link') {
              cleanData[key] = value || null;
            } else {
              cleanData[key] = value;
            }
          }
        });
        return db.updateProject(id, cleanData);
      }),

    delete: adminProcedure
      .input(z.object({ id: z.number() }))
      .mutation(async ({ input }) => {
        await db.deleteProject(input.id);
        return { success: true };
      }),
  }),

  // ============ Blog Categories ============
  blogCategories: router({
    getAll: publicProcedure.query(async () => {
      return db.getAllBlogCategories();
    }),

    create: adminProcedure
      .input(z.object({
        name: z.string().min(1),
        slug: z.string().min(1),
      }))
      .mutation(async ({ input }) => {
        return db.createBlogCategory(input);
      }),
  }),

  // ============ Blog Posts ============
  blogPosts: router({
    getAll: publicProcedure.query(async () => {
      return db.getAllBlogPosts();
    }),

    getByCategory: publicProcedure
      .input(z.object({ categoryId: z.number() }))
      .query(async ({ input }) => {
        return db.getBlogPostsByCategory(input.categoryId);
      }),

    getBySlug: publicProcedure
      .input(z.object({ slug: z.string() }))
      .query(async ({ input }) => {
        return db.getBlogPostBySlug(input.slug);
      }),

    search: publicProcedure
      .input(z.object({ query: z.string() }))
      .query(async ({ input }) => {
        return db.searchBlogPosts(input.query);
      }),

    getAllAdmin: adminProcedure.query(async () => {
      return db.getAllBlogPostsAdmin();
    }),

    create: adminProcedure
      .input(z.object({
        title: z.string().min(1),
        slug: z.string().min(1),
        excerpt: z.string().optional(),
        content: z.string().min(1),
        image: z.string().optional(),
        categoryId: z.number(),
        author: z.string().optional(),
        published: z.number().optional(),
        publishedAt: z.date().optional(),
      }))
      .mutation(async ({ input }) => {
        return db.createBlogPost({
          title: input.title,
          slug: input.slug,
          excerpt: input.excerpt || null,
          content: input.content,
          image: input.image || null,
          categoryId: input.categoryId,
          author: input.author || null,
          published: input.published || 0,
          publishedAt: input.publishedAt || null,
        });
      }),

    update: adminProcedure
      .input(z.object({
        id: z.number(),
        title: z.string().optional(),
        slug: z.string().optional(),
        excerpt: z.string().optional(),
        content: z.string().optional(),
        image: z.string().optional(),
        categoryId: z.number().optional(),
        author: z.string().optional(),
        published: z.number().optional(),
        publishedAt: z.date().optional(),
      }))
      .mutation(async ({ input }) => {
        const { id, ...data } = input;
        const cleanData: any = {};
        Object.entries(data).forEach(([key, value]) => {
          if (value !== undefined) {
            if (key === 'excerpt' || key === 'image' || key === 'author') {
              cleanData[key] = value || null;
            } else {
              cleanData[key] = value;
            }
          }
        });
        return db.updateBlogPost(id, cleanData);
      }),

    delete: adminProcedure
      .input(z.object({ id: z.number() }))
      .mutation(async ({ input }) => {
        await db.deleteBlogPost(input.id);
        return { success: true };
      }),
  }),

  // ============ Contact Messages ============
  contactMessages: router({
    getAll: adminProcedure.query(async () => {
      return db.getAllContactMessages();
    }),

    create: publicProcedure
      .input(z.object({
        name: z.string().min(1),
        email: z.string().email(),
        phone: z.string().optional(),
        subject: z.string().min(1),
        message: z.string().min(1),
      }))
      .mutation(async ({ input }) => {
        return db.createContactMessage({
          name: input.name,
          email: input.email,
          phone: input.phone || null,
          subject: input.subject,
          message: input.message,
        });
      }),

    markAsRead: adminProcedure
      .input(z.object({ id: z.number() }))
      .mutation(async ({ input }) => {
        await db.markContactMessageAsRead(input.id);
        return { success: true };
      }),

    delete: adminProcedure
      .input(z.object({ id: z.number() }))
      .mutation(async ({ input }) => {
        await db.deleteContactMessage(input.id);
        return { success: true };
      }),
  }),
});

export type AppRouter = typeof appRouter;
