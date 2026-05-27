import { notFound } from "next/navigation";
import { CalendarDays, FileText, Mail, Phone, Target, TrendingUp } from "lucide-react";
import { AttendanceChart, ProgressTrendChart } from "@/components/charts";
import { StudentStatusBadge, SessionStatusBadge } from "@/components/status";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { allStudents, notes, sessions, tasks } from "@/data/mock";

export default async function StudentProfilePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const student = allStudents.find((item) => item.id === id);
  if (!student) notFound();

  const studentSessions = sessions.filter((session) => session.studentId === student.id);
  const studentNotes = notes.filter((note) => note.studentId === student.id);

  return (
    <div className="space-y-6">
      <section className="grid gap-6 xl:grid-cols-[0.8fr_1.2fr]">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-start gap-4">
              <div className="grid h-16 w-16 place-items-center rounded-lg bg-accent font-heading text-xl font-semibold text-accent-foreground">{student.avatar}</div>
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <h2 className="font-heading text-2xl font-semibold">{student.name}</h2>
                  <StudentStatusBadge status={student.status} />
                </div>
                <p className="mt-1 text-sm text-muted-foreground">Grade {student.grade} · {student.major}</p>
                <div className="mt-4 grid gap-3 text-sm">
                  <span className="flex items-center gap-2"><Phone size={15} /> {student.phone}</span>
                  <span className="flex items-center gap-2"><Mail size={15} /> mentor-notes@example.com</span>
                  <span className="flex items-center gap-2"><CalendarDays size={15} /> Enrolled {student.enrollmentDate}</span>
                </div>
              </div>
            </div>
            <div className="mt-5 flex flex-wrap gap-2">
              {student.tags.map((tag) => <Badge key={tag}>{tag}</Badge>)}
            </div>
            <div className="mt-6 grid grid-cols-3 gap-3">
              <Kpi label="Attendance" value={`${student.attendance}%`} />
              <Kpi label="Progress" value={`${student.progress}%`} />
              <Kpi label="Homework" value={`${student.homework}%`} />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Progress Tracking</CardTitle>
          </CardHeader>
          <CardContent>
            <ProgressTrendChart />
          </CardContent>
        </Card>
      </section>

      <section className="grid gap-6 xl:grid-cols-3">
        <Card className="xl:col-span-2">
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle>Session History</CardTitle>
            <Button variant="secondary" size="sm"><Target size={15} /> Add action item</Button>
          </CardHeader>
          <CardContent className="space-y-3">
            {(studentSessions.length ? studentSessions : sessions.slice(0, 4)).map((session) => (
              <div key={session.id} className="grid gap-3 rounded-lg border p-4 md:grid-cols-[120px_1fr_auto] md:items-center">
                <div>
                  <p className="font-medium">{session.date}</p>
                  <p className="text-sm text-muted-foreground">{session.start}-{session.end}</p>
                </div>
                <div>
                  <p className="font-medium">{session.type}</p>
                  <p className="text-sm text-muted-foreground">{session.notes ?? "Mentor summary and next steps ready for completion."}</p>
                </div>
                <SessionStatusBadge status={session.status} />
              </div>
            ))}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Rich Notes</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {(studentNotes.length ? studentNotes : notes.slice(0, 3)).map((note) => (
              <div key={note.id} className="rounded-lg border p-3">
                <div className="flex items-center justify-between gap-2">
                  <Badge tone="muted">{note.category}</Badge>
                  <span className="text-xs text-muted-foreground">{note.createdAt}</span>
                </div>
                <p className="mt-2 text-sm leading-6">{note.body}</p>
              </div>
            ))}
          </CardContent>
        </Card>
      </section>

      <section className="grid gap-6 xl:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Weekly Study Plan</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {tasks.map((task) => (
              <div key={task.id} className="flex items-center justify-between gap-3 rounded-lg border p-3">
                <div>
                  <p className="font-medium">{task.title}</p>
                  <p className="text-sm text-muted-foreground">{task.day} · {task.subject}</p>
                </div>
                <Badge tone={task.done ? "success" : task.priority === "high" ? "warning" : "muted"}>{task.done ? "Done" : task.priority}</Badge>
              </div>
            ))}
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Attachments & Reports</CardTitle>
          </CardHeader>
          <CardContent className="grid gap-3 sm:grid-cols-2">
            {["Mock exam PDF", "Weekly report", "Homework image", "Parent brief"].map((item) => (
              <div key={item} className="flex items-center gap-3 rounded-lg border p-4">
                <FileText size={18} className="text-primary" />
                <span className="text-sm font-medium">{item}</span>
              </div>
            ))}
          </CardContent>
        </Card>
      </section>

      <Card>
        <CardHeader>
          <CardTitle>Attendance Trend</CardTitle>
        </CardHeader>
        <CardContent>
          <AttendanceChart />
        </CardContent>
      </Card>
    </div>
  );
}

function Kpi({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-lg border bg-muted/30 p-3">
      <p className="text-xs text-muted-foreground">{label}</p>
      <p className="mt-1 font-heading text-xl font-semibold">{value}</p>
    </div>
  );
}
