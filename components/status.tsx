import { Badge } from "@/components/ui/badge";
import type { SessionStatus, StudentStatus } from "@/types";

export function SessionStatusBadge({ status }: { status: SessionStatus }) {
  const map = {
    scheduled: ["Scheduled", "muted"],
    present: ["Present", "success"],
    absent: ["Absent", "danger"],
    canceled_consultant: ["Canceled by consultant", "warning"],
    canceled_student: ["Canceled by student", "warning"],
    rescheduled: ["Rescheduled", "default"]
  } as const;

  const [label, tone] = map[status];
  return <Badge tone={tone}>{label}</Badge>;
}

export function StudentStatusBadge({ status }: { status: StudentStatus }) {
  const map = {
    active: ["Active", "success"],
    watch: ["Watch", "warning"],
    paused: ["Paused", "muted"],
    graduated: ["Graduated", "default"]
  } as const;
  const [label, tone] = map[status];
  return <Badge tone={tone}>{label}</Badge>;
}
