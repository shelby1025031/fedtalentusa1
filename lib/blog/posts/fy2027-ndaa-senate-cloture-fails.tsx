// lib/blog/posts/fy2027-ndaa-senate-cloture-fails.tsx
// DRAFT 21 Dec 2026 — not pushed. Gemini review + user approval pending.
// Slug: fy2027-ndaa-senate-cloture-fails
// Title: FY2027 NDAA Fails Senate Cloture 56–42: What Federal Contractors
//        Should Watch Before December 31
// Accuracy notes (verified 21 Dec 2026):
// - Senate Roll Call Vote 340, 20 Dec 2026 03:17, cloture on motion to
//   proceed to S.4784 rejected 56-42 (3/5 required), 2 not voting
//   (senate.gov official record).
// - House H.R.11244 failed 205-216 on 16 Dec under suspension (2/3 req),
//   roll call 366; earlier rule votes failed 10 Dec (197-224) and
//   15 Dec (212-216).
// - Senate adjourned for the year after the vote (AP/USA Today); 119th
//   Congress ends 3 Jan 2027, 120th convenes same day. Bill NOT called
//   definitively dead: a last-minute revival before 3 Jan is not ruled
//   out by evidence, only reported unlikely/no votes scheduled.
// - 65-year streak: NDAA enacted every year since 1961; streak is "on
//   the verge of breaking" (USA Today/AP), not yet broken until the
//   Congress ends without enactment.
// - Specific authorities expire 31 Dec 2026 (bonus/special-pay Title 37
//   authorities; Wicker floor remarks 18 Dec) — NOT "all authorization".
// - CR: H.R.1520 signed 12 Dec 2026 (White House), continuing
//   appropriations through 19 Mar 2027 + full-year MilCon-VA and
//   Legislative Branch. Authorization != appropriation (CRS).
// - Skinny NDAA: Adam Smith endorsed narrower bill; Wicker/Rogers
//   resisted (reported in trade press 20 Dec; paywalled link omitted). Possibility, not a plan.
// - Topline: text authorizes ~$1.141T (DoD $1,099.7B + DOE $41.4B);
//   $1.15T = overall national-security discretionary level (HASC Dems summary).
// - Pay: bill 6% enlisted/junior, 5% senior; automatic 3.6% otherwise
//   (USA Today, Wicker remarks).
// Related (tag-scored): continuing-resolution-2026, gsa-mas-refresh-34,
// sewip-contract. Tags: NDAA, Federal Contracts, Policy News,
// Continuing Resolution.
import Link from "next/link";

