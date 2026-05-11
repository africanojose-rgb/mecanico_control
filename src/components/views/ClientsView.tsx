import React from "react";
import { 
  Search, 
  UserPlus, 
  Filter, 
  Phone, 
  MessageSquare, 
  ArrowRight, 
  Star,
  PlusCircle,
  Clock
} from "lucide-react";
import { cn } from "../../lib/utils";

const MOCK_CLIENTS = [
  {
    id: "#MT-8821",
    name: "Marcus Thorne",
    level: "Platinum",
    avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuDIHSjti5kjbAgft3JbMeVF9odZ9E1p8DU4v9mNhNJkA6BQzhseAxpiUB63pPpwyxme3omVAG214AI83i21bbk8O1qU5-ZCY7-dYvq-NBjHbbYYPk4xR-eVvbmenG1KnIrDWBosm8lz-y4WMjHkXxhymkfB_9zUlzTznmaISapCQEe7NgNF88-PwxrlMY8B7dCeqaY8XPmr3_yPwxrlMY8B7dCeqaY8XPmr3_yPmx1bXyFghnrsRIUQk2vzhe7A5uIMfpBysOMomB-qYAN58ZgKnBniqfzZ-jv7_mw",
    bikes: [
      { model: "Ducati Panigale V4 S", plate: "DX-992-K", year: 2023, lastService: "OCT 12, 2023", active: true },
      { model: "BMW R 1250 GS", plate: "B-GS-1250", year: 2021, lastService: "MAY 05, 2023" }
    ],
    status: "Trabajo Activo: Cambio de Pastillas"
  },
  {
    id: "#ER-4402",
    name: "Elena Rodriguez",
    level: "Standard",
    avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuDD4VMky7owEQ-z9SksM37dBh_Jg4wGCn_fp4bDTRCSr0onG4StoOec8M8VMjwFK9bZfNy5X5w3RQkDA9FmqUxbGc8MFu_i1R11bwENbPvxqG5Dg7pvs_2w6dttS7nJDpfyLMyriBbyv7ZNGTnBhZYyNVtEQuuNHofYbIp18x-B6m0LyxRpZLpMiFDzgepZJS9rmzzz49tkJfst8pm3MCgLeq2jJPOHlvLi9ydao1g3FcC2bnqldiwNku7eMSrLqDGOmhjZavWDm9E",
    bikes: [
      { model: "Triumph Street Triple RS", plate: "TR-ST-765", year: 2022, lastService: "AGO 19, 2023", warning: "Cambio de aceite vencido" }
    ],
    status: "Requiere atención inmediata"
  },
  {
    id: "#JM-9012",
    name: "Jackson Miller",
    level: "Standard",
    avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuBcG9S4jh7KOcOmwpcyEkkUB5LbZo29nP-tGGLdWdlE_v9uOgP3EzFeFCsF35qsmLEjSrvJk4vy02Kd71Js-TTcuSIFwg9_GJEyC3Y2h0QKRVNzsdgYm4IZhc3tnjKZ5ZOGMwNkwh5djQ0rLuxDxpprzcPjFVKLWWTNLPyhw6pgA3rT9lpQTCANdHFh6ewLO228WNmzciQ3XRaL0Ld8c5AiEkRsWOEhRsjEkmuvLyMqGVjIt9HQbcGwAdT8wlNvBOkxonYT-G-PvvY",
    bikes: [
      { model: "Harley Iron 883", plate: "HD-MIL-88", year: 2019, lastService: "NOV 30, 2023" }
    ],
    status: "Sin trabajos pendientes"
  }
];

export default function ClientsView() {
  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      {/* Search and Action Bar */}
      <section className="flex flex-col md:flex-row gap-4 items-center justify-between bg-surface-container-low p-6 rounded-xl border border-outline-variant shadow-lg metallic-border">
        <div className="relative w-full md:max-w-md">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-on-surface-variant/50" />
          <input 
            type="text" 
            placeholder="Buscar por nombre, teléfono o placa..."
            className="w-full h-12 pl-12 pr-4 bg-surface-container border border-outline-variant rounded-lg focus:ring-2 focus:ring-primary-container outline-none transition-all placeholder:text-on-surface-variant/30"
          />
        </div>
        <div className="flex gap-3 w-full md:w-auto">
          <button className="flex-1 md:flex-none h-12 px-6 bg-primary-container text-on-primary-container font-mono text-xs font-black uppercase rounded-lg shadow-xl active:scale-95 transition-all flex items-center justify-center gap-2">
            <UserPlus className="w-5 h-5" />
            Añadir Cliente
          </button>
          <button className="h-12 w-12 flex items-center justify-center bg-surface-container-high border border-outline-variant text-on-surface rounded-lg hover:bg-surface-bright transition-colors">
            <Filter className="w-5 h-5" />
          </button>
        </div>
      </section>

      {/* Grid of Clients */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {MOCK_CLIENTS.map((client) => (
          <ClientCard key={client.id} client={client} />
        ))}
      </div>

      <div className="flex justify-center pb-8 text-on-surface-variant">
        <button className="px-10 h-14 border border-outline/30 text-on-surface-variant font-mono text-xs font-black uppercase rounded-xl hover:bg-surface-container hover:text-primary transition-all tracking-widest">
          Cargar más clientes
        </button>
      </div>
    </div>
  );
}

