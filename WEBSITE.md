# Cyvidence website profile

Positioning, storyline and voice for the public site. Read this before writing or changing any copy.
Visual rules live in `DESIGN.md`. Mark anything not yet confirmed by the owner with `(draft, confirm)`.

## Positioning
- **Category:** system of record for product cybersecurity.
- **Best-fit buyer:** CISO or CIO at a company that puts digital products on the EU market: connected-product
  manufacturers and software companies. They report to the board, which is accountable for the result.
  Influencers: product security leads, engineering leads, compliance and legal.
- **Competitive alternatives:**
  - Spreadsheets and release folders per product, assembled by hand when someone asks.
  - Consultants hired per regulation or per audit.
  - GRC tools built for organisation-level compliance (ISO 27001, NIS2), not per product and per release.
  - Developer security tools (scanners, SBOM tools) that find issues but do not produce regulatory evidence.
- **Unique attributes:**
  - A record per product and per release, not per organisation.
  - The development lifecycle documents itself: requirements, scans, SBOMs, tests and releases flow in from the
    tools teams already use.
  - Risks and their countermeasures are documented and version-controlled with each release.
  - One evidence base mapped to eight EU laws through twelve evidence areas, with templates based on the
    regulations and harmonised standards (e.g. IEC 62443).
  - AI drafts and cross-checks; people review and approve.
  - Security partners work in the same record as their clients.
- **Value:** the CISO always knows where each product stands, and can show the board, a regulator or a customer
  the evidence behind it without starting a project.
- **One-liner:** The system of record for product cybersecurity, for CISOs and CIOs who answer to
  the board for products sold in the EU, so readiness, risks and evidence are current for each release, unlike
  status decks rebuilt by hand before every review.

## Narrative
- **The shift:** product cybersecurity has become a board-level obligation. NIS2 makes management bodies of
  in-scope entities approve and oversee cybersecurity measures, and they can be held liable. The Cyber Resilience
  Act makes it a condition for selling: reporting since 11 Sep 2026, technical file and CE marking from
  11 Dec 2027, fines up to €15 million or 2.5% of global turnover. The Product Liability Directive covers software
  from 9 Dec 2026.
- **Who loses / who wins:** companies that rebuild the picture by hand for every review report
  late, stale numbers and cannot show how decisions were made. Companies with a living record answer the board
  from current data and carry that into tenders and audits.
- **The moment it hurts:** the quarterly board review. The board wants to know where the products stand, what the
  open risks are and what is being done about them. The CISO's team spends two weeks collecting status from
  product teams, spreadsheets and scanner exports. By the meeting the deck is out of date, and nobody can show why
  a risk was accepted last year.
- **Promised land:** readiness for each product is always current. The development lifecycle documents itself as
  teams ship. Each risk has its countermeasure, owner and history, versioned with the release. The board report is
  a view, not a project.
- **The plan:** Understand (portfolio and the laws that apply), Assess (readiness per product), Act (risks get
  countermeasures and owners, versioned), Document (the lifecycle is captured from existing tools, per release).
- **Objections:**
  - "Does this make us compliant?" No tool can. Cyvidence produces the evidence; formal conformity assessment
    stays where the law requires it.
  - "We already have a GRC tool." GRC tools track the organisation. Cyvidence tracks each product
    and release, and can feed the organisational view.
  - "Our consultants already do this." They can work in the same record (partner page).

## Proof inventory
- Available: the regulation and evidence-area matrix (grounded in the official texts), the dated timeline,
  reference to harmonised standards, an illustrative product UI (labelled as illustrative).
- Not available yet: customer names, logos, quotes, measured results. Do not invent them.
- Not allowed without the owner's say: team details, design-partner programme, readiness-scan details.

## Voice
- Calm, exact, senior. Speaks to a security leader who reports to a board, not to a developer or a compliance clerk.
- Use: product, release, readiness, risk, countermeasure, evidence, record, portfolio, the law's own names and dates.
- Avoid: compliant, certified, guarantee, seamless, end-to-end, unlock, empower, single source of truth.
- Board language stays concrete: name the artifact (readiness per product, risk with countermeasure), not
  abstractions like "trust" or "resilience posture".
- Keep "AI" to the places where it changes what the buyer gets.
- Sentence case. No em dashes. No exclamation marks.

## Constraints
- No pricing, fundraising, financials, market sizing, competitor names or team details unless the owner asks.
- No hosting or deployment model (self-hosted, cloud, data residency) for now.
- Never claim certification or compliance. Benefits stay qualitative until pilots give real numbers.
- Do not imply NIS2 applies to every company; say "in-scope entities" or speak of accountability in general.
- Tool names in integrations are examples, never claims of shipped integrations.
- Regulation dates must match the official texts.

## Pages and CTA
- **Home:** CISO and CIO at manufacturers and software companies. Spine below.
- **Partners** (planned, moved off the homepage): security consultancies, auditors, testing labs. Linked from
  the footer until the page exists.
