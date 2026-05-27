"use client";

import { Fragment } from "react";
import { GripVertical } from "lucide-react";
import { AddSessionForm } from "@/components/add-session-form";
import { SessionStatusBadge } from "@/components/status";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useMentorStore } from "@/hooks/use-mentor-store";

const hours = ["08:00", "09:00", "10:00", "11:00", "12:00", "13:00", "14:00", "15:00", "16:00"];
const days = ["Sat", "Sun", "Mon", "Tue", "Wed", "Thu"];

export default function CalendarPage() {
  const sessions = useMentorStore((state) => state.sessions);

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <div>
          <h2 className="font-heading text-2xl font-semibold">Scheduling Calendar</h2>
          <p className="text-sm text-muted-foreground">Day, week and month planning surface with conflict-aware session blocks.</p>
        </div>
        <div className="flex gap-2">
          <Button variant="secondary">Day</Button>
          <Button>Week</Button>
          <Button variant="secondary">Month</Button>
        </div>
      </div>
      <AddSessionForm />

      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle>Week View</CardTitle>
          <Badge tone="success">No conflicts detected</Badge>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <div className="grid min-w-[980px] grid-cols-[80px_repeat(6,1fr)] rounded-lg border">
              <div className="border-b bg-muted/40 p-3 text-xs text-muted-foreground">Time</div>
              {days.map((day) => <div key={day} className="border-b border-l bg-muted/40 p-3 text-sm font-medium">{day}</div>)}
              {hours.map((hour) => (
                <Fragment key={hour}>
                  <div key={`${hour}-label`} className="border-b p-3 text-xs text-muted-foreground">{hour}</div>
                  {days.map((day, index) => {
                    const session = sessions[(index + hours.indexOf(hour)) % sessions.length];
                    const show = (index + hours.indexOf(hour)) % 4 === 0;
                    return (
                      <div key={`${day}-${hour}`} className="min-h-24 border-b border-l p-2">
                        {show && (
                          <div className="rounded-md border-l-4 bg-card p-3 shadow-sm" style={{ borderLeftColor: session.color }}>
                            <div className="flex items-start gap-2">
                              <GripVertical size={15} className="mt-0.5 text-muted-foreground" />
                              <div>
                                <p className="text-sm font-medium">{session.studentName}</p>
                                <p className="text-xs text-muted-foreground">{session.type}</p>
                                <div className="mt-2"><SessionStatusBadge status={session.status} /></div>
                              </div>
                            </div>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </Fragment>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Quick Edit Queue</CardTitle>
        </CardHeader>
        <CardContent className="grid gap-3 lg:grid-cols-3">
          {sessions.slice(0, 6).map((session) => (
            <div key={session.id} className="rounded-lg border p-4">
              <div className="flex items-center justify-between gap-2">
                <p className="font-medium">{session.studentName}</p>
                <SessionStatusBadge status={session.status} />
              </div>
              <p className="mt-1 text-sm text-muted-foreground">{session.date} · {session.start}-{session.end}</p>
              <div className="mt-3 flex gap-2">
                <Button variant="secondary" size="sm">Edit</Button>
                <Button variant="ghost" size="sm">Repeat</Button>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}