interface ClientCardProps {
  client: any;
}

const ClientCard: React.FC<ClientCardProps> = ({ client }) => {
  const isPlatinum = client.level === 'Platinum';

  return (
    <div className={cn(
      "bg-surface-container-low border rounded-2xl overflow-hidden shadow-2xl transition-all metallic-border group",
      isPlatinum ? "border-primary-container shadow-[0_0_20px_rgba(255,87,26,0.15)] ring-1 ring-primary-container/20" : "border-outline-variant"
    )}>
      <div className="p-6 flex flex-col sm:flex-row items-start gap-6">
        {/* Profile Image */}
        <div className="relative shrink-0">
          <div className={cn(
            "w-20 h-20 rounded-full overflow-hidden border-2 p-0.5",
            isPlatinum ? "border-primary-container" : "border-outline-variant/50"
          )}>
            <img src={client.avatar} alt={client.name} className="w-full h-full object-cover rounded-full grayscale-[50%] group-hover:grayscale-0 transition-all duration-500" />
          </div>
          {isPlatinum && (
            <div className="absolute -bottom-1 -right-1 bg-primary-container p-1 rounded-full border-2 border-surface shadow-lg">
              <Star className="w-3 h-3 text-white fill-white" />
            </div>
          )}
        </div>

        {/* Info */}
        <div className="flex-1 w-full">
          <div className="flex flex-col sm:flex-row justify-between items-start gap-4">
            <div>
              <h3 className="font-display text-2xl font-black text-primary tracking-tight">{client.name}</h3>
              <p className="font-mono text-[10px] text-on-surface-variant font-black uppercase tracking-widest mt-1">
                Miembro {client.level} • ID: {client.id}
              </p>
            </div>
            <div className="flex gap-2">
              <button className="w-12 h-12 bg-secondary-container/20 text-primary rounded-full flex items-center justify-center hover:bg-primary-container hover:text-white transition-all shadow-md active:scale-90">
                <Phone className="w-5 h-5" />
              </button>
              <button className="w-12 h-12 bg-secondary-container/20 text-green-500 rounded-full flex items-center justify-center hover:bg-green-500 hover:text-white transition-all shadow-md active:scale-90">
                <MessageSquare className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Bikes Section */}
          <div className="mt-8 pt-6 border-t border-outline-variant/30">
            <div className="flex items-center justify-between mb-4">
              <h4 className="font-mono text-[10px] font-black uppercase text-on-surface-variant tracking-[0.2em]">Motocicletas Registradas</h4>
              <PlusCircle className="w-4 h-4 text-outline/40 hover:text-primary cursor-pointer transition-colors" />
            </div>
            
            <div className="space-y-3">
              {client.bikes.map((bike: any, idx: number) => (
                <div key={idx} className={cn(
                  "p-4 rounded-xl border flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 transition-colors",
                  bike.active ? "bg-primary-container/5 border-primary-container/30" : "bg-surface-container border-outline-variant/30"
                )}>
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <p className={cn("font-display font-extrabold text-base", bike.active ? "text-primary" : "text-on-surface")}>{bike.model}</p>
                      {bike.warning && <span className="bg-red-500 w-2 h-2 rounded-full animate-pulse" />}
                    </div>
                    <div className="flex gap-4 mt-2">
                      <span className="font-mono text-[10px] bg-surface-container-highest/50 px-2 py-0.5 rounded text-on-surface-variant font-bold">{bike.year}</span>
                      <span className="font-mono text-[10px] text-primary/70 font-bold uppercase tracking-widest">{bike.plate}</span>
                    </div>
                  </div>
                  <div className="text-left sm:text-right w-full sm:w-auto">
                    <p className="text-[9px] uppercase tracking-widest font-black text-on-surface-variant">Último Servicio</p>
                    <p className="font-mono text-[11px] font-bold mt-1 text-on-surface">{bike.lastService}</p>
                    {bike.warning && <p className="text-[9px] text-red-500 font-bold mt-1 uppercase italic tracking-tighter">{bike.warning}</p>}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Footer Info */}
      <div className={cn(
        "px-6 py-3 flex flex-col sm:flex-row justify-between items-center gap-2",
        isPlatinum ? "bg-primary-container/10" : "bg-surface-container-high"
      )}>
        <div className="flex items-center gap-2">
          <Clock className="w-3.5 h-3.5 text-on-surface-variant" />
          <span className="text-xs font-bold text-on-surface-variant italic truncate max-w-[200px]">
            {client.status}
          </span>
        </div>
        <button className="text-primary font-mono text-[10px] font-black uppercase flex items-center gap-2 hover:translate-x-1 transition-transform group">
          Historial Completo
          <ArrowRight className="w-3 h-3 group-hover:stroke-[3]" />
        </button>
      </div>
    </div>
  );
}
