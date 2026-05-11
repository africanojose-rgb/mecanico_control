import React, { useState } from "react";
import { 
  Search, 
  Plus, 
  MoreVertical, 
  Clock, 
  User, 
  AlertTriangle, 
  CheckCircle2, 
  Settings2,
  Filter
} from "lucide-react";
import { cn } from "../../lib/utils";

const MOCK_JOBS = [
  { 
    id: "#MT-821", 
    asset: "Ducati Panigale V4", 
    plate: "DX-92-RR", 
    status: "in_progress", 
    client: "Marcus Thorne", 
    time: "Hoy, 5:00 PM",
    task: "Cambio de Pastillas"
  },
  { 
    id: "#MT-819", 
    asset: "Triumph Scrambler", 
    plate: "BK-44-LT", 
    status: "critical", 
    client: "Sarah Jenkins", 
    time: "Ayer, 2:00 PM",
    task: "Piezas retrasadas: Pastillas",
    isCritical: true
  },
  { 
    id: "#MT-815", 
    asset: "BMW R1250 GS", 
    plate: "GS-88-ZZ", 
    status: "completed", 
    client: "Big Al", 
    time: "24 Oct, 2:30 PM",
    task: "Listo para facturar"
  },
  { 
    id: "#MT-812", 
    asset: "Harley Fat Boy", 
    plate: "HD-01-FL", 
    status: "in_progress", 
    client: "John Wick", 
    time: "Mañana, 10:00 AM",
    task: "Reconstrucción Motor - Fase 2"
  },
];

export default function JobsView() {
  const [filter, setFilter] = useState("all");

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      {/* Search & Filter */}
      <section className="bg-surface-container-low p-6 rounded-xl border border-outline-variant shadow-lg metallic-border">
        <div className="flex flex-col md:flex-row gap-6 items-end justify-between">
          <div className="w-full md:max-w-md space-y-2">
            <label className="font-mono text-xs text-outline uppercase tracking-widest font-bold">Buscar Trabajos Activos</label>
            <div className="relative group">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-outline group-focus-within:text-primary transition-colors" />
              <input 
                type="text" 
                placeholder="VIN, Placa o Cliente..."
                className="w-full h-12 bg-surface-container-high border border-outline-variant focus:border-primary-container focus:ring-1 focus:ring-primary-container text-on-surface pl-12 pr-4 rounded-lg transition-all outline-none"
              />
            </div>
          </div>

          <div className="flex gap-2 p-1 bg-surface-container-high rounded-xl overflow-x-auto w-full md:w-auto">
            <FilterBtn active={filter === 'all'} onClick={() => setFilter('all')}>Todas</FilterBtn>
            <FilterBtn active={filter === 'pending'} onClick={() => setFilter('pending')}>Pendientes</FilterBtn>
            <FilterBtn active={filter === 'in_progress'} onClick={() => setFilter('in_progress')}>En Progreso</FilterBtn>
            <FilterBtn active={filter === 'completed'} onClick={() => setFilter('completed')}>Completados</FilterBtn>
          </div>
        </div>
      </section>

      {/* Workshop Stats Quick Card */}
      <div className="bg-primary-container rounded-2xl overflow-hidden p-6 relative shadow-2xl group active:scale-[0.99] transition-transform cursor-pointer">
        <div className="absolute -right-12 -bottom-12 opacity-10 group-hover:rotate-45 transition-transform duration-1000">
          <Settings2 className="w-64 h-64" />
        </div>
        <div className="relative z-10 flex flex-col md:flex-row justify-between gap-6 md:items-center">
          <div className="max-w-md">
            <h2 className="font-display text-2xl font-bold text-on-primary-container">Capacidad del Taller</h2>
            <p className="text-on-primary-container/80 mt-2 font-medium">Actualmente estás al 85% de capacidad. Considera reprogramar mantenimientos no críticos.</p>
          </div>
          <div className="min-w-[180px]">
            <div className="flex justify-between items-end mb-2">
              <span className="font-mono text-[10px] text-on-primary-container font-black uppercase tracking-widest">EFICIENCIA</span>
              <span className="font-display text-3xl font-black text-on-primary-container">92%</span>
            </div>
            <div className="w-full bg-on-primary-container/20 h-4 rounded-full overflow-hidden border border-on-primary-container/10 p-0.5">
              <div className="bg-white h-full rounded-full shadow-[0_0_12px_rgba(255,255,255,0.4)]" style={{ width: '92%' }} />
            </div>
          </div>
        </div>
      </div>

      {/* Grid of Job Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {MOCK_JOBS.map((job) => (
          <JobCard key={job.id} job={job} />
        ))}
      </div>

      {/* FAB */}
      <button className="fixed bottom-24 right-6 md:right-12 z-[60] w-16 h-16 bg-primary-container text-on-primary-container rounded-full shadow-[0_0_30px_rgba(255,87,26,0.5)] flex items-center justify-center hover:scale-110 active:scale-95 transition-all border-4 border-primary/10">
        <Plus className="w-8 h-8 stroke-[3]" />
      </button>
    </div>
  );
}

