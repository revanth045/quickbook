import { useState, useEffect } from "react";
import Layout from "@/components/Layout";
import Header from "@/components/Header";
import { useRole, UserRole } from "@/context/RoleContext";
import { Plus, Trash2, Pencil, X, Check, ShieldAlert } from "lucide-react";

interface AppUser { id: number; email: string; name: string | null; role: string; invitedBy: string | null; createdAt: string; }

const ROLES: { value: UserRole; label: string; desc: string; color: string }[] = [
  { value: "developer",  label: "Developer",  desc: "Full access + manage all users",         color: "#a78bfa" },
  { value: "admin",      label: "Admin",       desc: "Full access, can invite sales/shippers", color: "#60a5fa" },
  { value: "sales",      label: "Sales",       desc: "Quotes, invoices, POs, shipments",       color: "#34d399" },
  { value: "shipper",    label: "Shipper",     desc: "Shipments & POs, no prices",             color: "#fb923c" },
  { value: "accountant", label: "Accountant",  desc: "Finance, banking, reports",              color: "#fbbf24" },
  { value: "viewer",     label: "Viewer",      desc: "Read-only: quotes, invoices, POs",       color: "#9ca3af" },
];

const ROLE_BADGE: Record<string, string> = {
  developer:  "rgba(167,139,250,0.18)",
  admin:      "rgba(96,165,250,0.18)",
  sales:      "rgba(52,211,153,0.18)",
  shipper:    "rgba(251,146,60,0.20)",
  accountant: "rgba(251,191,36,0.18)",
  viewer:     "rgba(156,163,175,0.15)",
};
const ROLE_TEXT: Record<string, string> = {
  developer:  "#c4b5fd",
  admin:      "#93c5fd",
  sales:      "#6ee7b7",
  shipper:    "#fdba74",
  accountant: "#fcd34d",
  viewer:     "#d1d5db",
};

