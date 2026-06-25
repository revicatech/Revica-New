import mongoose, { Schema, Document } from "mongoose";
import slugify from "slugify";

export interface IProject extends Document {
  title: string;
  slug: string;
  category: string;
  year?: string;
  image: string;
  alt?: string;
  number?: string;
  featured: boolean;
  visible: boolean;
  description?: string;
  order: number;
  client?: string;
  role?: string;
  link?: string;
  overview?: string;
  challenge?: string;
  solution?: string;
  deliverables: string[];
  gallery: string[];
}

const projectSchema = new Schema<IProject>(
  {
    title: { type: String, required: true, trim: true },
    slug: { type: String, unique: true, index: true },
    category: { type: String, required: true, trim: true },
    year: { type: String, trim: true },
    image: { type: String, required: true },
    alt: { type: String, default: "" },
    number: { type: String, default: "" },
    featured: { type: Boolean, default: false },
    visible: { type: Boolean, default: true },
    description: { type: String, default: "" },
    order: { type: Number, default: 0 },
    client: { type: String, default: "" },
    role: { type: String, default: "" },
    link: { type: String, default: "" },
    overview: { type: String, default: "" },
    challenge: { type: String, default: "" },
    solution: { type: String, default: "" },
    deliverables: { type: [String], default: [] },
    gallery: { type: [String], default: [] },
  },
  { timestamps: true }
);

projectSchema.pre("validate", function (next) {
  if (this.title && (!this.slug || this.isModified("title"))) {
    this.slug = slugify(this.title, { lower: true, strict: true });
  }
  next();
});

export default (mongoose.models.Project as mongoose.Model<IProject>) ??
  mongoose.model<IProject>("Project", projectSchema);
