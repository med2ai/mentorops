"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import { allStudents, sessions as mockSessions } from "@/data/mock";
import type { Session, SessionStatus, Student } from "@/types";

type NewStudentInput = {
  name: string;
  grade: string;
  major: string;
  phone: string;
};

type NewSessionInput = {
  studentId: string;
  date: string;
  start: string;
  end: string;
  type: string;
};

type MentorStore = {
  students: Student[];
  sessions: Session[];
  addStudent: (student: NewStudentInput) => Student;
  addSession: (session: NewSessionInput) => Session | null;
  updateSessionStatus: (id: string, status: SessionStatus) => void;
  resetDemoData: () => void;
};

function initials(name: string) {
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join("") || "ST";
}

function createLocalId(prefix: string) {
  const uuid = globalThis.crypto?.randomUUID?.();
  if (uuid) return `${prefix}-${uuid}`;
  return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
}

export const useMentorStore = create<MentorStore>()(
  persist(
    (set, get) => ({
      students: allStudents,
      sessions: mockSessions,
      addStudent: (input) => {
        const now = new Date().toISOString().slice(0, 10);
        const student: Student = {
          id: createLocalId("local-student"),
          name: input.name,
          avatar: initials(input.name),
          grade: input.grade,
          major: input.major,
          status: "active",
          phone: input.phone,
          enrollmentDate: now,
          lastSession: "No sessions yet",
          nextSession: "Not scheduled",
          attendance: 100,
          progress: 50,
          studyHours: 0,
          homework: 0,
          notesCount: 0,
          tags: ["New"]
        };
        set({ students: [student, ...get().students] });
        return student;
      },
      addSession: (input) => {
        const student = get().students.find((item) => item.id === input.studentId);
        if (!student) return null;
        const session: Session = {
          id: createLocalId("local-session"),
          studentId: student.id,
          studentName: student.name,
          date: input.date,
          start: input.start,
          end: input.end,
          type: input.type,
          status: "scheduled",
          priority: "normal",
          color: "#0f766e"
        };
        set({
          sessions: [...get().sessions, session],
          students: get().students.map((item) =>
            item.id === student.id ? { ...item, nextSession: input.date } : item
          )
        });
        return session;
      },
      updateSessionStatus: (id, status) => {
        set({
          sessions: get().sessions.map((session) =>
            session.id === id ? { ...session, status } : session
          )
        });
      },
      resetDemoData: () => set({ students: allStudents, sessions: mockSessions })
    }),
    {
      name: "mentorops-hybrid-store",
      version: 1
    }
  )
);
