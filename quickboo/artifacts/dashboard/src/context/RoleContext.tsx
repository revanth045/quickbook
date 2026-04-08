import { createContext, useContext, useState, ReactNode } from "react";

export type UserRole = "developer" | "admin" | "sales" | "shipper" | "accountant" | "viewer";

export interface CurrentUser {
  id?: number;
  email: string;
  name?: string;
  role: UserRole;
}

interface RoleContextType {
  currentUser: CurrentUser | null;
  setCurrentUser: (user: CurrentUser | null) => void;
  hasAccess: (path: string) => boolean;
  canEdit: boolean;
  canManageUsers: boolean;
  isShipper: boolean;
  hidePrices: boolean;
}

const RoleContext = createContext<RoleContextType | null>(null);

const ROLE_ACCESS: Record<UserRole, string[]> = {
  developer:  ["*"],
  admin:      ["*"],
  sales:      ["/", "/customers", "/quotes", "/invoices", "/purchase-orders", "/products", "/shipments"],
  shipper:    ["/purchase-orders", "/shipments"],
  accountant: ["/", "/customers", "/invoices", "/vendors", "/purchase-orders", "/bills", "/tax-rates", "/accounting", "/banking"],
  viewer:     ["/", "/quotes", "/invoices", "/purchase-orders", "/shipments"],
};

function checkAccess(role: UserRole, path: string): boolean {
  const allowed = ROLE_ACCESS[role];
  if (allowed.includes("*")) return true;
  return allowed.some(p => path === p || (p !== "/" && path.startsWith(p)));
}

export function RoleProvider({ children }: { children: ReactNode }) {
  const [currentUser, setCurrentUserState] = useState<CurrentUser | null>(() => {
    try {
      const stored = localStorage.getItem("forez_current_user");
      return stored ? JSON.parse(stored) : null;
    } catch {
      return null;
    }
  });

  const setCurrentUser = (user: CurrentUser | null) => {
    setCurrentUserState(user);
    if (user) {
      localStorage.setItem("forez_current_user", JSON.stringify(user));
    } else {
      localStorage.removeItem("forez_current_user");
    }
  };

  const hasAccess = (path: string) =>
    currentUser ? checkAccess(currentUser.role, path) : false;

  const canEdit       = currentUser ? !["viewer"].includes(currentUser.role) : false;
  const canManageUsers= currentUser ? ["developer", "admin"].includes(currentUser.role) : false;
  const isShipper     = currentUser?.role === "shipper";
  const hidePrices    = currentUser?.role === "shipper";

  return (
    <RoleContext.Provider value={{ currentUser, setCurrentUser, hasAccess, canEdit, canManageUsers, isShipper, hidePrices }}>
      {children}
    </RoleContext.Provider>
  );
}

export function useRole() {
  const ctx = useContext(RoleContext);
  if (!ctx) throw new Error("useRole must be used inside RoleProvider");
  return ctx;
}

export { checkAccess, ROLE_ACCESS };
