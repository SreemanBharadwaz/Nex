import { useEffect, useState } from "react";
import { PageHeader } from "@/components/layout/PageHeader";
import { KpiGrid } from "@/components/widgets/KpiGrid";
import { TrendChart } from "@/components/widgets/TrendChart";
import { Users, Calendar, DollarSign, AlertCircle } from "lucide-react";
import { mockApi } from "@/lib/mock-data";
import { Card } from "@/components/ui/card";
import { formatDate } from "@/lib/format";

export default function Dashboard() {
  const [loading, setLoading] = useState(true);
  const [employees, setEmployees] = useState<any[]>([]);
  const [leaves, setLeaves] = useState<any[]>([]);

  useEffect(() => {
    const loadData = async () => {
      const [empData, leaveData] = await Promise.all([
        mockApi.employees.list(),
        mockApi.leaves.list()
      ]);
      setEmployees(empData);
      setLeaves(leaveData);
      setLoading(false);
    };
    loadData();
  }, []);

  const headcountTrend = [
    { name: 'Jul', value: 38 },
    { name: 'Aug', value: 42 },
    { name: 'Sep', value: 45 },
    { name: 'Oct', value: 47 },
  ];

  const leaveTrend = [
    { name: 'Jul', value: 12 },
    { name: 'Aug', value: 15 },
    { name: 'Sep', value: 10 },
    { name: 'Oct', value: 8 },
  ];

  const kpis = [
    {
      title: "Total Employees",
      value: employees.length,
      change: 5.2,
      changeLabel: "vs last month",
      icon: <Users className="h-5 w-5" />,
    },
    {
      title: "Pending Leaves",
      value: leaves.filter(l => l.status === 'PENDING').length,
      variant: 'warning' as const,
      icon: <Calendar className="h-5 w-5" />,
    },
    {
      title: "Payroll Status",
      value: "Computed",
      variant: 'success' as const,
      icon: <DollarSign className="h-5 w-5" />,
    },
    {
      title: "Open Incidents",
      value: 2,
      variant: 'danger' as const,
      icon: <AlertCircle className="h-5 w-5" />,
    },
  ];

  if (loading) {
    return <div className="p-8">Loading...</div>;
  }

  return (
    <div className="p-8 space-y-6">
      <PageHeader 
        title="Dashboard" 
        description="Welcome back! Here's what's happening today."
      />

      <KpiGrid items={kpis} />

      <div className="grid gap-6 md:grid-cols-2">
        <TrendChart title="Headcount Trend" data={headcountTrend} />
        <TrendChart title="Leave Requests" data={leaveTrend} color="#22C55E" />
      </div>

      <Card className="p-6">
        <h3 className="text-lg font-semibold mb-4">Recent Activities</h3>
        <div className="space-y-3">
          {leaves.slice(0, 5).map((leave) => {
            const employee = employees.find(e => e.id === leave.userId);
            return (
              <div key={leave.id} className="flex items-center justify-between py-2 border-b last:border-0">
                <div>
                  <p className="font-medium">{employee?.name || 'Unknown'}</p>
                  <p className="text-sm text-muted-foreground">
                    {leave.type} leave from {formatDate(leave.start)} to {formatDate(leave.end)}
                  </p>
                </div>
                <span className={`text-sm px-2 py-1 rounded ${
                  leave.status === 'APPROVED' ? 'bg-green-100 text-green-800' :
                  leave.status === 'PENDING' ? 'bg-yellow-100 text-yellow-800' :
                  'bg-red-100 text-red-800'
                }`}>
                  {leave.status}
                </span>
              </div>
            );
          })}
        </div>
      </Card>
    </div>
  );
}