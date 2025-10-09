import { NavLink } from "react-router-dom";
import { 
  Home, UserPlus, Shield, FileCheck, Briefcase, Calendar, Wrench, 
  Video, ShoppingCart, DollarSign, Megaphone, BarChart3, TrendingUp,
  Settings, Users, FileText, Activity, Target, AlertTriangle, Package
} from "lucide-react";
import { cn } from "@/lib/utils";
import { ScrollArea } from "@/components/ui/scroll-area";

const navigation = [
  { name: 'Home', href: '/', icon: Home },
  { 
    name: 'Getting Started', 
    children: [
      { name: 'Employee Onboarding', href: '/onboarding', icon: UserPlus },
      { name: 'Access Control', href: '/access-control', icon: Shield },
      { name: 'Compliance', href: '/compliance', icon: FileCheck },
    ]
  },
  { 
    name: 'Daily Operations', 
    children: [
      { name: 'Project Management', href: '/projects', icon: Briefcase },
      { name: 'Shift Scheduling', href: '/shifts', icon: Calendar },
      { name: 'Equipment Reservation', href: '/equipment', icon: Wrench },
      { name: 'Facility Maintenance', href: '/maintenance', icon: Wrench },
      { name: 'Video Conferencing', href: '/meetings', icon: Video },
    ]
  },
  { 
    name: 'Business Operations', 
    children: [
      { name: 'Procure Orders', href: '/procurement', icon: ShoppingCart },
      { name: 'Sales Commission', href: '/commissions', icon: DollarSign },
      { name: 'Job Board', href: '/jobs', icon: FileText },
    ]
  },
  { 
    name: 'Marketing', 
    children: [
      { name: 'Email Marketing', href: '/email-marketing', icon: Megaphone },
      { name: 'PPC Campaign', href: '/ppc', icon: Megaphone },
      { name: 'Marketing Analytics', href: '/marketing-analytics', icon: BarChart3 },
    ]
  },
  { 
    name: 'Product & Tech', 
    children: [
      { name: 'Product Usage', href: '/product-usage', icon: Activity },
      { name: 'Release Notes', href: '/releases', icon: FileText },
    ]
  },
  { 
    name: 'Risk & Governance', 
    children: [
      { name: 'Risk Register', href: '/risks', icon: AlertTriangle },
      { name: 'Incident Management', href: '/incidents', icon: AlertTriangle },
      { name: 'OKR Tracking', href: '/okrs', icon: Target },
    ]
  },
  { 
    name: 'Revenue & Growth', 
    children: [
      { name: 'Revenue Analytics', href: '/revenue', icon: TrendingUp },
      { name: 'Supply Chain', href: '/supply-chain', icon: Package },
    ]
  },
  { 
    name: 'Leave & Attendance', 
    children: [
      { name: 'My Leave', href: '/leave', icon: Calendar },
      { name: 'Team Approvals', href: '/approvals', icon: FileCheck },
      { name: 'Attendance', href: '/attendance', icon: Calendar },
    ]
  },
  { 
    name: 'Payroll', 
    children: [
      { name: 'Payroll Runs', href: '/payroll', icon: DollarSign },
      { name: 'My Payslips', href: '/payslips', icon: FileText },
    ]
  },
  { 
    name: 'Admin', 
    children: [
      { name: 'Users & Roles', href: '/users', icon: Users },
      { name: 'Settings', href: '/settings', icon: Settings },
    ]
  },
];

export const Sidebar = () => {
  return (
    <div className="flex h-screen w-64 flex-col border-r bg-sidebar text-sidebar-foreground">
      <div className="flex h-16 items-center border-b border-sidebar-border px-6">
        <h1 className="text-xl font-bold text-sidebar-primary">HRMS Pro</h1>
      </div>
      
      <ScrollArea className="flex-1 px-3 py-4">
        <nav className="space-y-1">
          {navigation.map((item) => (
            item.children ? (
              <div key={item.name} className="space-y-1">
                <div className="px-3 py-2 text-xs font-semibold text-sidebar-foreground/70 uppercase tracking-wider">
                  {item.name}
                </div>
                {item.children.map((child) => (
                  <NavLink
                    key={child.href}
                    to={child.href}
                    className={({ isActive }) =>
                      cn(
                        "flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium transition-colors",
                        isActive
                          ? "bg-sidebar-accent text-sidebar-accent-foreground"
                          : "text-sidebar-foreground/80 hover:bg-sidebar-accent/50 hover:text-sidebar-accent-foreground"
                      )
                    }
                  >
                    <child.icon className="h-4 w-4" />
                    {child.name}
                  </NavLink>
                ))}
              </div>
            ) : (
              <NavLink
                key={item.href}
                to={item.href}
                className={({ isActive }) =>
                  cn(
                    "flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium transition-colors",
                    isActive
                      ? "bg-sidebar-accent text-sidebar-accent-foreground"
                      : "text-sidebar-foreground/80 hover:bg-sidebar-accent/50 hover:text-sidebar-accent-foreground"
                  )
                }
              >
                <item.icon className="h-4 w-4" />
                {item.name}
              </NavLink>
            )
          ))}
        </nav>
      </ScrollArea>
    </div>
  );
};