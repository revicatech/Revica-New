"use client";

import { useState } from "react";
import Sidebar from "./Sidebar";
import { CREAM } from "./tokens";

interface AdminShellProps {
  children: React.ReactNode;
  userName: string;
  newSubmissionsCount?: number;
}

export default function AdminShell({ children, userName, newSubmissionsCount = 0 }: AdminShellProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div style={{ display: "flex", minHeight: "100vh", backgroundColor: CREAM }}>
      {/* Sidebar */}
      <Sidebar
        userName={userName}
        newSubmissionsCount={newSubmissionsCount}
        open={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />

      {/* Main */}
      <div style={{ flex: 1, display: "flex", flexDirection: "column", minWidth: 0 }}>
        {/* Mobile top bar */}
        <header
          style={{
            display: "none",
            alignItems: "center",
            padding: "16px 20px",
            borderBottom: "1.5px solid #e8e7de",
            backgroundColor: CREAM,
          }}
          className="admin-mobile-header"
        >
          <button
            onClick={() => setSidebarOpen(true)}
            aria-label="Open menu"
            style={{
              background: "none",
              border: "none",
              cursor: "pointer",
              fontSize: "22px",
              padding: "4px",
              marginRight: "12px",
            }}
          >
            ☰
          </button>
          <span
            style={{
              fontFamily: "Instrument Sans, sans-serif",
              fontSize: "18px",
              fontWeight: 700,
              letterSpacing: "-0.02em",
            }}
          >
            Revica Admin
          </span>
        </header>

        <main style={{ flex: 1, padding: "40px 48px", maxWidth: "1100px" }}>
          {children}
        </main>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .admin-mobile-header { display: flex !important; }
          .admin-overlay { display: block !important; }
        }
      `}</style>
    </div>
  );
}
