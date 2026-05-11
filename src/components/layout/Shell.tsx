import React from "react";
import { 
  BarChart3, 
  Wrench, 
  Users, 
  Bell, 
  LayoutDashboard,
  UserCircle
} from "lucide-react";
import { ViewType } from "../../types";
import { cn } from "../../lib/utils";

interface LayoutProps {
  children: React.ReactNode;
  activeView: ViewType;
  onViewChange: (view: ViewType) => void;
}

export default function Shell({ children, activeView, onViewChange }: LayoutProps) {
  const navItems = [
    { id: "panel", label: "Panel", icon: LayoutDashboard, badge: false },
    { id: "trabajos", label: "Trabajos", icon: Wrench, badge: false },
    { id: "finanzas", label: "Finanzas", icon: BarChart3, badge: false },
    { id: "clientes", label: "Clientes", icon: Users, badge: false },
    { id: "alertas", label: "Alertas", icon: Bell, badge: true },
  ] as const;

  return (
    <div className="min-h-screen bg-background text-on-surface pb-24 md:pb-0 md:pt-16">
      {/* Top App Bar */}
      <header className="fixed top-0 left-0 w-full z-50 bg-surface-container shadow-md border-b border-outline-variant flex justify-between items-center px-4 md:px-6 h-16">
        <div className="flex items-center gap-2 group cursor-pointer" onClick={() => onViewChange('panel')}>
          <div className="p-1.5 bg-primary-container/10 rounded-lg group-hover:bg-primary-container/20 transition-colors">
            <Wrench className="w-6 h-6 text-primary group-hover:rotate-12 transition-transform" />
          </div>
          <h1 className="font-display text-xl font-extrabold tracking-tighter text-primary">
            MOTO-TECH PRO
          </h1>
        </div>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => onViewChange(item.id)}
              className={cn(
                "relative h-16 font-mono text-xs uppercase tracking-wider px-2 transition-all hover:text-primary",
                activeView === item.id 
                  ? "text-primary after:absolute after:bottom-0 after:left-0 after:w-full after:h-0.5 after:bg-primary active-glow"
                  : "text-on-surface-variant"
              )}
            >
              {item.label}
              {item.badge && (
                <span className="absolute top-4 -right-1 w-2 h-2 bg-primary-container rounded-full" />
              )}
            </button>
          ))}
        </nav>

        <div className="flex items-center gap-4">
          <button className="hidden md:flex p-2 hover:bg-surface-bright rounded-full text-on-surface-variant transition-colors">
            <Bell className="w-5 h-5" />
          </button>
          <button className="p-1 hover:bg-surface-bright rounded-full transition-colors">
            <UserCircle className="w-8 h-8 text-on-surface-variant" />
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto p-4 md:p-6 lg:p-8">
        {children}
      </main>

      {/* Mobile Bottom Nav */}
      <nav className="md:hidden fixed bottom-0 left-0 w-full bg-surface-container-low border-t border-outline-variant shadow-2xl flex justify-around items-center px-4 pb-2 h-20 z-50">
        {navItems.map((item) => (
          <button
            key={item.id}
            onClick={() => onViewChange(item.id)}
            className={cn(
              "flex flex-col items-center justify-center gap-1 transition-all",
              activeView === item.id 
                ? "text-primary-container bg-secondary-container/20 px-4 py-2 rounded-xl shadow-inner scale-110" 
                : "text-on-surface-variant opacity-70"
            )}
          >
            <item.icon className="w-6 h-6" />
            <span className="font-mono text-[10px] uppercase font-semibold">
              {item.label}
            </span>
          </button>
        ))}
      </nav>

      <style>{`
        .active-glow {
          text-shadow: 0 0 12px rgba(255, 181, 158, 0.4);
        }
      `}</style>
    </div>
  );
}
