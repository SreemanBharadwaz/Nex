import { StatCard } from "./StatCard";

interface KpiItem {
  title: string;
  value: string | number;
  change?: number;
  changeLabel?: string;
  icon?: React.ReactNode;
  variant?: 'default' | 'success' | 'warning' | 'danger';
}

interface KpiGridProps {
  items: KpiItem[];
}

export const KpiGrid = ({ items }: KpiGridProps) => {
  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      {items.map((item, index) => (
        <StatCard key={index} {...item} />
      ))}
    </div>
  );
};