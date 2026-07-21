import { ChevronDown, Plus, Search, Settings2, X } from "lucide-react";
import type { Category } from "../theme";

interface Props {
  open: boolean;
  onToggle: () => void;
  allCategories: Category[];
  catState: Record<string, boolean>;
  onToggleCat: (key: string) => void;
  onAddExt: (e: React.FormEvent) => void;
  onRemoveExt: (ext: string) => void;
  newExt: string;
  onNewExtChange: (value: string) => void;
  search: string;
  onSearchChange: (value: string) => void;
}

export function FilterPanel({
  open,
  onToggle,
  allCategories,
  catState,
  onToggleCat,
  onAddExt,
  onRemoveExt,
  newExt,
  onNewExtChange,
  search,
  onSearchChange,
}: Props) {
  return (
    <div className="rm-card" style={{ marginBottom: 24 }}>
      <button
        type="button"
        className="rm-row-btn"
        onClick={onToggle}
        style={{
          width: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "14px 18px",
          background: "transparent",
          border: "none",
          cursor: "pointer",
          color: "var(--ink)",
        }}
      >
        <span
          className="rm-mono"
          style={{
            fontSize: 11,
            letterSpacing: "0.06em",
            display: "flex",
            alignItems: "center",
            gap: 8,
          }}
        >
          <Settings2 size={13} /> CONFIGURE TRACKED FILES
        </span>
        <ChevronDown
          size={14}
          style={{
            transform: open ? "rotate(180deg)" : "none",
            transition: "transform 150ms",
          }}
        />
      </button>
      {open && (
        <div
          style={{
            padding: "0 18px 18px",
            borderTop: "1px solid var(--line)",
          }}
        >
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: 8,
              marginTop: 14,
              marginBottom: 14,
              alignItems: "center",
            }}
          >
            {allCategories.map((c) => (
              <button
                type="button"
                key={c.key}
                className="rm-chip"
                data-on={catState[c.key]}
                onClick={() => onToggleCat(c.key)}
              >
                {c.label}
                {c.custom && (
                  <X
                    size={11}
                    style={{ marginLeft: 2, cursor: "pointer" }}
                    onClick={(e) => {
                      e.stopPropagation();
                      onRemoveExt(c.label);
                    }}
                  />
                )}
              </button>
            ))}
            <form
              onSubmit={onAddExt}
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 4,
              }}
            >
              <input
                value={newExt}
                onChange={(e) => onNewExtChange(e.target.value)}
                placeholder=".yml"
                className="rm-input"
                style={{ width: 72, padding: "4px 8px", fontSize: 12 }}
              />
              <button
                type="submit"
                className="rm-icon-btn"
                style={{
                  width: 26,
                  height: 26,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
                aria-label="Add extension filter"
              >
                <Plus size={12} />
              </button>
            </form>
          </div>
          <div style={{ position: "relative", maxWidth: 320 }}>
            <Search
              size={13}
              style={{
                position: "absolute",
                left: 10,
                top: 10,
                color: "var(--muted)",
              }}
            />
            <input
              value={search}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="filter by filename…"
              className="rm-input"
              style={{ width: "100%", padding: "8px 10px 8px 30px" }}
            />
          </div>
        </div>
      )}
    </div>
  );
}
