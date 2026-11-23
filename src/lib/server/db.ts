import fs from "node:fs";
import path from "node:path";
import type { Inquiry, BlogPost, ProjectItem } from "../data-store";
import { INITIAL_BLOGS, INITIAL_PROJECTS, INITIAL_INQUIRIES } from "../data-store";

export interface DatabaseSchema {
  inquiries: Inquiry[];
  blogs: BlogPost[];
  projects: ProjectItem[];
  settings: {
    lastUpdated: string;
    adminSessionTokens: string[];
  };
}

const DATA_DIR = process.env.DATABASE_DIR || path.resolve(process.cwd(), "data");
const DB_FILE = path.join(DATA_DIR, "formsandguise.json");

let memoryCache: DatabaseSchema | null = null;
let writeQueue: Promise<void> = Promise.resolve();

function ensureDataDirectory(): void {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
}

function loadDatabase(): DatabaseSchema {
  if (memoryCache) {
    return memoryCache;
  }

  ensureDataDirectory();

  if (fs.existsSync(DB_FILE)) {
    try {
      const raw = fs.readFileSync(DB_FILE, "utf-8");
      memoryCache = JSON.parse(raw) as DatabaseSchema;
      return memoryCache;
    } catch (err) {
      console.error("[Database] Error reading db file, re-initializing:", err);
    }
  }

  // Initial seed data from data-store
  const initialData: DatabaseSchema = {
    inquiries: INITIAL_INQUIRIES,
    blogs: INITIAL_BLOGS,
    projects: INITIAL_PROJECTS,
    settings: {
      lastUpdated: new Date().toISOString(),
      adminSessionTokens: [],
    },
  };

  memoryCache = initialData;
  persistSync(initialData);
  return initialData;
}

function persistSync(data: DatabaseSchema): void {
  try {
    ensureDataDirectory();
    const tempFile = `${DB_FILE}.tmp.${Date.now()}`;
    fs.writeFileSync(tempFile, JSON.stringify(data, null, 2), "utf-8");
    fs.renameSync(tempFile, DB_FILE);
  } catch (err) {
    console.error("[Database] Error writing to disk:", err);
  }
}

function saveDatabase(): Promise<void> {
  if (!memoryCache) return Promise.resolve();
  memoryCache.settings.lastUpdated = new Date().toISOString();

  // Queue write to avoid concurrent race conditions
  writeQueue = writeQueue.then(async () => {
    try {
      ensureDataDirectory();
      const tempFile = `${DB_FILE}.tmp.${Date.now()}`;
      await fs.promises.writeFile(tempFile, JSON.stringify(memoryCache, null, 2), "utf-8");
      await fs.promises.rename(tempFile, DB_FILE);
    } catch (err) {
      console.error("[Database] Error saving database:", err);
    }
  });

  return writeQueue;
}

export const db = {
  inquiries: {
    list: (): Inquiry[] => {
      const state = loadDatabase();
      return [...state.inquiries];
    },

    getById: (id: string): Inquiry | undefined => {
      const state = loadDatabase();
      return state.inquiries.find((i) => i.id === id);
    },

    create: async (item: Omit<Inquiry, "id" | "date" | "status">): Promise<Inquiry> => {
      const state = loadDatabase();
      const newInquiry: Inquiry = {
        ...item,
        id: `inq-${Date.now()}-${Math.random().toString(36).substring(2, 6)}`,
        date: new Date().toISOString().split("T")[0],
        status: "new",
      };

      state.inquiries.unshift(newInquiry);
      await saveDatabase();
      return newInquiry;
    },

    updateStatus: async (id: string, status: Inquiry["status"]): Promise<boolean> => {
      const state = loadDatabase();
      const target = state.inquiries.find((i) => i.id === id);
      if (!target) return false;
      target.status = status;
      await saveDatabase();
      return true;
    },

    delete: async (id: string): Promise<boolean> => {
      const state = loadDatabase();
      const initialLen = state.inquiries.length;
      state.inquiries = state.inquiries.filter((i) => i.id !== id);
      if (state.inquiries.length !== initialLen) {
        await saveDatabase();
        return true;
      }
      return false;
    },
  },

  blogs: {
    list: (): BlogPost[] => {
      const state = loadDatabase();
      return [...state.blogs];
    },

    getBySlug: (slug: string): BlogPost | undefined => {
      const state = loadDatabase();
      return state.blogs.find((b) => b.slug === slug);
    },

    save: async (blog: BlogPost): Promise<BlogPost> => {
      const state = loadDatabase();
      const idx = state.blogs.findIndex((b) => b.id === blog.id || b.slug === blog.slug);
      if (idx >= 0) {
        state.blogs[idx] = blog;
      } else {
        state.blogs.unshift(blog);
      }
      await saveDatabase();
      return blog;
    },

    delete: async (id: string): Promise<boolean> => {
      const state = loadDatabase();
      const initialLen = state.blogs.length;
      state.blogs = state.blogs.filter((b) => b.id !== id && b.slug !== id);
      if (state.blogs.length !== initialLen) {
        await saveDatabase();
        return true;
      }
      return false;
    },
  },

  projects: {
    list: (): ProjectItem[] => {
      const state = loadDatabase();
      return [...state.projects];
    },

    save: async (project: ProjectItem): Promise<ProjectItem> => {
      const state = loadDatabase();
      const idx = state.projects.findIndex((p) => p.id === project.id);
      if (idx >= 0) {
        state.projects[idx] = project;
      } else {
        state.projects.unshift(project);
      }
      await saveDatabase();
      return project;
    },

    delete: async (id: string): Promise<boolean> => {
      const state = loadDatabase();
      const initialLen = state.projects.length;
      state.projects = state.projects.filter((p) => p.id !== id);
      if (state.projects.length !== initialLen) {
        await saveDatabase();
        return true;
      }
      return false;
    },
  },

  auth: {
    verifyPassword: (password: string): boolean => {
      const expectedPassword = process.env.ADMIN_PASSWORD || "formsandguise2026";
      return password === expectedPassword;
    },

    createSession: async (): Promise<string> => {
      const state = loadDatabase();
      const token = `fg_tok_${Date.now()}_${Math.random().toString(36).substring(2, 12)}`;
      state.settings.adminSessionTokens.push(token);
      // Keep only last 50 tokens
      if (state.settings.adminSessionTokens.length > 50) {
        state.settings.adminSessionTokens = state.settings.adminSessionTokens.slice(-50);
      }
      await saveDatabase();
      return token;
    },

    verifySession: (token?: string | null): boolean => {
      if (!token) return false;
      const state = loadDatabase();
      return state.settings.adminSessionTokens.includes(token);
    },
  },
};
