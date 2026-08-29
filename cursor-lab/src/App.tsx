import { useEffect, useMemo, useState } from "react";
import { Shell } from "./components/Shell";
import { FEATURES } from "./data/features";
import { loadProgress, saveProgress } from "./lib/storage";
import { parseHash } from "./lib/route";
import { Sandbox } from "./pages/Sandbox";
import { SignalBoard } from "./pages/SignalBoard";
import { Workshop } from "./pages/Workshop";
import type { Route } from "./types";

export default function App() {
  const [route, setRoute] = useState<Route>(() => parseHash(window.location.hash));
  const [doneIds, setDoneIds] = useState<string[]>(() => loadProgress());

  useEffect(() => {
    const onHash = () => setRoute(parseHash(window.location.hash));
    window.addEventListener("hashchange", onHash);
    if (!window.location.hash) {
      window.location.hash = "#/workshop/start";
    }
    return () => window.removeEventListener("hashchange", onHash);
  }, []);

  const done = useMemo(() => new Set(doneIds), [doneIds]);

  function toggleDone(id: string) {
    const next = done.has(id) ? doneIds.filter((item) => item !== id) : [...doneIds, id];
    setDoneIds(next);
    saveProgress(next);
  }

  return (
    <Shell route={route} doneCount={doneIds.filter((id) => FEATURES.some((feature) => feature.id === id)).length}>
      {route.name === "board" ? <SignalBoard /> : null}
      {route.name === "sandbox" ? <Sandbox /> : null}
      {route.name === "workshop" ? (
        <Workshop
          track={route.track ?? "start"}
          featureId={route.featureId}
          done={done}
          onToggleDone={toggleDone}
        />
      ) : null}
    </Shell>
  );
}
