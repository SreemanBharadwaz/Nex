import { useEffect, useState } from "react";
import { PageHeader } from "@/components/layout/PageHeader";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Plus, Calendar, Clock } from "lucide-react";
import { KpiGrid } from "@/components/widgets/KpiGrid";
import { Shift } from "@/lib/types";
import { formatTime } from "@/lib/format";
import { toast } from "sonner";

export default function Shifts() {
  const [shifts, setShifts] = useState<Shift[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      const mockShifts: Shift[] = [
        { id: '1', name: 'Morning Shift', start: '08:00', end: '16:00', rotation: 'Weekly' },
        { id: '2', name: 'Afternoon Shift', start: '12:00', end: '20:00', rotation: 'Weekly' },
        { id: '3', name: 'Night Shift', start: '20:00', end: '04:00', rotation: 'Weekly' },
      ];
      await new Promise(resolve => setTimeout(resolve, 300));
      setShifts(mockShifts);
      setLoading(false);
    };
    loadData();
  }, []);

  const handleCreateShift = () => {
    toast.success("Shift created");
  };

  if (loading) return <div className="p-8">Loading...</div>;

  const kpis = [
    { title: "Active Shifts", value: "3", icon: <Calendar className="h-4 w-4" /> },
    { title: "Employees on Shift", value: "24", icon: <Clock className="h-4 w-4" /> },
    { title: "Coverage Rate", value: "95%", change: 2.1, icon: <Calendar className="h-4 w-4" /> },
  ];

  return (
    <div className="p-8 space-y-6">
      <PageHeader 
        title="Shift Scheduling" 
        description="Manage employee shifts and schedules"
        action={
          <Button onClick={handleCreateShift}>
            <Plus className="mr-2 h-4 w-4" />
            New Shift
          </Button>
        }
      />

      <KpiGrid items={kpis} />

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {shifts.map((shift) => (
          <Card key={shift.id} className="p-6 space-y-4">
            <div>
              <h3 className="font-semibold text-lg">{shift.name}</h3>
              <p className="text-sm text-muted-foreground">{shift.rotation}</p>
            </div>
            
            <div className="flex items-center gap-4 text-sm">
              <div className="flex items-center gap-2">
                <Clock className="h-4 w-4 text-muted-foreground" />
                <span>{formatTime(shift.start)}</span>
              </div>
              <span className="text-muted-foreground">→</span>
              <div className="flex items-center gap-2">
                <Clock className="h-4 w-4 text-muted-foreground" />
                <span>{formatTime(shift.end)}</span>
              </div>
            </div>
            
            <Button variant="outline" className="w-full">
              Assign Employees
            </Button>
          </Card>
        ))}
      </div>
    </div>
  );
}
