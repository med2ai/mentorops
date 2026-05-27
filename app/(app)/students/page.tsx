import { AddStudentForm } from "@/components/add-student-form";
import { StudentsTable } from "@/components/students-table";

export default function StudentsPage() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <div>
          <h2 className="font-heading text-2xl font-semibold">Student Management</h2>
          <p className="text-sm text-muted-foreground">Search, filter, track and open full academic profiles.</p>
        </div>
      </div>
      <AddStudentForm />
      <StudentsTable />
    </div>
  );
}
