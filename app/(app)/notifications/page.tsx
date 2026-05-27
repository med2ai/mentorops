import { Bell, CalendarClock, UserRoundCheck } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const notifications = [
  ["Upcoming session", "Aria Rahimi starts in 25 minutes.", "high"],
  ["Missed session alert", "Rayan Moradi missed the last consultation.", "high"],
  ["Student inactivity", "Dorsa Ahmadi has no completed task this week.", "normal"],
  ["Weekly review", "Prepare progress summaries for 8 students.", "normal"],
  ["Follow-up reminder", "Call Nika's parent before the next session.", "high"]
];

export default function NotificationsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-heading text-2xl font-semibold">Notifications</h2>
        <p className="text-sm text-muted-foreground">Simple in-app reminder infrastructure ready for scheduled delivery later.</p>
      </div>
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle>Reminder Inbox</CardTitle>
          <Button variant="secondary"><Bell size={17} /> Preferences</Button>
        </CardHeader>
        <CardContent className="space-y-3">
          {notifications.map(([title, body, priority], index) => (
            <div key={title} className="flex items-start justify-between gap-4 rounded-lg border p-4">
              <div className="flex gap-3">
                <div className="grid h-10 w-10 place-items-center rounded-md bg-accent text-accent-foreground">
                  {index % 2 ? <CalendarClock size={18} /> : <UserRoundCheck size={18} />}
                </div>
                <div>
                  <p className="font-medium">{title}</p>
                  <p className="mt-1 text-sm text-muted-foreground">{body}</p>
                </div>
              </div>
              <Badge tone={priority === "high" ? "warning" : "muted"}>{priority}</Badge>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}
