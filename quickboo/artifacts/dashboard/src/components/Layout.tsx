import { ReactNode } from "react";
import Sidebar from "./Sidebar";

interface LayoutProps {
  children: ReactNode;
}

export default function Layout({ children }: LayoutProps) {
  return (
    /* Outer frame — 1rem padding creates space from viewport edges */
    <div className="fixed inset-0 z-10 flex gap-3 p-4">

      {/* ── Sidebar panel — standalone glass pill ── */}
      <div
        className="flex-shrink-0 h-full rounded-2xl overflow-hidden"
        style={{
          width: 216,
          background: "rgba(10,8,5,0.88)",
          backdropFilter: "blur(32px)",
          WebkitBackdropFilter: "blur(32px)",
          boxShadow:
            "0 0 0 1px rgba(255,255,255,0.07) inset, " +
            "0 4px 24px rgba(0,0,0,0.40), " +
            "0 1px 0 rgba(255,180,80,0.06) inset",
          border: "1px solid rgba(255,255,255,0.07)",
        }}
      >
        <Sidebar embedded />
      </div>

      {/* ── Content panel — separate floating glass ── */}
      <div
        className="flex-1 flex flex-col min-w-0 h-full rounded-2xl overflow-hidden"
        style={{
          background: "rgba(12,9,5,0.76)",
          backdropFilter: "blur(28px)",
          WebkitBackdropFilter: "blur(28px)",
          border: "1px solid rgba(255,255,255,0.08)",
          boxShadow:
            "0 0 0 1px rgba(255,255,255,0.05) inset, " +
            "0 4px 24px rgba(0,0,0,0.36), " +
            "0 1px 0 rgba(255,180,80,0.05) inset",
        }}
      >
        {children}
      </div>

    </div>
  );
}