- **For leadership** (idea, later): a board-facing page or one-page brief the CISO can forward.
- **Primary CTA:** Book a walkthrough. Opens a form (name, company, work email, role, optional note); not
  connected to a backend yet, sending only shows the confirmation. Used in the hero and the final panel.
- **Secondary:** See how it works (anchor).
- **Nav:** Log in, linking to the product at app.cyvidence.com.

## Imagery
- All marketing images are generated in Figma, in the file "Cyvidence Marketing Imagery" (team folder), never
  with other tools. Look: monochrome graphite and silver, Apple-like studio light, no text or logos in images.
- Export from Figma, convert to WebP (max 1920 px wide), save under `src/assets/images/`.
- Product screens stay real UI built in code (hero portfolio, product record, release timeline), not pictures.
- Current use: quarterly review (security leader at dusk), Who it is for (industrial facility, portfolio network),
  final call to action (glass waves, light mode only). The hero shows the product, not a picture.

## Homepage outline (v2, live)

| # | Section | Reader's question | Format |
|---|---|---|---|
| 1 | Hero | What is this, is it for me? | Dark split: claim left, angled portfolio view right, cropped by the edge |
| 2 | The shift | Why now? | Light section: statement plus compact dated timeline |
| 3 | The moment it hurts | Do you get my situation? | Short text-led scene |
| 4 | Promised land | What would good look like? | One product record, shown large |
| 5 | How it works | How do I get there? | Numbered sequence of four steps; integrations diagram inside step 4 |
| 6 | Why it is different | Why not my current way? | The regulation matrix |
| 7 | Objections | Will it fit how we work? | Three short questions and answers, no cards |
| 8 | Who it is for | Which version is me? | Two short columns |
| 9 | Call to action | What next? | Dark panel, one button |

**1. Hero**
- Headline: Know where every product stands on cybersecurity
- Subhead: Cyvidence is the system of record for product cybersecurity. Built for CISOs and CIOs who answer to
  the board for products sold in the EU.
- Badge: The Cyber Resilience Act applies in full in N days
- Buttons: Book a walkthrough (primary, opens the form), See how it works

**2. The shift**
- Headline: Product cybersecurity is now a board-level obligation
- Body: Under NIS2, management bodies approve cybersecurity measures and can be held liable for them. The Cyber
  Resilience Act makes it a condition for selling in the EU, with fines up to €15 million or 2.5% of global
  turnover. From December 2026, software falls under product liability.
- Visual: compact timeline of the dated milestones.
- Bridge: So the board asks. The question is how long the answer takes.

**3. The moment it hurts**
- Headline: The board review is in two weeks. The answer is spread across your product teams.
- Body: Where does each product stand? Which risks are open, and what are we doing about them? Your team collects
  status from product teams, spreadsheets and scanner exports. By the meeting the deck is out of date, and nobody
  can show why a risk was accepted last year.
- Bridge: Now picture the same review with the record already in place.

**4. Promised land**
- Headline: Readiness that is current on the day you are asked
- Body: For each product and release you see which laws apply, where it falls short, which risks are open and the
  countermeasure behind each one. The history is there too, version by version. The board report is a view, not
  a project.
- Visual: one product record (illustrative data, labelled).

**5. How it works**
- 01 Understand: your products, versions and components, with the EU laws that apply to each.
- 02 Assess: readiness per product and law. AI cross-checks your evidence against the templates and flags gaps;
  your people decide.
- 03 Act: each risk gets a countermeasure, an owner and a priority by deadline. Decisions are versioned, so you can
  show later why a risk was accepted.
- 04 Document: the development lifecycle documents itself. Requirements, scan results, SBOMs, tests and releases
  flow in from the tools teams already use, tied to the right product and release.
  Visual: the integrations diagram (tool names are examples).
- Bridge: This scales because the laws overlap more than they appear to.

**6. Why it is different**
- Headline: Eight laws draw on the same twelve kinds of evidence
- Body: Each regulation asks for its own mix. Cyvidence keeps one evidence base per release and maps it to each
  law, so teams document once instead of once per regulation.
- Visual: the existing matrix. Remove the three "simplifier" cards below it.
- Bridge: A few questions usually come next.

**7. Objections**
- Headline: Questions security leaders ask us
- Does this make us compliant? / We already have a GRC tool. / Can our security partner work in it?
  Answers as in the Narrative section.

**8. Who it is for**
- Connected-product manufacturers: machines, gateways, building and energy systems.
- Software companies selling into the EU, including suppliers to banks and insurers.
- Footer link: Security partners.

**9. Call to action**
- Headline: See your portfolio the way your board will
- Body: A short walkthrough with a sample portfolio: readiness, open risks and the evidence behind them.
- Button: Book a walkthrough
