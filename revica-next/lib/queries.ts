import "server-only";
import { connectDB } from "./db";
import ProjectModel from "./models/Project";
import ServiceModel from "./models/Service";
import BlogPostModel from "./models/BlogPost";
import type { Project, Service, BlogPost } from "./types";

function serialize<T>(doc: unknown): T {
  return JSON.parse(JSON.stringify(doc)) as T;
}

// Marketing pages should render even if the database is unreachable.
// Fetch helpers fail soft: log the error and return an empty result so a
// transient DB outage degrades a section to empty rather than 500-ing the page.
async function safe<T>(label: string, fn: () => Promise<T>, fallback: T): Promise<T> {
  try {
    return await fn();
  } catch (err) {
    console.error(`[queries] ${label} failed:`, err instanceof Error ? err.message : err);
    return fallback;
  }
}

export async function getProjects(params: { featured?: boolean } = {}): Promise<Project[]> {
  return safe("getProjects", async () => {
    await connectDB();
    const filter: Record<string, unknown> = { visible: { $ne: false } };
    if (params.featured !== undefined) filter.featured = params.featured;
    const docs = await ProjectModel.find(filter).sort({ order: 1, createdAt: -1 }).lean();
    return serialize<Project[]>(docs);
  }, []);
}

export async function getProject(slug: string): Promise<Project | null> {
  return safe("getProject", async () => {
    await connectDB();
    const doc = await ProjectModel.findOne({ slug }).lean();
    return doc ? serialize<Project>(doc) : null;
  }, null);
}

export async function getServices(): Promise<Service[]> {
  return safe("getServices", async () => {
    await connectDB();
    const docs = await ServiceModel.find({ visible: { $ne: false } }).sort({ order: 1, createdAt: 1 }).lean();
    return serialize<Service[]>(docs);
  }, []);
}

export async function getBlogPosts(params: { category?: string } = {}): Promise<BlogPost[]> {
  return safe("getBlogPosts", async () => {
    await connectDB();
    const filter: Record<string, unknown> = { published: true };
    if (params.category && params.category !== "All") {
      filter.category = params.category;
    }
    const docs = await BlogPostModel.find(filter).sort({ date: -1 }).lean();
    return serialize<BlogPost[]>(docs);
  }, []);
}
