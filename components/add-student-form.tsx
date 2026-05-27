"use client";

import { useState } from "react";
import { UserPlus } from "lucide-react";
import { useMentorStore } from "@/hooks/use-mentor-store";
import { syncStudentToSupabase } from "@/services/hybrid-sync";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

export function AddStudentForm() {
  const addStudent = useMentorStore((state) => state.addStudent);
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({ name: "", grade: "", major: "", phone: "" });

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!form.name.trim()) return;
    const student = addStudent(form);
    await syncStudentToSupabase(student);
    setForm({ name: "", grade: "", major: "", phone: "" });
    setOpen(false);
  }

  if (!open) {
    return <Button onClick={() => setOpen(true)}><UserPlus size={17} /> Add student</Button>;
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Add Student</CardTitle>
      </CardHeader>
      <CardContent>
        <form className="grid gap-3 md:grid-cols-5" onSubmit={submit}>
          <Input placeholder="Full name" value={form.name} onChange={(event) => setForm({ ...form, name: event.target.value })} />
          <Input placeholder="Grade" value={form.grade} onChange={(event) => setForm({ ...form, grade: event.target.value })} />
          <Input placeholder="Major" value={form.major} onChange={(event) => setForm({ ...form, major: event.target.value })} />
          <Input placeholder="Phone" value={form.phone} onChange={(event) => setForm({ ...form, phone: event.target.value })} />
          <div className="flex gap-2">
            <Button type="submit">Save</Button>
            <Button type="button" variant="secondary" onClick={() => setOpen(false)}>Cancel</Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}
