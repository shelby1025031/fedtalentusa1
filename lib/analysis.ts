// lib/analysis.ts — Data-derived editorial analysis for contractor profiles.
//
// Every sentence is generated from the contractor's own numbers (year totals,
// agency/state/NAICS/PSC splits, listed awards, rank, peer neighbours).
// Structure varies by data pattern — surge / growth / flat / decline /
// volatile trend crossed with single-agency / concentrated / diversified
// customer base — and sentence variants rotate deterministically by slug,
// so ~988 profiles do not read as one template with swapped figures.
// No fact is stated that is not in the data passed in.

import type { Contractor, IndexEntry, SplitEntry } from "./data";
import { displayCompanyName, formatUSD } from "./format";

export interface GuideLink {
  href: string;
  title: string;
  why: string;
}

export interface ContractorAnalysis {
  heading: string;
  paragraphs: string[];
  observations: string[];
  peers: IndexEntry[];
  guides: GuideLink[];
  trend: { year: string; value: number }[];
}

function hash(s: string): number {
  let h = 0;
  for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) >>> 0;
  return h;
}

function pick<T>(variants: T[], seed: number, salt: number): T {
  return variants[(seed + salt) % variants.length];
}

function pct(part: number, whole: number): number | null {
  if (!whole || whole <= 0) return null;
  return (part / whole) * 100;
}

function fmtPct(v: number, digits = 1): string {
  return `${v.toFixed(digits)}%`;
}

function compact(n: number): string {
  const sign = n < 0 ? "-" : "";
  const a = Math.abs(n);
  if (a >= 1e9) return `${sign}$${(a / 1e9).toFixed(2)} billion`;
  if (a >= 1e6) return `${sign}$${(a / 1e6).toFixed(1)} million`;
  if (a >= 1e3) return `${sign}$${(a / 1e3).toFixed(0)} thousand`;
  return formatUSD(n);
}

function shortAgency(name: string): string {
  return name
    .replace(/^Department of /, "the Department of ")
    .replace(/^National Aeronautics and Space Administration$/, "NASA")
    .replace(/^General Services Administration$/, "the GSA")
    .replace(/^Small Business Administration$/, "the SBA");
}

type TrendKind =
  | "surge" | "growth" | "flat" | "decline" | "steep-decline"
  | "volatile" | "new" | "negative";

function trendKind(y23: number | undefined, y24: number | undefined, y25: number): TrendKind {
  if (y25 < 0) return "negative";
  if (y24 == null || y24 === 0) return "new";
  const chg = ((y25 - y24) / Math.abs(y24)) * 100;
  const priorChg =
    y23 != null && y23 !== 0 ? ((y24 - y23) / Math.abs(y23)) * 100 : null;
  if (priorChg != null && Math.sign(priorChg) !== Math.sign(chg) &&
      Math.abs(priorChg) > 25 && Math.abs(chg) > 25) return "volatile";
  if (chg >= 75) return "surge";
  if (chg >= 12) return "growth";
  if (chg <= -40) return "steep-decline";
  if (chg <= -12) return "decline";
  return "flat";
}

const GUIDES: Record<string, GuideLink> = {
  top: {
    href: "/blog/top-federal-contractors",
    title: "Top Federal Contractors: The FY2025 Ranking by Real Contract Data",
    why: "how this ranking is built and where the money concentrates",
  },
  howto: {
    href: "/blog/how-to-get-government-contracts",
    title: "How to Get Government Contracts: A Step-by-Step Guide",
    why: "the registration and bidding path behind profiles like this one",
  },
  hubzone: {
    href: "/blog/hubzone",
    title: "HUBZone Certification: What It Is, Who Qualifies, and How to Apply",
    why: "the set-aside program for firms in underutilized areas",
  },
  eighta: {
    href: "/blog/8a-certification",
    title: "SBA 8(a) Certification in 2026: Eligibility and How to Apply",
    why: "the SBA program for socially and economically disadvantaged firms",
  },
  veteran: {
    href: "/blog/sba-veteran-contracting-goal-10-percent",
    title: "SBA Doubles the Veteran Contracting Goal to 10%",
    why: "what the higher VOSB/SDVOSB goal means in practice",
  },
  gsa: {
    href: "/blog/gsa-mas-refresh-34",
    title: "GSA MAS Refresh 34: Evergreen Contracts, AI Rules & Next Steps",
    why: "how GSA schedule selling works for firms on this channel",
  },
  oasis: {
    href: "/blog/how-to-get-on-oasis-plus",
    title: "How to Get on OASIS+ (2026): A Small Business Guide",
    why: "the GSA professional-services vehicle many mid-size firms use",
  },
};

