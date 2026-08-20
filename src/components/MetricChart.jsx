import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from "recharts";
import { METRICS } from "../data/servers";

const LINE_COLORS = [
  "#4C63B6",
  "#C08A2E",
  "#5A8F6B",
  "#B23B3B",
  "#7C6BAE",
  "#3F8FA6",
  "#A65B8C",
  "#8A9098",
];

export default function MetricChart({
  servers,
  totalCount,
  activeMetric,
  onMetricChange,
}) {
  const points = servers[0]?.[activeMetric]?.length ?? 24;
  const chartData = Array.from({ length: points }, (_, i) => {
    const row = { i };
    servers.forEach((s) => {
      row[s.name] = s[activeMetric][i];
    });
    return row;
  });

  return (
    <section className="p-panel p-chart-panel">
      <div className="p-panel-head">
        <div className="p-metric-tabs">
          {METRICS.map((m) => (
            <button
              key={m.key}
              className={`p-tab ${activeMetric === m.key ? "active" : ""}`}
              onClick={() => onMetricChange(m.key)}
            >
              {m.label}
            </button>
          ))}
        </div>
        <span className="p-panel-note">
          {servers.length} dari {totalCount} server
        </span>
      </div>

      <ResponsiveContainer width="100%" height={260}>
        <AreaChart data={chartData} margin={{ top: 8, right: 12, left: -16, bottom: 0 }}>
          <CartesianGrid stroke="var(--border)" strokeDasharray="3 5" vertical={false} />
          <XAxis dataKey="i" tick={{ fill: "var(--muted)", fontSize: 10 }} axisLine={false} tickLine={false} />
          <YAxis tick={{ fill: "var(--muted)", fontSize: 10 }} axisLine={false} tickLine={false} width={32} />
          <Tooltip
            contentStyle={{
              background: "var(--panel-2)",
              border: "1px solid var(--border)",
              borderRadius: 6,
              fontSize: 12,
              color: "var(--text)",
            }}
          />
          {servers.map((s, idx) => (
            <Area
              key={s.name}
              type="monotone"
              dataKey={s.name}
              stroke={LINE_COLORS[idx % LINE_COLORS.length]}
              fill={LINE_COLORS[idx % LINE_COLORS.length]}
              fillOpacity={0.07}
              strokeWidth={1.6}
              dot={false}
              isAnimationActive={false}
            />
          ))}
        </AreaChart>
      </ResponsiveContainer>
    </section>
  );
}
