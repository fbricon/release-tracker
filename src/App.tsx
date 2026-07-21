import { AlertTriangle, Loader2 } from "lucide-react";
import { useCallback, useMemo, useState } from "react";
import { DownloadsChart } from "./components/DownloadsChart";
import { FilterPanel } from "./components/FilterPanel";
import { HeaderBanner } from "./components/HeaderBanner";
import { ReleaseRow } from "./components/ReleaseRow";
import { StatStrip } from "./components/StatStrip";
import { useReleases } from "./hooks/useReleases";
import {
  CATEGORIES,
  type Category,
  categorize,
  DEFAULT_REPO,
  THEME,
  type ThemeMode,
} from "./theme";

export default function App() {
  const [mode, setMode] = useState<ThemeMode>("light");
  const [repoInput, setRepoInput] = useState(DEFAULT_REPO);
  const [repo, setRepo] = useState(DEFAULT_REPO);
  const [expanded, setExpanded] = useState<string | null>(null);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [catState, setCatState] = useState<Record<string, boolean>>(
    Object.fromEntries(CATEGORIES.map((c) => [c.key, c.defaultOn])),
  );
  const [customCats, setCustomCats] = useState<string[]>([]);
  const [newExt, setNewExt] = useState("");
  const [search, setSearch] = useState("");

  const t = THEME[mode];
  const { releases, status, errorMsg, reload } = useReleases(repo);

  // Auto-expand latest on first load
  useMemo(() => {
    const first = releases[0];
    if (first && expanded === null) {
      setExpanded(first.version);
    }
  }, [releases, expanded]);

  const allCategories = useMemo<Category[]>(
    () => [
      ...CATEGORIES,
      ...customCats.map((ext) => ({
        key: `custom:${ext}`,
        label: ext,
        test: (n: string) => n.endsWith(`.${ext}`),
        defaultOn: true,
        custom: true,
      })),
    ],
    [customCats],
  );

  const passesFilter = useCallback(
    (name: string) => {
      const cat = categorize(name, allCategories);
      if (cat === "other") return false;
      const catOk = catState[cat];
      const searchOk =
        search.trim() === "" ||
        name.toLowerCase().includes(search.toLowerCase());
      return catOk && searchOk;
    },
    [allCategories, catState, search],
  );

  const releaseStats = useMemo(
    () =>
      releases.map((r) => {
        const visible = r.assets.filter((a) => passesFilter(a.name));
        return {
          version: r.version,
          downloads: visible.reduce((s, a) => s + (a.downloads || 0), 0),
          visibleAssets: visible,
          hiddenCount: r.assets.length - visible.length,
        };
      }),
    [releases, passesFilter],
  );

  const totalDownloads = useMemo(
    () => releaseStats.reduce((s, r) => s + r.downloads, 0),
    [releaseStats],
  );
  const avgPerRelease = releases.length
    ? Math.round(totalDownloads / releases.length)
    : 0;

  const chartData = useMemo(
    () =>
      releaseStats
        .slice()
        .reverse()
        .map((r) => ({ version: r.version, downloads: r.downloads })),
    [releaseStats],
  );

  const addCustomExt = (e: React.FormEvent) => {
    e.preventDefault();
    const ext = newExt.trim().replace(/^\.+/, "").toLowerCase();
    if (!ext) return;
    if (customCats.includes(ext) || CATEGORIES.some((c) => c.key === ext))
      return;
    setCustomCats([...customCats, ext]);
    setCatState((s) => ({ ...s, [`custom:${ext}`]: true }));
    setNewExt("");
  };

  const removeCustomExt = (ext: string) => {
    setCustomCats(customCats.filter((e) => e !== ext));
    setCatState((s) => {
      const next = { ...s };
      delete next[`custom:${ext}`];
      return next;
    });
  };

  const submitRepo = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = repoInput
      .trim()
      .replace(/^https?:\/\/github\.com\//, "")
      .replace(/\/$/, "");
    if (cleaned) setRepo(cleaned);
  };

  return (
    <div
      style={
        {
          "--bg": t.bg,
          "--surface": t.surface,
          "--surfaceAlt": t.surfaceAlt,
          "--ink": t.ink,
          "--muted": t.muted,
          "--line": t.line,
          "--accent": t.accent,
          "--accentSoft": t.accentSoft,
          background: "var(--bg)",
          color: "var(--ink)",
          minHeight: "100%",
          fontFamily: "'Inter', system-ui, sans-serif",
        } as React.CSSProperties
      }
      className="w-full"
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@500;700&family=Inter:wght@400;500;600&family=JetBrains+Mono:wght@400;500;600&display=swap');
        .rm-display { font-family: 'Space Grotesk', sans-serif; letter-spacing: -0.01em; }
        .rm-mono { font-family: 'JetBrains Mono', monospace; }
        .rm-stamp {
          background: var(--accent);
          color: #ffffff;
          border: none;
          border-radius: 999px;
          padding: 6px 14px;
          font-family: 'JetBrains Mono', monospace;
          font-weight: 600;
          font-size: 11px;
          letter-spacing: 0.08em;
          white-space: nowrap;
        }
        .rm-card { background: var(--surface); border: 1px solid var(--line); border-radius: 12px; }
        .rm-row-btn { transition: background 120ms ease; }
        .rm-row-btn:hover { background: var(--surfaceAlt); }
        .rm-chip {
          border: 1px solid var(--line); border-radius: 999px; padding: 4px 10px;
          font-size: 12px; font-family: 'JetBrains Mono', monospace; cursor: pointer;
          display: inline-flex; align-items: center; gap: 6px; user-select: none;
        }
        .rm-chip[data-on="true"] { background: var(--accentSoft); border-color: var(--accent); color: var(--accent); }
        .rm-chip[data-on="false"] { color: var(--muted); }
        .rm-icon-btn { border: 1px solid var(--line); background: var(--surface); border-radius: 8px; cursor: pointer; }
        .rm-icon-btn:hover { background: var(--surfaceAlt); }
        .rm-spin { animation: rm-spin-kf 1s linear infinite; }
        @keyframes rm-spin-kf { to { transform: rotate(360deg); } }
        .rm-input {
          font-family: 'JetBrains Mono', monospace; font-size: 12px;
          background: var(--surfaceAlt); border: 1px solid var(--line); border-radius: 8px;
          color: var(--ink); padding: 8px 10px;
        }
        .rm-input:focus { outline: none; border-color: var(--accent); }
      `}</style>

      <div
        className="w-full"
        style={{ maxWidth: 980, margin: "0 auto", padding: "12px 20px 64px" }}
      >
        <HeaderBanner
          repo={repo}
          repoInput={repoInput}
          onRepoInputChange={setRepoInput}
          onSubmitRepo={submitRepo}
          mode={mode}
          onToggleMode={() => setMode(mode === "light" ? "dark" : "light")}
          loading={status === "loading"}
          t={t}
        />

        {status === "loading" && (
          <div
            className="rm-card"
            style={{
              padding: 40,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 10,
              color: "var(--muted)",
            }}
          >
            <Loader2 size={20} className="rm-spin" />
            <span className="rm-mono" style={{ fontSize: 12 }}>
              fetching releases for {repo}…
            </span>
          </div>
        )}

        {status === "error" && (
          <div
            className="rm-card"
            style={{
              padding: 24,
              display: "flex",
              alignItems: "center",
              gap: 12,
              color: "var(--accent)",
            }}
          >
            <AlertTriangle size={20} />
            <div>
              <div
                className="rm-mono"
                style={{ fontSize: 12, fontWeight: 600 }}
              >
                {errorMsg}
              </div>
              <button
                type="button"
                onClick={reload}
                className="rm-mono"
                style={{
                  marginTop: 8,
                  fontSize: 11,
                  color: "var(--accent)",
                  background: "none",
                  border: "none",
                  cursor: "pointer",
                  padding: 0,
                }}
              >
                retry →
              </button>
            </div>
          </div>
        )}

        {status === "ready" && (
          <>
            <StatStrip
              totalDownloads={totalDownloads}
              releaseCount={releases.length}
              latestTag={releases[0]?.version ?? "—"}
              avgPerRelease={avgPerRelease}
              t={t}
            />

            <DownloadsChart data={chartData} t={t} />

            <FilterPanel
              open={settingsOpen}
              onToggle={() => setSettingsOpen(!settingsOpen)}
              allCategories={allCategories}
              catState={catState}
              onToggleCat={(key) =>
                setCatState({ ...catState, [key]: !catState[key] })
              }
              onAddExt={addCustomExt}
              onRemoveExt={removeCustomExt}
              newExt={newExt}
              onNewExtChange={setNewExt}
              search={search}
              onSearchChange={setSearch}
            />

            <div
              className="rm-mono"
              style={{
                fontSize: 11,
                color: "var(--muted)",
                letterSpacing: "0.06em",
                marginBottom: 10,
              }}
            >
              MANIFEST LOG
            </div>

            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: 10,
              }}
            >
              {releases.map((r, i) => {
                // biome-ignore lint/style/noNonNullAssertion: index always valid — releaseStats derived from same releases array
                const stats = releaseStats[i]!;
                return (
                  <ReleaseRow
                    key={r.version}
                    version={r.version}
                    date={r.date}
                    prerelease={r.prerelease}
                    latest={r.latest}
                    visibleAssets={stats.visibleAssets}
                    hiddenCount={stats.hiddenCount}
                    totalDownloads={stats.downloads}
                    isOpen={expanded === r.version}
                    onToggle={() =>
                      setExpanded(expanded === r.version ? null : r.version)
                    }
                  />
                );
              })}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
