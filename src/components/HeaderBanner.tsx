import { GitBranch, Moon, RefreshCw, Sun } from "lucide-react";
import type { ThemeColors, ThemeMode } from "../theme";

interface Props {
  repo: string;
  repoInput: string;
  onRepoInputChange: (value: string) => void;
  onSubmitRepo: (e: React.FormEvent) => void;
  mode: ThemeMode;
  onToggleMode: () => void;
  loading: boolean;
  t: ThemeColors;
}

export function HeaderBanner({
  repo,
  repoInput,
  onRepoInputChange,
  onSubmitRepo,
  mode,
  onToggleMode,
  loading,
  t,
}: Props) {
  return (
    <div
      style={{
        background: t.gradient,
        borderRadius: 16,
        padding: "28px 28px 24px",
        marginBottom: 24,
        position: "relative",
        overflow: "hidden",
      }}
    >
      <div
        style={{
          position: "absolute",
          inset: 0,
          opacity: 0.08,
          backgroundImage:
            "radial-gradient(circle at 20% 50%, #fff 1px, transparent 1px), radial-gradient(circle at 80% 20%, #fff 1px, transparent 1px)",
          backgroundSize: "40px 40px, 60px 60px",
        }}
      />
      <div
        className="flex items-center justify-between"
        style={{ gap: 12, flexWrap: "wrap", position: "relative" }}
      >
        <div className="flex items-center" style={{ gap: 14 }}>
          <div
            style={{
              background: "rgba(255,255,255,0.2)",
              backdropFilter: "blur(8px)",
              borderRadius: 999,
              padding: "8px 16px",
              fontFamily: "'JetBrains Mono', monospace",
              fontWeight: 600,
              fontSize: 12,
              letterSpacing: "0.08em",
              color: "#fff",
            }}
          >
            MANIFEST
          </div>
          <div>
            <div
              className="rm-display"
              style={{
                fontSize: 24,
                fontWeight: 700,
                lineHeight: 1.1,
                color: "#fff",
              }}
            >
              {repo.split("/")[1]?.toUpperCase() || "REPO"}
            </div>
            <form
              onSubmit={onSubmitRepo}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 6,
                marginTop: 4,
              }}
            >
              <GitBranch size={12} color="rgba(255,255,255,0.7)" />
              <input
                className="rm-mono"
                style={{
                  padding: "3px 8px",
                  fontSize: 12,
                  width: 190,
                  background: "rgba(255,255,255,0.15)",
                  border: "1px solid rgba(255,255,255,0.25)",
                  borderRadius: 8,
                  color: "#fff",
                  outline: "none",
                }}
                value={repoInput}
                onChange={(e) => onRepoInputChange(e.target.value)}
                placeholder="owner/repo"
                spellCheck={false}
              />
              <button
                type="submit"
                style={{
                  width: 26,
                  height: 26,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  background: "rgba(255,255,255,0.15)",
                  border: "1px solid rgba(255,255,255,0.25)",
                  borderRadius: 8,
                  cursor: "pointer",
                  color: "#fff",
                }}
                aria-label="Load repo"
              >
                <RefreshCw size={12} className={loading ? "rm-spin" : ""} />
              </button>
            </form>
          </div>
        </div>
        <button
          type="button"
          onClick={onToggleMode}
          style={{
            width: 36,
            height: 36,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            background: "rgba(255,255,255,0.15)",
            border: "1px solid rgba(255,255,255,0.25)",
            borderRadius: 8,
            cursor: "pointer",
            color: "#fff",
          }}
          aria-label="Toggle theme"
        >
          {mode === "light" ? <Moon size={16} /> : <Sun size={16} />}
        </button>
      </div>
      <div
        style={{
          fontSize: 12,
          color: "rgba(255,255,255,0.7)",
          marginTop: 10,
        }}
      >
        Live release download manifest — fetched from the GitHub Releases API.
      </div>
    </div>
  );
}
