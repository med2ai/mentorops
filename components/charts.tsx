"use client";

import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Line,
  LineChart,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis
} from "recharts";
import { chartData } from "@/data/mock";

const tooltipStyle = {
  borderRadius: 8,
  border: "1px solid hsl(var(--border))",
  boxShadow: "0 12px 30px rgba(15, 23, 42, 0.10)"
};

export function AttendanceChart() {
  return (
    <ResponsiveContainer width="100%" height={260}>
      <AreaChart data={chartData}>
        <defs>
          <linearGradient id="attendance" x1="0" x2="0" y1="0" y2="1">
            <stop offset="5%" stopColor="#0f766e" stopOpacity={0.28} />
            <stop offset="95%" stopColor="#0f766e" stopOpacity={0} />
          </linearGradient>
        </defs>
        <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
        <XAxis dataKey="day" tickLine={false} axisLine={false} />
        <YAxis tickLine={false} axisLine={false} width={32} />
        <Tooltip contentStyle={tooltipStyle} />
        <Area type="monotone" dataKey="attendance" stroke="#0f766e" strokeWidth={3} fill="url(#attendance)" />
      </AreaChart>
    </ResponsiveContainer>
  );
}

export function SessionVolumeChart() {
  return (
    <ResponsiveContainer width="100%" height={260}>
      <BarChart data={chartData}>
        <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" vertical={false} />
        <XAxis dataKey="day" tickLine={false} axisLine={false} />
        <YAxis tickLine={false} axisLine={false} width={32} />
        <Tooltip contentStyle={tooltipStyle} />
        <Bar dataKey="sessions" fill="#0f766e" radius={[6, 6, 0, 0]} />
        <Bar dataKey="cancellations" fill="#f59e0b" radius={[6, 6, 0, 0]} />
      </BarChart>
    </ResponsiveContainer>
  );
}

export function ProgressTrendChart() {
  return (
    <ResponsiveContainer width="100%" height={220}>
      <LineChart data={chartData}>
        <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
        <XAxis dataKey="day" tickLine={false} axisLine={false} />
        <YAxis tickLine={false} axisLine={false} width={32} />
        <Tooltip contentStyle={tooltipStyle} />
        <Line type="monotone" dataKey="progress" stroke="#2563eb" strokeWidth={3} dot={{ r: 4 }} />
      </LineChart>
    </ResponsiveContainer>
  );
}

export function CancellationPieChart() {
  const data = [
    { name: "Student", value: 48, color: "#f59e0b" },
    { name: "Consultant", value: 21, color: "#ef4444" },
    { name: "Rescheduled", value: 31, color: "#0f766e" }
  ];

  return (
    <ResponsiveContainer width="100%" height={220}>
      <PieChart>
        <Pie data={data} dataKey="value" innerRadius={55} outerRadius={84} paddingAngle={3}>
          {data.map((entry) => <Cell key={entry.name} fill={entry.color} />)}
        </Pie>
        <Tooltip contentStyle={tooltipStyle} />
      </PieChart>
    </ResponsiveContainer>
  );
}
