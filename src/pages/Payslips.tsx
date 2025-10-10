import { useState, useEffect } from "react";
import { PageHeader } from "@/components/layout/PageHeader";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Download, FileText } from "lucide-react";
import { mockApi } from "@/lib/mock-data";
import { formatDate, formatMoney } from "@/lib/format";

export default function Payslips() {
  const [payrollRuns, setPayrollRuns] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      const data = await mockApi.payroll.list();
      setPayrollRuns(data);
      setLoading(false);
    };
    loadData();
  }, []);

  if (loading) return <div className="p-8">Loading...</div>;

  return (
    <div className="p-8 space-y-6">
      <PageHeader 
        title="My Payslips" 
        description="View and download your payslips"
      />

      <div className="grid gap-4">
        {payrollRuns.map((run) => (
          <Card key={run.id} className="p-6">
            <div className="flex items-start justify-between">
              <div className="flex items-start gap-4">
                <div className="rounded-full bg-primary/10 p-3">
                  <FileText className="h-5 w-5 text-primary" />
                </div>
                <div className="space-y-1">
                  <h4 className="font-medium">Payslip - {new Date(run.periodEnd).toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}</h4>
                  <p className="text-sm text-muted-foreground">
                    Period: {formatDate(run.periodStart)} - {formatDate(run.periodEnd)}
                  </p>
                  <div className="flex items-center gap-4 text-sm mt-2">
                    <div>
                      <span className="text-muted-foreground">Gross: </span>
                      <span className="font-medium">{formatMoney(run.totals.gross)}</span>
                    </div>
                    <div>
                      <span className="text-muted-foreground">Deductions: </span>
                      <span className="font-medium">{formatMoney(run.totals.gross - run.totals.net)}</span>
                    </div>
                    <div>
                      <span className="text-muted-foreground">Net: </span>
                      <span className="font-semibold text-lg">{formatMoney(run.totals.net)}</span>
                    </div>
                  </div>
                  <div className="text-xs text-muted-foreground mt-1">
                    Status: {run.status}
                  </div>
                </div>
              </div>
              <Button variant="outline" size="sm">
                <Download className="mr-2 h-4 w-4" />
                Download
              </Button>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
