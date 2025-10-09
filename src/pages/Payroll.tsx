import { useEffect, useState } from "react";
import { PageHeader } from "@/components/layout/PageHeader";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Plus, Download, DollarSign, TrendingUp } from "lucide-react";
import { mockApi } from "@/lib/mock-data";
import { PayrollRun } from "@/lib/types";
import { KpiGrid } from "@/components/widgets/KpiGrid";
import { StatusBadge } from "@/components/widgets/StatusBadge";
import { formatCurrency, formatDate } from "@/lib/format";
import { toast } from "sonner";

export default function Payroll() {
  const [runs, setRuns] = useState<PayrollRun[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      const data = await mockApi.payroll.list();
      setRuns(data);
      setLoading(false);
    };
    loadData();
  }, []);

  const handleCreateRun = () => {
    toast.success("Payroll run created");
  };

  if (loading) return <div className="p-8">Loading...</div>;

  const latestRun = runs[runs.length - 1];
  const kpis = [
    { title: "Total Gross", value: formatCurrency(latestRun.totals.gross), icon: <DollarSign className="h-4 w-4" /> },
    { title: "Total Net", value: formatCurrency(latestRun.totals.net), icon: <TrendingUp className="h-4 w-4" /> },
    { title: "Employees", value: String(latestRun.totals.count), icon: <DollarSign className="h-4 w-4" /> },
  ];

  return (
    <div className="p-8 space-y-6">
      <PageHeader 
        title="Payroll Management" 
        description="Manage payroll runs and employee compensation"
        action={
          <Button onClick={handleCreateRun}>
            <Plus className="mr-2 h-4 w-4" />
            New Payroll Run
          </Button>
        }
      />

      <KpiGrid items={kpis} />

      <Card className="p-6">
        <h3 className="text-lg font-semibold mb-4">Payroll Runs</h3>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Period</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Employees</TableHead>
              <TableHead>Gross Amount</TableHead>
              <TableHead>Net Amount</TableHead>
              <TableHead>Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {runs.map((run) => (
              <TableRow key={run.id}>
                <TableCell className="font-medium">
                  {formatDate(run.periodStart) as string} - {formatDate(run.periodEnd) as string}
                </TableCell>
                <TableCell>
                  <StatusBadge status={run.status} />
                </TableCell>
                <TableCell>{run.totals.count}</TableCell>
                <TableCell>{formatCurrency(run.totals.gross)}</TableCell>
                <TableCell>{formatCurrency(run.totals.net)}</TableCell>
                <TableCell>
                  <Button variant="ghost" size="sm">
                    <Download className="h-4 w-4" />
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Card>
    </div>
  );
}
