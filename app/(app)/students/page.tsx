import { UserPlus } from "lucide-react";
import { StudentsTable } from "@/components/students-table";
import { Button } from "@/components/ui/button";

export default function StudentsPage() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <div>
          <h2 className="font-heading text-2xl font-semibold">Student Management</h2>
          <p className="text-sm text-muted-foreground">Search, filter, track and open full academic profiles.</p>
        </div>
        <Button><UserPlus size={17} /> Add student</Button>
      </div>
      <StudentsTable />
    </div>
  );
}
