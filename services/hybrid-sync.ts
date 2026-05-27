import { supabase } from "@/lib/supabase";
import type { Session, Student } from "@/types";

export async function syncStudentToSupabase(student: Student) {
  if (!supabase) return { mode: "local" as const };
  const { data } = await supabase.auth.getUser();
  if (!data.user) return { mode: "local" as const };

  return supabase.from("students").insert({
    consultant_id: data.user.id,
    full_name: student.name,
    grade: student.grade,
    major: student.major,
    status: student.status,
    phone: student.phone,
    enrollment_date: student.enrollmentDate,
    progress_score: student.progress,
    attendance_percentage: student.attendance
  });
}

export async function syncSessionToSupabase(session: Session) {
  if (!supabase) return { mode: "local" as const };
  const { data } = await supabase.auth.getUser();
  if (!data.user) return { mode: "local" as const };

  return supabase.from("sessions").insert({
    consultant_id: data.user.id,
    student_id: session.studentId,
    starts_at: `${session.date}T${session.start}:00`,
    ends_at: `${session.date}T${session.end}:00`,
    session_type: session.type,
    status: session.status,
    priority: session.priority,
    color_label: session.color,
    notes: session.notes
  });
}
