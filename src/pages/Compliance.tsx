import { PageHeader } from "@/components/layout/PageHeader";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { FileCheck, AlertTriangle, CheckCircle2, Clock } from "lucide-react";
import { KpiGrid } from "@/components/widgets/KpiGrid";

export default function Compliance() {
  const kpis = [
    { title: "Compliance Score", value: "92%", change: 3, icon: <FileCheck className="h-4 w-4" /> },
    { title: "Active Policies", value: "24", icon: <CheckCircle2 className="h-4 w-4" /> },
    { title: "Pending Reviews", value: "8", icon: <Clock className="h-4 w-4" /> },
    { title: "Issues", value: "2", icon: <AlertTriangle className="h-4 w-4" />, variant: 'warning' as const },
  ];

  const policies = [
    { name: "Data Privacy Policy", status: "Active", lastReview: "2024-01-15", nextReview: "2024-07-15" },
    { name: "Code of Conduct", status: "Active", lastReview: "2024-02-01", nextReview: "2024-08-01" },
    { name: "Information Security", status: "Under Review", lastReview: "2023-12-10", nextReview: "2024-06-10" },
    { name: "Anti-Harassment Policy", status: "Active", lastReview: "2024-01-20", nextReview: "2024-07-20" },
  ];

  return (
    <div className="p-8 space-y-6">
      <PageHeader 
        title="Compliance" 
        description="Track and manage organizational compliance policies"
        action={<Button>New Policy</Button>}
      />

      <KpiGrid items={kpis} />

      <Card className="p-6">
        <h3 className="text-lg font-semibold mb-4">Company Policies</h3>
        <div className="space-y-4">
          {policies.map((policy, index) => (
            <div key={index} className="flex items-center justify-between p-4 border rounded-lg">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <h4 className="font-medium">{policy.name}</h4>
                  <Badge variant={policy.status === "Active" ? "default" : "secondary"}>
                    {policy.status}
                  </Badge>
                </div>
                <p className="text-sm text-muted-foreground">
                  Last Review: {policy.lastReview} • Next Review: {policy.nextReview}
                </p>
              </div>
              <Button variant="ghost" size="sm">View</Button>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
