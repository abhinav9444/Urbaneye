import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Report } from "@/lib/types";
import { ReportsTable } from "./reports-table";
import { FileArchive } from "lucide-react";

interface AdminPageProps {
  reports: Report[];
}

export function AdminPage({ reports }: AdminPageProps) {
  return (
    <Card className="w-full shadow-lg border-primary/20 bg-card">
      <CardHeader>
        <CardTitle className="flex items-center gap-3 text-2xl tracking-tight">
          <div className="p-2 bg-primary/10 rounded-lg text-primary">
            <FileArchive className="h-6 w-6"/>
          </div>
          All Submitted Reports
        </CardTitle>
        <CardDescription>
          Browse and manage all anonymously submitted billboard reports.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <ReportsTable reports={reports} />
      </CardContent>
    </Card>
  );
}
