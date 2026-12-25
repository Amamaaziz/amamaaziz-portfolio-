"use client";
import dynamic from "next/dynamic";
import type { ChartsProps } from "./DashboardCharts";

const DashboardCharts = dynamic(
  () => import("./DashboardCharts").then((m) => m.DashboardCharts),
  {
    ssr: false,
    loading: () => <div className="h-80 animate-pulse rounded-card bg-lavender-soft/30" />,
  }
);

export function ChartsLazy(props: ChartsProps) {
  return <DashboardCharts {...props} />;
}