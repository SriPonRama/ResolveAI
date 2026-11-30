"use client";

import { useState, useCallback } from "react";
import { AppSidebar } from "@/components/layout/AppSidebar";
import { AppHeader } from "@/components/layout/AppHeader";

export default function MerchantAppLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  const openSidebar = useCallback(() => setIsMobileOpen(true), []);
  const closeSidebar = useCallback(() => setIsMobileOpen(false), []);

  return (
    <div style={{ display: "flex", minHeight: "100vh", backgroundColor: "var(--bg-page)" }}>
      {/* Backdrop — closes sidebar when tapped on mobile */}
      <div
        className={`sidebar-backdrop${isMobileOpen ? " sidebar-backdrop--visible" : ""}`}
        aria-hidden="true"
        onClick={closeSidebar}
      />

      <AppSidebar isOpen={isMobileOpen} onClose={closeSidebar} />

      <div style={{ flexGrow: 1, display: "flex", flexDirection: "column", minWidth: 0 }}>
        <AppHeader onOpenSidebar={openSidebar} isSidebarOpen={isMobileOpen} />
        <main
          className="app-main-content"
          style={{ padding: "2rem", flexGrow: 1, overflowY: "auto" }}
        >
          {children}
        </main>
      </div>
    </div>
  );
}
