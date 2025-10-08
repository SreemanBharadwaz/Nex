import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

interface StatusBadgeProps {
  status: string;
  variant?: 'default' | 'secondary' | 'success' | 'warning' | 'danger';
}

export const StatusBadge = ({ status, variant }: StatusBadgeProps) => {
  // Auto-detect variant from status if not provided
  const autoVariant = variant || getVariantFromStatus(status);
  
  const variantStyles = {
    default: 'bg-secondary text-secondary-foreground',
    secondary: 'bg-muted text-muted-foreground',
    success: 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400',
    warning: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400',
    danger: 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400',
  };

  return (
    <Badge className={cn(variantStyles[autoVariant], "font-medium")}>
      {status}
    </Badge>
  );
};

function getVariantFromStatus(status: string): 'success' | 'warning' | 'danger' | 'default' {
  const lower = status.toLowerCase();
  
  if (['approved', 'active', 'completed', 'done', 'confirmed', 'on_track'].includes(lower)) {
    return 'success';
  }
  if (['pending', 'in_progress', 'at_risk', 'mitigating'].includes(lower)) {
    return 'warning';
  }
  if (['rejected', 'cancelled', 'off_track', 'closed'].includes(lower)) {
    return 'danger';
  }
  
  return 'default';
}