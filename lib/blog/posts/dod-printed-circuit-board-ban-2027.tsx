// lib/blog/posts/dod-printed-circuit-board-ban-2027.tsx
// DRAFT 24 Dec 2026 — not pushed. Gemini review + user approval pending.
// Slug: dod-printed-circuit-board-ban-2027
// Title: DoD Bans Covered Printed Circuit Boards From China, Russia, Iran
//        and North Korea Starting January 1, 2027
// Accuracy notes (verified 24 Dec 2026):
// - Memo VERIFIED 24 Dec 2026 in user's Chrome (5-page PDF, signed
//   22 Dec 2026 by John M. Tenaglia; clause text is pp.4-5 of same PDF).
//   Clause 252.240-7990 RESTRICTIONS ON PRINTED CIRCUIT BOARDS (DEC
//   2026) (DEVIATION 2027-O0003) — clause only, no provision/cert.
//   Prime: at or above MPT. Flowdown: subcontracts exceeding MPT,
//   commercial included. Prohibition: "fabricated or manufactured in
//   or by a covered country". Third-party exception at clause (c).
//   No commercial/COTS exception, no waiver/cert process, no existing-
//   contract instruction. In effect until DFARS incorporation/rescission.
// - Gemini review 78/100, 16 corrections adjudicated 24 Dec (see REPORT);
//   re-score 96/100 A+ after final polish, 24 Dec.
// - MPT $15,000: FAR 2.101 since 1 Oct 2025 (inflation adjustment).
// - Statute origin: sec.841 FY2021 NDAA Pub. L. 116-283, amended
//   sec.851 FY2022 Pub. L. 117-81 (per statute + ANPR; NOT FY2023).
// - Statute verified at uscode.house.gov: 10 U.S.C. 4873(a) ban takes
//   effect Jan 1, 2027; below micro-purchase threshold excluded;
//   covered nations = North Korea, China, Russia, Iran; covered board
//   = specified type (network-connected data routing/connecting/
//   transmitting/securing) that is mission-critical in a non-commercial
//   product/service OR a component of a defense security system /
//   national-security-sensitive system; waiver by Secretary in writing
//   with 3 findings + notice to armed services committees within
//   10 days; 4873(e) applicability only after final rule — flagged in
//   article as open question, not resolved.
// - ANPR verified via govinfo: DFARS Case 2022-D011, 91 FR 40508,
//   July 2, 2026, comments due Aug 31, 2026; Independent Hardware
//   Assurance Framework (ISO/IEC 20243, IPC-1782, IPC-1791) is a
//   PROPOSAL in that notice, not adopted in the deviation.
// Related (tag-scored, tags DFARS/Federal Contracts/Policy News/
// Supply Chain): fy2027-ndaa-senate-cloture-fails (2 shared),
// gsa-mas-refresh-34 (2 shared), continuing-resolution-2026 (1 shared,
// most recent). Internal links also to sewip-contract (electronics).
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
    q: "What exactly is banned from January 1, 2027?",
    a: "Covered printed circuit boards — partially manufactured, complete bare, or fully or partially assembled — that the new clause bars when fabricated or manufactured in or by a covered country: China, Russia, Iran, or North Korea. The ban is not on every circuit board. A board is covered only if it is a specified type — a component of an electronic device that facilitates routing, connecting, transmitting, or securing data and is commonly connected to a network — and it either performs a mission-critical function in a non-commercial product or service, or is a component of a defense security system or another system identified as national security sensitive in the contract. The Secretary can also specify additional end items, goods, or products as specified types by rule, but only after final regulations issued with at least 12 months of notice and comment (10 U.S.C. 4873(c)(6)(B) and (d)(2)).",
  },
  {
    q: "Which clause will appear in my DoD contract?",
    a: "Class Deviation 2027-O0003, signed December 22, 2026, prescribes new clause 252.240-7990, Restrictions on Printed Circuit Boards (DEC 2026) (DEVIATION 2027-O0003), for solicitations and contracts at or above the micro-purchase threshold ($15,000 for most buys under FAR 2.101), including commercial products and commercial services, unless a waiver or exception applies. The clause must also be flowed down into all subcontracts exceeding the micro-purchase threshold, including commercial products and commercial services. Note the wording differs: at or above at prime level, exceeding in flowdown.",
  },
  {
    q: "Does this apply to commercial and COTS items?",
    a: "Commercial status alone does not settle it. The mission-critical test does not reach a commercial product or service in its own right, but a board inside a commercial component can still be covered if it performs a mission-critical function in the larger non-commercial product, or if it is a component of a defense security system or a designated national-security-sensitive system. The deviation lists no general commercial-item or COTS exception, and the clause is expressly required in commercial contracts at or above the micro-purchase threshold and subcontracts exceeding it. The statute does allow a future exception pathway: under 4873(d)(1) the Secretary may issue rules exempting commercial products, commercial services, and COTS items where the contractor meets minimum security requirements and either agrees contractually to protect the item or has adopted trusted supply-chain procedures — but no such rule is in this deviation.",
  },
  {
    q: "My product is assembled in the United States. Am I clear?",
    a: "Not by that fact alone. The test attaches to where the board was fabricated or manufactured, and by whom — not where the finished product was assembled. A U.S.-assembled system containing a covered board fabricated in a covered country is still a problem. You need the bare-board fabrication site and the board assembly site, by part number, from your suppliers and their suppliers.",
  },
  {
    q: "Is there a waiver or certification process?",
    a: "The statute allows the Secretary of Defense to waive the ban only in writing, after finding no significant national security concerns about counterfeiting, quality, or unauthorized access, that the waiver is required to support national security, and that a covered board of satisfactory quality and sufficient quantity, in the required form, cannot be procured as and when needed from nations other than a covered nation at reasonable cost, excluding comparisons with non-market economies — with notice to the congressional armed services committees within 10 days. The December 22 deviation itself describes no waiver-request or certification process. DoD's July 2026 advance notice floated an Independent Hardware Assurance Framework built on ISO/IEC 20243, IPC-1782 traceability, and IPC-1791 trusted assembly, but that is a proposal, not an adopted rule.",
  },
  {
    q: "What is excluded from the ban?",
    a: "Three things, on the texts as written. Acquisitions below the micro-purchase threshold are outside the statute, and the clause is prescribed only at or above that threshold ($15,000 for most buys). Routine administrative systems — payroll, finance, logistics, personnel management — are carved out of the defense-security-system definition. And both the statute's rule of construction, 4873(f), and paragraph (c) of the clause protect contracting with an entity that connects to a third party's facilities for backhaul, roaming, or interconnection, and equipment or services that do not route or redirect user data traffic or permit visibility into user data — within anti-circumvention limits. Everything else turns on whether the board is a covered board.",
  },
  {
    q: "What about contracts I already hold?",
    a: "That is one of the open questions. The clause is prescribed for solicitations and contracts from January 1, 2027, and the deviation gives no instruction on modifying existing contracts. The statute also says it applies only to contracts entered into after a final implementing rule is issued, and a class deviation is not a final rule — the memo does not address that language. Ask your contracting officer, in writing, how your existing awards will be treated, and raise the timing question with counsel before award rather than after delivery.",
  },
];

