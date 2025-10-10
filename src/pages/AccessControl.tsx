import { PageHeader } from "@/components/layout/PageHeader";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Shield, Users, Lock, Key } from "lucide-react";
import { KpiGrid } from "@/components/widgets/KpiGrid";

export default function AccessControl() {
  const kpis = [
    { title: "Total Roles", value: "8", icon: <Shield className="h-4 w-4" /> },
    { title: "Active Users", value: "142", icon: <Users className="h-4 w-4" /> },
    { title: "Permissions", value: "36", icon: <Lock className="h-4 w-4" /> },
    { title: "API Keys", value: "12", icon: <Key className="h-4 w-4" /> },
  ];

  const roles = [
    { name: "Super Admin", users: 2, permissions: 36, description: "Full system access" },
    { name: "Admin", users: 8, permissions: 28, description: "Administrative access" },
    { name: "Manager", users: 24, permissions: 18, description: "Team management access" },
    { name: "Employee", users: 98, permissions: 12, description: "Standard employee access" },
    { name: "Contractor", users: 10, permissions: 8, description: "Limited contractor access" },
  ];

  return (
    <div className="p-8 space-y-6">
      <PageHeader 
        title="Access Control" 
        description="Manage user roles and permissions"
        action={<Button>New Role</Button>}
      />

      <KpiGrid items={kpis} />

      <Card className="p-6">
        <h3 className="text-lg font-semibold mb-4">System Roles</h3>
        <div className="space-y-3">
          {roles.map((role, index) => (
            <div key={index} className="flex items-center justify-between p-4 border rounded-lg">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <h4 className="font-medium">{role.name}</h4>
                  <Badge variant="secondary">{role.users} users</Badge>
                </div>
                <p className="text-sm text-muted-foreground">{role.description}</p>
                <p className="text-xs text-muted-foreground mt-1">{role.permissions} permissions</p>
              </div>
              <div className="flex gap-2">
                <Button variant="ghost" size="sm">Edit</Button>
                <Button variant="ghost" size="sm">View</Button>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
