import axios from "axios";
import type { Project, Service, BlogPost, ContactPayload, Submission, AdminUser } from "./types";

// Same-origin: no absolute base URL needed; falls back to NEXT_PUBLIC_API_URL for external clients
const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL ?? "";

const client = axios.create({
  baseURL: API_BASE_URL,
  headers: { "Content-Type": "application/json" },
  withCredentials: true,
});

// ---------------------------------------------------------------------------
// Admin helpers — withCredentials sends the httpOnly cookie
// ---------------------------------------------------------------------------

async function adminRequest<T>(
  method: "get" | "post" | "put" | "patch" | "delete",
  path: string,
  data?: unknown
): Promise<T> {
  try {
    const res = await client.request<T>({ method, url: path, data });
    return res.data;
  } catch (err) {
    if (axios.isAxiosError(err)) {
      throw new Error(err.response?.data?.message || `${method.toUpperCase()} ${path} failed: ${err.response?.status}`);
    }
    throw err;
  }
}

// Public — contact form (browser-side, hits the route handler)
export async function createSubmission(
  payload: ContactPayload
): Promise<{ message: string; id: string }> {
  try {
    const res = await client.post<{ message: string; id: string }>(
      "/api/submissions",
      payload
    );
    return res.data;
  } catch (err) {
    if (axios.isAxiosError(err)) {
      throw new Error(err.response?.data?.message || `Submission failed: ${err.response?.status}`);
    }
    throw err;
  }
}

// Auth
export function login(email: string, password: string) {
  return adminRequest<{ token: string; user: AdminUser }>("post", "/api/auth/login", { email, password });
}
export function logout() {
  return adminRequest<{ message: string }>("post", "/api/auth/logout");
}
export function getMe() {
  return adminRequest<{ user: AdminUser }>("get", "/api/auth/me");
}

// Projects
export function getAdminProjects() {
  return adminRequest<Project[]>("get", "/api/projects");
}
export function createProject(data: Partial<Project>) {
  return adminRequest<Project>("post", "/api/projects", data);
}
export function updateProject(id: string, data: Partial<Project>) {
  return adminRequest<Project>("put", `/api/projects/${id}`, data);
}
export function deleteProject(id: string) {
  return adminRequest<void>("delete", `/api/projects/${id}`);
}

// Services
export function getAdminServices() {
  return adminRequest<Service[]>("get", "/api/services");
}
export function createService(data: Partial<Service>) {
  return adminRequest<Service>("post", "/api/services", data);
}
export function updateService(id: string, data: Partial<Service>) {
  return adminRequest<Service>("put", `/api/services/${id}`, data);
}
export function deleteService(id: string) {
  return adminRequest<void>("delete", `/api/services/${id}`);
}

// Blog
export function getAdminBlogPosts() {
  return adminRequest<BlogPost[]>("get", "/api/blog");
}
export function createBlogPost(data: Partial<BlogPost>) {
  return adminRequest<BlogPost>("post", "/api/blog", data);
}
export function updateBlogPost(id: string, data: Partial<BlogPost>) {
  return adminRequest<BlogPost>("put", `/api/blog/${id}`, data);
}
export function deleteBlogPost(id: string) {
  return adminRequest<void>("delete", `/api/blog/${id}`);
}

// Upload
export async function uploadImage(file: File): Promise<string> {
  const form = new FormData();
  form.append("image", file);
  try {
    const res = await client.post<{ url: string }>("/api/upload", form, {
      headers: { "Content-Type": "multipart/form-data" },
    });
    return res.data.url;
  } catch (err) {
    if (axios.isAxiosError(err)) {
      throw new Error(err.response?.data?.message || "Image upload failed");
    }
    throw err;
  }
}

// Submissions
export function getSubmissions(status?: Submission["status"]) {
  return adminRequest<Submission[]>("get", status ? `/api/submissions?status=${status}` : "/api/submissions");
}
export function getSubmission(id: string) {
  return adminRequest<Submission>("get", `/api/submissions/${id}`);
}
export function updateSubmissionStatus(id: string, status: Submission["status"]) {
  return adminRequest<Submission>("patch", `/api/submissions/${id}`, { status });
}
export function deleteSubmission(id: string) {
  return adminRequest<void>("delete", `/api/submissions/${id}`);
}
