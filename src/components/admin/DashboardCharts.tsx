"use client";
import {
  Area, AreaChart, Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis,
} from "recharts";

export interface ChartsProps {
  messagesPerDay: { day: string; count: number }[];
  skillsByCategory: { name: string; value: number }[];
}

const grid = "rgba(130,122,145,0.25)";
const tick = { fontSize: 12, fill: "currentColor" };
const tooltip = {
  contentStyle: {
    background: "var(--surface)",
    border: "1px solid var(--border)",
    borderRadius: 12,
    color: "var(--fg)",
  },
};

export function DashboardCharts({ messagesPerDay, skillsByCategory }: ChartsProps) {
  const noMessages = messagesPerDay.every((d) => d.count === 0);
  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <section className="rounded-card border border-line bg-surface p-6 shadow-soft">
        <h2 className="font-display text-lg">Messages, last 14 days</h2>
        <div className="mt-4 h-64 text-muted">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={messagesPerDay}>
              <CartesianGrid stroke={grid} vertical={false} />
              <XAxis dataKey="day" tick={tick} tickLine={false} axisLine={false} interval="preserveStartEnd" />
              <YAxis allowDecimals={false} tick={tick} tickLine={false} axisLine={false} width={28} />
              <Tooltip {...tooltip} />
              <Area type="monotone" dataKey="count" name="Messages" stroke="#7052a0" fill="#b9a5e8" fillOpacity={0.35} strokeWidth={2} />
            </AreaChart>
          </ResponsiveContainer>
        </div>
        {noMessages && <p className="mt-2 text-xs text-muted">No messages yet in this period.</p>}
      </section>

      <section className="rounded-card border border-line bg-surface p-6 shadow-soft">
        <h2 className="font-display text-lg">Skills by category</h2>
        <div className="mt-4 h-64 text-muted">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={skillsByCategory}>
              <CartesianGrid stroke={grid} vertical={false} />
              <XAxis dataKey="name" tick={tick} tickLine={false} axisLine={false} />
              <YAxis allowDecimals={false} tick={tick} tickLine={false} axisLine={false} width={28} />
              <Tooltip {...tooltip} cursor={{ fill: "rgba(185,165,232,0.15)" }} />
              <Bar dataKey="value" name="Skills" fill="#b9a5e8" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </section>
    </div>
  );
}