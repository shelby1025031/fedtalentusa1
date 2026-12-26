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
    q: "Does the memorandum ban offshoring by federal contractors?",
    a: "No. The December 24, 2026 memorandum orders two assessments and recommendations. It changes no rule, adds no contract clause, sets no threshold, and its Section 4(c) states it does not create any right or benefit enforceable at law or in equity. Any restriction would require a later step, such as the executive order Section 3 mentions as a possible recommendation.",
  },
  {
    q: "What exactly does Section 3 order, and by when?",
    a: "Within 90 days of the memorandum, the Assistant to the President for Domestic Policy, consulting the OMB Director and the CEA Chairman, must assess the effects of offshoring on the economy and efficiency of federal procurement and the extent to which the President's authorities under the Federal Property and Administrative Services Act of 1949 (40 U.S.C. 101 et seq.) may be exercised to discourage or prohibit offshoring by federal contractors and subcontractors, then submit recommendations including, as warranted, an executive order. Counting 90 days from December 24, 2026 gives March 24, 2027 — that date is our calculation; the memo prints only the 90-day count.",
  },
  {
    q: "Who is most exposed if an executive order follows?",
    a: "On the memo's own description, vendors performing white-collar functions offshore: call centers, routine IT services, and entire accounting, finance, and engineering departments, whether through their own overseas Global Capability Centers, foreign subsidiaries, third-party contractors, or subcontractors. Section 3 expressly reaches subcontractors, not only primes. The memo names no contract type, agency, or country, so exposure cannot be narrowed further from the text.",
  },
  {
    q: "Does this affect contracts I already hold?",
    a: "Not by itself. The memorandum says nothing about existing contracts, and it imposes no requirement on any contractor today. Whether a future executive order or clause would reach existing awards, only new solicitations, or options and extensions is one of the open questions the 90-day review would have to answer.",
  },
  {
    q: "What is the 45-day assessment?",
    a: "Section 2 directs the CEA Chairman, consulting the Secretaries of Commerce and Labor and the Assistant to the President for Economic Policy, to assess within 45 days the extent, causes, and economic consequences of white-collar offshoring through third-party contractors, foreign subsidiaries, or other arrangements, identify the most-affected industries and occupations, and estimate employment and wage losses to the extent practicable. Counting from December 24, 2026, that falls on February 7, 2027 by our calculation. The memo does not say the assessment will be published.",
  },
  {
    q: "What should a vendor do now?",
    a: "Nothing is required by the memorandum. The practical step is inventory: map where work under your federal contracts is actually performed, by function, country, and entity, including subcontractor tiers and any offshore back-office support behind a U.S.-facing team. If recommendations turn into an executive order or clause in 2027, that map is what determines your exposure and your pricing options.",
  },
];

