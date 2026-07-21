import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { fmtNum, type ThemeColors } from "../theme";

interface ChartDatum {
  version: string;
  downloads: number;
}

interface Props {
  data: ChartDatum[];
  t: ThemeColors;
}

export function DownloadsChart({ data, t }: Props) {
  return (
    <div
      className="rm-card"
      style={{ padding: "18px 20px 8px", marginBottom: 24 }}
    >
      <div
        className="rm-mono"
        style={{
          fontSize: 11,
          color: "var(--muted)",
          marginBottom: 10,
          letterSpacing: "0.06em",
        }}
      >
        DOWNLOADS BY RELEASE
      </div>
      <ResponsiveContainer width="100%" height={200}>
        <BarChart
          data={data}
          margin={{ top: 4, right: 8, left: -18, bottom: 0 }}
        >
          <defs>
            <linearGradient id="barGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={t.barFrom} />
              <stop offset="100%" stopColor={t.barTo} />
            </linearGradient>
          </defs>
          <CartesianGrid vertical={false} stroke={t.line} />
          <XAxis
            dataKey="version"
            tick={{
              fontSize: 11,
              fill: t.muted,
              fontFamily: "JetBrains Mono",
            }}
            axisLine={{ stroke: t.line }}
            tickLine={false}
          />
          <YAxis
            tick={{
              fontSize: 11,
              fill: t.muted,
              fontFamily: "JetBrains Mono",
            }}
            axisLine={false}
            tickLine={false}
            width={54}
          />
          <Tooltip
            contentStyle={{
              background: t.surface,
              border: `1px solid ${t.line}`,
              borderRadius: 8,
              fontSize: 12,
              fontFamily: "JetBrains Mono",
            }}
            labelStyle={{ color: t.ink }}
            formatter={(v: number) => [fmtNum(v), "downloads"]}
          />
          <Bar dataKey="downloads" fill="url(#barGrad)" radius={[4, 4, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