function FilterBtn({ active, children, onClick }: { active: boolean, children: React.ReactNode, onClick: () => void }) {
  return (
    <button 
      onClick={onClick}
      className={cn(
        "px-4 h-10 rounded-lg font-mono text-[10px] uppercase font-bold tracking-widest whitespace-nowrap transition-all",
        active 
          ? "bg-primary-container text-on-primary-container shadow-inner" 
          : "text-on-surface-variant hover:bg-surface-bright"
      )}
    >
      {children}
    </button>
  );
}

interface JobCardProps {
  job: any;
}

const JobCard: React.FC<JobCardProps> = ({ job }) => {
  const statusColors = {
    in_progress: "bg-primary-container",
    completed: "bg-tertiary",
    critical: "bg-red-500",
    pending: "bg-surface-variant"
  };

  const statusLabels = {
    in_progress: "En Progreso",
    completed: "Listo",
    critical: "Crítico",
    pending: "En Espera"
  };

  return (
    <div className="relative bg-surface-container-low border border-outline-variant rounded-xl overflow-hidden group hover:border-primary/50 transition-all shadow-xl p-5 metallic-border">
      <div className={cn("absolute left-0 top-0 w-1 h-full", statusColors[job.status as keyof typeof statusColors])} />
      
      <div className="flex justify-between items-start mb-6">
        <div>
          <h3 className="font-display text-xl font-bold text-on-surface tracking-tight group-hover:text-primary transition-colors">{job.asset}</h3>
          <p className="font-mono text-xs text-outline font-bold uppercase mt-1">Placa: {job.plate}</p>
        </div>
        <span className={cn(
          "px-3 py-1 rounded-lg font-mono text-[10px] font-black uppercase tracking-widest border",
          job.status === 'critical' ? 'bg-red-500/10 text-red-500 border-red-500/20' : 
          job.status === 'completed' ? 'bg-tertiary/10 text-tertiary border-tertiary/20' : 
          'bg-primary-container/10 text-primary-container border-primary-container/20'
        )}>
          {statusLabels[job.status as keyof typeof statusLabels]}
        </span>
      </div>

      <div className="space-y-4 mb-8">
        <div className="flex items-center gap-3 text-on-surface-variant">
          <Clock className={cn("w-4 h-4", job.status === 'critical' && 'text-red-500')} />
          <span className="text-sm font-medium">{job.time}</span>
        </div>
        <div className="flex items-center gap-3 text-on-surface-variant">
          <User className="w-4 h-4" />
          <span className="text-sm font-medium">{job.client}</span>
        </div>
        {job.task && (
          <div className={cn(
            "flex items-start gap-3 p-3 rounded-lg border",
            job.status === 'critical' ? 'bg-red-500/5 border-red-500/10 text-red-500' : 'bg-surface-container border-outline-variant/30 text-on-surface-variant'
          )}>
            <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
            <span className="text-xs font-bold leading-tight">{job.task}</span>
          </div>
        )}
      </div>

      <div className="flex gap-2">
        <button className="flex-1 bg-secondary-container hover:bg-surface-bright text-on-secondary-container h-10 rounded font-mono text-[10px] font-bold uppercase tracking-widest transition-all">
          Gestionar Trabajo
        </button>
        <button className="w-10 h-10 flex items-center justify-center border border-outline-variant rounded-lg hover:border-primary transition-all text-on-surface-variant">
          <MoreVertical className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
}
