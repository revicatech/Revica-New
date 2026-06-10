import "dotenv/config";
import mongoose from "mongoose";
import { connectDB } from "../lib/db";
import UserModel from "../lib/models/User";
import ProjectModel from "../lib/models/Project";
import ServiceModel from "../lib/models/Service";
import BlogPostModel from "../lib/models/BlogPost";

const PROJECTS = [
  { number: "01", image: "/assets/images/work-img-01.webp", alt: "NexaFlow Platform – web platform mockup on a laptop", title: "NexaFlow Platform", category: "Web Platform", year: "2024", featured: true, order: 1 },
  { number: "02", image: "/assets/images/work-img-02.webp", alt: "PulseApp – mobile web app mockup", title: "PulseApp Mobile", category: "Web Development", year: "2024", featured: true, order: 2 },
  { number: "03", image: "/assets/images/work-img-03.webp", alt: "Orion AI Engine – dashboard mockup", title: "Orion AI Engine", category: "AI System", year: "2023", featured: true, order: 3 },
  { image: "/assets/images/work-img-04.webp", alt: "Vertex Dashboard brand identity", title: "Vertex Dashboard", category: "Visual Identity", featured: false, order: 4 },
  { image: "/assets/images/work-img-05.webp", alt: "Axiom Commerce app design", title: "Axiom Commerce", category: "App Design", featured: false, order: 5 },
  { image: "/assets/images/work-trigger-01.webp", alt: "Zenith Brand Studio UI/UX design", title: "Zenith Brand Studio", category: "UI/UX Design", featured: false, order: 6 },
  { image: "/assets/images/work-trigger-02.webp", alt: "Prism Digital brand identity project", title: "Prism Digital", category: "Brand Identity", featured: false, order: 7 },
];

const SERVICES = [
  {
    title: "Brand & Identity", number: "01", namePlain: "Brand &", nameItalic: "Identity",
    description: "Where business strategy meets creative expression. We craft logos, systems, and visual narratives that don't just represent you — they embody your purpose.",
    longDescription: "A brand is not a logo — it is the feeling a company leaves behind. We develop complete identity systems rooted in strategy: naming, mark-making, colour, typography, and the visual logic that holds everything together across every touchpoint.",
    tags: ["React / Next.js", "Node.js", "Full-Stack", "E-Commerce", "CMS", "API Integration"],
    capabilities: ["Logo & Mark Design", "Brand Strategy", "Visual Identity System", "Typography & Colour", "Brand Guidelines", "Messaging & Voice"],
    image: "/assets/images/service-img-01.webp", alt: "web development", order: 1,
  },
  {
    title: "UI/UX Design", number: "02", namePlain: "UI/UX", nameItalic: "Design",
    description: "We believe a brand's digital presence should feel like an immersive extension of its identity. Our process merges strategy with human-centered design.",
    longDescription: "Great interfaces are invisible — they guide users without friction, delight without distraction, and convert without pressure. Our design process starts with deep user research and ends with pixel-precise handoff, with rigorous prototyping in between.",
    tags: ["UI Design", "Design System", "Prototype", "Wireframe", "User Journey Map", "UX Design"],
    capabilities: ["UX Research", "User Journey Mapping", "Wireframing", "Interactive Prototypes", "Design Systems", "Usability Testing"],
    image: "/assets/images/service-img-02.webp", alt: "ux ui design on two phone", order: 2,
  },
  {
    title: "Web Development", number: "03", namePlain: "Web", nameItalic: "Development",
    description: "Our development transforms your brand visual identity and UX strategy into fast, functional, and flawlessly executed experiences that perform.",
    longDescription: "We build digital products that perform. Our engineering team works across the full stack — from architecting back-end APIs to crafting front-end experiences that load fast, animate smoothly, and scale confidently under production load.",
    tags: ["Website", "Development", "Coding", "Optimized", "Accessibility", "Performance"],
    capabilities: ["React / Next.js", "Node.js & APIs", "E-Commerce", "CMS Integration", "Performance Optimisation", "Accessibility (WCAG)"],
    image: "/assets/images/service-img-03.webp", alt: "a laptop that showing web development", order: 3,
  },
  {
    title: "Content Creation", number: "04", namePlain: "Content", nameItalic: "Creation",
    description: "The strategic art of developing purposeful, audience-focused material across digital and traditional mediums to educate, engage, and inspire action.",
    longDescription: "Content without strategy is noise. We produce purposeful material — written, visual, and video — that is audience-first and brand-coherent. From editorial calendars to campaign assets, every piece is built to earn attention and drive action.",
    tags: ["Strategic", "Audience", "Brand", "Optimized", "Storytelling", "Creativity"],
    capabilities: ["Copywriting & Editing", "Art Direction", "Photography & Video", "Social Media Assets", "SEO Content Strategy", "Campaign Production"],
    image: "/assets/images/service-img-04.webp", alt: "mockup that shows content creation", order: 4,
  },
];

