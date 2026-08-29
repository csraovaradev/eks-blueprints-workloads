import { describe, expect, it } from "vitest";
import { computeBoardStats, isOverdue } from "./stats";
import type { Signal } from "../types";

function signal(partial: Partial<Signal>): Signal {
  return {
    id: "t",
    title: "test",
    detail: "",
    severity: "watch",
    status: "open",
    tags: [],
    dueAt: "2026-08-29",
    createdAt: "2026-08-28T12:00:00.000Z",
    ...partial,
  };
}

describe("isOverdue", () => {
  const now = new Date(2026, 7, 29, 15, 30, 0);

  it("does not count an item due today", () => {
    expect(isOverdue(signal({ dueAt: "2026-08-29" }), now)).toBe(false);
  });

  it("counts an item due yesterday", () => {
    expect(isOverdue(signal({ dueAt: "2026-08-28" }), now)).toBe(true);
  });

  it("ignores resolved items even if the due date is past", () => {
    expect(
      isOverdue(signal({ dueAt: "2026-08-01", status: "resolved" }), now),
    ).toBe(false);
  });
});

describe("computeBoardStats", () => {
  const now = new Date(2026, 7, 29, 15, 30, 0);

  it("counts only past-due unresolved items as overdue", () => {
    const stats = computeBoardStats(
      [
        signal({ id: "today", dueAt: "2026-08-29", status: "open" }),
        signal({ id: "late", dueAt: "2026-08-28", status: "acked" }),
        signal({ id: "done", dueAt: "2026-08-20", status: "resolved" }),
        signal({
          id: "page",
          dueAt: "2026-09-01",
          status: "open",
          severity: "page",
        }),
      ],
      now,
    );

    expect(stats).toEqual({ open: 3, page: 1, overdue: 1 });
  });
});