function Table({ head, rows }: { head: string[]; rows: React.ReactNode[][] }) {
  return (
    <div className="mt-6 overflow-x-auto rounded-lg border border-slate-200">
      <table className="w-full text-left text-sm">
        <thead>
          <tr className="bg-slate-50">
            {head.map((h) => (
              <th key={h} className="px-4 py-3 font-semibold text-slate-900">{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, i) => (
            <tr key={i} className="border-t border-slate-200">
              {row.map((cell, j) => (
                <td key={j} className="px-4 py-3 text-slate-700">{cell}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

const FAQS: { q: string; a: string }[] = [
  {
    q: "Did the FY2027 NDAA pass?",
    a: "No. The House rejected its version, H.R. 11244, by 205–216 on December 16, 2026, and the Senate rejected cloture on its version, S. 4784, by 56–42 early on December 20, four votes short of the 60 needed. Neither chamber has passed a final FY2027 National Defense Authorization Act, and the Senate then adjourned for the year. The 119th Congress ends on January 3, 2027; a bill not enacted by then dies and must start over in the new Congress.",
  },
  {
    q: "Does the failed NDAA shut down the Pentagon or stop contractor payments?",
    a: "No. The NDAA authorizes programs and sets policy; it does not provide the money. Funding comes from appropriations, and the continuing resolution signed December 12, 2026 (H.R. 1520) keeps most agencies funded through March 19, 2027, with Military Construction–Veterans Affairs and the Legislative Branch funded for the full year. Existing funded contracts keep being paid. What the failed NDAA puts at risk is new authority — expiring bonus and special-pay authorities, new program starts, and multiyear purchase authorities — not current paychecks.",
  },
  {
    q: "What expires on December 31, 2026 if no NDAA is enacted?",
    a: "Specific annually renewed authorities, not defense authorization as a whole. The sharpest cliff is military compensation: authority to offer enlistment and retention bonuses expires, and special pays including hostile fire and imminent danger pay lose their extension. The bill's larger pay raise — 6 percent for enlisted troops and junior officers, 5 percent for senior officers — also falls away, leaving the automatic 3.6 percent raise. Senate Armed Services Chairman Roger Wicker listed these consequences on the floor on December 18.",
  },
  {
    q: "What is a skinny NDAA?",
    a: "A stripped-down defense authorization bill covering only essential items — troop pay, expiring bonus authorities, and military construction — instead of the full package. As of December 21 it is a possibility being discussed for the next Congress, not an agreed plan; see the section above for who supports and who resists it.",
  },
  {
    q: "Why did the bill fail?",
    a: "Reporting ties the deadlock mainly to language restricting U.S. offensive military operations against Iran: Democrats largely opposed advancing a bill without those restrictions, and no deal was reached with the White House. The Senate vote was 56–42, with 51 Republicans, four Democrats and one independent voting to advance, and 41 Democrats and one independent voting no. In the House, 15 Republicans joined 201 Democrats to reject the bill 205–216, where two-thirds was required under suspension of the rules.",
  },
  {
    q: "What should defense contractors do this week?",
    a: "Separate your pipeline into three buckets: work already funded under the continuing resolution (keeps moving), work that needs new FY2027 authorization such as new starts or multiyear buys (now uncertain), and anything tied to authorities expiring December 31. Ask your contracting officer in writing whether planned awards, options, or task orders depend on the NDAA or only on appropriations. Do not assume a January revival on the old text — if the bill is not enacted by January 3, it starts over in a new Congress.",
  },
  {
    q: "Is the 65-year NDAA streak broken?",
    a: "Not yet, strictly. Congress has enacted an NDAA every year since 1961 — 65 straight years. The streak breaks only if the 119th Congress ends on January 3, 2027 without enacting one, which is now the likely outcome after the Senate adjourned for the year, but a last-minute revival before then has not been ruled out by any official action. That is why careful reporting says the streak is on the verge of breaking.",
  },
  {
    q: "When could a new NDAA move?",
    a: "The 120th Congress convenes January 3, 2027, with Democrats taking control of both chambers. A defense authorization would need to be introduced, marked up, and passed in that Congress, whether as a full bill or a narrower skinny version. Sen. Jack Reed, the Armed Services ranking member, was reported the week before the Senate vote as planning to reintroduce the measure in January if it failed this year. No schedule has been announced.",
  },
];

export default function Fy2027NdaaSenateClotureFailsContent() {
  return (
    <div>
      <p className="mt-6 text-lg leading-relaxed text-slate-700">
        The FY2027 National Defense Authorization Act failed again early on
        Sunday, December 20, 2026 — this time in the Senate, where a
        cloture vote to advance the bill fell short 56–42, four votes shy
        of the 60 needed. The Senate then adjourned for the year. Four
        days earlier the House had rejected its own version 205–216.
        Neither chamber has passed a final defense authorization bill,
        and the Congress that wrote it ends on January 3, 2027.
      </p>
      <p className="mt-4 leading-relaxed text-slate-700">
        For federal contractors, the headline needs translating. This is
        not a shutdown, and it does not stop payment on funded work:
        the continuing resolution signed December 12 keeps the
        government funded through March 19, 2027. What failed is the
        authorization side — the annual law that sets Pentagon policy,
        authorizes programs, and renews a set of authorities that expire
        on December 31. Knowing which side of that line your work sits
        on is the whole game this week.
      </p>

      <div className="mt-8 rounded-lg border border-amber-200 bg-amber-50 px-5 py-4">
        <p className="font-semibold text-amber-900">
          Status as of December 21, 2026 — read this first
        </p>
        <p className="mt-2 text-sm leading-relaxed text-amber-900">
          The FY2027 NDAA has not passed either chamber. The House
          rejected H.R. 11244 on December 16, and the Senate rejected
          cloture on S. 4784 on December 20, then adjourned for the
          year. No further votes are scheduled in the 119th Congress,
          which ends January 3, 2027. The bill is not formally dead
          until that Congress ends without enacting it — but every
          report from Washington describes revival this year as
          unlikely, and the 65-year streak of annual NDAAs is on the
          verge of breaking.
        </p>
      </div>

      <h2 className="mt-10 text-2xl font-bold text-slate-900">
        What actually happened
      </h2>
      <p className="mt-4 leading-relaxed text-slate-700">
        The Senate vote, Roll Call Vote 340, was taken at 3:17 a.m. on
        December 20 on cloture for the motion to proceed to S. 4784 —
        the procedural step that ends debate so the chamber can take up
        the bill at all. It needed three-fifths of the Senate, 60
        votes. It got 56: 51 Republicans, four Democrats, and one
        independent. Forty-one Democrats and one independent voted no,
        and two senators did not vote. Reporting by the Associated
        Press and USA Today ties the opposition mainly to the absence
        of language restricting U.S. offensive military operations
        against Iran, after talks with the White House failed to
        produce a deal.
      </p>
      <p className="mt-4 leading-relaxed text-slate-700">
        The House had already failed three times in December. Rule
        votes to open debate collapsed on December 10 (197–224) and
        December 15 (212–216). On December 16, leadership brought the
        bill itself, H.R. 11244, up under suspension of the rules —
        a fast track that bars amendments but requires two-thirds —
        and it lost outright, 205–216, with 15 Republicans joining
        201 Democrats in voting no. On topline, be precise: the
        negotiated text authorizes about $1.141 trillion (roughly
        $1,099.7 billion for the Department of Defense plus $41.4
        billion for Department of Energy national-security programs),
        consistent with a $1.15 trillion overall national-security
        discretionary level. Reports that call the bill itself
        "$1.15 trillion" are rounding to that wider level.
      </p>

      <Table
        head={["Date", "Chamber", "Vote", "Result"]}
        rows={[
          ["Dec 10, 2026", "House", "Rule (with FISA)", "Failed 197–224"],
          ["Dec 15, 2026", "House", "Rule (NDAA only)", "Failed 212–216"],
          ["Dec 16, 2026", "House", "H.R. 11244, suspension (2/3 needed)", "Rejected 205–216"],
          ["Dec 20, 2026", "Senate", "Cloture on S. 4784 (60 needed)", "Rejected 56–42"],
          ["Dec 31, 2026", "—", "Bonus / special-pay authorities expire", "Unless extended"],
          ["Jan 3, 2027", "—", "119th Congress ends; 120th convenes", "Unenacted bills die"],
          ["Mar 19, 2027", "—", "Continuing resolution funding ends", "Appropriations deadline"],
        ]}
      />

      <h2 className="mt-10 text-2xl font-bold text-slate-900">
        Authorization is not appropriation — the distinction that pays you
      </h2>
      <p className="mt-4 leading-relaxed text-slate-700">
        Congress runs defense through two different bills. The NDAA,
        written by the Armed Services committees, authorizes programs,
        sets policy, and states how much may be spent. It does not
        provide budget authority — the legal power to sign contracts
        and commit Treasury funds. That comes only from appropriations
        bills, as the Congressional Research Service puts it. Put
        simply: authorization says what may be done and up to how
        much; appropriation is the money that lets an agency actually
        obligate funds. Without the first, new authorities do not
        exist. Without the second, even authorized work cannot be
        paid for.
      </p>
      <p className="mt-4 leading-relaxed text-slate-700">
        That is why the two December stories point in opposite
        directions. On December 12 the President signed H.R. 1520, the
        continuing resolution that funds most agencies through
        March 19, 2027 and gives Military Construction–Veterans
        Affairs and the Legislative Branch full-year bills. Our{" "}
        <Link href="/blog/continuing-resolution-2026" className="font-medium text-blue-700 underline underline-offset-2">
          continuing resolution guide
        </Link>{" "}
        covers what that stopgap does to awards and options. The NDAA
        failure sits on top of it: money keeps flowing at last
        year&apos;s rate, but the new policy and new authorities in
        the FY2027 bill do not arrive.
      </p>

      <h2 className="mt-10 text-2xl font-bold text-slate-900">
        What stops, what slips, and what does not change
      </h2>
      <p className="mt-4 leading-relaxed text-slate-700">
        <strong>Does not change:</strong> existing contracts with
        obligated funds, work funded under the continuing resolution,
        and full-year Military Construction and VA appropriations.
        Basic military pay still rises on January 1 under separate
        law — by the automatic 3.6 percent, rather than the
        bill&apos;s 6 percent for enlisted troops and junior officers
        and 5 percent for senior officers.
      </p>
      <p className="mt-4 leading-relaxed text-slate-700">
        <strong>Expires December 31:</strong> the annually renewed
        compensation authorities. Senate Armed Services Chairman
        Roger Wicker warned on December 18 that authority to offer
        enlistment bonuses expires without an extension, along with
        retention bonuses and special pays, including compensation
        for service members in hostile and dangerous environments.
        These are specific Title 37 authorities with December 31 end
        dates — not defense authorization as a whole, and the
        distinction matters for anyone staffing recruiting, retention,
        or deployed-support work.
      </p>
      <p className="mt-4 leading-relaxed text-slate-700">
        <strong>Slips or freezes:</strong> anything that needed the
        new bill to exist. Wicker cited 38 multiyear purchase
        authorities for munitions and aircraft that would not be
        enacted. New program starts and production increases were
        already constrained by the continuing resolution; without an
        NDAA they also lack fresh authorization. Vendors selling into
        programs whose FY2027 quantities, policy direction, or
        acquisition reforms lived only in this bill should expect
        agencies to plan around the old text until a new Congress
        acts. If you sell through a vehicle rather than a program,
        the{" "}
        <Link href="/blog/gsa-mas-refresh-34" className="font-medium text-blue-700 underline underline-offset-2">
          GSA MAS Refresh 34 changes
        </Link>{" "}
        still govern your contract — the NDAA does not rewrite it.
      </p>

      <h2 className="mt-10 text-2xl font-bold text-slate-900">
        The skinny NDAA possibility
      </h2>
      <p className="mt-4 leading-relaxed text-slate-700">
        The fallback being discussed is a stripped-down, or
        &ldquo;skinny,&rdquo; NDAA in the next Congress: essential
        military authorities, troop pay, expiring bonuses, and
        military construction, without the full package. Rep. Adam
        Smith, the incoming House Armed Services chairman, has
        endorsed that narrower approach. Chairman Wicker and current
        House Chairman Mike Rogers have resisted it, arguing it would
        strip out major defense provisions and the
        administration&apos;s priorities.
      </p>
      <p className="mt-4 leading-relaxed text-slate-700">
        Treat the skinny bill as a possibility, not a schedule. The
        120th Congress convenes January 3 with Democrats controlling
        both chambers, and any authorization — skinny or full — must
        be introduced and passed there. Sen. Jack Reed was reported
        the week before the Senate vote as planning to reintroduce
        the measure in January if it failed this year. Whether a
        narrower bill includes the Iran language that sank this one
        is unresolved, and that question will decide its vote count.
        Defense-heavy vendors, including firms watching Navy work
        like the{" "}
        <Link href="/blog/sewip-contract" className="font-medium text-blue-700 underline underline-offset-2">
          SEWIP contract
        </Link>
        , should plan for a first quarter in which authorization
        policy is written by a new majority.
      </p>

      <h2 className="mt-10 text-2xl font-bold text-slate-900">
        What to do this week
      </h2>
      <ul className="mt-4 list-disc space-y-2 pl-5 leading-relaxed text-slate-700">
        <li>
          Sort your pipeline: funded under the CR, dependent on new
          FY2027 authorization, or tied to December 31 expirations.
          Only the first bucket is safe to forecast.
        </li>
        <li>
          Ask your contracting officer, in writing, whether each
          planned award, option, or task order needs the NDAA or only
          appropriations. The answer differs by program.
        </li>
        <li>
          If you support recruiting, retention, or deployed personnel,
          confirm how bonus and special-pay lapses affect staffing
          assumptions after December 31.
        </li>
        <li>
          Re-price schedule risk on multiyear or new-start work: 38
          multiyear purchase authorities were in the failed bill, and
          none of them is law.
        </li>
        <li>
          Watch January 3 and the first Armed Services markups in the
          new Congress. A skinny bill, if it moves, will tell you
          which authorities Congress considers essential — and which
          programs wait for a full bill.
        </li>
      </ul>

      <h2 className="mt-10 text-2xl font-bold text-slate-900">
        Frequently asked questions
      </h2>
      <div className="mt-4 space-y-3">
        {FAQS.map((f) => (
          <details key={f.q} className="rounded-lg border border-slate-200 bg-white p-5">
            <summary className="cursor-pointer font-semibold text-slate-900">{f.q}</summary>
            <p className="mt-3 text-sm leading-relaxed text-slate-600">{f.a}</p>
          </details>
        ))}
      </div>

      <h2 className="mt-10 text-2xl font-bold text-slate-900">Sources</h2>
      <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-relaxed text-slate-700">
        <li>
          <a href="https://www.senate.gov/legislative/LIS/roll_call_votes/vote1192/vote_119_2_00340.htm" target="_blank" rel="noopener noreferrer" className="text-blue-700 hover:underline">
            U.S. Senate Roll Call Vote 340 (Dec. 20, 2026)
          </a>{" "}
          — cloture on the motion to proceed to S. 4784 rejected 56–42, three-fifths required.
        </li>
        <li>
          <a href="https://www.usatoday.com/story/news/politics/2026/12/20/senate-congress-pentagon-policy-bill-hegseth/93298235007/" target="_blank" rel="noopener noreferrer" className="text-blue-700 hover:underline">
            USA Today: GOP-controlled Senate heads home without passing key defense bill (Dec. 20, 2026)
          </a>{" "}
          — Senate adjourned for the year; 65-year streak on the verge of breaking; pay-raise and bonus consequences.
        </li>
        <li>
          <a href="https://www.wvlt.tv/2026/12/20/defense-bill-fails-advance-despite-6-decade-streak-passage-congress/" target="_blank" rel="noopener noreferrer" className="text-blue-700 hover:underline">
            Associated Press via WVLT: Senate fails to advance defense policy bill (Dec. 20, 2026)
          </a>{" "}
          — 56–42 tally, Iran-language dispute, 65-year record.
        </li>
        <li>
          <a href="https://www.wicker.senate.gov/2026/12/18/chairman-wicker-warns-of-expiring-authorities-significant-bipartisan-legislation/" target="_blank" rel="noopener noreferrer" className="text-blue-700 hover:underline">
            Chairman Wicker floor remarks (Dec. 18, 2026)
          </a>{" "}
          — expiring bonus and special-pay authorities, 38 multiyear purchase authorities, January 3 deadline.
        </li>
        <li>
          <a href="https://www.whitehouse.gov/briefings-statements/2026/12/congressional-bill-h-r-1520-signed-into-law/" target="_blank" rel="noopener noreferrer" className="text-blue-700 hover:underline">
            White House: H.R. 1520 signed into law (Dec. 12, 2026)
          </a>{" "}
          — continuing appropriations through March 19, 2027; full-year MilCon-VA and Legislative Branch.
        </li>
        <li>
          <a href="https://www.congress.gov/crs_external_products/RL/PDF/98-756/98-756.50.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-700 hover:underline">
            CRS: Defense Authorization and Appropriations Bills
          </a>{" "}
          — authorization establishes policy and authority; appropriations provide budget authority.
        </li>
      </ul>
      <p className="mt-8 text-sm leading-relaxed text-slate-500">
        This article is general information about the FY2027 defense
        authorization bill as of December 21, 2026, not legal advice.
        Legislative status can change quickly before January 3; check
        the Senate and House records above before acting on any date.
        Your contracting officer is the authority on what happens to
        your work.
      </p>
    </div>
  );
}
