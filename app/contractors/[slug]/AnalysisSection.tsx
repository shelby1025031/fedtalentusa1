// AnalysisSection.tsx — Renders the data-derived analysis (lib/analysis.ts)
// with an inline SVG trend chart, peer links and guide links.
import Link from "next/link";
import type { ContractorAnalysis } from "@/lib/analysis";
import { displayCompanyName, formatUSD } from "@/lib/data";

function TrendChart({ trend }: { trend: { year: string; value: number }[] }) {
  const W = 520;
  const H = 190;
  const PAD = 34;
  const values = trend.map((t) => t.value);
  const max = Math.max(...values, 0);
  const min = Math.min(...values, 0);
  const span = max - min || 1;
  const barW = Math.min(90, (W - PAD * 2) / Math.max(trend.length, 1) - 28);
  const y = (v: number) => PAD + ((max - v) / span) * (H - PAD * 2);
  const zeroY = y(0);
  const step = (W - PAD * 2) / Math.max(trend.length, 1);

  return (
    <figure className="rounded-lg border border-slate-200 bg-white p-4">
      <svg
        viewBox={`0 0 ${W} ${H}`}
        role="img"
        aria-label={`Contract value trend: ${trend
          .map((t) => `${t.year} ${formatUSD(t.value)}`)
          .join(", ")}`}
        className="h-auto w-full"
      >
        <line x1={PAD} x2={W - PAD} y1={zeroY} y2={zeroY} stroke="#cbd5e1" strokeWidth="1" />
        {trend.map((t, i) => {
          const cx = PAD + step * i + step / 2;
          const top = Math.min(y(t.value), zeroY);
          const height = Math.max(Math.abs(y(t.value) - zeroY), 2);
          return (
            <g key={t.year}>
              <rect
                x={cx - barW / 2}
                y={top}
                width={barW}
                height={height}
                rx="4"
                fill={t.value < 0 ? "#dc2626" : i === trend.length - 1 ? "#2f6df6" : "#94a3b8"}
              />
              <text x={cx} y={H - 10} textAnchor="middle" fontSize="12" fill="#475569">
                {t.year}
              </text>
              <text
                x={cx}
                y={t.value < 0 ? top + height + 14 : top - 6}
                textAnchor="middle"
                fontSize="11"
                fontWeight="600"
                fill="#0f172a"
              >
                {formatUSD(t.value)}
              </text>
            </g>
          );
        })}
      </svg>
      <figcaption className="mt-2 text-xs text-slate-500">
        Federal contract obligations by fiscal year (USAspending.gov). FY2025
        highlighted; negative bars are net deobligations.
      </figcaption>
    </figure>
  );
}

export default function AnalysisSection({ analysis }: { analysis: ContractorAnalysis }) {
  return (
    <section aria-label="Analysis">
      <h2 className="mt-10 text-2xl font-bold text-slate-900">{analysis.heading}</h2>
      <div className="mt-4 grid gap-6 lg:grid-cols-[1fr_520px]">
        <div className="min-w-0 space-y-4 text-[15px] leading-relaxed text-slate-700">
          {analysis.paragraphs.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
          {analysis.observations.length > 0 && (
            <div className="rounded-lg border border-blue-200 bg-blue-50 p-4">
              <p className="text-sm font-semibold text-slate-900">Key observations</p>
              <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-slate-700">
                {analysis.observations.map((o, i) => (
                  <li key={i}>{o}</li>
                ))}
              </ul>
            </div>
          )}
        </div>
        <div className="min-w-0">
          <TrendChart trend={analysis.trend} />
        </div>
      </div>

      {analysis.peers.length > 0 && (
        <div className="mt-6">
          <h3 className="text-lg font-semibold text-slate-900">
            Contractors of similar size
          </h3>
          <ul className="mt-2 flex flex-wrap gap-2">
            {analysis.peers.map((p) => (
              <li key={p.slug}>
                <Link
                  href={`/contractors/${p.slug}`}
                  className="inline-block rounded-full border border-slate-200 bg-white px-3 py-1.5 text-sm text-blue-700 hover:border-blue-300 hover:underline"
                >
                  #{p.rank} {displayCompanyName(p.name)} · {formatUSD(p.fy2025)}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}

      {analysis.guides.length > 0 && (
        <div className="mt-6">
          <h3 className="text-lg font-semibold text-slate-900">Related guides</h3>
          <ul className="mt-2 space-y-2">
            {analysis.guides.map((g) => (
              <li key={g.href} className="text-sm text-slate-600">
                <Link href={g.href} className="font-medium text-blue-700 hover:underline">
                  {g.title}
                </Link>{" "}
                — {g.why}.
              </li>
            ))}
          </ul>
        </div>
      )}
    </section>
  );
}