export default function TrumpOffshoringMemoFederalContractorsContent() {
  return (
    <div>
      <p className="mt-6 text-lg leading-relaxed text-slate-700">
        A presidential memorandum issued <strong>December 24, 2026</strong>{" "}
        puts the offshore white-collar work of federal contractors under a{" "}
        <strong>90-day review</strong>. Titled{" "}
        <em>
          Protecting American Workers from the Corporate Offshoring of
          White-Collar Jobs
        </em>
        , it directs the White House to assess whether the President&apos;s
        procurement authorities under the{" "}
        <strong>
          Federal Property and Administrative Services Act of 1949
        </strong>{" "}
        can be used to &ldquo;discourage or prohibit offshoring by Federal
        contractors and subcontractors&rdquo; — and to recommend action,
        &ldquo;including, as warranted, an Executive Order.&rdquo;
      </p>
      <p className="mt-4 leading-relaxed text-slate-700">
        Read the fine print before reacting: the memorandum bans nothing.
        It orders two studies, changes no contract clause, and states in
        its own Section 4(c) that it creates no enforceable right or
        benefit. What it does is start a clock. For vendors whose IT,
        engineering, finance, or call-center delivery sits overseas — in
        their own Global Capability Centers, foreign subsidiaries, or
        subcontractor tiers — the recommendations due in early 2027 are
        the step that could turn into contract terms.
      </p>

      <div className="mt-8 rounded-lg border border-amber-200 bg-amber-50 px-5 py-4">
        <p className="font-semibold text-amber-900">
          Status as of December 26, 2026 — read this first
        </p>
        <p className="mt-2 text-sm leading-relaxed text-amber-900">
          This is a <strong>review, not a rule</strong>. No FAR clause,
          threshold, definition of offshoring, or country is named in the
          memorandum, and nothing in it requires any contractor action
          today. The February and March 2027 dates in this article are{" "}
          <strong>calculated</strong> from the memo&apos;s 45- and 90-day
          counts; the memo itself prints no calendar dates. This article
          is general information, not legal advice.
        </p>
      </div>

      <h2 className="mt-10 text-2xl font-bold text-slate-900">
        What the memorandum actually orders
      </h2>
      <p className="mt-4 leading-relaxed text-slate-700">
        The memo is addressed to the Secretaries of Commerce and Labor,
        the OMB Director, the Assistants to the President for Domestic and
        Economic Policy, and the Chairman of the Council of Economic
        Advisers. Its operative sections are two assignments on two
        clocks:
      </p>
      <Table
        head={["Track", "Deadline", "Lead", "Output"]}
        rows={[
          [
            <strong key="a">Sec. 2 — Economic assessment</strong>,
            "Within 45 days (Feb 7, 2027, by our count)",
            "CEA Chairman, with Commerce, Labor, Economic Policy assistant",
            "Extent, causes, and consequences of white-collar offshoring via third-party contractors, foreign subsidiaries, or other arrangements; most-affected industries and occupations; estimated job and wage losses",
          ],
          [
            <strong key="b">Sec. 3 — Federal procurement</strong>,
            "Within 90 days (Mar 24, 2027, by our count)",
            "Domestic Policy assistant, with OMB Director and CEA Chairman",
            "Whether FPASA 1949 authority can discourage or prohibit offshoring by federal contractors and subcontractors; recommendations, including as warranted an executive order",
          ],
        ]}
      />
      <p className="mt-4 leading-relaxed text-slate-700">
        Section 1 supplies the rationale. Offshoring, the memo says, has
        expanded from &ldquo;call centers and routine information
        technology services&rdquo; to &ldquo;entire corporate departments
        responsible for accounting, finance, engineering, and other
        critical business functions,&rdquo; increasingly through
        company-owned overseas offices known as Global Capability Centers
        (GCCs). Its lead example is Kroger, which the memo says plans to
        eliminate 3,000 corporate positions — 37 percent of its corporate
        workforce — while establishing a new overseas GCC. The memo
        further states that American corporations operate nearly 1,800
        GCCs, up approximately 27 percent over four years, employing an
        estimated 2 million people. Those figures are the
        memorandum&apos;s own; we have not independently verified them.
      </p>
      <p className="mt-4 leading-relaxed text-slate-700">
        A companion White House fact sheet issued the same day repeats the
        two assignments and adds enforcement context that is{" "}
        <strong>not in the memorandum itself</strong> — PERM suspensions,
        H-1B investigations, and visa-fee actions. The memo never mentions
        visas. Its only stated path to a binding requirement runs through
        federal procurement.
      </p>

      <h2 className="mt-10 text-2xl font-bold text-slate-900">
        Why Section 3 is the one contractors should watch
      </h2>
      <p className="mt-4 leading-relaxed text-slate-700">
        Section 2 describes a problem. Section 3 is the only track that
        could lead to a rule. It asks two questions: how offshoring affects
        &ldquo;the economy and efficiency of Federal procurement,&rdquo;
        and how far the President&apos;s FPASA authorities reach. FPASA
        (40 U.S.C. 101 et seq.) is the statute presidents use for
        contracting policy; 40 U.S.C. § 121(a) lets the President
        &ldquo;prescribe policies and directives that the President
        considers necessary&rdquo; to carry it out, consistent with the
        statute. The memo does not assert that this authority covers an
        offshoring restriction — it orders an assessment of &ldquo;the
        extent to which&rdquo; it may be exercised. That phrasing leaves
        the legal question genuinely open, and, as reported in legal commentary on past FPASA contracting
        orders, courts have differed over how broadly that power
        reads — so any eventual executive order would likely be
        tested in litigation.
      </p>
      <p className="mt-4 leading-relaxed text-slate-700">
        Note the reach the memo contemplates: &ldquo;Federal contractors{" "}
        <strong>and subcontractors</strong>.&rdquo; A prime with a fully
        U.S.-based team could still be affected through an offshore
        subcontractor tier, and a services vendor&apos;s own GCC or
        foreign subsidiary is squarely the arrangement Section 1
        describes. This is a different mechanism from a supply-chain ban
        written into a clause — compare the DoD printed-circuit-board
        restriction we covered in{" "}
        <Link href="/blog/dod-printed-circuit-board-ban-2027" className="font-medium text-blue-700 underline underline-offset-2">
          the January 1, 2027 PCB ban
        </Link>
        , which arrived as an actual DFARS clause with flowdown. Here,
        there is no clause yet; there is a question, a deadline, and a
        named statute.
      </p>
      <p className="mt-4 leading-relaxed text-slate-700">
        There is precedent for the review step itself: Executive Order
        13940 (August 3, 2020, 85 FR 47879) directed agencies to review
        fiscal year 2018–2019 contracts for temporary foreign labor and
        for services performed abroad that were previously performed in
        the United States, and to report to OMB. The 2026 memo takes a
        different route — an economy-wide CEA assessment paired with a
        direct inquiry into whether FPASA procurement authority can be
        used to discourage or prohibit contractor offshoring going
        forward.
      </p>

      <h2 className="mt-10 text-2xl font-bold text-slate-900">
        What the memo does not do
      </h2>
      <ul className="mt-4 list-disc space-y-2 pl-5 leading-relaxed text-slate-700">
        <li>
          <strong>No ban, fee, or penalty.</strong> Nothing is prohibited
          today, for contractors or anyone else.
        </li>
        <li>
          <strong>No contract language.</strong> No FAR part, clause,
          dollar threshold, or certification is named.
        </li>
        <li>
          <strong>No definition.</strong> &ldquo;Offshoring&rdquo; is not
          defined for contract purposes — which functions, which
          arrangements, and what share of performance would count are all
          unanswered.
        </li>
        <li>
          <strong>No country named.</strong> The memo speaks of overseas
          GCCs generally.
        </li>
        <li>
          <strong>No word on existing contracts.</strong> Whether any
          future action would reach current awards or only new
          solicitations is not addressed.
        </li>
        <li>
          <strong>No publication promise.</strong> Both assessments go to
          the President; the memo does not say either will be made public.
        </li>
        <li>
          <strong>No enforceable rights.</strong> Section 4(c) says so
          expressly, and implementation is &ldquo;consistent with
          applicable law and subject to the availability of
          appropriations.&rdquo;
        </li>
      </ul>

      <h2 className="mt-10 text-2xl font-bold text-slate-900">
        What vendors should inventory now
      </h2>
      <p className="mt-4 leading-relaxed text-slate-700">
        No compliance action is required. But if the 90-day
        recommendations produce an executive order or a FAR deviation in
        2027, the vendors who can answer the following questions quickly
        will price and position better than those who cannot. This is the
        same discipline the PCB clause forced on hardware supply chains,
        applied to labor delivery:
      </p>
      <ol className="mt-4 list-decimal space-y-2 pl-5 leading-relaxed text-slate-700">
        <li>
          <strong>Map place of performance.</strong> For each federal
          contract, where is the work actually performed — by function,
          country, and legal entity — including offshore back-office
          support behind a U.S.-facing team?
        </li>
        <li>
          <strong>Trace the tiers.</strong> Which subcontractors perform
          offshore, and do your subcontracts let you require disclosure
          or relocation if a flowdown clause appears?
        </li>
        <li>
          <strong>Check what you already signed.</strong> Some contracts
          already carry place-of-performance or domestic-source
          restrictions; know which of yours do before a new one is
          proposed. Vendors selling through schedule vehicles should
          also watch how any clause would enter their contract type — see{" "}
          <Link href="/blog/gsa-mas-refresh-34" className="font-medium text-blue-700 underline underline-offset-2">
            how GSA MAS Refresh 34 updates schedule clauses
          </Link>.
        </li>
        <li>
          <strong>Price the sensitivity.</strong> What would onshoring
          the offshore share cost, and over what transition period? That
          number is your exposure under every scenario from disclosure
          to prohibition.
        </li>
        <li>
          <strong>Watch the two clocks.</strong> Both deadlines are
          ceilings — &ldquo;within&rdquo; 45 and 90 days (February 7
          and March 24, 2027, by our count) — and both assessments go
          to the President, with no promise either will be published.
          If the 45-day assessment is released, it would show which
          industries and occupations the administration names; the
          90-day mark is the deadline for recommendations, after which
          an executive order could follow if warranted. Vendors new to
          this market can start with{" "}
          <Link href="/blog/how-to-get-government-contracts" className="font-medium text-blue-700 underline underline-offset-2">
            our guide to getting government contracts
          </Link>
          .
        </li>
      </ol>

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
          <a href="https://www.whitehouse.gov/presidential-actions/2026/12/protecting-american-workers-from-the-corporate-offshoring-of-white-collar-jobs/" target="_blank" rel="noopener noreferrer" className="text-blue-700 hover:underline">
            Presidential Memorandum, Protecting American Workers from the Corporate Offshoring of White-Collar Jobs (December 24, 2026)
          </a>{" "}
          — Sections 1–4; the primary source for every operative claim in
          this article.
        </li>
        <li>
          <a href="https://www.whitehouse.gov/fact-sheets/2026/12/fact-sheet-president-donald-j-trump-protects-american-workers-from-the-corporate-offshoring-of-white-collar-jobs/" target="_blank" rel="noopener noreferrer" className="text-blue-700 hover:underline">
            White House Fact Sheet on the memorandum (December 24, 2026)
          </a>{" "}
          — repeats the two assignments; its visa and enforcement items
          are fact-sheet context, not memorandum text.
        </li>
        <li>
          <a href="https://uscode.house.gov/view.xhtml?req=granuleid:USC-prelim-title40-section121&num=0&edition=prelim" target="_blank" rel="noopener noreferrer" className="text-blue-700 hover:underline">
            40 U.S.C. § 121 — Administrative
          </a>{" "}
          — subsection (a), presidential policies under FPASA.
        </li>
        <li>
          <a href="https://www.federalregister.gov/documents/2020/08/06/2020-17363/aligning-federal-contracting-and-hiring-practices-with-the-interests-of-american-workers" target="_blank" rel="noopener noreferrer" className="text-blue-700 hover:underline">
            Executive Order 13940, Aligning Federal Contracting and Hiring Practices With the Interests of American Workers (August 3, 2020; 85 FR 47879)
          </a>{" "}
          — the 2020 agency review of fiscal year 2018–2019 contracts
          cited as precedent.
        </li>
      </ul>
      <p className="mt-8 text-sm leading-relaxed text-slate-500">
        This article is general information about the December 24, 2026
        presidential memorandum as of December 26, 2026, not legal
        advice. The memorandum imposes no requirement on contractors;
        whether future recommendations change that is a question for the
        90-day review, and for your contracting officer and counsel if
        an executive order or clause follows.
      </p>
    </div>
  );
}
