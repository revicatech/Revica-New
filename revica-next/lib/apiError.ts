export class ApiError extends Error {
  status: number;
  constructor(status: number, message: string) {
    super(message);
    this.status = status;
    this.name = "ApiError";
  }
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function handleError(err: any): Response {
  let status = 500;
  let message = err?.message || "Server Error";

  if (err instanceof ApiError) {
    status = err.status;
  } else if (err?.name === "CastError" && err?.kind === "ObjectId") {
    status = 400;
    message = "Invalid resource id";
  } else if (err?.name === "ValidationError") {
    status = 400;
    message = Object.values(err.errors as Record<string, { message: string }>)
      .map((e) => e.message)
      .join(", ");
  } else if (err?.code === 11000) {
    status = 400;
    const field = Object.keys(err.keyValue ?? {})[0] ?? "field";
    message = `Duplicate value for ${field}`;
  }

  return Response.json({ message }, { status });
}
