import { useState, useEffect } from "react";
import { useRole, CurrentUser, UserRole } from "@/context/RoleContext";
import { UserCircle2 } from "lucide-react";

const ROLE_COLORS: Record<UserRole, { bg: string; text: string; border: string }> = {
  developer:  { bg: "rgba(167,139,250,0.15)", text: "#a78bfa",  border: "rgba(167,139,250,0.30)" },
  admin:      { bg: "rgba(96,165,250,0.15)",  text: "#60a5fa",  border: "rgba(96,165,250,0.30)"  },
  sales:      { bg: "rgba(52,211,153,0.15)",  text: "#34d399",  border: "rgba(52,211,153,0.30)"  },
  shipper:    { bg: "rgba(249,115,22,0.18)",  text: "#fb923c",  border: "rgba(249,115,22,0.35)"  },
  accountant: { bg: "rgba(251,191,36,0.15)",  text: "#fbbf24",  border: "rgba(251,191,36,0.30)"  },
  viewer:     { bg: "rgba(156,163,175,0.12)", text: "#9ca3af",  border: "rgba(156,163,175,0.22)" },
};

const ROLE_LABELS: Record<UserRole, string> = {
  developer:  "Developer",
  admin:      "Admin",
  sales:      "Sales",
  shipper:    "Shipper",
  accountant: "Accountant",
  viewer:     "Viewer",
};

interface AppUser { id: number; email: string; name?: string | null; role: string; }

export default function UserSelectModal() {
  const { currentUser, setCurrentUser } = useRole();
  const [users, setUsers] = useState<AppUser[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/users")
      .then(r => r.json())
      .then(data => { setUsers(Array.isArray(data) ? data : []); })
      .catch(() => setUsers([]))
      .finally(() => setLoading(false));
  }, []);

  if (currentUser) return null;

  const roleColor = (role: string) => ROLE_COLORS[role as UserRole] ?? ROLE_COLORS.viewer;

  return (
    <div
      className="fixed inset-0 z-[200] flex items-center justify-center"
      style={{ background: "rgba(5,3,2,0.85)", backdropFilter: "blur(12px)" }}
    >
      <div
        className="w-full max-w-md rounded-2xl p-7"
        style={{
          background: "rgba(20,15,9,0.96)",
          backdropFilter: "blur(24px)",
          boxShadow: "0 0 0 1px rgba(255,255,255,0.08), 0 24px 80px rgba(0,0,0,0.60), 0 0 60px rgba(249,115,22,0.08)",
          border: "1px solid rgba(255,255,255,0.08)",
        }}
      >
        {/* Header */}
        <div className="flex items-center gap-3 mb-6">
          <div
            className="w-10 h-10 rounded-xl flex items-center justify-center"
            style={{ background: "linear-gradient(135deg, #f97316, #ea6c0a)", boxShadow: "0 4px 14px rgba(249,115,22,0.40)" }}
          >
            <UserCircle2 size={20} color="#fff" />
          </div>
          <div>
            <h2 className="text-[18px] font-black leading-none" style={{ color: "#ffffff", letterSpacing: "-0.02em" }}>
              Sign In
            </h2>
            <p className="text-[12px] font-semibold mt-0.5" style={{ color: "rgba(255,255,255,0.38)" }}>
              Select your account to continue
            </p>
          </div>
        </div>

        {/* User list */}
        <div className="flex flex-col gap-2">
          {loading ? (
            <div className="text-center py-8 text-[13px] font-semibold" style={{ color: "rgba(255,255,255,0.35)" }}>
              Loading…
            </div>
          ) : users.length === 0 ? (
            <div className="text-center py-8">
              <p className="text-[13px] font-semibold mb-4" style={{ color: "rgba(255,255,255,0.40)" }}>
                No users yet. Sign in as Developer to get started.
              </p>
              <button
                onClick={() => setCurrentUser({ email: "developer@forezcorp.com", name: "Developer", role: "developer" })}
                className="px-6 py-2.5 rounded-xl text-[13px] font-bold text-white"
                style={{ background: "linear-gradient(135deg, #f97316, #ea6c0a)", boxShadow: "0 4px 14px rgba(249,115,22,0.35)" }}
              >
                Continue as Developer
              </button>
            </div>
          ) : (
            users.map(u => {
              const rc = roleColor(u.role);
              return (
                <button
                  key={u.id}
                  onClick={() => setCurrentUser({ id: u.id, email: u.email, name: u.name ?? undefined, role: u.role as UserRole })}
                  className="flex items-center gap-3 px-4 py-3 rounded-xl text-left transition-all w-full"
                  style={{ border: "1px solid rgba(255,255,255,0.07)", background: "rgba(255,255,255,0.04)" }}
                  onMouseEnter={e => {
                    (e.currentTarget as HTMLElement).style.background = "rgba(249,115,22,0.08)";
                    (e.currentTarget as HTMLElement).style.borderColor = "rgba(249,115,22,0.22)";
                  }}
                  onMouseLeave={e => {
                    (e.currentTarget as HTMLElement).style.background = "rgba(255,255,255,0.04)";
                    (e.currentTarget as HTMLElement).style.borderColor = "rgba(255,255,255,0.07)";
                  }}
                >
                  {/* Avatar */}
                  <div
                    className="w-9 h-9 rounded-full flex items-center justify-center text-white text-[11px] font-black flex-shrink-0"
                    style={{ background: "linear-gradient(135deg, #f97316, #ea6c0a)", boxShadow: "0 2px 8px rgba(249,115,22,0.35)" }}
                  >
                    {(u.name ?? u.email).slice(0, 2).toUpperCase()}
                  </div>

                  {/* Name + email */}
                  <div className="flex-1 min-w-0">
                    <div className="text-[13px] font-bold truncate" style={{ color: "#ffffff" }}>
                      {u.name ?? u.email}
                    </div>
                    <div className="text-[11px] font-semibold truncate" style={{ color: "rgba(255,255,255,0.38)" }}>
                      {u.email}
                    </div>
                  </div>

                  {/* Role badge */}
                  <span
                    className="text-[10px] font-black px-2.5 py-1 rounded-full uppercase tracking-wide flex-shrink-0"
                    style={{ background: rc.bg, color: rc.text, border: `1px solid ${rc.border}` }}
                  >
                    {ROLE_LABELS[u.role as UserRole] ?? u.role}
                  </span>
                </button>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}
