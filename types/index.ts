export type SessionStatus =
  | "scheduled"
  | "present"
  | "absent"
  | "canceled_consultant"
  | "canceled_student"
  | "rescheduled";

export type StudentStatus = "active" | "watch" | "paused" | "graduated";

export type Student = {
  id: string;
  name: string;
  avatar: string;
  grade: string;
  major: string;
  status: StudentStatus;
  phone: string;
  parentPhone?: string;
  enrollmentDate: string;
  lastSession: string;
  nextSession: string;
  attendance: number;
  progress: number;
  studyHours: number;
  homework: number;
  notesCount: number;
  tags: string[];
};

export type Session = {
  id: string;
  studentId: string;
  studentName: string;
  date: string;
  start: string;
  end: string;
  type: string;
  status: SessionStatus;
  priority: "low" | "normal" | "high";
  color: string;
  notes?: string;
  cancellationReason?: string;
};

export type Note = {
  id: string;
  studentId: string;
  category: "Academic" | "Behavioral" | "Psychological" | "Exam" | "Discipline";
  body: string;
  createdAt: string;
};

export type StudyTask = {
  id: string;
  subject: string;
  title: string;
  day: string;
  priority: "low" | "normal" | "high";
  done: boolean;
};
