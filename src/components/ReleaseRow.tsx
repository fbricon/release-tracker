import { ChevronDown } from "lucide-react";
import type { ReleaseAsset } from "../hooks/useReleases";
import { fmtBytes, fmtNum } from "../theme";

interface Props {
  version: string;
  date: string;
  prerelease: boolean;
  latest: boolean;
  visibleAssets: ReleaseAsset[];
  hiddenCount: number;
  totalDownloads: number;
  isOpen: boolean;
  onToggle: () => void;
}

export function ReleaseRow({
  version,
  date,
  prerelease,
  latest,
  visibleAssets,
  hiddenCount,
  totalDownloads,
  isOpen,
  onToggle,
}: Props) {
  return (
    <div className="rm-card">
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
        <div className="flex items-center" style={{ gap: 14 }}>
          <span
            className="rm-display"
            style={{
              fontSize: 15,
              fontWeight: 700,
              minWidth: 66,
              textAlign: "left",
            }}
          >
            {version}
          </span>
          <span
            className="rm-mono"
            style={{ fontSize: 11, color: "var(--muted)" }}
          >
            {date}
          </span>
          {latest && (
            <span
              className="rm-stamp"
              style={{ fontSize: 9, padding: "3px 8px" }}
            >
              LATEST
            </span>
          )}
          {prerelease && (
            <span
              className="rm-mono"
              style={{
                fontSize: 9,
                color: "var(--muted)",
                border: "1px solid var(--line)",
                borderRadius: 999,
                padding: "3px 8px",
              }}
            >
              PRE-RELEASE
            </span>
          )}
        </div>
        <div className="flex items-center" style={{ gap: 16 }}>
          <span className="rm-mono" style={{ fontSize: 13, fontWeight: 600 }}>
            {fmtNum(totalDownloads)} dl
          </span>
          <ChevronDown
            size={14}
            style={{
              transform: isOpen ? "rotate(180deg)" : "none",
              transition: "transform 150ms",
            }}
          />
        </div>
      </button>

      {isOpen && (
        <div
          style={{
            borderTop: "1px solid var(--line)",
            padding: "8px 18px 16px",
          }}
        >
          {visibleAssets.length === 0 ? (
            <div
              className="rm-mono"
              style={{
                fontSize: 11,
                color: "var(--muted)",
                padding: "12px 4px",
              }}
            >
              No assets match the current filter.
            </div>
          ) : (
            <table
              className="rm-mono"
              style={{
                width: "100%",
                borderCollapse: "collapse",
                fontSize: 12,
              }}
            >
              <thead>
                <tr style={{ color: "var(--muted)" }}>
                  <th
                    style={{
                      textAlign: "left",
                      fontWeight: 500,
                      padding: "8px 4px",
                    }}
                  >
                    FILE
                  </th>
                  <th
                    style={{
                      textAlign: "right",
                      fontWeight: 500,
                      padding: "8px 4px",
                    }}
                  >
                    SIZE
                  </th>
                  <th
                    style={{
                      textAlign: "right",
                      fontWeight: 500,
                      padding: "8px 4px",
                    }}
                  >
                    DOWNLOADS
                  </th>
                </tr>
              </thead>
              <tbody>
                {visibleAssets
                  .slice()
                  .sort((a, b) => (b.downloads || 0) - (a.downloads || 0))
                  .map((a) => (
                    <tr
                      key={a.name}
                      style={{
                        borderTop: "1px solid var(--line)",
                      }}
                    >
                      <td style={{ padding: "8px 4px" }}>{a.name}</td>
                      <td
                        style={{
                          padding: "8px 4px",
                          textAlign: "right",
                          color: "var(--muted)",
                        }}
                      >
                        {fmtBytes(a.size)}
                      </td>
                      <td
                        style={{
                          padding: "8px 4px",
                          textAlign: "right",
                          fontWeight: 600,
                        }}
                      >
                        {fmtNum(a.downloads)}
                      </td>
                    </tr>
                  ))}
              </tbody>
            </table>
          )}
          {hiddenCount > 0 && (
            <div style={{ fontSize: 11, color: "var(--muted)", marginTop: 8 }}>
              {hiddenCount} file{hiddenCount > 1 ? "s" : ""} hidden by current
              filter
            </div>
          )}
        </div>
      )}
    </div>
  );
}
