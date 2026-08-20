import { ResponsiveContainer, LineChart, Line } from "recharts";
import { Cpu, Gauge, Activity, Server } from "lucide-react";
import { METRICS } from "../data/servers";

const ICONS = { cpu: Cpu, mem: Gauge, net: Activity, req: Server };

export default function KpiGrid({ servers }) {
  const kpis = METRICS.map((m) => {
    const vals = servers.map((s) => s[m.key][s[m.key].length - 1]);
    const avg = vals.reduce((a, b) => a + b, 0) / vals.length;
    const points = servers[0][m.key].length;
    const sparkline = Array.from({ length: points }, (_, i) => {
      const v = servers.reduce((sum, s) => sum + s[m.key][i], 0) / servers.length;
      return { i, v: Math.round(v * 10) / 10 };
    });
    return { ...m, avg: Math.round(avg * 10) / 10, sparkline };
  });

  return (
    <section className="p-kpis">
      {kpis.map((k) => {
        const Icon = ICONS[k.key];
        return (
          <div className="p-kpi-card" key={k.key}>
            <div className="p-kpi-top">
              <Icon size={14} />
              <span>{k.label}</span>
            </div>
            <div className="p-kpi-value">
              {k.avg}
              <span className="p-kpi-unit">{k.unit}</span>
            </div>
            <div className="p-kpi-spark">
              <ResponsiveContainer width="100%" height={34}>
                <LineChart data={k.sparkline}>
                  <Line
                    type="monotone"
                    dataKey="v"
                    stroke="var(--accent)"
                    strokeWidth={1.5}
                    dot={false}
                    isAnimationActive={false}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
        );
      })}
    </section>
  );
}
