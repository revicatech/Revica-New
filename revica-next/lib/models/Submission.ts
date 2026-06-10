import mongoose, { Schema, Document } from "mongoose";

export interface ISubmission extends Document {
  name: string;
  email: string;
  company?: string;
  service?: string;
  message: string;
  status: "new" | "read" | "archived";
}

const submissionSchema = new Schema<ISubmission>(
  {
    name: { type: String, required: true, trim: true },
    email: {
      type: String,
      required: true,
      lowercase: true,
      trim: true,
      match: [/^\S+@\S+\.\S+$/, "Invalid email"],
    },
    company: { type: String, default: "", trim: true },
    service: { type: String, default: "", trim: true },
    message: { type: String, required: true },
    status: {
      type: String,
      enum: ["new", "read", "archived"],
      default: "new",
    },
  },
  { timestamps: true }
);

export default (mongoose.models.Submission as mongoose.Model<ISubmission>) ??
  mongoose.model<ISubmission>("Submission", submissionSchema);
