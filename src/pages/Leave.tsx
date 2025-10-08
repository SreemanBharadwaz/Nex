import { useEffect, useState } from "react";
import { PageHeader } from "@/components/layout/PageHeader";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Plus } from "lucide-react";
import { mockApi } from "@/lib/mock-data";
import { formatDate } from "@/lib/format";
import { StatusBadge } from "@/components/widgets/StatusBadge";
import { toast } from "sonner";

export default function Leave() {
  const [leaves, setLeaves] = useState<any[]>([]);
  const [open, setOpen] = useState(false);
  const [formData, setFormData] = useState({
    type: '',
    start: '',
    end: '',
    reason: '',
  });

  useEffect(() => {
    loadLeaves();
  }, []);

  const loadLeaves = async () => {
    const data = await mockApi.leaves.list();
    setLeaves(data);
  };

  const handleSubmit = async () => {
    try {
      await mockApi.leaves.create({
        ...formData,
        type: formData.type as any,
        userId: '4', // Current user
        policyId: 'pol1',
      });
      toast.success("Leave request submitted!");
      setOpen(false);
      setFormData({ type: '', start: '', end: '', reason: '' });
      loadLeaves();
    } catch (error) {
      toast.error("Failed to submit leave request");
    }
  };

  return (
    <div className="p-8">
      <PageHeader 
        title="My Leave" 
        description="Request and manage your leave applications"
        action={
          <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
              <Button>
                <Plus className="mr-2 h-4 w-4" />
                Request Leave
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Request Leave</DialogTitle>
              </DialogHeader>
              <div className="space-y-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium">Leave Type</label>
                  <Select value={formData.type} onValueChange={(value) => setFormData({ ...formData, type: value })}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="CASUAL">Casual</SelectItem>
                      <SelectItem value="SICK">Sick</SelectItem>
                      <SelectItem value="VACATION">Vacation</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Start Date</label>
                  <Input
                    type="date"
                    value={formData.start}
                    onChange={(e) => setFormData({ ...formData, start: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">End Date</label>
                  <Input
                    type="date"
                    value={formData.end}
                    onChange={(e) => setFormData({ ...formData, end: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Reason</label>
                  <Input
                    value={formData.reason}
                    onChange={(e) => setFormData({ ...formData, reason: e.target.value })}
                    placeholder="Optional"
                  />
                </div>
                <Button onClick={handleSubmit} className="w-full">
                  Submit Request
                </Button>
              </div>
            </DialogContent>
          </Dialog>
        }
      />

      <div className="grid gap-4 md:grid-cols-3 mb-6">
        <Card className="p-6">
          <p className="text-sm font-medium text-muted-foreground">Annual Leave</p>
          <p className="text-2xl font-bold mt-1">15 days</p>
          <p className="text-sm text-muted-foreground mt-1">5 remaining</p>
        </Card>
        <Card className="p-6">
          <p className="text-sm font-medium text-muted-foreground">Sick Leave</p>
          <p className="text-2xl font-bold mt-1">10 days</p>
          <p className="text-sm text-muted-foreground mt-1">8 remaining</p>
        </Card>
        <Card className="p-6">
          <p className="text-sm font-medium text-muted-foreground">Casual Leave</p>
          <p className="text-2xl font-bold mt-1">7 days</p>
          <p className="text-sm text-muted-foreground mt-1">6 remaining</p>
        </Card>
      </div>

      <Card className="p-6">
        <h3 className="text-lg font-semibold mb-4">Leave History</h3>
        <div className="space-y-3">
          {leaves.map((leave) => (
            <div key={leave.id} className="flex items-center justify-between py-3 border-b last:border-0">
              <div>
                <p className="font-medium">{leave.type}</p>
                <p className="text-sm text-muted-foreground">
                  {String(formatDate(leave.start))} - {String(formatDate(leave.end))}
                </p>
                {leave.reason && (
                  <p className="text-sm text-muted-foreground mt-1">{leave.reason}</p>
                )}
              </div>
              <StatusBadge status={leave.status} />
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}