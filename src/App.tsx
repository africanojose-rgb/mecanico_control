import React, { useState } from "react";
import Shell from "./components/layout/Shell";
import FinancialView from "./components/views/FinancialView";
import JobsView from "./components/views/JobsView";
import ClientsView from "./components/views/ClientsView";
import AlertsView from "./components/views/AlertsView";
import { ViewType } from "./types";
import { 
  BarChart3, 
  Wrench, 
  Users, 
  Settings, 
  TrendingUp, 
  Clock,
  Bell
} from "lucide-react";
import { cn } from "./lib/utils";

export default function App() {
  const [activeView, setActiveView] = useState<ViewType>("panel");

  const renderView = () => {
    switch (activeView) {
      case "finanzas": return <FinancialView />;
      case "trabajos": return <JobsView />;
      case "clientes": return <ClientsView />;
      case "alertas": return <AlertsView />;
      default: return <DashboardSummary onNavigate={setActiveView} />;
    }
  };

  return (
    <Shell activeView={activeView} onViewChange={setActiveView}>
      {renderView()}
    </Shell>
  );
}

function DashboardSummary({ onNavigate }: { onNavigate: (view: ViewType) => void }) {
  return (
    <div className="space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <header>
        <h2 className="font-display text-4xl font-extrabold text-on-surface tracking-tight">Centro de Taller</h2>
        <p className="font-mono text-xs text-primary font-bold uppercase tracking-widest mt-2">Seguimiento de mantenimiento de precisión activo.</p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <button 
          onClick={() => onNavigate('trabajos')}
          className="flex items-center justify-center gap-3 bg-primary-container text-on-primary-container font-mono text-xs font-black uppercase px-10 py-5 rounded-2xl shadow-xl hover:brightness-110 active:scale-95 transition-all w-full md:w-auto"
        >
          <Wrench className="w-5 h-5" />
          Nuevo Trabajo
        </button>
        <button 
          onClick={() => onNavigate('clientes')}
          className="flex items-center justify-center gap-3 border-2 border-outline/30 text-primary font-mono text-xs font-black uppercase px-10 py-5 rounded-2xl hover:bg-surface-bright transition-all w-full md:w-auto"
        >
          <Users className="w-5 h-5" />
          Directorio de Clientes
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
        {/* Income Summary (Small snippet of Finanzas) */}
        <div className="md:col-span-8 bg-surface-container-low rounded-2xl p-8 metallic-border shadow-2xl border border-outline-variant/30">
          <div className="flex justify-between items-center mb-10">
            <div>
              <h3 className="font-display text-2xl font-bold flex items-center gap-3">
                <BarChart3 className="w-6 h-6 text-primary" />
                Ingresos Semanales
              </h3>
              <p className="text-on-surface-variant font-mono text-[10px] font-black uppercase tracking-widest mt-1">08 ABR - 14 ABR</p>
            </div>
            <div className="text-right">
              <span className="font-display text-3xl font-black text-primary">$4,820.00</span>
              <p className="text-green-400 font-mono text-[10px] font-black uppercase tracking-tighter mt-1">+12% VS SEMANA ANTERIOR</p>
            </div>
          </div>
          <div className="h-48 flex items-end justify-between gap-2 pt-6">
            <BarItem height={40} label="Lun" />
            <BarItem height={65} label="Mar" />
            <BarItem height={45} label="Mié" />
            <BarItem height={90} label="Jue" active />
            <BarItem height={70} label="Vie" />
            <BarItem height={30} label="Sáb" />
            <BarItem height={20} label="Dom" />
          </div>
        </div>

        {/* Quick Alerts List */}
        <div className="md:col-span-4 bg-surface-container rounded-2xl p-8 metallic-border shadow-2xl border border-outline-variant/30 space-y-6">
          <h3 className="font-display text-xl font-bold flex items-center gap-3">
            <Bell className="w-5 h-5 text-primary" />
            Alertas Críticas
          </h3>
          <div className="space-y-4">
            <QuickAlert 
              title="Revisión de Pastillas" 
              subtitle="DUCATI PANIGALE • J. DOE" 
              tag="URGENTE" 
              urgent 
            />
            <QuickAlert 
              title="Garantía por Expirar" 
              subtitle="HARLEY FAT BOY • S. MILLER" 
              tag="EN 2D" 
            />
          </div>
          <button 
            onClick={() => onNavigate('alertas')}
            className="w-full text-center py-4 border-t border-outline-variant font-mono text-[10px] font-black uppercase text-primary tracking-[0.2em] hover:text-white transition-colors mt-4"
          >
            Ver Todas las Alertas
          </button>
        </div>
      </div>
    </div>
  );
}

function BarItem({ height, label, active }: { height: number, label: string, active?: boolean }) {
  return (
    <div className="flex-1 flex flex-col justify-end gap-3 group">
      <div 
        className={cn(
          "w-full rounded-t-lg transition-all duration-700",
          active ? "bg-primary-container shadow-[0_0_20px_rgba(255,87,26,0.3)]" : "bg-surface-container-highest/60 group-hover:bg-primary/20"
        )} 
        style={{ height: `${height}%` }}
      />
      <div className="flex flex-col items-center">
        {active && <span className="bg-primary-container text-white text-[8px] font-black px-1 rounded absolute -top-10 shadow-lg animate-bounce">ACTIVO</span>}
        <span className="font-mono text-[9px] font-black text-on-surface-variant uppercase tracking-tighter opacity-50 group-hover:opacity-100">{label}</span>
      </div>
    </div>
  );
}

function QuickAlert({ title, subtitle, tag, urgent }: { title: string, subtitle: string, tag: string, urgent?: boolean }) {
  return (
    <div className={cn(
      "p-4 rounded-xl border border-l-4 transition-all hover:translate-x-1",
      urgent ? "status-bar-red bg-red-500/5 border-outline-variant/20 shadow-md" : "status-bar-orange bg-surface-container-high border-outline-variant/20"
    )}>
      <div className="flex justify-between items-start gap-4">
        <div>
          <p className="font-bold text-sm leading-tight text-on-surface">{title}</p>
          <p className="font-mono text-[9px] font-black text-on-surface-variant uppercase tracking-widest mt-1">{subtitle}</p>
        </div>
        <span className={cn(
          "text-[8px] font-black px-2 py-0.5 rounded tracking-widest",
          urgent ? "bg-red-500 text-white shadow-sm" : "bg-primary-container/20 text-primary border border-primary-container/20"
        )}>
          {tag}
        </span>
      </div>
    </div>
  );
}
