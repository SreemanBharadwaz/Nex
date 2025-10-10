import { useState, useEffect } from "react";
import { PageHeader } from "@/components/layout/PageHeader";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { CheckCircle2, XCircle, Clock } from "lucide-react";
import { mockApi } from "@/lib/mock-data";
import { LeaveRequest } from "@/lib/types";
import { formatDate } from "@/lib/format";
import { toast } from "sonner";

type LeaveRequestWithEmployee = LeaveRequest & { employeeName: string };

export default function Approvals() {
  const [pending, setPending] = useState<LeaveRequestWithEmployee[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      const leaves = await mockApi.leaves.list();
      const employees = await mockApi.employees.list();
      const pendingLeaves = leaves.filter(l => l.status === 'PENDING').map(leave => ({
        ...leave,
        employeeName: employees.find(e => e.id === leave.userId)?.name || 'Unknown',
      }));
      setPending(pendingLeaves as any);
      setLoading(false);
    };
    loadData();
  }, []);

  const handleApprove = (id: string) => {
    setPending(pending.filter(item => item.id !== id));
    toast.success("Leave request approved");
  };

  const handleReject = (id: string) => {
    setPending(pending.filter(item => item.id !== id));
    toast.error("Leave request rejected");
  };

  if (loading) return <div className="p-8">Loading...</div>;

  return (
    <div className="p-8 space-y-6">
      <PageHeader 
        title="Team Approvals" 
        description="Review and approve team leave requests"
      />

      <Tabs defaultValue="pending">
        <TabsList>
          <TabsTrigger value="pending">
            Pending ({pending.length})
          </TabsTrigger>
          <TabsTrigger value="approved">Approved</TabsTrigger>
          <TabsTrigger value="rejected">Rejected</TabsTrigger>
        </TabsList>

        <TabsContent value="pending" className="space-y-4">
          {pending.length === 0 ? (
            <Card className="p-8 text-center">
              <CheckCircle2 className="h-12 w-12 text-muted-foreground mx-auto mb-2" />
              <p className="text-muted-foreground">No pending approvals</p>
            </Card>
          ) : (
            pending.map((request) => (
              <Card key={request.id} className="p-6">
                <div className="flex items-start justify-between">
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <h4 className="font-medium">{request.employeeName}</h4>
                      <Badge variant="secondary">{request.type}</Badge>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      {formatDate(request.start)} - {formatDate(request.end)}
                    </p>
                    <p className="text-sm">{request.reason || 'No reason provided'}</p>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Clock className="h-4 w-4" />
                      <span>{Math.ceil((new Date(request.end).getTime() - new Date(request.start).getTime()) / (1000 * 60 * 60 * 24)) + 1} days</span>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <Button 
                      variant="outline" 
                      size="sm"
                      onClick={() => handleReject(request.id)}
                    >
                      <XCircle className="mr-2 h-4 w-4" />
                      Reject
                    </Button>
                    <Button 
                      size="sm"
                      onClick={() => handleApprove(request.id)}
                    >
                      <CheckCircle2 className="mr-2 h-4 w-4" />
                      Approve
                    </Button>
                  </div>
                </div>
              </Card>
            ))
          )}
        </TabsContent>

        <TabsContent value="approved">
          <Card className="p-8 text-center">
            <p className="text-muted-foreground">No approved requests to display</p>
          </Card>
        </TabsContent>

        <TabsContent value="rejected">
          <Card className="p-8 text-center">
            <p className="text-muted-foreground">No rejected requests to display</p>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
