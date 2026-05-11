import {
  BrainCircuit,
  Code2,
  Cpu,
  HelpCircle,
  LayoutDashboard,
  ListOrdered,
  MessageCircle,
  MonitorSmartphone,
  PlusCircle,
  UserCircle,
} from "lucide-react";
import type { ReactNode } from "react";
import { Link, useLocation } from "react-router-dom";

interface LayoutProps {
  children: ReactNode;
}

const navItems = [
  { label: "Dashboard", href: "/", icon: LayoutDashboard },
  { label: "Messages", href: "/messages", icon: MessageCircle },
  { label: "My Listings", href: "/my-listings", icon: ListOrdered },
  { label: "Account", href: "/account", icon: UserCircle },
  { label: "Help", href: "/help", icon: HelpCircle },
];

const branchIcons = {
  ENTC: Cpu,
  "AI&ML": BrainCircuit,
  CSE: Code2,
  IT: MonitorSmartphone,
};

export { branchIcons };

export function Layout({ children }: LayoutProps) {
  const location = useLocation();

  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-background">
      {/* Sidebar — desktop only */}
      <aside className="hidden md:flex flex-col w-56 shrink-0 bg-card border-r border-border min-h-screen sticky top-0">
        <div className="px-5 py-6 border-b border-border">
          <Link
            to="/"
            data-ocid="nav.logo.link"
            className="text-2xl font-display font-bold text-foreground tracking-tight hover:text-accent transition-colors"
          >
            Pivot
          </Link>
        </div>
        <nav className="flex flex-col gap-1 px-3 py-4 flex-1">
          {navItems.slice(0, 4).map((item) => {
            const Icon = item.icon;
            const active = location.pathname === item.href;
            return (
              <Link
                key={item.href}
                to={item.href}
                data-ocid={`nav.${item.label.toLowerCase().replace(" ", "_")}.link`}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-smooth ${
                  active
                    ? "bg-accent text-accent-foreground shadow-subtle"
                    : "text-muted-foreground hover:bg-muted hover:text-foreground"
                }`}
              >
                <Icon size={18} />
                {item.label}
              </Link>
            );
          })}
        </nav>
        <div className="px-3 py-4 border-t border-border flex flex-col gap-1">
          {navItems.slice(4).map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.href}
                to={item.href}
                data-ocid={`nav.${item.label.toLowerCase()}.link`}
                className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-muted-foreground hover:bg-muted hover:text-foreground transition-smooth"
              >
                <Icon size={18} />
                {item.label}
              </Link>
            );
          })}
        </div>
      </aside>

      {/* Main content */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Mobile top bar */}
        <header className="md:hidden sticky top-0 z-30 bg-card border-b border-border shadow-subtle flex items-center justify-between px-4 py-3">
          <Link
            to="/"
            data-ocid="mobile.nav.logo.link"
            className="text-xl font-display font-bold text-foreground tracking-tight"
          >
            Pivot
          </Link>
          <Link
            to="/sell"
            data-ocid="mobile.nav.sell_button"
            className="flex items-center gap-1.5 badge-verified text-xs px-3 py-1.5"
          >
            <PlusCircle size={14} />
            Quick Sell
          </Link>
        </header>

        {/* Page content */}
        <main className="flex-1 pb-20 md:pb-0">{children}</main>

        {/* Footer */}
        <footer className="hidden md:block border-t border-border bg-muted/40 px-6 py-4 text-xs text-muted-foreground text-center">
          © {new Date().getFullYear()}. Built with love using{" "}
          <a
            href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(typeof window !== "undefined" ? window.location.hostname : "")}`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-accent hover:underline"
          >
            caffeine.ai
          </a>
        </footer>
      </div>

      {/* Mobile bottom nav */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-card border-t border-border flex items-center justify-around px-2 py-2 shadow-elevated">
        {navItems.slice(0, 4).map((item) => {
          const Icon = item.icon;
          const active = location.pathname === item.href;
          return (
            <Link
              key={item.href}
              to={item.href}
              data-ocid={`mobile.nav.${item.label.toLowerCase().replace(" ", "_")}.link`}
              className={`flex flex-col items-center gap-0.5 px-3 py-1.5 rounded-xl transition-smooth ${
                active ? "text-accent" : "text-muted-foreground"
              }`}
            >
              <Icon size={20} />
              <span className="text-[10px] font-medium">{item.label}</span>
            </Link>
          );
        })}
        <Link
          to="/sell"
          data-ocid="mobile.nav.sell.link"
          className="flex flex-col items-center gap-0.5 px-3 py-1.5 rounded-xl text-accent"
        >
          <PlusCircle size={20} />
          <span className="text-[10px] font-medium">Sell</span>
        </Link>
      </nav>
    </div>
  );
}