export default function DodPrintedCircuitBoardBan2027Content() {
  return (
    <div>
      <p className="mt-6 text-lg leading-relaxed text-slate-700">
        Starting <strong>January 1, 2027</strong>, the Department of
        Defense may not contract for covered printed circuit boards —
        bare or assembled — that, in the new clause&apos;s words, are
        fabricated or manufactured in or by{" "}
        <strong>China, Russia, Iran, or North Korea</strong>. DoD put the
        ban into contracting practice on December 22, 2026, through{" "}
        <strong>Class Deviation 2027-O0003</strong>, which adds a new
        contract clause, <strong>252.240-7990</strong>, to solicitations
        and contracts at or above the micro-purchase threshold ($15,000
        for most buys under FAR 2.101) —
        commercial buys included — with flowdown to subcontracts.
      </p>
      <p className="mt-4 leading-relaxed text-slate-700">
        The deadline is days away, and the hard part is not the headline.
        It is provenance: for most defense electronics, nobody in the
        prime contractor&apos;s building knows where the bare board inside
        a delivered system was actually fabricated. That is the question
        this clause forces you to answer, part number by part number.
      </p>

      <div className="mt-8 rounded-lg border border-red-200 bg-red-50 px-5 py-4">
        <p className="font-semibold text-red-900">
          Effective January 1, 2027 — triage active bids now
        </p>
        <p className="mt-2 text-sm leading-relaxed text-red-900">
          If your DoD deliveries contain network-connected boards that
          perform a mission-critical function, or boards inside defense
          security systems, triage active bids and imminent deliveries
          now: confirm the fabrication and assembly site of every board
          you are about to offer or deliver. Full requalification of a
          new fab or assembler takes months, so Q1 2027 is for the
          deeper supply-chain audit — but bids closing this week cannot
          wait. &ldquo;Assembled in the United States&rdquo; does not
          answer where the bare board was made.
        </p>
      </div>

      <div className="mt-8 overflow-x-auto">
        <svg viewBox="0 0 1200 340" role="img" aria-labelledby="pcb-ban-title pcb-ban-desc" className="h-auto w-full min-w-[640px]">
          <title id="pcb-ban-title">DoD printed circuit board restriction at a glance</title>
          <desc id="pcb-ban-desc">Effective January 1, 2027. Four covered nations: China, Russia, Iran, North Korea. New clause 252.240-7990 under 10 U.S.C. section 4873, at or above the $15,000 micro-purchase threshold for most buys. Class Deviation 2027-O0003 signed December 22, 2026.</desc>
          <rect width="1200" height="340" fill="#0f2a5c" />
          <text x="60" y="70" fill="#ffffff" fontSize="34" fontWeight="bold">Printed Circuit Board Ban — January 1, 2027</text>
          <text x="60" y="130" fill="#93c5fd" fontSize="26">Covered nations</text>
          <text x="60" y="175" fill="#ffffff" fontSize="32" fontWeight="bold">China · Russia · Iran · North Korea</text>
          <text x="60" y="245" fill="#93c5fd" fontSize="26">New clause</text>
          <text x="60" y="290" fill="#ffffff" fontSize="32" fontWeight="bold">252.240-7990 (DEC 2026)</text>
          <text x="720" y="130" fill="#93c5fd" fontSize="26">Authority · threshold</text>
          <text x="720" y="175" fill="#ffffff" fontSize="28" fontWeight="bold">10 U.S.C. § 4873 · $15K+ MPT</text>
          <text x="720" y="245" fill="#93c5fd" fontSize="26">Deviation</text>
          <text x="720" y="290" fill="#ffffff" fontSize="32" fontWeight="bold">2027-O0003</text>
        </svg>
      </div>

      <h2 className="mt-10 text-2xl font-bold text-slate-900">
        What DoD issued
      </h2>
      <p className="mt-4 leading-relaxed text-slate-700">
        The Defense Pricing, Contracting, and Acquisition Policy office
        lists Class Deviation 2027-O0003, &ldquo;Restriction on
        Acquisition of Printed Circuit Boards,&rdquo; dated December 22,
        2026, on its official class-deviation index. The deviation
        implements <strong>10 U.S.C. § 4873</strong>, the statute that
        bars the Secretary of Defense from acquiring a covered printed
        circuit board <em>from a covered nation</em> beginning January
        1, 2027, outside acquisitions below the micro-purchase
        threshold. The &ldquo;fabricated or manufactured in or by a
        covered country&rdquo; test is the clause&apos;s wording, not
        the statute&apos;s — and the clause defines neither
        &ldquo;in or by&rdquo; nor &ldquo;fabricated&rdquo; or
        &ldquo;manufactured.&rdquo; Readers used to foreign-acquisition
        clauses in DFARS Part 225 should note the number: 252.240-7990
        sits in the reorganized Part 240 (information and supply-chain
        security) created under the 2026 FAR overhaul, not Part 225.
      </p>
      <p className="mt-4 leading-relaxed text-slate-700">
        From January 1, contracting officers must insert clause
        252.240-7990, Restrictions on Printed Circuit Boards (DEC
        2026) (Deviation 2027-O0003), in every solicitation and
        contract at or above the micro-purchase threshold — including
        commercial products and commercial services — unless a waiver
        or exception applies. It is a clause only: the deviation
        creates no solicitation provision, representation,
        certification, or reporting duty. Under the clause, the
        contractor must not deliver supplies containing, or services
        using, covered boards fabricated or manufactured in or by a
        covered country, and must flow the clause down into all
        subcontracts exceeding the micro-purchase threshold, including
        commercial products and commercial services. The deviation
        remains in effect until it is incorporated into the DFARS or
        otherwise rescinded.
      </p>

      <Table
        head={["Item", "Detail"]}
        rows={[
          ["Effective date", "January 1, 2027"],
          ["Deviation", "Class Deviation 2027-O0003 (December 22, 2026)"],
          ["New clause", "252.240-7990, Restrictions on Printed Circuit Boards (DEC 2026) (DEVIATION 2027-O0003)"],
          ["Covered nations", "China, Russia, Iran, North Korea"],
          ["Threshold", "Prime: at or above the micro-purchase threshold ($15,000, FAR 2.101). Flowdown: subcontracts exceeding it. Below it, outside the prohibition"],
          ["Commercial items", "Clause required in commercial contracts and subcontracts; no general COTS exception in the deviation"],
          ["Statute", "10 U.S.C. § 4873"],
        ]}
      />

      <h2 className="mt-10 text-2xl font-bold text-slate-900">
        What counts as a covered board
      </h2>
      <p className="mt-4 leading-relaxed text-slate-700">
        The statute does not ban every board. Two tests must both be met.
        First, the board must be a <strong>specified type</strong>: a
        component of an electronic device that facilitates the routing,
        connecting, transmitting, or securing of data and is commonly
        connected to a network. Second, it must meet one of two further
        tests:
      </p>
      <ul className="mt-4 list-disc space-y-2 pl-5 leading-relaxed text-slate-700">
        <li>
          it performs a <strong>mission-critical function</strong> in a
          product or service that is not a commercial product or
          commercial service; or
        </li>
        <li>
          it is a component of a <strong>defense security system</strong>,
          or of another system that transmits or stores information and
          is identified as national security sensitive in the contract
          under which the board is acquired.
        </li>
      </ul>
      <p className="mt-4 leading-relaxed text-slate-700">
        Boards at any stage count: partially manufactured, complete bare,
        or fully or partially assembled. A defense security system, in
        the statute&apos;s terms, is an information system (including a
        telecommunications system) used or operated by DoD, by a DoD
        contractor, or by another organization on DoD&apos;s behalf,
        whose function involves command and control of an armed force,
        equipment that is an integral part of a weapon or weapon
        system, or — routine administrative systems aside — work
        critical to the direct fulfillment of military missions.
        Contractor-operated systems count; payroll, finance, logistics,
        and personnel management systems do not. The Secretary can
        also expand the specified-type definition to other end items,
        goods, or products by rule, after final regulations with at
        least 12 months of notice and comment. Scoping therefore turns on
        what the board does and what system it sits in, not on the
        product name on the purchase order. Vendors selling into Navy
        electronics programs, for example the{" "}
        <Link href="/blog/sewip-contract" className="font-medium text-blue-700 underline underline-offset-2">
          SEWIP contract
        </Link>
        , should assume networked, data-handling boards in weapon-system
        electronics are in scope until they prove otherwise.
      </p>

      <h2 className="mt-10 text-2xl font-bold text-slate-900">
        Why &ldquo;assembled in the USA&rdquo; does not settle it
      </h2>
      <p className="mt-4 leading-relaxed text-slate-700">
        The test attaches to where the board was fabricated or
        manufactured, and by whom — not where the finished product was
        assembled. Consider a ruggedized network switch assembled in the
        United States whose main board was fabricated by a
        subcontractor&apos;s plant in a covered country: the assembly
        label says nothing about that board, and the delivery is still
        barred. The deviation does not define &ldquo;in or by,&rdquo; so
        whether a covered-country company operating a fab elsewhere is
        caught, and whether populating a bare board in a covered country
        makes it &ldquo;manufactured in&rdquo; that country, are
        questions for your contracting officer and counsel. Record both
        the fabrication site and the assembly site, with the owner of
        each, and ask before you deliver.
      </p>
      <p className="mt-4 leading-relaxed text-slate-700">
        Commercial status is equally inconclusive. The mission-critical
        test does not reach a commercial product in its own right, but a
        board inside a commercial component may still perform a
        mission-critical function in the larger non-commercial product
        containing it — and a board in a commercial item is covered if
        it is a component of a defense security system or a designated
        national-security-sensitive system. Sellers who reach DoD through
        commercial vehicles should read this alongside the{" "}
        <Link href="/blog/gsa-mas-refresh-34" className="font-medium text-blue-700 underline underline-offset-2">
          GSA MAS Refresh 34 changes
        </Link>
        : commercial channels do not exempt you from this clause.
      </p>

      <p className="mt-4 leading-relaxed text-slate-700">
        One express carve-out does exist. The statute&apos;s rule of
        construction, § 4873(f), says nothing in the section prohibits
        DoD from contracting with an entity that connects to a third
        party&apos;s facilities for backhaul, roaming, or
        interconnection arrangements merely because that third party is
        noncompliant, or that uses equipment or services which do not
        route or redirect user data traffic or permit visibility into
        user data. Paragraph (c) of clause 252.240-7990 carries that
        protection into the contract text, with anti-circumvention
        limits — it is not a route for delivering covered boards
        through a third party.
      </p>

      <h2 className="mt-10 text-2xl font-bold text-slate-900">
        The waiver path exists on paper, not yet in practice
      </h2>
      <p className="mt-4 leading-relaxed text-slate-700">
        The statute lets the Secretary of Defense waive the ban only in
        writing, and only after finding that there are no significant
        national security concerns about counterfeiting, quality, or
        unauthorized access; that the waiver is required to support
        national security; and that a covered board of satisfactory
        quality and sufficient quantity, in the required form, cannot
        be procured as and when needed from nations other than a
        covered nation at reasonable cost — excluding comparisons with
        non-market economies, so a covered-country price cannot set
        the benchmark. The Secretary must notify the Senate and House
        armed services committees within 10 days, with the reasoning
        and a copy of the waiver. That is a decision by the Secretary,
        not a contractor election. Separately, § 4873(d)(1) lets the
        Secretary issue rules exempting commercial products, commercial
        services, and COTS items where the contractor meets minimum
        security requirements and either contractually commits to
        protect the item or has adopted trusted supply-chain
        procedures — a future pathway, not a present exception.
      </p>
      <p className="mt-4 leading-relaxed text-slate-700">
        What a waiver request must contain is not settled. The December
        22 deviation describes no certification or waiver-request
        process. DoD&apos;s July 2, 2026 advance notice of proposed
        rulemaking (DFARS Case 2022-D011, comments closed August 31,
        2026) floated an &ldquo;Independent Hardware Assurance
        Framework&rdquo; — ISO/IEC 20243 certification, IPC-1782
        traceability data, and routing covered-country bare boards
        through a domestic or allied IPC-1791 trusted assembler for
        blind testing, with a DoD hardware assurance lab providing
        supplementary validation (mandatory where the assembler is
        under the contractor&apos;s corporate control), not an
        either/or substitute. Classified boards stay under the NISPOM
        and are ineligible for foreign-sourcing waivers under the
        proposed framework. That framework is a proposal in a
        rulemaking notice, not
        an adopted rule, and neither the deviation nor the clause
        mentions it. Do not plan around it arriving as described — and
        do not wait for a final rule either, because the clause begins
        January 1 regardless.
      </p>

      <h2 className="mt-10 text-2xl font-bold text-slate-900">
        This ban sits on top of rules you already have
      </h2>
      <p className="mt-4 leading-relaxed text-slate-700">
        Clause 252.240-7990 does not replace the supply-chain rules
        already in your contracts. Section 889 of the FY2019 NDAA,
        implemented at FAR 52.204-25, still bars covered
        telecommunications equipment and services from named Chinese
        producers as a substantial or essential component or critical
        technology. ITAR still controls printed circuit boards and
        populated assemblies whose layout and design are specially
        designed for a defense article on the U.S. Munitions List
        (Category XI), including the technical data behind them. And
        Section 5949 of the FY2023 NDAA will bar, from December 23,
        2027, electronic products and services containing covered
        semiconductor products from SMIC, CXMT, YMTC, and their
        affiliates, under a FAR rule still being finalized. A board
        can clear one regime and fail another, so the provenance file
        you build for this clause should record telecom components,
        export-control status, and semiconductor origin alongside fab
        and assembly sites. The enforcement exposure for delivering
        noncompliant supplies under a contract clause runs from
        rejection and cure notices to default termination, and knowing
        false statements about compliance can draw False Claims Act
        liability — which is why the audit trail matters as much as
        the answer.
      </p>

      <h2 className="mt-10 text-2xl font-bold text-slate-900">
        Two open questions to raise with your contracting officer
      </h2>
      <ul className="mt-4 list-disc space-y-2 pl-5 leading-relaxed text-slate-700">
        <li>
          <strong>Existing contracts.</strong> The clause goes into
          solicitations and contracts from January 1, but the deviation
          gives no instruction on modifying existing awards. Ask how
          your current contracts, options, and task orders will be
          treated.
        </li>
        <li>
          <strong>The final-rule sentence.</strong> Section 4873(e) says
          the statute applies only to contracts entered into after a
          final implementing rule is issued. A class deviation is not a
          final rule, and the memo does not address that language. The
          practical reading is narrower — the clause is being prescribed
          for solicitations beginning January 1 — and how subsection (e)
          bears on a particular award belongs with counsel, raised
          before award rather than after.
        </li>
      </ul>
      <p className="mt-4 leading-relaxed text-slate-700">
        This restriction also lands in a policy environment still being
        written: the{" "}
        <Link href="/blog/fy2027-ndaa-senate-cloture-fails" className="font-medium text-blue-700 underline underline-offset-2">
          FY2027 NDAA failed Senate cloture on December 20
        </Link>
        . H.R. 11244 as introduced would have widened board
        restrictions further from 2030, to boards containing copper
        clad laminate, copper foil, or glass manufactured or produced
        in a covered country. Nothing there is enacted, but it is a
        reason to leave room for laminate, foil, and glass origin in
        your part-number file.
      </p>

      <h2 className="mt-10 text-2xl font-bold text-slate-900">
        Immediate triage, then the Q1 2027 audit
      </h2>
      <ol className="mt-4 list-decimal space-y-2 pl-5 leading-relaxed text-slate-700">
        <li>
          <strong>List the deliverables.</strong> Start with active
          proposals and bids, then each DoD contract and subcontract:
          list supplies and services containing networked,
          data-handling electronics. Note that the deviation is silent
          on a solicitation issued before 2027 that is awarded on or
          after January 1 — flag those proposals and ask the
          contracting officer which way they will be treated.
        </li>
        <li>
          <strong>Classify them.</strong> Mark each as non-commercial
          with a mission-critical function, a defense security system
          component, or part of a system the contract designates
          national security sensitive. Record the administrative systems
          you exclude, and why.
        </li>
        <li>
          <strong>Trace the boards.</strong> For in-scope items, get the
          bare-board fabrication site, the board assembly site, and the
          owner of each, for every board part number — including
          partially manufactured stages.
        </li>
        <li>
          <strong>Decide per board.</strong> If a board comes from a
          covered nation, choose between requalifying a non-covered fab
          or assembler and preparing the evidence a waiver would need.
          Document the market-availability reasoning either way.
        </li>
        <li>
          <strong>Flow the clause down.</strong> Confirm 252.240-7990 is
          in purchase orders and subcontracts exceeding the
          micro-purchase threshold, and that your supplier forms ask
          the fabrication and assembly questions directly.
        </li>
        <li>
          <strong>Get designations in writing.</strong> Whether a
          system is &ldquo;national security sensitive&rdquo; is the
          Secretary&apos;s identification in the contract, not your
          guess. If a solicitation is silent or ambiguous, ask the
          contracting officer for written clarification of any such
          designation before you price an offer or accept award.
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
          <a href="https://www.acq.osd.mil/dpap/policy/policyvault/USA003580-26-DPCAP.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-700 hover:underline">
            Class Deviation 2027-O0003 memorandum (PDF, signed December 22, 2026)
          </a>{" "}
          — prescribes clause 252.240-7990; the clause text is the
          attachment at pages 4–5 of the same PDF.
        </li>
        <li>
          <a href="https://uscode.house.gov/us/usc/t10/s4873/" target="_blank" rel="noopener noreferrer" className="text-blue-700 hover:underline">
            10 U.S.C. § 4873 — Additional requirements pertaining to printed circuit boards
          </a>{" "}
          — prohibition, definitions, waiver, rulemaking, subsection (e)
          applicability, and the (f) rule of construction.
        </li>
        <li>
          <a href="https://www.govinfo.gov/app/details/FR-2026-07-02/2026-13375" target="_blank" rel="noopener noreferrer" className="text-blue-700 hover:underline">
            DFARS Case 2022-D011 advance notice, 91 FR 40508 (July 2, 2026)
          </a>{" "}
          — proposed Independent Hardware Assurance Framework; comments
          due August 31, 2026. A proposal, not a final rule.
        </li>
      </ul>
      <p className="mt-8 text-sm leading-relaxed text-slate-500">
        This article is general information about Class Deviation
        2027-O0003 and 10 U.S.C. § 4873 as of December 24, 2026, not
        legal advice. Clause application to a specific award — including
        existing contracts and the statute&apos;s final-rule sentence —
        is a question for your contracting officer and counsel.
      </p>
    </div>
  );
}
