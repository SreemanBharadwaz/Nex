// Core type definitions for HRMS

export type UserRole = 'ADMIN' | 'HR_MANAGER' | 'MANAGER' | 'EMPLOYEE' | 'PAYROLL' | 'AUDITOR' | 'IT_ADMIN';

export type LeaveType = 'CASUAL' | 'SICK' | 'VACATION' | 'UNPAID';
export type LeaveStatus = 'PENDING' | 'APPROVED' | 'REJECTED';

export type PayrollStatus = 'OPEN' | 'COMPUTED' | 'FINALIZED';

export type ResourceType = 'EQUIP' | 'ROOM';
export type ReservationStatus = 'PENDING' | 'CONFIRMED' | 'CANCELLED';

export type TicketType = 'FACILITY' | 'INCIDENT';
export type TicketStatus = 'OPEN' | 'IN_PROGRESS' | 'DONE';
export type Priority = 'LOW' | 'MEDIUM' | 'HIGH';

export type RiskSeverity = 'LOW' | 'MEDIUM' | 'HIGH';
export type OKRStatus = 'ON_TRACK' | 'AT_RISK' | 'OFF_TRACK';

export interface Employee {
  id: string;
  orgId: string;
  name: string;
  email: string;
  role: UserRole;
  department?: string;
  location?: string;
  doj?: string;
  avatar?: string;
}

export interface LeaveRequest {
  id: string;
  userId: string;
  policyId: string;
  start: string;
  end: string;
  type: LeaveType;
  status: LeaveStatus;
  approverId?: string;
  reason?: string;
}

export interface AttendanceDay {
  date: string;
  clockIn?: string;
  clockOut?: string;
  exceptions?: string[];
}

export interface PayrollRun {
  id: string;
  periodStart: string;
  periodEnd: string;
  status: PayrollStatus;
  totals: {
    gross: number;
    net: number;
    count: number;
  };
}

export interface Payslip {
  id: string;
  userId: string;
  payrollRunId: string;
  net: number;
  components: Array<{ label: string; amount: number }>;
  pdfUrl?: string;
}

export interface Project {
  id: string;
  name: string;
  code?: string;
  managerId?: string;
  members: string[];
  status: 'ACTIVE' | 'ON_HOLD' | 'COMPLETED';
}

export interface Shift {
  id: string;
  name: string;
  start: string;
  end: string;
  rotation?: string;
}

export interface Reservation {
  id: string;
  resourceType: ResourceType;
  resourceId: string;
  userId: string;
  start: string;
  end: string;
  status: ReservationStatus;
}

export interface Ticket {
  id: string;
  type: TicketType;
  title: string;
  description?: string;
  assigneeId?: string;
  status: TicketStatus;
  priority: Priority;
}

export interface Risk {
  id: string;
  title: string;
  severity: RiskSeverity;
  likelihood: RiskSeverity;
  ownerId?: string;
  status: 'OPEN' | 'MITIGATING' | 'CLOSED';
}

export interface OKR {
  id: string;
  ownerId: string;
  title: string;
  period: string;
  progress: number;
  status: OKRStatus;
}

export interface RevenueSummary {
  period: string;
  mrr: number;
  arr: number;
  churnRate: number;
  arpu: number;
}

export interface NpsSummary {
  period: string;
  promoters: number;
  passives: number;
  detractors: number;
  score: number;
}