import { FEATURES, TRACKS, featureById, featuresForTrack } from "../data/features";
import { hrefFor } from "../lib/route";
import type { Feature, TrackId } from "../types";

type WorkshopProps = {
  track: TrackId;
  featureId?: string;
  done: Set<string>;
  onToggleDone: (id: string) => void;
};

export function Workshop({ track, featureId, done, onToggleDone }: WorkshopProps) {
  const feature = featureId ? featureById(featureId) : undefined;

  if (feature) {
    return <FeatureDetail feature={feature} done={done.has(feature.id)} onToggleDone={onToggleDone} />;
  }

  const items = track === "start" ? FEATURES : featuresForTrack(track);

  return (
    <div>
      <header className="hero">
        <div>
          <div className="kicker">Cursor features</div>
          <h2>{track === "start" ? "Learn by doing" : TRACKS.find((item) => item.id === track)?.label}</h2>
          <p className="lede">
            Each card is a real Cursor feature. Open it, copy the prompt, and run
            the exercise against this repo — the Signal Board app plus the EKS
            GitOps charts around it.
          </p>
        </div>
      </header>

      {track === "start" ? <StartHere /> : null}

      <div className="track-row">
        {TRACKS.map((item) => (
          <a
            key={item.id}
            className={`track-link ${item.id === track ? "active" : ""}`}
            href={hrefFor({ name: "workshop", track: item.id })}
          >
            {item.label}
          </a>
        ))}
      </div>

      <div className="grid">
        {items.map((item) => (
          <a key={item.id} className="card" href={hrefFor({ name: "workshop", featureId: item.id })}>
            <div className="kicker">{item.track}</div>
            <h3>{item.title}</h3>
            <p className="lede">{item.summary}</p>
            {item.shortcut ? <span className="shortcut mono">{item.shortcut}</span> : null}
            {done.has(item.id) ? (
              <div className="meta">
                <span className="tag">done</span>
              </div>
            ) : null}
          </a>
        ))}
      </div>
    </div>
  );
}

function StartHere() {
  return (
    <section className="panel start-panel">
      <div className="kicker">Suggested path</div>
      <h3>One sitting, about twenty features</h3>
      <ol>
        <li>Skim this workshop, then open Signal Board so you have a UI to change.</li>
        <li>Editor AI: Tab in the Sandbox, then Ctrl+K / Cmd+K on formatDueLabel.</li>
        <li>Modes: Ask (map the GitOps repo), Agent (add a field), Plan, then Debug the overdue stat.</li>
        <li>Customization: read the rules and AGENTS.md, run /add-lab-exercise, trigger the sample hook.</li>
        <li>Cloud: try CLI Ask, /review-bugbot, and a Cloud Agent only if your account has them.</li>
      </ol>
      <p className="lede">
        Mark an exercise done when you have actually run it in Cursor — not when
        you have only read the card. Progress stays in this browser.
      </p>
    </section>
  );
}

function FeatureDetail({
  feature,
  done,
  onToggleDone,
}: {
  feature: Feature;
  done: boolean;
  onToggleDone: (id: string) => void;
}) {
  async function copyPrompt() {
    if (!feature.exercise.prompt) return;
    await navigator.clipboard.writeText(feature.exercise.prompt);
  }

  return (
    <div className="stack">
      <a className="ghost" href={hrefFor({ name: "workshop", track: feature.track })}>
        ← {feature.track}
      </a>
      <header className="hero">
        <div>
          <div className="kicker">{feature.track}</div>
          <h2>{feature.title}</h2>
          <p className="lede">{feature.summary}</p>
          {feature.shortcut ? <span className="shortcut mono">{feature.shortcut}</span> : null}
        </div>
        <label className="row done-toggle">
          <input
            type="checkbox"
            checked={done}
            onChange={() => onToggleDone(feature.id)}
          />
          I ran this
        </label>
      </header>

      <section className="panel">
        <div className="kicker">When to use it</div>
        <p className="lede">{feature.why}</p>
      </section>

      <section className="panel">
        <div className="kicker">How</div>
        <ol className="steps">
          {feature.how.map((step) => (
            <li key={step}>{step}</li>
          ))}
        </ol>
      </section>

      <section className="panel stack">
        <div>
          <div className="kicker">Exercise</div>
          <h3>{feature.exercise.title}</h3>
          {feature.exercise.setup ? <p className="lede">{feature.exercise.setup}</p> : null}
        </div>
        <ol className="steps">
          {feature.exercise.steps.map((step) => (
            <li key={step}>{step}</li>
          ))}
        </ol>
        {feature.exercise.files?.length ? (
          <p className="mono lede">{feature.exercise.files.join(" · ")}</p>
        ) : null}
        {feature.exercise.prompt ? (
          <div>
            <div className="row" style={{ marginBottom: 8 }}>
              <span className="kicker">Copy this prompt</span>
              <button type="button" className="copy-btn" onClick={() => void copyPrompt()}>
                Copy
              </button>
            </div>
            <pre className="prompt mono">{feature.exercise.prompt}</pre>
          </div>
        ) : null}
        <p className="expect">{feature.exercise.expect}</p>
      </section>

      <a href={feature.docs} target="_blank" rel="noreferrer">
        Official docs
      </a>
    </div>
  );
}
