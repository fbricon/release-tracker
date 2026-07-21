import { Download, Package, Hash } from "lucide-react";
import { fmtNum, type ThemeColors } from "../theme";

interface Props {
  totalDownloads: number;
  releaseCount: number;
  latestTag: string;
  avgPerRelease: number;
  t: ThemeColors;
}

export function StatStrip({
  totalDownloads,
  releaseCount,
  latestTag,
  avgPerRelease,
  t,
}: Props) {
  const stats = [
    {
      label: "TOTAL DOWNLOADS",
      value: fmtNum(totalDownloads),
      icon: <Download size={13} />,
    },
    {
      label: "RELEASES TRACKED",
      value: String(releaseCount),
      icon: <Package size={13} />,
    },
    { label: "LATEST TAG", value: latestTag, icon: <Hash size={13} /> },
    {
      label: "AVG / RELEASE",
      value: fmtNum(avgPerRelease),
      icon: <Download size={13} />,
    },
  ];

  return (
    <div
      className="rm-card"
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(4, 1fr)",
        marginBottom: 24,
        background: t.gradientSubtle,
        overflow: "hidden",
      }}
    >
      {stats.map((s, i) => (
        <div
          key={s.label}
          style={{
            padding: "18px 20px",
            borderRight: i < 3 ? "1px solid var(--line)" : "none",
          }}
        >
          <div
            className="rm-mono"
            style={{
              fontSize: 10,
              color: "var(--muted)",
              display: "flex",
              alignItems: "center",
              gap: 5,
              marginBottom: 8,
            }}
          >
            {s.icon} {s.label}
          </div>
          <div className="rm-display" style={{ fontSize: 26, fontWeight: 700 }}>
            {s.value}
          </div>
        </div>
      ))}
    </div>
  );
}
