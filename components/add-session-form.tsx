"use client";

import { useState } from "react";
import { CalendarPlus } from "lucide-react";
import { useMentorStore } from "@/hooks/use-mentor-store";
import { syncSessionToSupabase } from "@/services/hybrid-sync";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

export function AddSessionForm() {
  const students = useMentorStore((state) => state.students);
  const addSession = useMentorStore((state) => state.addSession);
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({
    studentId: students[0]?.id ?? "",
    date: new Date().toISOString().slice(0, 10),
    start: "10:00",
    end: "10:45",
    type: "Consultation"
  });

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const created = addSession(form);
    if (created) await syncSessionToSupabase(created);
    setOpen(false);
  }

  if (!open) {
    return <Button onClick={() => setOpen(true)}><CalendarPlus size={17} /> New session</Button>;
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>New Session</CardTitle>
      </CardHeader>
      <CardContent>
        <form className="grid gap-3 md:grid-cols-6" onSubmit={submit}>
          <select
            className="h-10 rounded-md border bg-card px-3 text-sm"
            value={form.studentId}
            onChange={(event) => setForm({ ...form, studentId: event.target.value })}
          >
            {students.map((student) => <option key={student.id} value={student.id}>{student.name}</option>)}
          </select>
          <Input type="date" value={form.date} onChange={(event) => setForm({ ...form, date: event.target.value })} />
          <Input type="time" value={form.start} onChange={(event) => setForm({ ...form, start: event.target.value })} />
          <Input type="time" value={form.end} onChange={(event) => setForm({ ...form, end: event.target.value })} />
          <Input value={form.type} onChange={(event) => setForm({ ...form, type: event.target.value })} />
          <div className="flex gap-2">
            <Button type="submit">Save</Button>
            <Button type="button" variant="secondary" onClick={() => setOpen(false)}>Cancel</Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}
