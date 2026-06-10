import mongoose from "mongoose";

declare global {
  // eslint-disable-next-line no-var
  var _mongooseConn: Promise<typeof mongoose> | undefined;
}

export async function connectDB(): Promise<void> {
  if (mongoose.connection.readyState >= 1) return;

  if (!global._mongooseConn) {
    const uri = process.env.MONGODB_URI;
    if (!uri) throw new Error("MONGODB_URI is not set");
    global._mongooseConn = mongoose.connect(uri);
  }

  await global._mongooseConn;
}
