"use client";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { weeklyActivityData } from "@/lib/dashboard-data";

export function WeeklyActivityChart() {
  return (
    <ResponsiveContainer width="100%" height={280}>
      <BarChart data={weeklyActivityData} margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="hsl(220, 13%, 91%)" vertical={false} />
        <XAxis
          dataKey="day"
          tick={{ fontSize: 12, fill: "hsl(220, 9%, 46%)" }}
          tickLine={false}
          axisLine={false}
        />
        <YAxis
          tick={{ fontSize: 12, fill: "hsl(220, 9%, 46%)" }}
          tickLine={false}
          axisLine={false}
        />
        <Tooltip
          contentStyle={{
            backgroundColor: "hsl(0, 0%, 100%)",
            border: "1px solid hsl(220, 13%, 91%)",
            borderRadius: "8px",
            fontSize: "12px",
            boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
          }}
        />
        <Bar dataKey="linked" name="Linked" fill="hsl(230, 80%, 56%)" radius={[4, 4, 0, 0]} />
        <Bar dataKey="verified" name="Verified" fill="hsl(160, 84%, 39%)" radius={[4, 4, 0, 0]} />
        <Bar dataKey="revoked" name="Revoked" fill="hsl(0, 84%, 60%)" radius={[4, 4, 0, 0]} />
      </BarChart>
    </ResponsiveContainer>
  );
}
