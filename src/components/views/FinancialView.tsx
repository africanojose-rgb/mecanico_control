import React, { useState } from "react";
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  Cell
} from "recharts";
import { 
  TrendingUp, 
  Wrench, 
  Receipt, 
  DollarSign, 
  FileDown, 
  ArrowRight 
} from "lucide-react";
import { cn } from "../../lib/utils";

const MOCK_REVENUE_DATA = [
  { day: "LUN", labor: 1200, parts: 800 },
  { day: "MAR", labor: 2100, parts: 600 },
  { day: "MIÉ", labor: 1500, parts: 1200 },
  { day: "JUE", labor: 3200, parts: 400 },
  { day: "VIE", labor: 1800, parts: 900 },
  { day: "SÁB", labor: 1100, parts: 500 },
];

const MOCK_JOBS = [
  { id: "#JOB-8821", client: "Elias Vance", asset: "Ducati Panigale V4 S", labor: 1250, parts: 3420, paid: true },
  { id: "#JOB-8819", client: "Sarah Connor", asset: "Triumph Scrambler 1200", labor: 450, parts: 180, paid: true },
  { id: "#JOB-8815", client: "John Wick", asset: "Harley-Davidson Fat Boy", labor: 2800, parts: 5600, paid: false },
];

export default function FinancialView() {
  const [commissionPct, setCommissionPct] = useState(35);
  const laborTotal = 18420;
  const projectedPay = (laborTotal * commissionPct) / 100;
  const retainedProfit = laborTotal - projectedPay;

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      {/* Header Section */}
      <section className="flex flex-col md:flex-row md:items-end justify-between gap-6 bg-surface-container-low p-6 border border-outline-variant rounded-xl shadow-lg metallic-border">
        <div className="space-y-2">
          <h2 className="font-display text-3xl font-bold text-on-surface">Resumen Financiero</h2>
          <p className="text-on-surface-variant text-base">Analice el rendimiento del taller y la distribución de mano de obra.</p>
        </div>
        
        <div className="flex flex-wrap gap-4 items-end">
          <div className="space-y-2">
            <label className="font-mono text-xs text-primary uppercase tracking-widest font-bold">Rango de Fechas</label>
            <div className="flex items-center gap-3 bg-surface-container-high border border-outline-variant rounded-lg px-4 py-2">
              <input type="date" defaultValue="2023-10-01" className="bg-transparent border-none text-on-surface focus:ring-0 text-sm font-mono cursor-pointer" />
              <span className="text-outline-variant">al</span>
              <input type="date" defaultValue="2023-10-31" className="bg-transparent border-none text-on-surface focus:ring-0 text-sm font-mono cursor-pointer" />
            </div>
          </div>
          <button className="bg-primary-container text-on-primary-container h-12 px-8 font-mono text-xs uppercase font-bold rounded-lg hover:brightness-110 active:scale-95 transition-all shadow-md">
            Actualizar Reporte
          </button>
        </div>
      </section>

      {/* KPI Cards */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <KPICard 
          label="Ingreso Bruto Total" 
          value="$42,850.00" 
          growth="+12.5% vs mes anterior"
          icon={<DollarSign className="w-6 h-6" />}
          accent="primary"
        />
        <KPICard 
          label="Distribución Mano de Obra" 
          value="$18,420.00" 
          growth="43% del total bruto"
          icon={<Wrench className="w-6 h-6" />}
          accent="tertiary"
        />
        <KPICard 
          label="Repuestos y Gastos" 
          value="$12,180.50" 
          growth="Incluye insumos del taller"
          icon={<Receipt className="w-6 h-6" />}
          accent="outline"
        />
      </section>

      {/* Interactive Section */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Commission Engine */}
        <div className="lg:col-span-4 bg-surface-container p-8 border border-outline-variant rounded-xl shadow-lg flex flex-col justify-between metallic-border">
          <div>
            <h3 className="font-display text-xl font-bold mb-4 flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-primary" />
              Motor de Comisiones
            </h3>
            <p className="text-on-surface-variant text-sm mb-10 leading-relaxed">
              Ajuste la participación del mecánico para calcular la ganancia proyectada del taller tras el pago de mano de obra.
            </p>
            
            <div className="space-y-8">
              <div className="flex justify-between items-center">
                <span className="font-mono text-xs text-primary uppercase tracking-widest font-bold">COMISIÓN MECÁNICO</span>
                <span className="font-display text-2xl font-bold text-primary-container">{commissionPct}%</span>
              </div>
              
              <div className="relative group">
                <input 
                  type="range" 
                  min="0" 
                  max="100" 
                  value={commissionPct}
                  onChange={(e) => setCommissionPct(Number(e.target.value))}
                  className="w-full h-2 bg-surface-container-highest rounded-lg appearance-none cursor-pointer accent-primary-container"
                />
                <div className="flex justify-between text-[10px] font-mono text-on-surface-variant mt-3 font-bold uppercase tracking-tighter">
                  <span>0%</span>
                  <span>50%</span>
                  <span>100%</span>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-12 pt-8 border-t border-outline-variant space-y-4">
            <div className="flex justify-between items-center">
              <span className="text-on-surface-variant text-sm font-medium">Pago Proyectado (Mecánico):</span>
              <span className="text-on-surface font-mono font-bold text-lg">${projectedPay.toLocaleString()}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-on-surface-variant text-sm font-medium">Utilidad Retenida (Taller):</span>
              <span className="text-primary-container font-mono font-bold text-lg">${retainedProfit.toLocaleString()}</span>
            </div>
          </div>
        </div>

        {/* Chart Visualization */}
        <div className="lg:col-span-8 bg-surface-container p-8 border border-outline-variant rounded-xl shadow-lg metallic-border">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
            <h3 className="font-display text-xl font-bold">Velocidad de Ingresos</h3>
            <div className="flex gap-6">
              <LegendItem color="#ff571a" label="Mano de Obra" />
              <LegendItem color="#bcc7de" label="Repuestos" />
            </div>
          </div>
          
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={MOCK_REVENUE_DATA} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#2d3449" vertical={false} />
                <XAxis 
                  dataKey="day" 
                  stroke="#5c4037" 
                  fontSize={10} 
                  fontWeight="bold" 
                  axisLine={false} 
                  tickLine={false} 
                  dy={10}
                />
                <YAxis 
                  stroke="#5c4037" 
                  fontSize={10} 
                  fontWeight="bold" 
                  axisLine={false} 
                  tickLine={false}
                  tickFormatter={(val) => `$${val}`}
                />
                <Tooltip 
                  cursor={{ fill: 'rgba(255,255,255,0.05)' }}
                  contentStyle={{ backgroundColor: '#131b2e', border: '1px solid #5c4037', borderRadius: '8px' }}
                />
                <Bar dataKey="labor" stackId="a" fill="#ff571a" radius={[2, 2, 0, 0]} />
                <Bar dataKey="parts" stackId="a" fill="#bcc7de" radius={[0, 0, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Breakdown Table */}
      <section className="bg-surface-container border border-outline-variant rounded-xl overflow-hidden shadow-xl metallic-border">
        <div className="p-6 bg-surface-container-high border-b border-outline-variant flex justify-between items-center">
          <h3 className="font-display text-xl font-bold">Ingresos por Trabajo</h3>
          <button className="p-2 hover:bg-surface-bright rounded-lg transition-colors text-primary-container">
            <FileDown className="w-5 h-5" />
          </button>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead className="bg-surface-container-highest">
              <tr>
                <TableTh>ID TRABAJO</TableTh>
                <TableTh>CLIENTE / ACTIVO</TableTh>
                <TableTh align="right">MANO OBRA</TableTh>
                <TableTh align="right">REPUESTOS</TableTh>
                <TableTh align="right">TOTAL</TableTh>
                <TableTh align="center">ESTADO</TableTh>
              </tr>
            </thead>
            <tbody className="divide-y divide-outline-variant">
              {MOCK_JOBS.map((job) => (
                <tr key={job.id} className="hover:bg-surface-bright transition-colors group">
                  <td className="p-4 font-mono text-sm text-on-surface-variant font-bold">{job.id}</td>
                  <td className="p-4">
                    <div className="font-bold text-on-surface">{job.client}</div>
                    <div className="text-xs text-on-surface-variant">{job.asset}</div>
                  </td>
                  <td className="p-4 text-right font-mono text-sm">${job.labor.toFixed(2)}</td>
                  <td className="p-4 text-right font-mono text-sm">${job.parts.toFixed(2)}</td>
                  <td className="p-4 text-right font-mono text-sm font-bold text-primary-container">
                    ${(job.labor + job.parts).toFixed(2)}
                  </td>
                  <td className="p-4 text-center">
                    <span className={cn(
                      "px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest border",
                      job.paid 
                        ? "bg-primary/20 text-primary border-primary/30" 
                        : "bg-tertiary-container/20 text-tertiary border-tertiary/30"
                    )}>
                      {job.paid ? "PAGADO" : "PENDIENTE"}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        
        <div className="p-4 bg-surface-container-high border-t border-outline-variant flex justify-center">
          <button className="font-mono text-xs font-bold text-primary uppercase flex items-center gap-2 hover:underline group">
            Ver Historial de Transacciones Completo
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </section>
    </div>
  );
}

function KPICard({ label, value, growth, icon, accent }: { label: string, value: string, growth: string, icon: React.ReactNode, accent: "primary" | "tertiary" | "outline" }) {
  const accentColor = {
    primary: "border-primary-container",
    tertiary: "border-tertiary",
    outline: "border-outline"
  };

  return (
    <div className={cn(
      "bg-surface-container p-6 border-l-[6px] rounded-xl shadow-lg border-b border-t border-r border-outline-variant/30 space-y-4 hover:translate-y-[-2px] transition-all",
      accentColor[accent]
    )}>
      <div className="flex justify-between items-start">
        <span className="font-mono text-xs text-on-surface-variant uppercase tracking-widest font-bold">{label}</span>
        <div className={cn("p-2 rounded-lg bg-surface-container-high", accent === 'primary' ? 'text-primary' : accent === 'tertiary' ? 'text-tertiary' : 'text-outline')}>
          {icon}
        </div>
      </div>
      <div>
        <div className="font-display text-3xl font-extrabold text-on-surface tracking-tight">{value}</div>
        <div className="text-primary text-[11px] font-mono font-bold mt-2 uppercase tracking-tighter">{growth}</div>
      </div>
    </div>
  );
}

function LegendItem({ color, label }: { color: string, label: string }) {
  return (
    <div className="flex items-center gap-2">
      <div className="w-3 h-3 rounded-sm" style={{ backgroundColor: color }} />
      <span className="font-mono text-[10px] text-on-surface-variant font-bold uppercase">{label}</span>
    </div>
  );
}

function TableTh({ children, align = "left" }: { children: React.ReactNode, align?: "left" | "right" | "center" }) {
  return (
    <th className={cn(
      "p-4 font-mono text-[10px] text-on-surface-variant font-bold uppercase tracking-[0.2em]",
      align === 'right' ? 'text-right' : align === 'center' ? 'text-center' : 'text-left'
    )}>
      {children}
    </th>
  );
}
