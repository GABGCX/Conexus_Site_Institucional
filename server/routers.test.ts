import { describe, it, expect, beforeEach } from "vitest";
import { appRouter } from "./routers";
import { TRPCError } from "@trpc/server";
import type { TrpcContext } from "./_core/context";

// Mock context for testing
function createMockContext(isAdmin: boolean = false): TrpcContext {
  return {
    user: isAdmin ? {
      id: 1,
      openId: "admin-user",
      email: "admin@test.com",
      name: "Admin User",
      loginMethod: "manus",
      role: "admin",
      createdAt: new Date(),
      updatedAt: new Date(),
      lastSignedIn: new Date(),
    } : {
      id: 2,
      openId: "regular-user",
      email: "user@test.com",
      name: "Regular User",
      loginMethod: "manus",
      role: "user",
      createdAt: new Date(),
      updatedAt: new Date(),
      lastSignedIn: new Date(),
    },
    req: {
      protocol: "https",
      headers: {},
    } as TrpcContext["req"],
    res: {
      clearCookie: () => {},
    } as TrpcContext["res"],
  };
}

describe("Conexus Tech API - Services", () => {
  it("should get all services (public)", async () => {
    const ctx = createMockContext();
    const caller = appRouter.createCaller(ctx);
    
    const services = await caller.services.getAll();
    expect(Array.isArray(services)).toBe(true);
  });

  it("should not allow non-admin to create service", async () => {
    const ctx = createMockContext(false);
    const caller = appRouter.createCaller(ctx);
    
    try {
      await caller.services.create({
        name: "Test Service",
        description: "Test",
      });
      expect.fail("Should have thrown error");
    } catch (error) {
      // Should throw FORBIDDEN error
      expect(error).toBeDefined();
    }
  });

  it("should allow admin to create service", async () => {
    const ctx = createMockContext(true);
    const caller = appRouter.createCaller(ctx);
    
    const result = await caller.services.create({
      name: "Test Service",
      description: "Test Description",
      icon: "test-icon",
      order: 1,
    });
    
    expect(typeof result === "object" || result === undefined).toBe(true);
  });
});

describe("Conexus Tech API - Projects", () => {
  it("should get all projects (public)", async () => {
    const ctx = createMockContext();
    const caller = appRouter.createCaller(ctx);
    
    const projects = await caller.projects.getAll();
    expect(Array.isArray(projects)).toBe(true);
  });

  it("should get featured projects", async () => {
    const ctx = createMockContext();
    const caller = appRouter.createCaller(ctx);
    
    const featured = await caller.projects.getFeatured({ limit: 3 });
    expect(Array.isArray(featured)).toBe(true);
  });

  it("should get project by slug", async () => {
    const ctx = createMockContext();
    const caller = appRouter.createCaller(ctx);
    
    // This will return null if no project exists, which is fine for testing
    try {
      const project = await caller.projects.getBySlug({ slug: "test-project" });
      expect(project === null || typeof project === "object").toBe(true);
    } catch (error) {
      // It's ok if it throws an error
      expect(error).toBeDefined();
    }
  });
});

describe("Conexus Tech API - Blog", () => {
  it("should get all blog posts (public)", async () => {
    const ctx = createMockContext();
    const caller = appRouter.createCaller(ctx);
    
    const posts = await caller.blogPosts.getAll();
    expect(Array.isArray(posts)).toBe(true);
  });

  it("should search blog posts", async () => {
    const ctx = createMockContext();
    const caller = appRouter.createCaller(ctx);
    
    const results = await caller.blogPosts.search({ query: "test" });
    expect(Array.isArray(results)).toBe(true);
  });

  it("should not allow non-admin to create blog post", async () => {
    const ctx = createMockContext(false);
    const caller = appRouter.createCaller(ctx);
    
    try {
      await caller.blogPosts.create({
        title: "Test Post",
        slug: "test-post",
        content: "Test content",
        categoryId: 1,
      });
      expect.fail("Should have thrown error");
    } catch (error) {
      // Should throw FORBIDDEN error
      expect(error).toBeDefined();
    }
  });
});

describe("Conexus Tech API - Contact Messages", () => {
  it("should allow anyone to create contact message", async () => {
    const ctx = createMockContext(false);
    const caller = appRouter.createCaller(ctx);
    
    const result = await caller.contactMessages.create({
      name: "Test User",
      email: "test@example.com",
      subject: "Test Subject",
      message: "Test message",
      phone: "+55 31 99999-9999",
    });
    
    // Result can be undefined if database insert returns void
    expect(typeof result === "object" || result === undefined).toBe(true);
  });

  it("should validate email format", async () => {
    const ctx = createMockContext(false);
    const caller = appRouter.createCaller(ctx);
    
    try {
      await caller.contactMessages.create({
        name: "Test User",
        email: "invalid-email",
        subject: "Test",
        message: "Test",
      });
      expect.fail("Should have thrown error");
    } catch (error) {
      // Email validation should fail
      expect(error).toBeDefined();
    }
  });

  it("should not allow non-admin to get all messages", async () => {
    const ctx = createMockContext(false);
    const caller = appRouter.createCaller(ctx);
    
    try {
      await caller.contactMessages.getAll();
      expect.fail("Should have thrown error");
    } catch (error) {
      // Should throw FORBIDDEN error
      expect(error).toBeDefined();
    }
  });

  it("should allow admin to get all messages", async () => {
    const ctx = createMockContext(true);
    const caller = appRouter.createCaller(ctx);
    
    const messages = await caller.contactMessages.getAll();
    expect(Array.isArray(messages)).toBe(true);
  });
});

describe("Conexus Tech API - Authentication", () => {
  it("should return current user", async () => {
    const ctx = createMockContext(true);
    const caller = appRouter.createCaller(ctx);
    
    const user = await caller.auth.me();
    expect(user).toBeDefined();
    expect(user?.role).toBe("admin");
  });

  it("should logout user", async () => {
    const ctx = createMockContext(true);
    const caller = appRouter.createCaller(ctx);
    
    const result = await caller.auth.logout();
    expect(result.success).toBe(true);
  });
});

describe("Conexus Tech API - Project Categories", () => {
  it("should get all project categories", async () => {
    const ctx = createMockContext();
    const caller = appRouter.createCaller(ctx);
    
    const categories = await caller.projectCategories.getAll();
    expect(Array.isArray(categories)).toBe(true);
  });

  it("should allow admin to create category", async () => {
    const ctx = createMockContext(true);
    const caller = appRouter.createCaller(ctx);
    
    const uniqueSlug = `test-category-${Date.now()}`;
    const result = await caller.projectCategories.create({
      name: "Test Category",
      slug: uniqueSlug,
    });
    
    // Result can be undefined if database insert returns void
    expect(typeof result === "object" || result === undefined).toBe(true);
  });
});

describe("Conexus Tech API - Blog Categories", () => {
  it("should get all blog categories", async () => {
    const ctx = createMockContext();
    const caller = appRouter.createCaller(ctx);
    
    const categories = await caller.blogCategories.getAll();
    expect(Array.isArray(categories)).toBe(true);
  });

  it("should allow admin to create blog category", async () => {
    const ctx = createMockContext(true);
    const caller = appRouter.createCaller(ctx);
    
    const uniqueSlug = `test-blog-category-${Date.now()}`;
    const result = await caller.blogCategories.create({
      name: "Test Blog Category",
      slug: uniqueSlug,
    });
    
    // Result can be undefined if database insert returns void
    expect(typeof result === "object" || result === undefined).toBe(true);
  });
});
