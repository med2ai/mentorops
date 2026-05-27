"use client";

import { Check, X } from "lucide-react";
import { AttendanceChart, CancellationPieChart } from "@/components/charts";
import { SessionStatusBadge } from "@/components/status";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useMentorStore } from "@/hooks/use-mentor-store";

export default function AttendancePage() {
  const sessions = useMentorStore((state) => state.sessions);
  const updateSessionStatus = useMentorStore((state) => state.updateSessionStatus);

  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-heading text-2xl font-semibold">Attendance Operations</h2>
        <p className="text-sm text-muted-foreground">Fast marking workflow with automatic cancellation statistics.</p>
      </div>
      <section className="grid gap-6 xl:grid-cols-2">
        <Card>
          <CardHeader><CardTitle>Mark Attendance</CardTitle></CardHeader>
          <CardContent className="space-y-3">
            {sessions.slice(0, 6).map((session) => (
              <div key={session.id} className="grid gap-3 rounded-lg border p-4 md:grid-cols-[1fr_auto] md:items-center">
                <div>
                  <p className="font-medium">{session.studentName}</p>
                  <p className="text-sm text-muted-foreground">{session.date} · {session.start} · {session.type}</p>
                </div>
                <div className="flex flex-wrap gap-2">
                  <Button size="sm" variant="secondary" onClick={() => updateSessionStatus(session.id, "present")}><Check size={15} /> Present</Button>
                  <Button size="sm" variant="secondary" onClick={() => updateSessionStatus(session.id, "absent")}><X size={15} /> Absent</Button>
                  <Button size="sm" variant="ghost" onClick={() => updateSessionStatus(session.id, "canceled_student")}>Cancel</Button>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
        <Card>
          <CardHeader><CardTitle>Cancellation Mix</CardTitle></CardHeader>
          <CardContent><CancellationPieChart /></CardContent>
        </Card>
      </section>
      <Card>
        <CardHeader><CardTitle>Attendance Trend</CardTitle></CardHeader>
        <CardContent><AttendanceChart /></CardContent>
      </Card>
      <Card>
        <CardHeader><CardTitle>Recent Attendance Events</CardTitle></CardHeader>
        <CardContent className="space-y-3">
          {sessions.map((session) => (
            <div key={session.id} className="flex items-center justify-between gap-3 rounded-lg border p-3">
              <div>
                <p className="font-medium">{session.studentName}</p>
                <p className="text-sm text-muted-foreground">{session.notes ?? session.cancellationReason ?? "Session event recorded."}</p>
              </div>
              <SessionStatusBadge status={session.status} />
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}
