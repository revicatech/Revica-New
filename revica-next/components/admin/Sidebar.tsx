"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { logout } from "../../lib/api";
import { CREAM, DARK, DARK_SOFT, ACCENT, MUTED } from "./tokens";

const NAV_ITEMS = [
  { href: "/admin", label: "Dashboard", icon: "⊞" },
  { href: "/admin/projects", label: "Projects", icon: "◈" },
  { href: "/admin/services", label: "Services", icon: "◉" },
  { href: "/admin/blog", label: "Blog Posts", icon: "◧" },
  { href: "/admin/submissions", label: "Submissions", icon: "◫" },
];

interface SidebarProps {
  userName: string;
  newSubmissionsCount?: number;
  open: boolean;
  onClose: () => void;
}

export default function Sidebar({ userName, newSubmissionsCount = 0, open, onClose }: SidebarProps) {
  const pathname = usePathname();
  const router = useRouter();

  async function handleLogout() {
    try {
      await logout();
    } catch {}
    router.push("/admin/login");
    router.refresh();
  }

  function isActive(href: string) {
    if (href === "/admin") return pathname === "/admin";
    return pathname.startsWith(href);
  }

  return (
    <>
      {/* Mobile overlay */}
      {open && (
        <div
          onClick={onClose}
          style={{
            position: "fixed",
            inset: 0,
            backgroundColor: "rgba(0,0,0,0.5)",
            zIndex: 40,
            display: "none",
          }}
          className="admin-overlay"
        />
      )}

      <aside
        style={{
          width: "240px",
          minHeight: "100vh",
          backgroundColor: DARK_SOFT,
          display: "flex",
          flexDirection: "column",
          flexShrink: 0,
          position: "sticky",
          top: 0,
          height: "100vh",
          overflowY: "auto",
        }}
      >
        {/* Logo */}
        <div
          style={{
            padding: "28px 24px 20px",
            borderBottom: "1px solid rgba(255,255,255,0.08)",
          }}
        >
          <span
            style={{
              fontFamily: "Instrument Sans, sans-serif",
              fontSize: "22px",
              fontWeight: 700,
              color: CREAM,
              letterSpacing: "-0.03em",
            }}
          >
            Revica
          </span>
          <span
            style={{
              display: "block",
              fontSize: "11px",
              color: MUTED,
              fontFamily: "Instrument Sans, sans-serif",
              letterSpacing: "0.1em",
              textTransform: "uppercase",
              marginTop: "2px",
            }}
          >
            Admin
          </span>
        </div>

        {/* Nav */}
        <nav style={{ flex: 1, padding: "16px 0" }}>
          {NAV_ITEMS.map((item) => {
            const active = isActive(item.href);
            const badge = item.href === "/admin/submissions" && newSubmissionsCount > 0;
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={onClose}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "12px",
                  padding: "11px 24px",
                  fontFamily: "Instrument Sans, sans-serif",
                  fontSize: "14px",
                  fontWeight: active ? 600 : 400,
                  color: active ? CREAM : "#aaa",
                  textDecoration: "none",
                  backgroundColor: active ? "rgba(255,255,255,0.07)" : "transparent",
                  borderLeft: active ? `3px solid ${ACCENT}` : "3px solid transparent",
                  transition: "all 0.15s",
                }}
              >
                <span style={{ fontSize: "16px", opacity: 0.8 }}>{item.icon}</span>
                <span style={{ flex: 1 }}>{item.label}</span>
                {badge && (
                  <span
                    style={{
                      backgroundColor: ACCENT,
                      color: CREAM,
                      fontSize: "11px",
                      fontWeight: 700,
                      padding: "2px 7px",
                      borderRadius: "999px",
                      minWidth: "20px",
                      textAlign: "center",
                    }}
                  >
                    {newSubmissionsCount}
                  </span>
                )}
              </Link>
            );
          })}
        </nav>

        {/* User + logout */}
        <div
          style={{
            padding: "20px 24px",
            borderTop: "1px solid rgba(255,255,255,0.08)",
          }}
        >
          <p
            style={{
              fontFamily: "Instrument Sans, sans-serif",
              fontSize: "13px",
              color: "#aaa",
              margin: "0 0 10px",
              overflow: "hidden",
              textOverflow: "ellipsis",
              whiteSpace: "nowrap",
            }}
          >
            {userName}
          </p>
          <button
            onClick={handleLogout}
            style={{
              fontFamily: "Instrument Sans, sans-serif",
              fontSize: "13px",
              color: MUTED,
              background: "none",
              border: "none",
              cursor: "pointer",
              padding: 0,
              textDecoration: "underline",
            }}
          >
            Sign out
          </button>
        </div>
      </aside>
    </>
  );
}
