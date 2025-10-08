import { useEffect, useState } from "react";
import { PageHeader } from "@/components/layout/PageHeader";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Plus, Users } from "lucide-react";
import { mockApi } from "@/lib/mock-data";
import { StatusBadge } from "@/components/widgets/StatusBadge";

export default function Projects() {
  const [projects, setProjects] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadProjects = async () => {
      const data = await mockApi.projects.list();
      setProjects(data);
      setLoading(false);
    };
    loadProjects();
  }, []);

  if (loading) return <div className="p-8">Loading...</div>;

  return (
    <div className="p-8">
      <PageHeader 
        title="Project Management" 
        description="Manage your projects and team assignments"
        action={
          <Button>
            <Plus className="mr-2 h-4 w-4" />
            New Project
          </Button>
        }
      />

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((project) => (
          <Card key={project.id} className="p-6 space-y-4">
            <div className="flex items-start justify-between">
              <div>
                <h3 className="font-semibold text-lg">{project.name}</h3>
                <p className="text-sm text-muted-foreground">{project.code}</p>
              </div>
              <StatusBadge status={project.status} />
            </div>
            
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Users className="h-4 w-4" />
              <span>{project.members.length} members</span>
            </div>
            
            <Button variant="outline" className="w-full">
              View Details
            </Button>
          </Card>
        ))}
      </div>
    </div>
  );
}