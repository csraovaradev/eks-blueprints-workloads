import type { Route, TrackId } from "../types";

const TRACKS = new Set<TrackId>([
  "start",
  "ide",
  "modes",
  "context",
  "customize",
  "cloud",
]);

export function parseHash(hash: string): Route {
  const path = hash.replace(/^#/, "") || "/workshop";
  const parts = path.split("/").filter(Boolean);

  if (parts[0] === "board") return { name: "board" };
  if (parts[0] === "sandbox") return { name: "sandbox" };

  if (parts[0] === "workshop") {
    const second = parts[1];
    if (second && TRACKS.has(second as TrackId)) {
      return { name: "workshop", track: second as TrackId };
    }
    if (second) {
      return { name: "workshop", featureId: second };
    }
    return { name: "workshop", track: "start" };
  }

  return { name: "workshop", track: "start" };
}

export function hrefFor(route: Route): string {
  if (route.name === "board") return "#/board";
  if (route.name === "sandbox") return "#/sandbox";
  if (route.featureId) return `#/workshop/${route.featureId}`;
  return `#/workshop/${route.track ?? "start"}`;
}
