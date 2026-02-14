"use client";

import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { verificationTrendData } from "@/lib/dashboard-data";

export function VerificationTrendChart() {
  return (
    <ResponsiveContainer width="100%" height={280}>
      <AreaChart data={verificationTrendData} margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
        <defs>
          <linearGradient id="colorVerifications" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor="hsl(230, 80%, 56%)" stopOpacity={0.3} />
            <stop offset="95%" stopColor="hsl(230, 80%, 56%)" stopOpacity={0} />
          </linearGradient>
          <linearGradient id="colorConnections" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor="hsl(160, 84%, 39%)" stopOpacity={0.3} />
            <stop offset="95%" stopColor="hsl(160, 84%, 39%)" stopOpacity={0} />
          </linearGradient>
        </defs>
        <CartesianGrid strokeDasharray="3 3" stroke="hsl(220, 13%, 91%)" vertical={false} />
        <XAxis
          dataKey="month"
          tick={{ fontSize: 12, fill: "hsl(220, 9%, 46%)" }}
          tickLine={false}
          axisLine={false}
        />
        <YAxis
          tick={{ fontSize: 12, fill: "hsl(220, 9%, 46%)" }}
          tickLine={false}
          axisLine={false}
          tickFormatter={(v) => `${(v / 1000).toFixed(0)}k`}
        />
        <Tooltip
          contentStyle={{
            backgroundColor: "hsl(0, 0%, 100%)",
            border: "1px solid hsl(220, 13%, 91%)",
            borderRadius: "8px",
            fontSize: "12px",
            boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
          }}
          formatter={(value) => [Number(value).toLocaleString()]}
        />
        <Area
          type="monotone"
          dataKey="verifications"
          stroke="hsl(230, 80%, 56%)"
          strokeWidth={2}
          fillOpacity={1}
          fill="url(#colorVerifications)"
          name="Verifications"
        />
        <Area
          type="monotone"
          dataKey="connections"
          stroke="hsl(160, 84%, 39%)"
          strokeWidth={2}
          fillOpacity={1}
          fill="url(#colorConnections)"
          name="Connections"
        />
      </AreaChart>
    </ResponsiveContainer>
  );
}
