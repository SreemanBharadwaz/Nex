import { useEffect, useState } from "react";
import { PageHeader } from "@/components/layout/PageHeader";
import { Card } from "@/components/ui/card";
import { DollarSign, TrendingUp, TrendingDown, Users } from "lucide-react";
import { mockApi } from "@/lib/mock-data";
import { RevenueSummary } from "@/lib/types";
import { KpiGrid } from "@/components/widgets/KpiGrid";
import { TrendChart } from "@/components/widgets/TrendChart";
import { formatCurrency, formatPercentage } from "@/lib/format";

export default function Revenue() {
  const [summary, setSummary] = useState<RevenueSummary[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      const data = await mockApi.revenue.summary();
      setSummary(data);
      setLoading(false);
    };
    loadData();
  }, []);

  if (loading) return <div className="p-8">Loading...</div>;

  const latest = summary[summary.length - 1];
  const previous = summary[summary.length - 2];
  const mrrGrowth = ((latest.mrr - previous.mrr) / previous.mrr) * 100;

  const kpis = [
    { title: "MRR", value: formatCurrency(latest.mrr), change: mrrGrowth, icon: <DollarSign className="h-4 w-4" /> },
    { title: "ARR", value: formatCurrency(latest.arr), change: mrrGrowth, icon: <TrendingUp className="h-4 w-4" /> },
    { title: "Churn Rate", value: formatPercentage(latest.churnRate / 100), change: -latest.churnRate, icon: <TrendingDown className="h-4 w-4" /> },
    { title: "ARPU", value: formatCurrency(latest.arpu), icon: <Users className="h-4 w-4" /> },
  ];

  const chartData = summary.map(s => ({ name: s.period, value: s.mrr }));

  return (
    <div className="p-8 space-y-6">
      <PageHeader 
        title="Revenue Analytics" 
        description="Track revenue metrics and growth"
      />

      <KpiGrid items={kpis} />

      <div className="grid gap-6 md:grid-cols-2">
        <TrendChart title="Monthly Recurring Revenue" data={chartData} color="#1E88E5" />
        
        <Card className="p-6">
          <h3 className="text-lg font-semibold mb-4">Key Metrics</h3>
          <div className="space-y-4">
            <div>
              <p className="text-sm text-muted-foreground">ARR Growth</p>
              <p className="text-2xl font-bold text-primary">{formatPercentage(mrrGrowth / 100)}</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Customer LTV</p>
              <p className="text-2xl font-bold">{formatCurrency(latest.arpu * 24)}</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Net Revenue Retention</p>
              <p className="text-2xl font-bold text-success">105%</p>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
