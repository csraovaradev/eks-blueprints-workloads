import type { Signal } from "../types";

function daysFromToday(offset: number): string {
  const date = new Date();
  date.setHours(12, 0, 0, 0);
  date.setDate(date.getDate() + offset);
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

export const SEED_SIGNALS: Signal[] = [
  {
    id: "sig-cache",
    title: "Cache stampede on checkout",
    detail: "Redis miss storm after a deploy. Due today so you can see the overdue bug.",
    severity: "page",
    status: "open",
    tags: ["checkout", "redis"],
    dueAt: daysFromToday(0),
    createdAt: new Date(Date.now() - 4 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: "sig-certs",
    title: "TLS cert expires in two days",
    detail: "edge-ingress wildcard. Not overdue.",
    severity: "watch",
    status: "open",
    tags: ["certs"],
    dueAt: daysFromToday(2),
    createdAt: new Date(Date.now() - 26 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: "sig-queue",
    title: "Worker lag crossed SLO yesterday",
    detail: "payments-worker depth. This one is actually overdue.",
    severity: "watch",
    status: "acked",
    tags: ["payments"],
    dueAt: daysFromToday(-1),
    createdAt: new Date(Date.now() - 30 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: "sig-docs",
    title: "Runbook link rot",
    detail: "Already handled. Must not count as overdue.",
    severity: "info",
    status: "resolved",
    tags: ["docs"],
    dueAt: daysFromToday(-3),
    createdAt: new Date(Date.now() - 80 * 60 * 60 * 1000).toISOString(),
  },
];
