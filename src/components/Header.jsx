import { Search, Moon, Sun } from "lucide-react";

export default function Header({ query, onQueryChange, counts, dark, onToggleDark }) {
  return (
    <header className="p-header">
      <div className="p-brand">
        <span className="p-pulse-dot" />
        <div>
          <div className="p-title">Pulse</div>
          <div className="p-subtitle">fleet monitoring</div>
        </div>
      </div>

      <div className="p-search">
        <Search size={15} />
        <input
          value={query}
          onChange={(e) => onQueryChange(e.target.value)}
          placeholder="filter server atau region…"
        />
      </div>

      <div className="p-header-right">
        <div className="p-status-summary">
          <span className="p-chip ok">{counts.ok} ok</span>
          <span className="p-chip warn">{counts.warn} warn</span>
          <span className="p-chip crit">{counts.crit} crit</span>
        </div>
        <button className="p-icon-btn" onClick={onToggleDark} aria-label="Ganti tema">
          {dark ? <Sun size={16} /> : <Moon size={16} />}
        </button>
      </div>
    </header>
  );
}
