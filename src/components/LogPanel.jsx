import { ArrowDownCircle } from "lucide-react";
import useAutoScroll from "../hooks/useAutoScroll";

export default function LogPanel({ logs }) {
  const { containerRef, pinnedToBottom, handleScroll, jumpToLatest } =
    useAutoScroll(logs);

  return (
    <section className="p-panel p-log-panel">
      <div className="p-panel-head">
        <span>Live log</span>
        {!pinnedToBottom && (
          <button className="p-jump-btn" onClick={jumpToLatest}>
            <ArrowDownCircle size={13} /> lompat ke terbaru
          </button>
        )}
      </div>
      <div className="p-log-scroll" ref={containerRef} onScroll={handleScroll}>
        {logs.map((l) => (
          <div className="p-log-row" key={l.id}>
            <span className="p-log-time">
              {l.time.toLocaleTimeString([], {
                hour: "2-digit",
                minute: "2-digit",
                second: "2-digit",
              })}
            </span>
            <span className={`p-log-level ${l.level}`}>{l.level}</span>
            <span className="p-log-server">{l.server}</span>
            <span className="p-log-msg">{l.msg}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
