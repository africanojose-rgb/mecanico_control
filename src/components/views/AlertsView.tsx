import React from "react";
import { 
  Bell, 
  ShieldCheck, 
  Timer, 
  MessageSquare,
  AlertTriangle,
  CheckCircle2,
  ChevronRight,
  ArrowRight
} from "lucide-react";
import { cn } from "../../lib/utils";

const MAINTENANCES = [
  { 
    id: 1, 
    type: "oil", 
    title: "Cambio de Aceite y Filtro", 
    desc: "Vence en 5 días • Marca de 12,000 km", 
    client: "Alex Thompson", 
    date: "24 Oct", 
    status: "programado" 
  },
  { 
    id: 2, 
    type: "tire", 
    title: "Inspección de Neumáticos", 
    desc: "Revisión programada • Estacional", 
    client: "Sarah Miller", 
    date: "28 Oct", 
    status: "programado" 
  },
  { 
    id: 3, 
    type: "chain", 
    title: "Limpieza de Cadena", 
    desc: "Retrasado por 2 días", 
    client: "Tom Baker", 
    date: "17 Oct", 
    status: "vencido",
    urgent: true 
  },
];

export default function AlertsView() {
  return (
    <div className="space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-500">
      {/* Top Banner Stats */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <AlertKPICard 
          label="GARANTÍAS ACTIVAS" 
          val="24" 
          icon={<ShieldCheck className="w-8 h-8 text-primary" />} 
          color="primary"
        />
        <AlertKPICard 
          label="POR VENCER" 
          val="03" 
          icon={<Timer className="w-8 h-8 text-red-500" />} 
          color="red"
        />
        <AlertKPICard 
          label="PENDIENTES" 
          val="12" 
          icon={<MessageSquare className="w-8 h-8 text-tertiary" />} 
          color="tertiary"
        />
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        {/* Guarantees Section */}
        <div className="lg:col-span-7 space-y-6">
          <div className="flex items-center justify-between">
            <h3 className="font-display text-2xl font-bold flex items-center gap-3">
              <ShieldCheck className="w-6 h-6 text-primary" />
              Garantías Especiales
            </h3>
            <button className="bg-primary-container text-on-primary-container px-4 py-2 rounded-lg font-mono text-[10px] font-black uppercase tracking-widest hover:brightness-110 active:scale-95 transition-all">
              Nuevo Registro
            </button>
          </div>

          <div className="space-y-4">
            <GuaranteeItem 
              title="Revisión General de Motor" 
              subtitle="Ducati Panigale V4 (2022) • M. Rossi"
              days="02"
              hours="14"
              status="vencimiento próximo"
              urgent
              img="https://lh3.googleusercontent.com/aida-public/AB6AXuApcUYxZ7xSLp4I-boZ22YOlHnthiWBNT3dQ-Pt13N0S57ixHR9lyzj76sDLJ6iQ8Cg8fMP9yb7mGJgvhd-RGzm-6iKWfoxG3HISeEncApql7uzlVrgBnzRCGllTemHKx_cFB6mTc687w7BEmV969uNxIwnxQued7rqF8nHKzzOuD054JIZgbU5yDib9-TZL-Vd8xknIXUmdskB-QxTxBLhvboAulPKz_jpwAFRf5e8WEqAZXmCvb-RXeWQ0EgYpFwZDKBl0I9qG8g"
            />
            <GuaranteeItem 
              title="Ajuste de Suspensión Pro" 
              subtitle="BMW R1250GS • S. Johansson"
              days="184"
              status="Certificado #G-9021"
              img="https://lh3.googleusercontent.com/aida-public/AB6AXuB5ITlUsv6byZpSa0DvQNdLr54tWJp02o0wN5b14oiaNm08CykDQBc0HH82hxmgIuyUV3yB5hngppnxmTjgh04qZMS0CIwhCsFrFKHajC5v8f5kEl4Z7a9RLzlqrBHLRXJaF-0uENLzZWotCdr4umTYx23wZnmcenzdRNf7iCmZuCilsY1hnJEk4TTExluvxqWsfStXV0RiUSP3zyLs1JL_OwFg6l6-o8dqX4BPadmGx-g6kQEbKO293m6rXb2GXP0h00tN9uLJKXg"
            />
          </div>
        </div>

        {/* Maintenance Log */}
        <div className="lg:col-span-5 space-y-6">
          <h3 className="font-display text-2xl font-bold flex items-center gap-3">
            <Bell className="w-6 h-6 text-tertiary" />
            Mantenimiento
          </h3>
          
          <div className="bg-surface-container border border-outline-variant rounded-2xl overflow-hidden shadow-xl metallic-border divide-y divide-outline-variant">
            {MAINTENANCES.map((item) => (
              <div key={item.id} className={cn("p-6 space-y-6 transition-colors", item.urgent ? "bg-red-500/5" : "hover:bg-surface-bright")}>
                <div className="flex items-start justify-between">
                  <div className="flex gap-4">
                    <div className={cn("p-3 rounded-xl border border-outline-variant", item.urgent ? "bg-red-500/10 text-red-500" : "bg-surface-container-high text-tertiary")}>
                      <Bell className="w-6 h-6" />
                    </div>
                    <div>
                      <h4 className={cn("font-bold text-lg leading-tight", item.urgent && "text-red-500")}>{item.title}</h4>
                      <p className="text-xs text-on-surface-variant font-medium mt-1">{item.desc}</p>
                      <p className="text-[10px] text-primary font-black uppercase tracking-widest mt-2">CLIENTE: {item.client}</p>
                    </div>
                  </div>
                  <div className="text-right shrink-0">
                    <p className="text-[9px] font-mono font-black text-on-surface-variant uppercase tracking-widest">
                      {item.status === 'vencido' ? "VENCIDO" : "FECHA"}
                    </p>
                    <p className={cn("text-sm font-black mt-1", item.urgent && "text-red-500")}>{item.date}, 2024</p>
                  </div>
                </div>

                <div className="flex gap-3">
                  <button className={cn(
                    "flex-1 py-3 rounded-xl flex items-center justify-center gap-3 text-xs font-black uppercase tracking-widest transition-all",
                    item.urgent 
                      ? "bg-red-500 text-white shadow-xl hover:brightness-110 active:scale-95" 
                      : "bg-green-600/10 text-green-500 border border-green-600/20 hover:bg-green-600/20"
                  )}>
                    {item.urgent ? "ENVIAR ALERTA CRÍTICA" : "RECORDATORIO WHATSAPP"}
                    <ArrowRight className="w-4 h-4" />
                  </button>
                  <button className="bg-surface-container-high p-3 rounded-xl text-on-surface-variant hover:text-on-surface transition-all border border-outline-variant/30">
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </div>
              </div>
            ))}
            <div className="p-4 bg-surface-container-high flex justify-center">
              <button className="text-[10px] font-mono font-black uppercase text-on-surface-variant tracking-widest hover:text-primary transition-colors">
                Ver todas las alertas completadas
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function AlertKPICard({ label, val, icon, color }: { label: string, val: string, icon: React.ReactNode, color: string }) {
  const colorMap: Record<string, string> = {
    primary: "border-primary-container",
    red: "border-red-500",
    tertiary: "border-tertiary"
  };

  return (
    <div className={cn("bg-surface-container p-6 rounded-2xl border-l-4 shadow-xl metallic-border hover:translate-y-[-2px] transition-transform", colorMap[color])}>
      <p className="font-mono text-[10px] font-black text-on-surface-variant tracking-[0.2em] mb-4">{label}</p>
      <div className="flex justify-between items-end">
        <h2 className={cn("font-display text-4xl font-black", color === 'red' ? 'text-red-500' : color === 'tertiary' ? 'text-tertiary' : 'text-primary')}>{val}</h2>
        {icon}
      </div>
    </div>
  );
}

function GuaranteeItem({ title, subtitle, days, hours, status, urgent, img }: { title: string, subtitle: string, days: string, hours?: string, status: string, urgent?: boolean, img: string }) {
  return (
    <div className={cn(
      "bg-surface-container p-5 rounded-2xl border flex flex-col md:flex-row gap-6 items-center overflow-hidden transition-all metallic-border",
      urgent ? "border-red-500/40 bg-red-500/5 shadow-[0_0_20px_rgba(248,113,113,0.1)]" : "border-outline-variant"
    )}>
      <div className="w-full md:w-28 h-28 rounded-xl bg-surface-container-lowest overflow-hidden shrink-0 border border-outline-variant/20">
        <img src={img} alt={title} className="w-full h-full object-cover opacity-60 grayscale hover:grayscale-0 hover:opacity-100 transition-all duration-700" />
      </div>
      <div className="flex-grow w-full space-y-4">
        <div className="flex justify-between items-start">
          <div>
            <h4 className={cn("font-display text-xl font-bold tracking-tight", urgent ? "text-red-500" : "text-primary")}>{title}</h4>
            <p className="text-on-surface-variant text-xs font-medium uppercase tracking-tighter mt-1">{subtitle}</p>
          </div>
          {urgent && <span className="bg-red-500 text-white px-2 py-1 rounded text-[9px] font-black uppercase tracking-widest shadow-lg">URGENTE</span>}
        </div>
        
        <div className="flex items-center gap-8">
          <div className="flex gap-4">
            <div className="text-center">
              <p className={cn("font-display text-2xl font-black", urgent ? "text-red-500" : "text-on-surface")}>{days}</p>
              <p className="text-[10px] font-mono font-black uppercase tracking-widest text-on-surface-variant">DÍAS</p>
            </div>
            {hours && (
              <div className="text-center border-l border-outline-variant/30 pl-4">
                <p className={cn("font-display text-2xl font-black", urgent ? "text-red-500" : "text-on-surface")}>{hours}</p>
                <p className="text-[10px] font-mono font-black uppercase tracking-widest text-on-surface-variant">HRS</p>
              </div>
            )}
          </div>
          <div className="h-10 w-[1px] bg-outline-variant/30" />
          <div>
            <p className="font-mono text-[9px] text-on-surface-variant font-black uppercase tracking-widest mb-1">CUMPLIMIENTO</p>
            <p className={cn("text-xs font-black uppercase tracking-widest flex items-center gap-2", urgent ? "text-red-500" : "text-primary")}>
              {urgent ? <AlertTriangle className="w-3.5 h-3.5" /> : <CheckCircle2 className="w-3.5 h-3.5" />}
              {status}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
