"use client";

import { useReportWebVitals } from "next/web-vitals";
import { trackGoogleEvent } from "@/data/google-analytics";
import { vitalParameters } from "@/data/web-vitals";

const reported = new Set<string>();
const report: Parameters<typeof useReportWebVitals>[0] = (metric) => {
  if (!window.hamidGoogleAnalyticsAllowed) return;
  const parameters = vitalParameters(metric, window.location);
  if (!parameters) return;
  const key = `${metric.id}:${metric.name}:${metric.value}`;
  if (reported.has(key)) return;
  if (reported.size > 100) reported.clear();
  reported.add(key);
  trackGoogleEvent("web_vital", parameters);
};

export function WebVitals() {
  useReportWebVitals(report);
  return null;
}
