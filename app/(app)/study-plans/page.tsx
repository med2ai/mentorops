import { CheckCircle2, Clock, Target } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { allStudents, tasks } from "@/data/mock";

export default function StudyPlansPage() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <div>
          <h2 className="font-heading text-2xl font-semibold">Study Planning</h2>
          <p className="text-sm text-muted-foreground">Weekly plans, daily tasks, priorities, completion and exam countdowns.</p>
        </div>
        <Button><Target size={17} /> Create plan</Button>
      </div>
      <section className="grid gap-6 xl:grid-cols-[0.8fr_1.2fr]">
        <Card>
          <CardHeader><CardTitle>Plan Queue</CardTitle></CardHeader>
          <CardContent className="space-y-3">
            {allStudents.slice(0, 8).map((student) => (
              <div key={student.id} className="rounded-lg border p-3">
                <div className="flex items-center justify-between gap-2">
                  <p className="font-medium">{student.name}</p>
                  <Badge tone={student.progress < 65 ? "warning" : "success"}>{student.progress}%</Badge>
                </div>
                <div className="mt-2 h-2 rounded-full bg-muted">
                  <div className="h-2 rounded-full bg-primary" style={{ width: `${student.homework}%` }} />
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
        <Card>
          <CardHeader><CardTitle>Weekly Tasks</CardTitle></CardHeader>
          <CardContent className="grid gap-3 md:grid-cols-2">
            {tasks.concat(tasks).map((task, index) => (
              <div key={`${task.id}-${index}`} className="rounded-lg border p-4">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="font-medium">{task.title}</p>
                    <p className="mt-1 text-sm text-muted-foreground">{task.day} · {task.subject}</p>
                  </div>
                  {task.done ? <CheckCircle2 className="text-success" size={18} /> : <Clock className="text-warning" size={18} />}
                </div>
                <div className="mt-3 flex gap-2">
                  <Badge tone={task.priority === "high" ? "warning" : "muted"}>{task.priority}</Badge>
                  <Badge tone={task.done ? "success" : "muted"}>{task.done ? "Complete" : "Open"}</Badge>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </section>
    </div>
  );
}
