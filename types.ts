export enum SalaryType {
  PER_SESSION = 'Per Session',
  MONTHLY_FIXED = 'Monthly Fixed',
}

export enum TuitionStatus {
  ACTIVE = 'Active',
  PAUSED = 'Paused',
  COMPLETED = 'Completed',
  ARCHIVED = 'Archived',
}

export interface Tuition {
  id: string;
  name: string;
  studentName?: string; // Optional now, as "Tuition Name" is primary
  subject?: string;
  salaryType: SalaryType;
  salaryAmount: number;
  targetSessionsPerMonth: number; // New field
  color: string;
  status: TuitionStatus;
  startDate: string;
}

export interface Session {
  id: string;
  tuitionId: string;
  date: string; // ISO date string YYYY-MM-DD
  duration: number; // in minutes
  isPaid: boolean;
  notes?: string;
}

export interface Payment {
  id: string;
  tuitionId: string;
  amount: number;
  date: string;
  month: string; // YYYY-MM identifier
}

export interface DashboardStats {
  monthlyEarnings: number;
  pendingPayments: number;
  activeTuitions: number;
  sessionsToday: number;
}
