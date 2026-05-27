"use client";

import {
  AlarmClock,
  CalendarPlus,
  CheckCircle2,
  ClipboardList,
  Plus,
  TrendingDown,
  TrendingUp,
  UserPlus,
  Users
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { AttendanceChart, ProgressTrendChart, SessionVolumeChart } from "@/components/charts";
import { MetricCard } from "@/components/metric-card";
import { SessionStatusBadge } from "@/components/status";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useMentorStore } from "@/hooks/use-mentor-store";

export function Dashboard() {
  const students = useMentorStore((state) => state.students);
  const storeSessions = useMentorStore((state) => state.sessions);
  const updateSessionStatus = useMentorStore((state) => state.updateSessionStatus);
  const todayDate = new Date().toISOString().slice(0, 10);
  const today = storeSessions.filter((session) => session.date === todayDate || session.date === "2026-05-27");
  const upcoming = storeSessions.filter((session) => session.date >= todayDate || session.date >= "2026-05-27").slice(0, 5);
  const actions: Array<[LucideIcon, string]> = [
    [UserPlus, "Add student"],
    [CalendarPlus, "New session"],
    [CheckCircle2, "Mark attendance"],
    [ClipboardList, "Add study plan"]
  ];

  return (
    <div className="space-y-6">
      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-6">
        <MetricCard title="Active students" value={String(students.filter((student) => student.status === "active").length)} change={`${students.length} total profiles`} icon={Users} />
        <MetricCard title="Sessions today" value={String(today.length)} change="Local changes save instantly" icon={AlarmClock} tone="blue" />
        <MetricCard title="Attendance rate" value="88%" change="+6% vs last week" icon={CheckCircle2} tone="green" />
        <MetricCard title="Cancellations" value="5" change="This week" icon={TrendingDown} tone="amber" />
        <MetricCard title="Avg. progress" value="76%" change="+3 point trend" icon={TrendingUp} tone="green" />
        <MetricCard title="Follow-ups" value="8" change="2 overdue" icon={ClipboardList} tone="red" />
      </section>

      <section className="grid gap-6 xl:grid-cols-[1.2fr_0.8fr]">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle>Today Timeline</CardTitle>
            <Button size="sm"><Plus size={15} /> New session</Button>
          </CardHeader>
          <CardContent className="space-y-4">
            {today.map((session) => (
              <div key={session.id} className="grid gap-4 rounded-lg border p-4 md:grid-cols-[92px_1fr_auto] md:items-center">
                <div>
                  <p className="font-heading text-lg font-semibold">{session.start}</p>
                  <p className="text-xs text-muted-foreground">{session.end}</p>
                </div>
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <p className="font-medium">{session.studentName}</p>
                    <SessionStatusBadge status={session.status} />
                    {session.priority === "high" && <Badge tone="danger">High priority</Badge>}
                  </div>
                  <p className="mt-1 text-sm text-muted-foreground">{session.type}</p>
                </div>
                <div className="flex flex-wrap gap-2">
                  <Button variant="secondary" size="sm" onClick={() => updateSessionStatus(session.id, "present")}>Present</Button>
                  <Button variant="secondary" size="sm" onClick={() => updateSessionStatus(session.id, "absent")}>Absent</Button>
                  <Button variant="ghost" size="sm" onClick={() => updateSessionStatus(session.id, "rescheduled")}>Reschedule</Button>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
          </CardHeader>
          <CardContent className="grid gap-3 sm:grid-cols-2 xl:grid-cols-1">
            {actions.map(([Icon, label]) => (
              <Button key={label} variant="secondary" className="justify-start">
                <Icon size={17} /> {label}
              </Button>
            ))}
          </CardContent>
        </Card>
      </section>

      <section className="grid gap-6 xl:grid-cols-3">
        <Card className="xl:col-span-2">
          <CardHeader>
            <CardTitle>Weekly Attendance</CardTitle>
          </CardHeader>
          <CardContent>
            <AttendanceChart />
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Student Alerts</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {[
              ["Nika Hosseini", "Low homework completion and upcoming exam.", "warning"],
              ["Rayan Moradi", "No session for 9 days and two absences.", "danger"],
              ["Dorsa Ahmadi", "Plan paused; parent meeting recommended.", "muted"],
              ["Sara Ebrahimi", "Ready for advanced mock exam block.", "success"]
            ].map(([name, text, tone]) => (
              <div key={name} className="rounded-lg border p-3">
                <div className="flex items-center justify-between gap-2">
                  <p className="font-medium">{name}</p>
                  <Badge tone={tone as "warning" | "danger" | "muted" | "success"}>{tone}</Badge>
                </div>
                <p className="mt-1 text-sm text-muted-foreground">{text}</p>
              </div>
            ))}
          </CardContent>
        </Card>
      </section>

      <section className="grid gap-6 xl:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Upcoming Sessions</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {upcoming.map((session) => (
              <div key={session.id} className="flex items-center justify-between gap-3 rounded-lg border p-3">
                <div>
                  <p className="font-medium">{session.studentName}</p>
                  <p className="text-sm text-muted-foreground">{session.date} · {session.start} · {session.type}</p>
                </div>
                <SessionStatusBadge status={session.status} />
              </div>
            ))}
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Session Volume</CardTitle>
          </CardHeader>
          <CardContent>
            <SessionVolumeChart />
          </CardContent>
        </Card>
      </section>

      <Card>
        <CardHeader>
          <CardTitle>Progress Trend</CardTitle>
        </CardHeader>
        <CardContent>
          <ProgressTrendChart />
        </CardContent>
      </Card>
    </div>
  );
}
