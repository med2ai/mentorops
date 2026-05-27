import type { Note, Session, Student, StudyTask } from "@/types";

export const students: Student[] = [
  { id: "s1", name: "Aria Rahimi", avatar: "AR", grade: "12", major: "Mathematics", status: "active", phone: "+98 912 240 1190", parentPhone: "+98 912 880 3311", enrollmentDate: "2025-09-12", lastSession: "2026-05-25", nextSession: "2026-05-27", attendance: 94, progress: 86, studyHours: 31, homework: 88, notesCount: 18, tags: ["Konkur", "High focus"] },
  { id: "s2", name: "Nika Hosseini", avatar: "NH", grade: "11", major: "Experimental Sciences", status: "watch", phone: "+98 913 300 7002", enrollmentDate: "2025-10-05", lastSession: "2026-05-20", nextSession: "2026-05-28", attendance: 76, progress: 62, studyHours: 18, homework: 58, notesCount: 11, tags: ["Follow-up", "Exam"] },
  { id: "s3", name: "Parsa Karimi", avatar: "PK", grade: "10", major: "Humanities", status: "active", phone: "+98 921 771 5021", enrollmentDate: "2026-01-15", lastSession: "2026-05-26", nextSession: "2026-05-27", attendance: 88, progress: 74, studyHours: 22, homework: 71, notesCount: 9, tags: ["New plan"] },
  { id: "s4", name: "هستی محمدی", avatar: "HM", grade: "12", major: "علوم تجربی", status: "active", phone: "+98 935 410 2210", parentPhone: "+98 911 222 4567", enrollmentDate: "2025-08-22", lastSession: "2026-05-24", nextSession: "2026-05-29", attendance: 91, progress: 82, studyHours: 27, homework: 84, notesCount: 21, tags: ["Persian", "Mock exam"] },
  { id: "s5", name: "Dorsa Ahmadi", avatar: "DA", grade: "9", major: "General", status: "paused", phone: "+98 939 621 5518", enrollmentDate: "2026-02-03", lastSession: "2026-05-10", nextSession: "2026-06-02", attendance: 69, progress: 55, studyHours: 12, homework: 49, notesCount: 7, tags: ["Parent meeting"] },
  { id: "s6", name: "Rayan Moradi", avatar: "RM", grade: "12", major: "Mathematics", status: "watch", phone: "+98 912 910 4141", enrollmentDate: "2025-09-01", lastSession: "2026-05-18", nextSession: "2026-05-30", attendance: 72, progress: 59, studyHours: 16, homework: 53, notesCount: 14, tags: ["Low progress"] },
  { id: "s7", name: "Sara Ebrahimi", avatar: "SE", grade: "11", major: "Experimental Sciences", status: "active", phone: "+98 991 115 2112", enrollmentDate: "2025-11-18", lastSession: "2026-05-26", nextSession: "2026-05-28", attendance: 96, progress: 91, studyHours: 34, homework: 92, notesCount: 16, tags: ["Top performer"] },
  { id: "s8", name: "مانی کاظمی", avatar: "MK", grade: "10", major: "ریاضی", status: "active", phone: "+98 933 210 4480", enrollmentDate: "2026-03-08", lastSession: "2026-05-23", nextSession: "2026-05-27", attendance: 84, progress: 68, studyHours: 20, homework: 64, notesCount: 6, tags: ["RTL"] }
];

export const moreStudents: Student[] = Array.from({ length: 22 }, (_, index) => {
  const base = students[index % students.length];
  const n = index + 9;
  return {
    ...base,
    id: `s${n}`,
    name: `${base.name.split(" ")[0]} ${n}`,
    avatar: `${base.avatar[0]}${n}`,
    attendance: Math.max(55, Math.min(98, base.attendance - (index % 7) * 3 + 5)),
    progress: Math.max(42, Math.min(95, base.progress - (index % 5) * 4 + 3)),
    notesCount: base.notesCount + (index % 4),
    tags: index % 3 === 0 ? ["Follow-up"] : base.tags.slice(0, 1)
  };
});

