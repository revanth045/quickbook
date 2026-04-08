import { Bell, Search, RefreshCw, ChevronLeft } from "lucide-react";

interface HeaderProps {
  title?: string;
  subtitle?: string;
  tabs?: string[];
  activeTab?: number;
  setActiveTab?: (i: number) => void;
  onBack?: () => void;
  actions?: React.ReactNode;
  searchValue?: string;
  onSearchChange?: (v: string) => void;
}

export default function Header({
  title = "Dashboard",
  subtitle,
  tabs = [],
  activeTab = 0,
  setActiveTab,
  onBack,
  actions,
  searchValue,
  onSearchChange,
}: HeaderProps) {
  return (
    <div
      className="flex-shrink-0 px-7"
      style={{
        background: "rgba(255,255,255,0.03)",
        borderBottom: "1px solid rgba(255,255,255,0.07)",
        backdropFilter: "blur(8px)",
      }}
    >
      {/* Top bar */}
      <div className="flex items-center gap-4 py-4">
        {onBack && (
          <button
            onClick={onBack}
            className="w-8 h-8 rounded-xl flex items-center justify-center transition-all hover:scale-105"
            style={{
              background: "rgba(249,115,22,0.15)",
              border: "1px solid rgba(249,115,22,0.30)",
              color: "#f97316",
            }}
          >
            <ChevronLeft size={15} />
          </button>
        )}

        {/* Title block */}
        <div className="flex-1 min-w-0">
          <h1
            className="leading-none truncate"
            style={{
              fontSize: 22,
              fontWeight: 900,
              color: "#ffffff",
              letterSpacing: "-0.02em",
            }}
          >
            {title}
          </h1>
          {subtitle && (
            <p className="text-[12px] mt-1 font-semibold truncate" style={{ color: "rgba(255,255,255,0.40)" }}>
              {subtitle}
            </p>
          )}
        </div>

        {/* Search */}
        <div className="relative hidden sm:block">
          <Search size={13} className="absolute left-3 top-1/2 -translate-y-1/2" style={{ color: "rgba(255,255,255,0.28)" }} />
          <input
            type="text"
            placeholder="Search..."
            value={searchValue ?? ""}
            onChange={e => onSearchChange?.(e.target.value)}
            className="pl-8 pr-4 py-2 text-[12.5px] rounded-xl w-52 transition-all focus:outline-none"
            style={{
              background: "rgba(255,255,255,0.06)",
              border: "1px solid rgba(255,255,255,0.10)",
              color: "#ffffff",
              fontWeight: 600,
            }}
            onFocus={e => {
              e.currentTarget.style.border = "1px solid rgba(249,115,22,0.45)";
              e.currentTarget.style.background = "rgba(255,255,255,0.09)";
              e.currentTarget.style.boxShadow = "0 0 0 3px rgba(249,115,22,0.12)";
            }}
            onBlur={e => {
              e.currentTarget.style.border = "1px solid rgba(255,255,255,0.10)";
              e.currentTarget.style.background = "rgba(255,255,255,0.06)";
              e.currentTarget.style.boxShadow = "none";
            }}
          />
        </div>

        {/* Icon buttons */}
        <div className="flex items-center gap-2">
          {[
            { Icon: RefreshCw },
          ].map(({ Icon }, i) => (
            <button
              key={i}
              className="w-8 h-8 rounded-xl flex items-center justify-center transition-all hover:scale-105"
              style={{ background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.09)", color: "rgba(255,255,255,0.45)" }}
              onMouseEnter={e => {
                (e.currentTarget as HTMLElement).style.color = "#f97316";
                (e.currentTarget as HTMLElement).style.background = "rgba(249,115,22,0.12)";
                (e.currentTarget as HTMLElement).style.border = "1px solid rgba(249,115,22,0.25)";
              }}
              onMouseLeave={e => {
                (e.currentTarget as HTMLElement).style.color = "rgba(255,255,255,0.45)";
                (e.currentTarget as HTMLElement).style.background = "rgba(255,255,255,0.06)";
                (e.currentTarget as HTMLElement).style.border = "1px solid rgba(255,255,255,0.09)";
              }}
            >
              <Icon size={13} />
            </button>
          ))}

          <button
            className="relative w-8 h-8 rounded-xl flex items-center justify-center transition-all hover:scale-105"
            style={{ background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.09)", color: "rgba(255,255,255,0.45)" }}
            onMouseEnter={e => {
              (e.currentTarget as HTMLElement).style.color = "#f97316";
              (e.currentTarget as HTMLElement).style.background = "rgba(249,115,22,0.12)";
              (e.currentTarget as HTMLElement).style.border = "1px solid rgba(249,115,22,0.25)";
            }}
            onMouseLeave={e => {
              (e.currentTarget as HTMLElement).style.color = "rgba(255,255,255,0.45)";
              (e.currentTarget as HTMLElement).style.background = "rgba(255,255,255,0.06)";
              (e.currentTarget as HTMLElement).style.border = "1px solid rgba(255,255,255,0.09)";
            }}
          >
            <Bell size={13} />
            <span
              className="absolute top-1.5 right-1.5 w-1.5 h-1.5 rounded-full"
              style={{ background: "#f97316", boxShadow: "0 0 6px rgba(249,115,22,0.70)" }}
            />
          </button>
        </div>

        {actions && <div className="flex items-center gap-2">{actions}</div>}
      </div>

      {/* Tab bar */}
      {tabs.length > 0 && setActiveTab && (
        <div className="flex gap-1 -mb-px">
          {tabs.map((tab, i) => (
            <button
              key={tab}
              onClick={() => setActiveTab(i)}
              className="px-4 py-2.5 text-[13px] border-b-2 transition-all whitespace-nowrap rounded-t-lg"
              style={i === activeTab ? {
                borderBottomColor: "#f97316",
                color: "#f97316",
                fontWeight: 800,
                background: "rgba(249,115,22,0.07)",
              } : {
                borderBottomColor: "transparent",
                color: "rgba(255,255,255,0.35)",
                fontWeight: 600,
              }}
            >
              {tab}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
