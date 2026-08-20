import { METRICS } from "../data/servers";

export default function ServerList({ servers, activeMetric, query }) {
  const unit = METRICS.find((m) => m.key === activeMetric)?.unit ?? "";

  return (
    <section className="p-panel p-server-list">
      <div className="p-panel-head">
        <span>Servers</span>
      </div>
      <div className="p-server-scroll">
        {servers.map((s) => (
          <div className="p-server-row" key={s.id}>
            <span className={`p-dot ${s.status}`} />
            <div className="p-server-meta">
              <div className="p-server-name">{s.name}</div>
              <div className="p-server-region">{s.region}</div>
            </div>
            <div className="p-server-value">
              {s[activeMetric][s[activeMetric].length - 1]}
              <span className="p-kpi-unit">{unit}</span>
            </div>
          </div>
        ))}
        {servers.length === 0 && (
          <div className="p-empty">tidak ada server cocok dengan “{query}”</div>
        )}
      </div>
    </section>
  );
}
