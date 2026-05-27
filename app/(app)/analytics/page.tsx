import { BarChart3, Clock, Flame, Users } from "lucide-react";
import { AttendanceChart, CancellationPieChart, ProgressTrendChart, SessionVolumeChart } from "@/components/charts";
import { MetricCard } from "@/components/metric-card";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function AnalyticsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-heading text-2xl font-semibold">Analytics</h2>
        <p className="text-sm text-muted-foreground">Weekly and monthly mentoring statistics, engagement and retention signals.</p>
      </div>
      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <MetricCard title="Engagement score" value="82" change="+5 vs last month" icon={Flame} tone="green" />
        <MetricCard title="Peak mentoring hour" value="15:00" change="Best completion rate" icon={Clock} tone="blue" />
        <MetricCard title="Retention trend" value="94%" change="Rolling 90 days" icon={Users} />
        <MetricCard title="Completion index" value="78%" change="Plans + sessions" icon={BarChart3} tone="amber" />
      </section>
      <section className="grid gap-6 xl:grid-cols-2">
        <Card><CardHeader><CardTitle>Weekly Attendance</CardTitle></CardHeader><CardContent><AttendanceChart /></CardContent></Card>
        <Card><CardHeader><CardTitle>Session Volume</CardTitle></CardHeader><CardContent><SessionVolumeChart /></CardContent></Card>
        <Card><CardHeader><CardTitle>Progress Trends</CardTitle></CardHeader><CardContent><ProgressTrendChart /></CardContent></Card>
        <Card><CardHeader><CardTitle>Cancellations</CardTitle></CardHeader><CardContent><CancellationPieChart /></CardContent></Card>
      </section>
      <Card>
        <CardHeader><CardTitle>Calendar Heatmap</CardTitle></CardHeader>
        <CardContent>
          <div className="grid grid-cols-[repeat(14,minmax(0,1fr))] gap-1">
            {Array.from({ length: 84 }, (_, index) => (
              <div
                key={index}
                className="aspect-square rounded-sm"
                style={{ backgroundColor: `rgba(15, 118, 110, ${0.12 + (index % 7) * 0.11})` }}
                title={`${index % 7} sessions`}
              />
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
