"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { login } from "../../lib/api";
import Input from "./ui/Input";
import Button from "./ui/Button";
import { CREAM, DARK, DARK_SOFT, ACCENT, BORDER } from "./tokens";

export default function LoginForm() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      await login(email, password);
      router.push("/admin");
      router.refresh();
    } catch (err) {
      setError((err as Error).message || "Login failed.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div
      style={{
        minHeight: "100vh",
        backgroundColor: DARK_SOFT,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "20px",
      }}
    >
      <div
        style={{
          width: "100%",
          maxWidth: "420px",
        }}
      >
        <div style={{ textAlign: "center", marginBottom: "40px" }}>
          <span
            style={{
              fontFamily: "Instrument Sans, sans-serif",
              fontSize: "28px",
              fontWeight: 700,
              color: CREAM,
              letterSpacing: "-0.03em",
            }}
          >
            Revica
          </span>
          <p
            style={{
              fontFamily: "Instrument Sans, sans-serif",
              fontSize: "14px",
              color: "#888",
              marginTop: "8px",
            }}
          >
            Admin Dashboard
          </p>
        </div>

        <div
          style={{
            backgroundColor: CREAM,
            borderRadius: "12px",
            padding: "36px",
          }}
        >
          <h2
            style={{
              fontFamily: "Instrument Sans, sans-serif",
              fontSize: "20px",
              fontWeight: 700,
              color: DARK,
              marginBottom: "28px",
              marginTop: 0,
            }}
          >
            Sign in
          </h2>

          {error && (
            <div
              style={{
                backgroundColor: "#fdf0ee",
                border: "1.5px solid #f42c15",
                borderRadius: "6px",
                padding: "12px 14px",
                marginBottom: "20px",
                fontFamily: "Instrument Sans, sans-serif",
                fontSize: "14px",
                color: "#c0392b",
              }}
            >
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
            <Input
              label="Email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              autoComplete="email"
            />
            <Input
              label="Password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              autoComplete="current-password"
            />
            <Button type="submit" disabled={loading} style={{ width: "100%", justifyContent: "center" }}>
              {loading ? "Signing in…" : "Sign in"}
            </Button>
          </form>
        </div>
      </div>
    </div>
  );
}
