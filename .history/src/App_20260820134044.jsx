import { useState, useEffect, useMemo, useDeferredValue } from "react";
import useToggle from "./hooks/useToggle";
import useWindowSize from "./hooks/useWindowSize";
import { buildServers, tickServer, makeLogEntry } from "./data/servers";
import Header from "./components/Header";
import KpiGrid from "./components/KpiGrid";
import MetricChart from "./components/MetricChart";
import ServerList from "./components/ServerList";
import LogPanel from "./components/LogPanel";

export default function App() {
  // dark/light mode
  const [dark, toggleDark] = useToggle(true);

  // sinkronkan warna body dengan tema aktif, biar tidak ada area putih
  // di luar kartu saat scroll/overscroll (terutama di Safari/mobile)
  useEffect(() => {
    document.body.style.background = dark ? "#16171a" : "#eef0f2";
  }, [dark]);

  // responsive layout
  const { width } = useWindowSize();
  const isCompact = width < 860;

  // server metrics, refreshed on an interval to simulate a live feed
  const [servers, setServers] = useState(() => buildServers());
  const [activeMetric, setActiveMetric] = useState("cpu");
  const [logs, setLogs] = useState(() =>
    Array.from({ length: 6 }, (_, i) => makeLogEntry(i))
  );

  useEffect(() => {
    let logId = logs.length;
    const interval = setInterval(() => {
      setServers((prev) => prev.map(tickServer));
      setLogs((prev) => [...prev.slice(-40), makeLogEntry(logId++)]);
    }, 2500);
    return () => clearInterval(interval);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // search filter — deferred so typing stays snappy even while the
  // chart and server list re-render against a larger fleet
  const [query, setQuery] = useState("");
  const deferredQuery = useDeferredValue(query);

  const filteredServers = useMemo(() => {
    const q = deferredQuery.trim().toLowerCase();
    if (!q) return servers;
    return servers.filter(
      (s) => s.name.toLowerCase().includes(q) || s.region.includes(q)
    );
  }, [servers, deferredQuery]);

  const counts = useMemo(
    () =>
      servers.reduce(
        (acc, s) => {
          acc[s.status] += 1;
          return acc;
        },
        { ok: 0, warn: 0, crit: 0 }
      ),
    [servers]
  );

  return (
    <div className={`p-root ${dark ? "theme-dark" : "theme-light"}`}>
      <Header
        query={query}
        onQueryChange={setQuery}
        counts={counts}
        dark={dark}
        onToggleDark={toggleDark}
      />

      <main className={`p-main ${isCompact ? "compact" : ""}`}>
        <KpiGrid servers={servers} />

        <MetricChart
          servers={filteredServers}
          totalCount={servers.length}
          activeMetric={activeMetric}
          onMetricChange={setActiveMetric}
        />

        <ServerList
          servers={filteredServers}
          activeMetric={activeMetric}
          query={query}
        />

        <LogPanel logs={logs} />
      </main>
    </div>
  );
}