function chooseGuides(c: Contractor, rank: number | null): GuideLink[] {
  const types = c.business_types.join(" ").toLowerCase();
  const topAgency = c.splits.agencies[0]?.name ?? "";
  const chosen: GuideLink[] = [];
  const add = (g: GuideLink) => {
    if (!chosen.some((x) => x.href === g.href)) chosen.push(g);
  };
  if (/hubzone/.test(types)) add(GUIDES.hubzone);
  if (/8\(a\)|8a/.test(types)) add(GUIDES.eighta);
  if (/veteran|sdvosb|vosb/.test(types)) add(GUIDES.veteran);
  if (/General Services Administration/.test(topAgency)) add(GUIDES.gsa);
  if (rank != null && rank <= 50) add(GUIDES.top);
  if (rank != null && rank > 250) add(GUIDES.oasis);
  add(GUIDES.howto);
  add(GUIDES.top);
  return chosen.slice(0, 3);
}

export function buildAnalysis(
  c: Contractor,
  rank: number | null,
  index: IndexEntry[],
  fy2025MarketTotal: number,
): ContractorAnalysis {
  const seed = hash(c.slug);
  const name = displayCompanyName(c.name);
  const y23 = c.years["2023"];
  const y24 = c.years["2024"];
  const y25 = c.years["2025"] ?? 0;
  const kind = trendKind(y23, y24, y25);
  const chg24 =
    y24 != null && y24 !== 0 ? ((y25 - y24) / Math.abs(y24)) * 100 : null;
  const marketShare = pct(y25, fy2025MarketTotal);

  const agencies = c.splits.agencies.filter((a) => a.amount > 0);
  const topAgency: SplitEntry | undefined = agencies[0];
  const topAgencyShare = topAgency ? pct(topAgency.amount, y25) : null;
  const top3Share =
    agencies.length > 1
      ? pct(agencies.slice(0, 3).reduce((s, a) => s + a.amount, 0), y25)
      : null;

  const states = c.splits.states.filter((s) => s.amount > 0);
  const topState = states[0];
  const topStateShare = topState ? pct(topState.amount, y25) : null;

  const naics = c.splits.naics.filter((n) => n.amount > 0);
  const topNaics = naics[0];
  const topNaicsShare = topNaics ? pct(topNaics.amount, y25) : null;

  const listedAwards = c.awards.filter((a) => a.amount != null && a.amount > 0);
  const largestListed = listedAwards.length
    ? listedAwards.reduce((m, a) => ((a.amount ?? 0) > (m.amount ?? 0) ? a : m))
    : null;

  const peers =
    rank != null
      ? index.filter((e) => Math.abs(e.rank - rank) <= 2 && e.slug !== c.slug)
      : [];

  // ---- Paragraph 1: position + trend, wording by pattern ----
  const rankBit =
    rank != null
      ? pick(
          [
            `sits at #${rank} of the ${index.length.toLocaleString("en-US")} largest federal contractors ranked here`,
            `ranks #${rank} among the ${index.length.toLocaleString("en-US")} federal contractors ranked here`,
            `holds the #${rank} position in our FY2025 ranking`,
          ],
          seed, 1,
        )
      : "appears in our federal contractor ranking";
  const shareBit =
    marketShare != null && marketShare >= 0.05
      ? ` That is ${fmtPct(marketShare, marketShare >= 1 ? 1 : 2)} of the ${compact(fy2025MarketTotal)} obligated to the contractors ranked here in FY2025.`
      : "";

  let trendSentence = "";
  const chgAbs = chg24 != null ? fmtPct(Math.abs(chg24)) : "";
  switch (kind) {
    case "surge":
      trendSentence = pick(
        [
          `FY2025 was a breakout year: obligations jumped ${chgAbs} from ${compact(y24 ?? 0)} in FY2024 to ${compact(y25)}, a step-change rather than steady growth, and the kind of move that usually reflects one or a few very large awards landing in a single year.`,
          `The trajectory is sharply upward — ${compact(y25)} in FY2025 against ${compact(y24 ?? 0)} the year before, up ${chgAbs}. Increases of this size rarely come from incremental task orders; they point to major new contract value being obligated at once.`,
        ],
        seed, 2,
      );
      break;
    case "growth":
      trendSentence = pick(
        [
          `The business is expanding: FY2025 obligations of ${compact(y25)} were ${chgAbs} ahead of FY2024 (${compact(y24 ?? 0)})${y23 != null && y23 > 0 ? `, continuing a run from ${compact(y23)} in FY2023` : ""}.`,
          `Growth is the story here — up ${chgAbs} year on year to ${compact(y25)} in FY2025, from ${compact(y24 ?? 0)} in FY2024.`,
        ],
        seed, 2,
      );
      break;
    case "flat":
      trendSentence = pick(
        [
          `Scale has been broadly stable: ${compact(y25)} in FY2025 versus ${compact(y24 ?? 0)} in FY2024 (${chg24 != null && chg24 >= 0 ? "+" : ""}${chg24?.toFixed(1)}%), suggesting a mature book of recurring work rather than a single award driving the total.`,
          `FY2025 (${compact(y25)}) landed close to FY2024 (${compact(y24 ?? 0)}), a ${chgAbs} move that reads as continuity — the profile of an incumbent holding its position.`,
        ],
        seed, 2,
      );
      break;
    case "decline":
    case "steep-decline":
      trendSentence = pick(
        [
          `FY2025 obligations fell ${chgAbs} to ${compact(y25)}, down from ${compact(y24 ?? 0)} in FY2024${kind === "steep-decline" ? " — a steep contraction that typically follows a large contract ending, being recompete-lost, or winding down" : ""}.`,
          `The direction is down: ${compact(y25)} in FY2025 against ${compact(y24 ?? 0)} a year earlier, a ${chgAbs} drop. Whether that is a lost recompete or a programme completing, the FY2026 figures will show if the firm backfills the work.`,
        ],
        seed, 2,
      );
      break;
    case "volatile":
      trendSentence = `The three-year pattern is volatile rather than directional: ${y23 != null ? compact(y23) : "—"} in FY2023, ${compact(y24 ?? 0)} in FY2024 and ${compact(y25)} in FY2025. Swings like this usually mean revenue depends on the timing of a small number of large obligations, so any single year overstates or understates the underlying run-rate.`;
      break;
    case "new":
      trendSentence = `FY2025 is the first substantial year in this dataset — ${compact(y25)} obligated, with ${y24 == null || y24 === 0 ? "no comparable FY2024 total" : `only ${compact(y24)} in FY2024`}. New entrants at this level typically arrive via a first major award, a newly formed entity, or a recipient-record change, so the next fiscal year matters more than usual for judging durability.`;
      break;
    case "negative":
      trendSentence = `FY2025 shows a negative net total (${formatUSD(y25)}): deobligations — contract reductions and close-outs — exceeded new obligations. That does not mean the firm won no work; it means the year's adjustments outweighed it, which is why the award list below is the better guide to current activity.`;
      break;
  }

  const p1 = `${name} ${rankBit}, with ${compact(y25)} in federal contract obligations in FY2025.${shareBit} ${trendSentence}`;

  // ---- Paragraph 2: concentration / mix / geography ----
  const parts: string[] = [];
  if (topAgency && topAgencyShare != null) {
    if (topAgencyShare >= 90) {
      parts.push(
        pick(
          [
            `This is effectively a single-customer business in federal terms: ${shortAgency(topAgency.name)} accounts for ${fmtPct(topAgencyShare)} of FY2025 value (${compact(topAgency.amount)}). That focus can mean deep incumbency, but it also means one agency's budget or recompete decision moves the whole company.`,
            `Customer concentration is extreme — ${fmtPct(topAgencyShare)} of FY2025 obligations came from ${shortAgency(topAgency.name)} alone. Readers should treat this profile as a bet on that agency's programmes rather than on federal demand generally.`,
          ],
          seed, 3,
        ),
      );
    } else if (topAgencyShare >= 55) {
      parts.push(
        `${shortAgency(topAgency.name)} is the anchor customer at ${fmtPct(topAgencyShare)} of FY2025 value (${compact(topAgency.amount)})${top3Share != null ? `, and the top three agencies together make up ${fmtPct(top3Share)}` : ""}. There is a real second leg to the business, but the anchor agency still sets the firm's fortunes.`,
      );
    } else if (agencies.length >= 4) {
      parts.push(
        `The customer base is comparatively diversified: the largest agency, ${shortAgency(topAgency.name)}, is ${fmtPct(topAgencyShare)} of FY2025 value, spread across ${agencies.length} agencies in the top-10 breakdown. Diversification at this level cushions the loss of any single contract.`,
      );
    } else {
      parts.push(
        `${shortAgency(topAgency.name)} leads the agency mix at ${fmtPct(topAgencyShare)} of FY2025 obligations (${compact(topAgency.amount)}).`,
      );
    }
  }

  if (topNaics && topNaicsShare != null && topNaicsShare >= 35) {
    parts.push(
      `By industry, the work is centred on ${topNaics.name.toLowerCase()} (NAICS ${topNaics.code ?? "—"}), ${fmtPct(topNaicsShare)} of the FY2025 total${naics.length > 1 ? `, ahead of ${naics[1].name.toLowerCase()}` : ""} — so this is a specialist profile, not a generalist one.`,
    );
  } else if (naics.length >= 4) {
    parts.push(
      `Industry exposure is spread across ${naics.length} NAICS categories in the top-10 list, led by ${topNaics ? topNaics.name.toLowerCase() : "mixed work"}, which points to a broader services or supply footprint.`,
    );
  }

  if (topState && topStateShare != null) {
    if (topStateShare >= 55) {
      parts.push(
        `Geographically the work is anchored in ${topState.name} (${fmtPct(topStateShare)} of FY2025 value by place of performance)${states.length > 1 ? `, with ${states[1].name} next` : ""}.`,
      );
    } else if (states.length >= 5) {
      parts.push(
        `Performance is spread nationally — ${topState.name} leads at ${fmtPct(topStateShare)}, followed by ${states.slice(1, 3).map((s) => s.name).join(" and ")} — rather than tied to one installation or region.`,
      );
    }
  }

  if (largestListed && y25 > 0) {
    const laShare = pct(largestListed.amount ?? 0, y25);
    if (laShare != null && laShare >= 25) {
      parts.push(
        `Among the awards listed below, the largest single obligation is ${compact(largestListed.amount ?? 0)}${largestListed.agency ? ` from ${shortAgency(largestListed.agency)}` : ""} — ${fmtPct(laShare)} of the FY2025 total — underlining how much of the year rests on individual large actions.`,
      );
    }
  }

  const p2 = parts.join(" ");


  // ---- Paragraph 3: peer context + what to watch ----
  const p3parts: string[] = [];
  if (peers.length > 0) {
    const above = peers.filter((x) => x.rank < (rank ?? 0)).pop();
    const below = peers.find((x) => x.rank > (rank ?? 0));
    if (above && below) {
      p3parts.push(
        `For scale, ${name} sits between ${displayCompanyName(above.name)} (#${above.rank}, ${compact(above.fy2025)}) and ${displayCompanyName(below.name)} (#${below.rank}, ${compact(below.fy2025)}) — firms close enough in size that a single large award can reorder them next year.`,
      );
    } else if (below) {
      p3parts.push(
        `The nearest firm below is ${displayCompanyName(below.name)} at #${below.rank} (${compact(below.fy2025)}), a gap of ${compact(Math.abs(y25 - below.fy2025))}.`,
      );
    } else if (above) {
      p3parts.push(
        `The nearest firm above is ${displayCompanyName(above.name)} at #${above.rank} (${compact(above.fy2025)}), ${compact(Math.abs(above.fy2025 - y25))} ahead.`,
      );
    }
  }
  const watch =
    kind === "surge" || kind === "new"
      ? `The open question for FY2026 is durability: whether this level repeats once the awards behind the FY2025 jump are fully obligated, or whether the total settles back toward the FY2024 base.`
      : kind === "decline" || kind === "steep-decline" || kind === "negative"
        ? `The open question for FY2026 is backfill: new wins would need to replace the value that rolled off in FY2025 before the trend can be called a floor rather than a slide.`
        : kind === "volatile"
          ? `Given the swing pattern, FY2026 should be read against the three-year range rather than against FY2025 alone.`
          : `For FY2026, the figure to watch is whether the agency mix broadens or narrows further; that, more than the headline total, signals how defensible the position is.`;
  p3parts.push(watch);
  if (c.hq_city || c.hq_state) {
    p3parts.push(
      `Headquarters are listed in ${[c.hq_city, c.hq_state].filter(Boolean).join(", ")}${topState && c.hq_state && topState.code !== c.hq_state ? `, while the largest place of performance is ${topState.name} — a reminder that where a contractor is based and where the federal work happens are often different maps` : ""}.`,
    );
  }
  const p3 = p3parts.join(" ");

  // ---- Observations (short, scannable, all data-derived) ----
  const observations: string[] = [];
  if (rank != null) {
    const tier =
      rank <= 10 ? "top-10" : rank <= 50 ? "top-50" : rank <= 100 ? "top-100"
      : rank <= 250 ? "top-quartile" : rank <= 500 ? "upper-half" : "lower-half";
    observations.push(
      `Rank #${rank} places ${name} in the ${tier} of the ${index.length.toLocaleString("en-US")} FY2025 contractors ranked here.`,
    );
  }
  if (chg24 != null && kind !== "negative") {
    observations.push(
      `FY2024 → FY2025 change: ${chg24 >= 0 ? "+" : ""}${chg24.toFixed(1)}% (${compact(y24 ?? 0)} → ${compact(y25)}).`,
    );
  }
  if (topAgency && topAgencyShare != null) {
    observations.push(
      `Largest customer: ${topAgency.name} — ${fmtPct(topAgencyShare)} of FY2025 value.`,
    );
  }
  if (topState && topStateShare != null) {
    observations.push(
      `Largest place of performance: ${topState.name} (${fmtPct(topStateShare)}).`,
    );
  }
  if (peers.length > 0) {
    observations.push(
      `Nearest peers by FY2025 value: ${peers
        .map((p) => `${displayCompanyName(p.name)} (#${p.rank}, ${compact(p.fy2025)})`)
        .join("; ")}.`,
    );
  }

  const heading = pick(
    [
      `What the data says about ${name}`,
      `${name}: reading the FY2025 numbers`,
      `Analysis: ${name}'s federal footprint`,
    ],
    seed, 4,
  );

  return {
    heading,
    paragraphs: [p1, p2, p3].filter((p) => p.trim().length > 0),
    observations: observations.slice(0, 5),
    peers,
    guides: chooseGuides(c, rank),
    trend: [
      ...(y23 != null ? [{ year: "FY2023", value: y23 }] : []),
      ...(y24 != null ? [{ year: "FY2024", value: y24 }] : []),
      { year: "FY2025", value: y25 },
    ],
  };
}