export const allStudents = [...students, ...moreStudents];

export const sessions: Session[] = [
  { id: "e1", studentId: "s1", studentName: "Aria Rahimi", date: "2026-05-27", start: "08:30", end: "09:15", type: "Study planning", status: "present", priority: "normal", color: "#0f766e", notes: "Review weekly math load." },
  { id: "e2", studentId: "s3", studentName: "Parsa Karimi", date: "2026-05-27", start: "10:00", end: "10:45", type: "Motivation session", status: "scheduled", priority: "high", color: "#2563eb" },
  { id: "e3", studentId: "s8", studentName: "مانی کاظمی", date: "2026-05-27", start: "12:30", end: "13:15", type: "Exam review", status: "scheduled", priority: "normal", color: "#7c3aed" },
  { id: "e4", studentId: "s2", studentName: "Nika Hosseini", date: "2026-05-28", start: "09:00", end: "09:45", type: "Emergency follow-up", status: "rescheduled", priority: "high", color: "#dc2626" },
  { id: "e5", studentId: "s7", studentName: "Sara Ebrahimi", date: "2026-05-28", start: "15:00", end: "15:45", type: "Consultation", status: "scheduled", priority: "normal", color: "#059669" },
  { id: "e6", studentId: "s4", studentName: "هستی محمدی", date: "2026-05-29", start: "16:00", end: "16:45", type: "Parent meeting", status: "scheduled", priority: "high", color: "#d97706" },
  { id: "e7", studentId: "s6", studentName: "Rayan Moradi", date: "2026-05-25", start: "11:00", end: "11:45", type: "Consultation", status: "absent", priority: "high", color: "#dc2626" },
  { id: "e8", studentId: "s5", studentName: "Dorsa Ahmadi", date: "2026-05-26", start: "14:00", end: "14:45", type: "Study planning", status: "canceled_student", priority: "normal", color: "#64748b", cancellationReason: "Family travel" }
];

export const chartData = [
  { day: "Sat", attendance: 86, sessions: 8, cancellations: 1, progress: 70 },
  { day: "Sun", attendance: 91, sessions: 11, cancellations: 0, progress: 74 },
  { day: "Mon", attendance: 79, sessions: 9, cancellations: 2, progress: 73 },
  { day: "Tue", attendance: 88, sessions: 12, cancellations: 1, progress: 78 },
  { day: "Wed", attendance: 94, sessions: 10, cancellations: 0, progress: 82 },
  { day: "Thu", attendance: 83, sessions: 7, cancellations: 1, progress: 80 },
  { day: "Fri", attendance: 68, sessions: 3, cancellations: 1, progress: 76 }
];

export const notes: Note[] = [
  { id: "n1", studentId: "s1", category: "Academic", body: "Strong calculus pace. Needs timed geometry drills before Friday mock.", createdAt: "2026-05-25" },
  { id: "n2", studentId: "s1", category: "Discipline", body: "Phone use dropped after evening block was moved to 20:00.", createdAt: "2026-05-22" },
  { id: "n3", studentId: "s2", category: "Psychological", body: "Reports exam anxiety. Keep sessions shorter and close each with a concrete next action.", createdAt: "2026-05-20" },
  { id: "n4", studentId: "s4", category: "Exam", body: "Mock exam score improved by 8%. Biology review remains the main gap.", createdAt: "2026-05-24" }
];

export const tasks: StudyTask[] = [
  { id: "t1", subject: "Mathematics", title: "Derivative mixed set, 35 questions", day: "Saturday", priority: "high", done: true },
  { id: "t2", subject: "Physics", title: "Electricity chapter summary", day: "Sunday", priority: "normal", done: false },
  { id: "t3", subject: "Biology", title: "Cellular respiration flashcards", day: "Monday", priority: "high", done: true },
  { id: "t4", subject: "Chemistry", title: "Stoichiometry timed review", day: "Tuesday", priority: "normal", done: false },
  { id: "t5", subject: "Persian", title: "Literature review notes", day: "Wednesday", priority: "low", done: false }
];
