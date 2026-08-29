export type TrackId = "start" | "ide" | "modes" | "context" | "customize" | "cloud";

export type Feature = {
  id: string;
  track: Exclude<TrackId, "start">;
  title: string;
  shortcut?: string;
  summary: string;
  why: string;
  how: string[];
  exercise: {
    title: string;
    setup?: string;
    steps: string[];
    prompt?: string;
    files?: string[];
    expect: string;
  };
  docs: string;
};

export type Severity = "info" | "watch" | "page";
export type SignalStatus = "open" | "acked" | "resolved";

export type Signal = {
  id: string;
  title: string;
  detail: string;
  severity: Severity;
  status: SignalStatus;
  tags: string[];
  /** Calendar date as YYYY-MM-DD. */
  dueAt: string;
  createdAt: string;
};

export type Route =
  | { name: "workshop"; featureId?: string; track?: TrackId }
  | { name: "board" }
  | { name: "sandbox" };
