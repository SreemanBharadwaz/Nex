import { useEffect, useState } from "react";
import { PageHeader } from "@/components/layout/PageHeader";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Plus, AlertTriangle, TrendingDown } from "lucide-react";
import { mockApi } from "@/lib/mock-data";
import { Risk } from "@/lib/types";
import { KpiGrid } from "@/components/widgets/KpiGrid";
import { StatusBadge } from "@/components/widgets/StatusBadge";
import { Badge } from "@/components/ui/badge";
import { toast } from "sonner";

export default function Risks() {
  const [risks, setRisks] = useState<Risk[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      const data = await mockApi.risks.list();
      setRisks(data);
      setLoading(false);
    };
    loadData();
  }, []);

  const handleCreateRisk = () => {
    toast.success("Risk registered");
  };

  if (loading) return <div className="p-8">Loading...</div>;

  const openRisks = risks.filter(r => r.status === 'OPEN').length;
  const highSeverity = risks.filter(r => r.severity === 'HIGH').length;

  const kpis = [
    { title: "Total Risks", value: String(risks.length), icon: <AlertTriangle className="h-4 w-4" /> },
    { title: "Open", value: String(openRisks), icon: <AlertTriangle className="h-4 w-4" /> },
    { title: "High Severity", value: String(highSeverity), icon: <TrendingDown className="h-4 w-4" /> },
  ];

  return (
    <div className="p-8 space-y-6">
      <PageHeader 
        title="Risk Register" 
        description="Track and manage organizational risks"
        action={
          <Button onClick={handleCreateRisk}>
            <Plus className="mr-2 h-4 w-4" />
            New Risk
          </Button>
        }
      />

      <KpiGrid items={kpis} />

      <Card className="p-6">
        <h3 className="text-lg font-semibold mb-4">Risk List</h3>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Risk</TableHead>
              <TableHead>Severity</TableHead>
              <TableHead>Likelihood</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Owner</TableHead>
              <TableHead>Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {risks.map((risk) => (
              <TableRow key={risk.id}>
                <TableCell className="font-medium">{risk.title}</TableCell>
                <TableCell>
                  <Badge variant={risk.severity === 'HIGH' ? 'destructive' : risk.severity === 'MEDIUM' ? 'default' : 'secondary'}>
                    {risk.severity}
                  </Badge>
                </TableCell>
                <TableCell>
                  <Badge variant={risk.likelihood === 'HIGH' ? 'destructive' : risk.likelihood === 'MEDIUM' ? 'default' : 'secondary'}>
                    {risk.likelihood}
                  </Badge>
                </TableCell>
                <TableCell>
                  <StatusBadge status={risk.status} />
                </TableCell>
                <TableCell>{risk.ownerId || 'Unassigned'}</TableCell>
                <TableCell>
                  <Button variant="ghost" size="sm">
                    View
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
