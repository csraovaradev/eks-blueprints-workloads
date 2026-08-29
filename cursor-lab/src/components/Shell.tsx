import type { ReactNode } from "react";
import { FEATURES } from "../data/features";
import { hrefFor } from "../lib/route";
import type { Route } from "../types";

type ShellProps = {
  route: Route;
  doneCount: number;
  children: ReactNode;
};

export function Shell({ route, doneCount, children }: ShellProps) {
  const total = FEATURES.length;
  const percent = Math.round((doneCount / total) * 100);

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="brand">
          <span className="brand-kicker">Hands-on workshop</span>
          <h1>Cursor Lab</h1>
        </div>
        <nav className="nav-list">
          <a
            className={`nav-link ${route.name === "workshop" ? "active" : ""}`}
            href={hrefFor({ name: "workshop", track: "start" })}
          >
            Workshop
          </a>
          <a
            className={`nav-link ${route.name === "board" ? "active" : ""}`}
            href="#/board"
          >
            Signal Board
          </a>
          <a
            className={`nav-link ${route.name === "sandbox" ? "active" : ""}`}
            href="#/sandbox"
          >
            Sandbox
          </a>
        </nav>
        <div className="progress-side">
          <div>Exercises marked done</div>
          <div className="progress-bar" aria-hidden="true">
            <span style={{ width: `${percent}%` }} />
          </div>
          <div className="mono">
            {doneCount} / {total}
          </div>
        </div>
      </aside>
      <main className="main">{children}</main>
    </div>
  );
}
