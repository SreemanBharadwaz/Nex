import { useEffect, useState } from "react";
import { PageHeader } from "@/components/layout/PageHeader";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Calendar, Clock, AlertCircle } from "lucide-react";
import { KpiGrid } from "@/components/widgets/KpiGrid";
import { formatDate, formatTime } from "@/lib/format";
import { AttendanceDay } from "@/lib/types";
import { toast } from "sonner";

export default function Attendance() {
  const [records, setRecords] = useState<AttendanceDay[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      // Mock attendance data
      const mockRecords: AttendanceDay[] = [
        { date: '2025-10-07', clockIn: '09:00', clockOut: '17:30' },
        { date: '2025-10-06', clockIn: '09:15', clockOut: '17:45', exceptions: ['Late arrival'] },
        { date: '2025-10-05', clockIn: '09:00', clockOut: '17:00' },
        { date: '2025-10-04', clockIn: '08:45', clockOut: '17:30' },
        { date: '2025-10-03', clockIn: '09:00', clockOut: '17:00' },
      ];
      await new Promise(resolve => setTimeout(resolve, 300));
      setRecords(mockRecords);
      setLoading(false);
    };
    loadData();
  }, []);

  const handleClockIn = () => {
    const now = new Date();
    toast.success(`Clocked in at ${formatTime(now.toTimeString().slice(0, 5))}`);
  };

  const handleClockOut = () => {
    const now = new Date();
    toast.success(`Clocked out at ${formatTime(now.toTimeString().slice(0, 5))}`);
  };

  if (loading) return <div className="p-8">Loading...</div>;

  const kpis = [
    { title: "This Month", value: "22 days", change: 0, icon: <Calendar className="h-4 w-4" /> },
    { title: "Avg Hours/Day", value: "8.2h", change: 2.5, icon: <Clock className="h-4 w-4" /> },
    { title: "Late Arrivals", value: "2", change: -50, icon: <AlertCircle className="h-4 w-4" /> },
  ];

  return (
    <div className="p-8 space-y-6">
      <PageHeader 
        title="Attendance Tracking" 
        description="Track your attendance and working hours"
        action={
          <div className="flex gap-2">
            <Button onClick={handleClockIn}>
              <Clock className="mr-2 h-4 w-4" />
              Clock In
            </Button>
            <Button variant="outline" onClick={handleClockOut}>
              <Clock className="mr-2 h-4 w-4" />
              Clock Out
            </Button>
          </div>
        }
      />

      <KpiGrid items={kpis} />

      <Card className="p-6">
        <h3 className="text-lg font-semibold mb-4">Recent Attendance</h3>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Date</TableHead>
              <TableHead>Clock In</TableHead>
              <TableHead>Clock Out</TableHead>
              <TableHead>Total Hours</TableHead>
              <TableHead>Notes</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {records.map((record) => {
              const hours = record.clockIn && record.clockOut 
                ? ((new Date(`2000-01-01T${record.clockOut}`).getTime() - new Date(`2000-01-01T${record.clockIn}`).getTime()) / (1000 * 60 * 60)).toFixed(1)
                : '-';
              
              return (
                <TableRow key={record.date}>
                  <TableCell className="font-medium">{formatDate(record.date) as string}</TableCell>
                  <TableCell>{record.clockIn ? formatTime(record.clockIn) : '-'}</TableCell>
                  <TableCell>{record.clockOut ? formatTime(record.clockOut) : '-'}</TableCell>
                  <TableCell>{hours}h</TableCell>
                  <TableCell>
                    {record.exceptions?.length ? (
                      <span className="text-warning flex items-center gap-1">
                        <AlertCircle className="h-4 w-4" />
                        {record.exceptions[0]}
                      </span>
                    ) : '-'}
                  </TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      </Card>
    </div>
  );
}
