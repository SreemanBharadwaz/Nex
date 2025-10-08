import { Badge } from "@/components/ui/badge";
import { UserRole } from "@/lib/types";
import { Shield, Users, User, Calculator, Eye, Settings } from "lucide-react";

interface RoleBadgeProps {
  role: UserRole;
}

const roleConfig: Record<UserRole, { label: string; icon: React.ReactNode; className: string }> = {
  ADMIN: { 
    label: 'Admin', 
    icon: <Shield className="h-3 w-3" />,
    className: 'bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-400'
  },
  HR_MANAGER: { 
    label: 'HR Manager', 
    icon: <Users className="h-3 w-3" />,
    className: 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400'
  },
  MANAGER: { 
    label: 'Manager', 
    icon: <Users className="h-3 w-3" />,
    className: 'bg-indigo-100 text-indigo-800 dark:bg-indigo-900/30 dark:text-indigo-400'
  },
  EMPLOYEE: { 
    label: 'Employee', 
    icon: <User className="h-3 w-3" />,
    className: 'bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-400'
  },
  PAYROLL: { 
    label: 'Payroll', 
    icon: <Calculator className="h-3 w-3" />,
    className: 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400'
  },
  AUDITOR: { 
    label: 'Auditor', 
    icon: <Eye className="h-3 w-3" />,
    className: 'bg-orange-100 text-orange-800 dark:bg-orange-900/30 dark:text-orange-400'
  },
  IT_ADMIN: { 
    label: 'IT Admin', 
    icon: <Settings className="h-3 w-3" />,
    className: 'bg-cyan-100 text-cyan-800 dark:bg-cyan-900/30 dark:text-cyan-400'
  },
};

export const RoleBadge = ({ role }: RoleBadgeProps) => {
  const config = roleConfig[role];
  
  return (
    <Badge className={config.className}>
      <span className="flex items-center gap-1">
        {config.icon}
        {config.label}
      </span>
    </Badge>
  );
};