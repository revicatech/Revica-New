import mongoose, { Schema, Document } from "mongoose";
import slugify from "slugify";

export const BLOG_CATEGORIES = [
  "Technology",
  "Development",
  "Design",
  "AI",
  "Other",
] as const;

export type BlogCategory = (typeof BLOG_CATEGORIES)[number];

export interface IBlogPost extends Document {
  title: string;
  slug: string;
  category: BlogCategory;
  image: string;
  alt?: string;
  excerpt: string;
  content?: string;
  readTime?: string;
  date: Date;
  published: boolean;
}

const blogPostSchema = new Schema<IBlogPost>(
  {
    title: { type: String, required: true, trim: true },
    slug: { type: String, unique: true, index: true },
    category: { type: String, enum: BLOG_CATEGORIES, required: true },
    image: { type: String, required: true },
    alt: { type: String, default: "" },
    excerpt: { type: String, required: true },
    content: { type: String, default: "" },
    readTime: { type: String, default: "" },
    date: { type: Date, default: Date.now },
    published: { type: Boolean, default: true },
  },
  { timestamps: true }
);

blogPostSchema.pre("validate", function (next) {
  if (this.title && (!this.slug || this.isModified("title"))) {
    this.slug = slugify(this.title, { lower: true, strict: true });
  }
  next();
});

export default (mongoose.models.BlogPost as mongoose.Model<IBlogPost>) ??
  mongoose.model<IBlogPost>("BlogPost", blogPostSchema);
