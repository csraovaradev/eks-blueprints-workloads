import suggestSource from "../lib/sandboxSnippets.ts?raw";
import datesSource from "../lib/dates.ts?raw";

export function Sandbox() {
  return (
    <div>
      <header className="hero">
        <div>
          <div className="kicker">Editor drills</div>
          <h2>Sandbox</h2>
          <p className="lede">
            These files exist so you can practice Tab and inline edit without
            hunting through Helm charts. Open them in the editor — this page
            only shows the current source.
          </p>
        </div>
      </header>
      <div className="sandbox">
        <section className="panel">
          <div className="kicker">Tab · sandboxSnippets.ts</div>
          <h3>Finish suggestNextFilter</h3>
          <pre className="prompt pre mono">{suggestSource}</pre>
        </section>
        <section className="panel">
          <div className="kicker">Ctrl+K · dates.ts</div>
          <h3>Rewrite formatDueLabel</h3>
          <pre className="prompt pre mono">{datesSource}</pre>
        </section>
      </div>
    </div>
  );
}
