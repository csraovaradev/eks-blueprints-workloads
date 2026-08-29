import { useMemo, useState, type FormEvent } from "react";
import { formatDueLabel, toLocalYmd } from "../lib/dates";
import { loadSignals, resetSignals, saveSignals } from "../lib/storage";
import { computeBoardStats } from "../lib/stats";
import type { Severity, Signal, SignalStatus } from "../types";

type Filter = "all" | "open" | "overdue";

export function SignalBoard() {
  const [signals, setSignals] = useState<Signal[]>(() => loadSignals());
  const [title, setTitle] = useState("");
  const [detail, setDetail] = useState("");
  const [severity, setSeverity] = useState<Severity>("watch");
  const [filter, setFilter] = useState<Filter>("all");

  const stats = useMemo(() => computeBoardStats(signals), [signals]);

  const visible = signals.filter((signal) => {
    if (filter === "open") return signal.status !== "resolved";
    if (filter === "overdue") return statsOverduePredicate(signal);
    return true;
  });

  function persist(next: Signal[]) {
    setSignals(next);
    saveSignals(next);
  }

  function addSignal(event: FormEvent) {
    event.preventDefault();
    const trimmed = title.trim();
    if (!trimmed) return;

    const next: Signal = {
      id: `sig-${crypto.randomUUID()}`,
      title: trimmed,
      detail: detail.trim(),
      severity,
      status: "open",
      tags: ["manual"],
      dueAt: toLocalYmd(new Date()),
      createdAt: new Date().toISOString(),
    };
    persist([next, ...signals]);
    setTitle("");
    setDetail("");
    setSeverity("watch");
  }

  function setStatus(id: string, status: SignalStatus) {
    persist(signals.map((signal) => (signal.id === id ? { ...signal, status } : signal)));
  }

  return (
    <div>
      <header className="hero">
        <div>
          <div className="kicker">Practice app</div>
          <h2>Signal Board</h2>
          <p className="lede">
            A tiny incident board stored in this browser. Use it as the target
            for Agent, Plan, and Debug exercises. The Overdue number is
            intentionally wrong until you fix <span className="mono">stats.ts</span>.
          </p>
        </div>
        <button
          type="button"
          className="ghost"
          onClick={() => persist(resetSignals())}
        >
          Reset seed data
        </button>
      </header>

      <div className="board-stats">
        <article className="panel stat">
          <div className="kicker">Open</div>
          <strong>{stats.open}</strong>
        </article>
        <article className="panel stat">
          <div className="kicker">Page</div>
          <strong>{stats.page}</strong>
        </article>
        <article className="panel stat overdue">
          <div className="kicker">Overdue</div>
          <strong>{stats.overdue}</strong>
        </article>
      </div>

      <form className="panel signal-form" onSubmit={addSignal}>
        <input
          value={title}
          onChange={(event) => setTitle(event.target.value)}
          placeholder="New signal title"
          aria-label="Signal title"
        />
        <input
          value={detail}
          onChange={(event) => setDetail(event.target.value)}
          placeholder="Optional detail"
          aria-label="Signal detail"
        />
        <div className="row">
          <select
            value={severity}
            onChange={(event) => setSeverity(event.target.value as Severity)}
            aria-label="Severity"
          >
            <option value="info">info</option>
            <option value="watch">watch</option>
            <option value="page">page</option>
          </select>
          <button className="primary" type="submit">
            File signal
          </button>
        </div>
      </form>

      <div className="panel filters">
        <span className="kicker">Filter</span>
        {(["all", "open", "overdue"] as Filter[]).map((value) => (
          <button
            key={value}
            type="button"
            className={filter === value ? "primary" : "ghost"}
            onClick={() => setFilter(value)}
          >
            {value}
          </button>
        ))}
      </div>

      <div className="signal-list">
        {visible.map((signal) => (
          <article
            key={signal.id}
            className={`panel signal ${signal.status === "resolved" ? "resolved" : ""}`}
          >
            <span className={`pip ${signal.severity}`} />
            <div>
              <strong>{signal.title}</strong>
              {signal.detail ? <p className="lede">{signal.detail}</p> : null}
              <div className="meta">
                <span className="tag">{signal.status}</span>
                <span className="tag">{signal.severity}</span>
                <span className="tag">due {formatDueLabel(signal.dueAt)}</span>
                {signal.tags.map((tag) => (
                  <span key={tag} className="tag">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
            <div className="row">
              {signal.status === "open" ? (
                <button type="button" className="ghost" onClick={() => setStatus(signal.id, "acked")}>
                  Ack
                </button>
              ) : null}
              {signal.status !== "resolved" ? (
                <button
                  type="button"
                  className="danger"
                  onClick={() => setStatus(signal.id, "resolved")}
                >
                  Resolve
                </button>
              ) : null}
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}

function statsOverduePredicate(signal: Signal): boolean {
  return computeBoardStats([signal]).overdue === 1;
}
