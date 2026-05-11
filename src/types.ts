export type ViewType = 'panel' | 'trabajos' | 'finanzas' | 'clientes' | 'alertas';

export interface Motorcycle {
  id: string;
  brand: string;
  model: string;
  year: number;
  plate: string;
  lastService?: string;
  nextService?: string;
}

export interface Client {
  id: string;
  name: string;
  email: string;
  phone: string;
  avatar: string;
  membershipLevel: 'Standard' | 'V.I.P.' | 'Platinum';
  motorcycles: Motorcycle[];
  activeJobId?: string;
}

export interface Job {
  id: string;
  clientId: string;
  motorcycleId: string;
  type: string;
  status: 'pending' | 'in_progress' | 'completed' | 'critical';
  progress: number;
  laborCost: number;
  partsCost: number;
  estimatedCompletion?: string;
  actualCompletion?: string;
}

export interface FinancialStats {
  totalIncome: number;
  laborIncome: number;
  partsIncome: number;
  totalExpenses: number;
  previousMonthGrowth: number;
}
