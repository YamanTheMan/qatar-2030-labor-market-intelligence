import type { Metadata } from "next";
import Dashboard from "@/components/dash/Dashboard";

export const metadata: Metadata = {
  title: { absolute: "Qatar 2030 Skills Intelligence" },
  description: "The priority skill areas of NDS3 and other national plans, and the gaps in Qatar's labour market today.",
};

export default function DashboardPage() {
  return <Dashboard />;
}
