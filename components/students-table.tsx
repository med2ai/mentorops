"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { ArrowUpDown, Search } from "lucide-react";
import { StudentStatusBadge } from "@/components/status";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { useMentorStore } from "@/hooks/use-mentor-store";

export function StudentsTable() {
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState<"name" | "progress" | "attendance">("progress");
  const students = useMentorStore((state) => state.students);

  const filtered = useMemo(() => {
    return students
      .filter((student) => `${student.name} ${student.major} ${student.tags.join(" ")}`.toLowerCase().includes(query.toLowerCase()))
      .sort((a, b) => {
        if (sort === "name") return a.name.localeCompare(b.name);
        return b[sort] - a[sort];
      });
  }, [query, sort, students]);

  return (
    <Card>
      <CardHeader className="gap-4 lg:flex lg:flex-row lg:items-center lg:justify-between">
        <div>
          <CardTitle>Students</CardTitle>
          <p className="mt-1 text-sm text-muted-foreground">30 active and historical student profiles with mentoring signals.</p>
        </div>
        <div className="flex flex-col gap-2 sm:flex-row">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={16} />
            <Input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search students..." className="pl-9 sm:w-72" />
          </div>
          <Button variant="secondary" onClick={() => setSort(sort === "progress" ? "attendance" : sort === "attendance" ? "name" : "progress")}>
            <ArrowUpDown size={16} /> Sort: {sort}
          </Button>
        </div>
      </CardHeader>
      <CardContent className="p-0">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[1080px] text-sm">
            <thead className="border-b bg-muted/50 text-left text-xs uppercase text-muted-foreground">
              <tr>
                <th className="px-5 py-3">Name</th>
                <th className="px-5 py-3">Grade</th>
                <th className="px-5 py-3">Field</th>
                <th className="px-5 py-3">Status</th>
                <th className="px-5 py-3">Last session</th>
                <th className="px-5 py-3">Next session</th>
                <th className="px-5 py-3">Attendance</th>
                <th className="px-5 py-3">Progress</th>
                <th className="px-5 py-3">Contact</th>
                <th className="px-5 py-3">Notes</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {filtered.slice(0, 15).map((student) => (
                <tr key={student.id} className="hover:bg-muted/40">
                  <td className="px-5 py-4">
                    <Link href={`/students/${student.id}`} className="flex items-center gap-3 font-medium hover:text-primary">
                      <span className="grid h-9 w-9 place-items-center rounded-md bg-accent text-xs font-semibold text-accent-foreground">{student.avatar}</span>
                      <span>{student.name}</span>
                    </Link>
                  </td>
                  <td className="px-5 py-4">{student.grade}</td>
                  <td className="px-5 py-4">{student.major}</td>
                  <td className="px-5 py-4"><StudentStatusBadge status={student.status} /></td>
                  <td className="px-5 py-4 text-muted-foreground">{student.lastSession}</td>
                  <td className="px-5 py-4">{student.nextSession}</td>
                  <td className="px-5 py-4">{student.attendance}%</td>
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-2">
                      <div className="h-2 w-20 rounded-full bg-muted">
                        <div className="h-2 rounded-full bg-primary" style={{ width: `${student.progress}%` }} />
                      </div>
                      {student.progress}%
                    </div>
                  </td>
                  <td className="px-5 py-4 text-muted-foreground">{student.phone}</td>
                  <td className="px-5 py-4"><Badge tone="muted">{student.notesCount}</Badge></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="flex items-center justify-between border-t px-5 py-3 text-sm text-muted-foreground">
          <span>Showing 15 of {filtered.length}</span>
          <div className="flex gap-2">
            <Button variant="secondary" size="sm">Previous</Button>
            <Button variant="secondary" size="sm">Next</Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
