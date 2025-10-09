import { useEffect, useState } from "react";
import { PageHeader } from "@/components/layout/PageHeader";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Plus, Users as UsersIcon, Shield } from "lucide-react";
import { mockApi } from "@/lib/mock-data";
import { Employee } from "@/lib/types";
import { KpiGrid } from "@/components/widgets/KpiGrid";
import { RoleBadge } from "@/components/widgets/RoleBadge";
import { toast } from "sonner";

export default function Users() {
  const [users, setUsers] = useState<Employee[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      const data = await mockApi.employees.list();
      setUsers(data);
      setLoading(false);
    };
    loadData();
  }, []);

  const handleCreateUser = () => {
    toast.success("User created");
  };

  if (loading) return <div className="p-8">Loading...</div>;

  const roleCount = users.reduce((acc, u) => {
    acc[u.role] = (acc[u.role] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  const kpis = [
    { title: "Total Users", value: String(users.length), icon: <UsersIcon className="h-4 w-4" /> },
    { title: "Admins", value: String(roleCount['ADMIN'] || 0), icon: <Shield className="h-4 w-4" /> },
    { title: "Active", value: String(users.length), change: 5.2, icon: <UsersIcon className="h-4 w-4" /> },
  ];

  return (
    <div className="p-8 space-y-6">
      <PageHeader 
        title="Users & Roles" 
        description="Manage user accounts and permissions"
        action={
          <Button onClick={handleCreateUser}>
            <Plus className="mr-2 h-4 w-4" />
            New User
          </Button>
        }
      />

      <KpiGrid items={kpis} />

      <Card className="p-6">
        <h3 className="text-lg font-semibold mb-4">User List</h3>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Name</TableHead>
              <TableHead>Email</TableHead>
              <TableHead>Role</TableHead>
              <TableHead>Department</TableHead>
              <TableHead>Location</TableHead>
              <TableHead>Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {users.map((user) => (
              <TableRow key={user.id}>
                <TableCell className="font-medium">{user.name}</TableCell>
                <TableCell>{user.email}</TableCell>
                <TableCell>
                  <RoleBadge role={user.role} />
                </TableCell>
                <TableCell>{user.department || '-'}</TableCell>
                <TableCell>{user.location || '-'}</TableCell>
                <TableCell>
                  <Button variant="ghost" size="sm">
                    Edit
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