export default function UserManagement() {
  const { currentUser, canManageUsers } = useRole();

  const isDeveloper = currentUser?.role === "developer";
  const availableRoles = isDeveloper
    ? ROLES
    : ROLES.filter(r => r.value !== "developer");

  const [users, setUsers]       = useState<AppUser[]>([]);
  const [loading, setLoading]   = useState(true);
  const [adding, setAdding]     = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [editRole, setEditRole] = useState<UserRole>("viewer");
  const [editName, setEditName] = useState("");
  const [form, setForm] = useState({ email: "", name: "", role: "viewer" as UserRole });
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  const load = () => {
    setLoading(true);
    fetch("/api/users")
      .then(r => r.json())
      .then(d => setUsers(Array.isArray(d) ? d : []))
      .catch(() => setUsers([]))
      .finally(() => setLoading(false));
  };

  useEffect(() => { load(); }, []);

  const handleAdd = async () => {
    if (!form.email) { setError("Email is required."); return; }
    setSaving(true); setError("");
    const res = await fetch("/api/users", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...form, invitedBy: currentUser?.email }),
    });
    const data = await res.json();
    if (!res.ok) { setError(data.error ?? "Failed to add user."); setSaving(false); return; }
    setAdding(false);
    setForm({ email: "", name: "", role: "viewer" });
    load();
    setSaving(false);
  };

  const handleEdit = async (id: number) => {
    setSaving(true);
    await fetch(`/api/users/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ role: editRole, name: editName }),
    });
    setEditingId(null);
    load();
    setSaving(false);
  };

  const handleDelete = async (id: number) => {
    if (!confirm("Remove this user?")) return;
    await fetch(`/api/users/${id}`, { method: "DELETE" });
    load();
  };

  if (!canManageUsers) {
    return (
      <Layout>
        <Header title="User Management" />
        <div className="flex-1 flex items-center justify-center px-6 py-8" style={{ background: "transparent" }}>
          <div className="glass-card p-10 max-w-md text-center">
            <ShieldAlert size={36} className="mx-auto mb-3" style={{ color: "#f97316" }} />
            <h2 className="text-[18px] font-black mb-2" style={{ color: "#ffffff" }}>Access Denied</h2>
            <p className="text-[13px] font-semibold" style={{ color: "rgba(255,255,255,0.50)" }}>
              Only Developers and Admins can manage users.
            </p>
          </div>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <Header title="User Management" subtitle="Manage team members and their access levels" />
      <div className="flex-1 overflow-y-auto scrollbar-hide px-7 py-6" style={{ background: "transparent" }}>

        {/* Permission banner */}
        <div
          className="flex items-center gap-3 px-5 py-3.5 rounded-xl mb-5"
          style={{
            background: "rgba(249,115,22,0.10)",
            border: "1px solid rgba(249,115,22,0.25)",
          }}
        >
          <div
            className="w-7 h-7 rounded-lg flex items-center justify-center flex-shrink-0 text-white text-[10px] font-black"
            style={{ background: "linear-gradient(135deg,#f97316,#ea6c0a)", boxShadow: "0 2px 8px rgba(249,115,22,0.40)" }}
          >
            {isDeveloper ? "DEV" : "ADM"}
          </div>
          <div>
            <span className="text-[13px] font-black" style={{ color: "#ffffff" }}>
              {isDeveloper ? "Developer Access" : "Admin Access"}
            </span>
            <span className="text-[12px] font-semibold ml-2" style={{ color: "rgba(255,255,255,0.55)" }}>
              {isDeveloper
                ? "You can create and assign all roles, including other Developers."
                : "You can create Admin, Sales, Shipper, Accountant, and Viewer accounts."}
            </span>
          </div>
        </div>

        {/* Role Reference */}
        <div className="grid grid-cols-3 gap-3 mb-6">
          {ROLES.map(r => (
            <div key={r.value} className="glass-card px-4 py-3 flex items-start gap-3">
              <div className="w-2 h-2 rounded-full mt-1.5 flex-shrink-0" style={{ background: r.color }} />
              <div>
                <div className="text-[12px] font-black" style={{ color: "#ffffff" }}>{r.label}</div>
                <div className="text-[11px] font-semibold mt-0.5" style={{ color: "rgba(255,255,255,0.50)" }}>{r.desc}</div>
              </div>
            </div>
          ))}
        </div>

        {/* Users table */}
        <div className="glass-card overflow-hidden">
          {/* Header row */}
          <div className="flex items-center justify-between px-6 py-4" style={{ borderBottom: "1px solid rgba(255,255,255,0.08)" }}>
            <div>
              <h2 className="text-[15px] font-black" style={{ color: "#ffffff" }}>Team Members</h2>
              <p className="text-[12px] font-semibold mt-0.5" style={{ color: "rgba(255,255,255,0.45)" }}>{users.length} user{users.length !== 1 ? "s" : ""}</p>
            </div>
            <button
              onClick={() => { setAdding(true); setError(""); }}
              className="flex items-center gap-2 px-4 py-2 rounded-xl text-[13px] font-bold text-white transition-all hover:scale-105"
              style={{ background: "linear-gradient(135deg,#f97316,#ea6c0a)", boxShadow: "0 4px 14px rgba(249,115,22,0.35)" }}
            >
              <Plus size={14} />
              Add User
            </button>
          </div>

          {/* Add form */}
          {adding && (
            <div className="px-6 py-4 flex flex-wrap items-end gap-3" style={{ background: "rgba(255,255,255,0.04)", borderBottom: "1px solid rgba(255,255,255,0.08)" }}>
              <div className="flex flex-col gap-1 flex-1 min-w-[180px]">
                <label className="text-[11px] font-black uppercase tracking-wider" style={{ color: "rgba(255,255,255,0.50)" }}>Email *</label>
                <input
                  type="email"
                  placeholder="user@company.com"
                  value={form.email}
                  onChange={e => setForm(f => ({ ...f, email: e.target.value }))}
                  className="input-light"
                  style={{ fontSize: 13 }}
                />
              </div>
              <div className="flex flex-col gap-1 min-w-[140px]">
                <label className="text-[11px] font-black uppercase tracking-wider" style={{ color: "rgba(255,255,255,0.50)" }}>Name</label>
                <input
                  type="text"
                  placeholder="Full name"
                  value={form.name}
                  onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
                  className="input-light"
                  style={{ fontSize: 13 }}
                />
              </div>
              <div className="flex flex-col gap-1 min-w-[140px]">
                <label className="text-[11px] font-black uppercase tracking-wider" style={{ color: "rgba(255,255,255,0.50)" }}>Role</label>
                <select
                  value={form.role}
                  onChange={e => setForm(f => ({ ...f, role: e.target.value as UserRole }))}
                  className="input-light"
                  style={{ fontSize: 13 }}
                >
                  {availableRoles.map(r => <option key={r.value} value={r.value}>{r.label}</option>)}
                </select>
              </div>
              <div className="flex items-center gap-2 pb-0.5">
                <button
                  onClick={handleAdd}
                  disabled={saving}
                  className="flex items-center gap-1.5 px-4 py-2 rounded-xl text-[13px] font-bold text-white"
                  style={{ background: "linear-gradient(135deg,#f97316,#ea6c0a)", boxShadow: "0 3px 10px rgba(249,115,22,0.30)" }}
                >
                  <Check size={13} /> {saving ? "Saving…" : "Add"}
                </button>
                <button
                  onClick={() => { setAdding(false); setError(""); }}
                  className="flex items-center gap-1.5 px-3 py-2 rounded-xl text-[13px] font-bold"
                  style={{ background: "rgba(255,255,255,0.08)", color: "rgba(255,255,255,0.55)" }}
                >
                  <X size={13} />
                </button>
              </div>
              {error && <p className="w-full text-[12px] font-bold" style={{ color: "#f87171" }}>{error}</p>}
            </div>
          )}

          {/* User rows */}
          {loading ? (
            <div className="text-center py-12 text-[13px] font-semibold" style={{ color: "rgba(255,255,255,0.40)" }}>Loading…</div>
          ) : users.length === 0 ? (
            <div className="text-center py-12 text-[13px] font-semibold" style={{ color: "rgba(255,255,255,0.40)" }}>No users yet — add one above.</div>
          ) : (
            <div className="divide-y" style={{ borderColor: "rgba(255,255,255,0.07)" }}>
              {users.map(u => (
                <div key={u.id} className="flex items-center gap-4 px-6 py-4 transition-all" style={{ background: "transparent" }}
                  onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = "rgba(255,255,255,0.03)"; }}
                  onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = "transparent"; }}
                >
                  {/* Avatar */}
                  <div
                    className="w-9 h-9 rounded-full flex items-center justify-center text-white text-[11px] font-black flex-shrink-0"
                    style={{ background: "linear-gradient(135deg,#f97316,#ea6c0a)", boxShadow: "0 2px 8px rgba(249,115,22,0.35)" }}
                  >
                    {(u.name ?? u.email).slice(0, 2).toUpperCase()}
                  </div>

                  {/* Name + email */}
                  <div className="flex-1 min-w-0">
                    {editingId === u.id ? (
                      <input
                        value={editName}
                        onChange={e => setEditName(e.target.value)}
                        className="input-light mb-1 w-full"
                        style={{ fontSize: 13, padding: "4px 10px" }}
                        placeholder="Display name"
                      />
                    ) : (
                      <div className="text-[13px] font-bold truncate" style={{ color: "#ffffff" }}>
                        {u.name ?? <span style={{ color: "rgba(255,255,255,0.35)" }}>(no name)</span>}
                      </div>
                    )}
                    <div className="text-[11px] font-semibold truncate" style={{ color: "rgba(255,255,255,0.45)" }}>{u.email}</div>
                  </div>

                  {/* Role */}
                  <div className="flex-shrink-0">
                    {editingId === u.id ? (
                      <select
                        value={editRole}
                        onChange={e => setEditRole(e.target.value as UserRole)}
                        className="input-light"
                        style={{ fontSize: 12, padding: "4px 10px" }}
                      >
                        {availableRoles.map(r => <option key={r.value} value={r.value}>{r.label}</option>)}
                      </select>
                    ) : (
                      <span
                        className="text-[11px] font-black px-3 py-1 rounded-full uppercase tracking-wide"
                        style={{ background: ROLE_BADGE[u.role] ?? "rgba(156,163,175,0.15)", color: ROLE_TEXT[u.role] ?? "#d1d5db", border: `1px solid ${ROLE_TEXT[u.role] ?? "#d1d5db"}22` }}
                      >
                        {ROLES.find(r => r.value === u.role)?.label ?? u.role}
                      </span>
                    )}
                  </div>

                  {/* Invited by */}
                  {u.invitedBy && (
                    <div className="text-[11px] font-semibold hidden md:block" style={{ color: "rgba(255,255,255,0.30)" }}>
                      by {u.invitedBy}
                    </div>
                  )}

                  {/* Actions */}
                  <div className="flex items-center gap-1.5 flex-shrink-0">
                    {editingId === u.id ? (
                      <>
                        <button
                          onClick={() => handleEdit(u.id)}
                          disabled={saving}
                          className="w-8 h-8 rounded-lg flex items-center justify-center transition-all"
                          style={{ background: "rgba(52,211,153,0.15)", color: "#34d399" }}
                        >
                          <Check size={13} />
                        </button>
                        <button
                          onClick={() => setEditingId(null)}
                          className="w-8 h-8 rounded-lg flex items-center justify-center transition-all"
                          style={{ background: "rgba(255,255,255,0.07)", color: "rgba(255,255,255,0.50)" }}
                        >
                          <X size={13} />
                        </button>
                      </>
                    ) : (
                      <>
                        <button
                          onClick={() => { setEditingId(u.id); setEditRole(u.role as UserRole); setEditName(u.name ?? ""); }}
                          className="w-8 h-8 rounded-lg flex items-center justify-center transition-all"
                          style={{ background: "rgba(249,115,22,0.12)", color: "#fb923c" }}
                          onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = "rgba(249,115,22,0.22)"; }}
                          onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = "rgba(249,115,22,0.12)"; }}
                        >
                          <Pencil size={12} />
                        </button>
                        <button
                          onClick={() => handleDelete(u.id)}
                          className="w-8 h-8 rounded-lg flex items-center justify-center transition-all"
                          style={{ background: "rgba(248,113,113,0.12)", color: "#f87171" }}
                          onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = "rgba(248,113,113,0.22)"; }}
                          onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = "rgba(248,113,113,0.12)"; }}
                        >
                          <Trash2 size={12} />
                        </button>
                      </>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </Layout>
  );
}
