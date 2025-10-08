// Mock data generator for demo purposes
import { 
  Employee, LeaveRequest, PayrollRun, Project, 
  Ticket, Risk, OKR, RevenueSummary 
} from './types';

const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

// Mock employees
export const mockEmployees: Employee[] = [
  { id: '1', orgId: '1', name: 'Sarah Chen', email: 'sarah@company.com', role: 'ADMIN', department: 'Engineering', location: 'San Francisco', doj: '2022-01-15' },
  { id: '2', orgId: '1', name: 'Michael Rodriguez', email: 'michael@company.com', role: 'HR_MANAGER', department: 'HR', location: 'New York', doj: '2021-06-20' },
  { id: '3', orgId: '1', name: 'Emily Watson', email: 'emily@company.com', role: 'MANAGER', department: 'Engineering', location: 'San Francisco', doj: '2022-03-10' },
  { id: '4', orgId: '1', name: 'David Kim', email: 'david@company.com', role: 'EMPLOYEE', department: 'Engineering', location: 'Austin', doj: '2023-01-05' },
  { id: '5', orgId: '1', name: 'Lisa Anderson', email: 'lisa@company.com', role: 'EMPLOYEE', department: 'Marketing', location: 'Remote', doj: '2023-02-15' },
];

// Mock leave requests
export const mockLeaveRequests: LeaveRequest[] = [
  { id: '1', userId: '4', policyId: 'pol1', start: '2025-11-01', end: '2025-11-05', type: 'VACATION', status: 'PENDING', reason: 'Family vacation' },
  { id: '2', userId: '5', policyId: 'pol1', start: '2025-10-25', end: '2025-10-26', type: 'SICK', status: 'APPROVED', approverId: '2', reason: 'Medical appointment' },
  { id: '3', userId: '4', policyId: 'pol1', start: '2025-09-15', end: '2025-09-16', type: 'CASUAL', status: 'APPROVED', approverId: '3' },
];

// Mock payroll runs
export const mockPayrollRuns: PayrollRun[] = [
  { id: '1', periodStart: '2025-09-01', periodEnd: '2025-09-30', status: 'FINALIZED', totals: { gross: 500000, net: 425000, count: 45 } },
  { id: '2', periodStart: '2025-10-01', periodEnd: '2025-10-31', status: 'COMPUTED', totals: { gross: 510000, net: 433500, count: 47 } },
];

// Mock projects
export const mockProjects: Project[] = [
  { id: '1', name: 'Platform Redesign', code: 'PLT-001', managerId: '3', members: ['3', '4'], status: 'ACTIVE' },
  { id: '2', name: 'Mobile App v2', code: 'MOB-002', managerId: '3', members: ['4'], status: 'ACTIVE' },
  { id: '3', name: 'Marketing Campaign Q4', code: 'MKT-003', managerId: '5', members: ['5'], status: 'ACTIVE' },
];

// Mock tickets
export const mockTickets: Ticket[] = [
  { id: '1', type: 'FACILITY', title: 'AC not working in Conference Room B', status: 'OPEN', priority: 'HIGH' },
  { id: '2', type: 'INCIDENT', title: 'Data breach attempt detected', assigneeId: '1', status: 'IN_PROGRESS', priority: 'HIGH' },
  { id: '3', type: 'FACILITY', title: 'Printer replacement needed', status: 'DONE', priority: 'LOW' },
];

// Mock risks
export const mockRisks: Risk[] = [
  { id: '1', title: 'Dependency on single cloud provider', severity: 'HIGH', likelihood: 'MEDIUM', ownerId: '1', status: 'MITIGATING' },
  { id: '2', title: 'Key personnel retention', severity: 'MEDIUM', likelihood: 'MEDIUM', ownerId: '2', status: 'OPEN' },
];

// Mock OKRs
export const mockOKRs: OKR[] = [
  { id: '1', ownerId: '1', title: 'Increase platform uptime to 99.9%', period: 'Q4 2025', progress: 85, status: 'ON_TRACK' },
  { id: '2', ownerId: '3', title: 'Launch 3 new product features', period: 'Q4 2025', progress: 50, status: 'AT_RISK' },
];

// Mock revenue data
export const mockRevenueSummary: RevenueSummary[] = [
  { period: '2025-09', mrr: 125000, arr: 1500000, churnRate: 2.3, arpu: 2500 },
  { period: '2025-10', mrr: 132000, arr: 1584000, churnRate: 1.8, arpu: 2640 },
];

// API simulation functions
export const mockApi = {
  employees: {
    list: async () => { await delay(300); return mockEmployees; },
    get: async (id: string) => { await delay(200); return mockEmployees.find(e => e.id === id); },
    create: async (data: Partial<Employee>) => { 
      await delay(400); 
      return { ...data, id: String(Date.now()), orgId: '1' } as Employee; 
    },
  },
  leaves: {
    list: async () => { await delay(250); return mockLeaveRequests; },
    create: async (data: Partial<LeaveRequest>) => { 
      await delay(350); 
      return { ...data, id: String(Date.now()), status: 'PENDING' } as LeaveRequest; 
    },
    approve: async (id: string) => { await delay(300); return true; },
  },
  payroll: {
    list: async () => { await delay(280); return mockPayrollRuns; },
  },
  projects: {
    list: async () => { await delay(220); return mockProjects; },
    create: async (data: Partial<Project>) => { 
      await delay(380); 
      return { ...data, id: String(Date.now()), status: 'ACTIVE', members: [] } as Project; 
    },
  },
  tickets: {
    list: async () => { await delay(240); return mockTickets; },
    create: async (data: Partial<Ticket>) => { 
      await delay(320); 
      return { ...data, id: String(Date.now()), status: 'OPEN' } as Ticket; 
    },
  },
  risks: {
    list: async () => { await delay(260); return mockRisks; },
  },
  okrs: {
    list: async () => { await delay(230); return mockOKRs; },
  },
  revenue: {
    summary: async () => { await delay(290); return mockRevenueSummary; },
  },
};