import mongoose, { Schema, Document } from "mongoose";
import slugify from "slugify";

export interface IService extends Document {
  title: string;
  slug: string;
  number?: string;
  namePlain?: string;
  nameItalic?: string;
  description: string;
  longDescription?: string;
  tags: string[];
  capabilities: string[];
  image: string;
  alt?: string;
  order: number;
  visible: boolean;
}

const serviceSchema = new Schema<IService>(
  {
    title: { type: String, required: true, trim: true },
    slug: { type: String, unique: true, index: true },
    number: { type: String, default: "" },
    namePlain: { type: String, default: "" },
    nameItalic: { type: String, default: "" },
    description: { type: String, required: true },
    longDescription: { type: String, default: "" },
    tags: { type: [String], default: [] },
    capabilities: { type: [String], default: [] },
    image: { type: String, required: true },
    alt: { type: String, default: "" },
    order: { type: Number, default: 0 },
    visible: { type: Boolean, default: true },
  },
  { timestamps: true }
);

serviceSchema.pre("validate", function (next) {
  if (this.title && (!this.slug || this.isModified("title"))) {
    this.slug = slugify(this.title, { lower: true, strict: true });
  }
  next();
});

export default (mongoose.models.Service as mongoose.Model<IService>) ??
  mongoose.model<IService>("Service", serviceSchema);