const BLOG = [
  { image: "/assets/images/blog-img-01.webp", alt: "Side profile of a man walking past blurred vibrant lights, conveying urban energy and dynamism.", category: "Technology", date: new Date("2025-01-02"), title: "How AI Is Reshaping Web Development in 2025", excerpt: "From co-pilots to full generative pipelines, artificial intelligence is rewriting how agencies and engineers ship products.", readTime: "6 min read" },
  { image: "/assets/images/blog-img-02.webp", alt: "Red pizza box mockup on a white surface featuring bold modern typography.", category: "Development", date: new Date("2025-01-09"), title: "Building Mobile Apps That Create Iconic Brand Stories", excerpt: "The best mobile experiences don't just function — they communicate a brand's personality at every tap.", readTime: "5 min read" },
  { image: "/assets/images/blog-img-03.webp", alt: "Abstract blurred image with an orange stripe — conveying anonymity and modern aesthetic.", category: "AI", date: new Date("2025-01-07"), title: "UI/UX Principles That Drive Engagement & Retention", excerpt: "Good design reduces friction. Great design makes users forget there was ever friction to begin with.", readTime: "7 min read" },
  { image: "/assets/images/blog-img-01.webp", alt: "Abstract urban motion blur representing speed and progress.", category: "Design", date: new Date("2025-02-03"), title: "The Future of Design Systems at Scale", excerpt: "Component libraries are table stakes. The next frontier is semantic design tokens and cross-platform consistency.", readTime: "8 min read" },
  { image: "/assets/images/blog-img-02.webp", alt: "Minimalist product mockup with clean typographic layout.", category: "Development", date: new Date("2025-02-14"), title: "Why TypeScript Is Winning the Frontend Wars", excerpt: "Beyond autocomplete: how type safety is reshaping architecture decisions and team velocity in modern frontend projects.", readTime: "5 min read" },
  { image: "/assets/images/blog-img-03.webp", alt: "Moody abstract portrait representing identity and strategy.", category: "AI", date: new Date("2025-02-20"), title: "Crafting Brands That Last: A Strategic Guide", excerpt: "Strategy before aesthetics. Understanding how durable brand identities are built on research, not just taste.", readTime: "9 min read" },
];

const ADMIN = { name: "Revica Admin", email: "admin@revica.local", password: "changeme123" };

async function run() {
  await connectDB();

  await Promise.all([
    ProjectModel.deleteMany({}),
    ServiceModel.deleteMany({}),
    BlogPostModel.deleteMany({}),
  ]);

  await ProjectModel.insertMany(PROJECTS);
  await ServiceModel.insertMany(SERVICES);
  await BlogPostModel.insertMany(BLOG);

  const existingAdmin = await UserModel.findOne({ email: ADMIN.email });
  if (!existingAdmin) {
    await UserModel.create(ADMIN);
    console.log(`Created admin: ${ADMIN.email} / ${ADMIN.password}`);
  } else {
    console.log(`Admin already exists: ${ADMIN.email}`);
  }

  console.log(`Seeded: ${PROJECTS.length} projects, ${SERVICES.length} services, ${BLOG.length} blog posts`);
  await mongoose.disconnect();
  process.exit(0);
}

run().catch((err) => {
  console.error("Seed failed:", err);
  process.exit(1);
});
