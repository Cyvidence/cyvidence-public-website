// All public copy and data for the homepage lives here, so text edits never touch layout code.

export const site = {
  name: "Cyvidence",
  // TODO(owner): confirm the public contact address before launch.
  contactEmail: "hello@cyvidence.com",
};

export const mailto = (subject: string) =>
  `mailto:${site.contactEmail}?subject=${encodeURIComponent(subject)}`;

export type CategoryId = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12;

export const categories: { id: CategoryId; name: string; short: string; core: boolean }[] = [
  { id: 1, name: "Product identity and scope", short: "Scope", core: true },
  { id: 2, name: "Architecture and components", short: "Architecture and SBOM", core: true },
  { id: 3, name: "Risk and threat assessment", short: "Risk and threats", core: true },
  { id: 4, name: "Security requirements and controls", short: "Security controls", core: true },
  { id: 5, name: "Engineering and build integrity", short: "Build integrity", core: false },
  { id: 6, name: "Verification and testing", short: "Testing", core: true },
  { id: 7, name: "Vulnerabilities and incidents", short: "Vulnerabilities", core: true },
  { id: 8, name: "Updates and lifecycle support", short: "Updates and support", core: true },
  { id: 9, name: "Suppliers and dependencies", short: "Suppliers", core: false },
  { id: 10, name: "AI and safety assurance", short: "AI and safety", core: false },
  { id: 11, name: "Conformity and regulatory files", short: "Conformity files", core: true },
  { id: 12, name: "Governance and independent assurance", short: "Governance", core: true },
];

export const regulations: { id: string; name: string; short: string; question: string; uses: CategoryId[] }[] = [
  {
    id: "cra",
    short: "CRA",
    name: "Cyber Resilience Act",
    question: "Is this digital product secure, and can its vulnerabilities be managed throughout its support period?",
    uses: [1, 2, 3, 4, 5, 6, 7, 8, 9, 11, 12],
  },
  {
    id: "red",
    short: "RED",
    name: "Radio Equipment Directive",
    question: "Does covered radio equipment protect networks, personal data and users against fraud?",
    uses: [1, 2, 3, 4, 6, 11, 12],
  },
  {
    id: "machinery",
    short: "Machinery Reg.",
    name: "Machinery Regulation",
    question: "Can cyber interference compromise machinery safety or control functions?",
    uses: [1, 2, 3, 4, 5, 6, 8, 10, 11, 12],
  },
  {
    id: "pld",
    short: "Product Liability",
    name: "Product Liability Directive",
    question: "What happened, was the product defective, and what evidence can be produced?",
    uses: [1, 2, 3, 4, 5, 6, 7, 8, 10, 12],
  },
  {
    id: "ai-act",
    short: "AI Act",
    name: "AI Act",
    question: "Does a qualifying AI system meet risk, data, transparency, robustness and oversight requirements?",
    uses: [1, 2, 3, 4, 5, 6, 8, 10, 11, 12],
  },
  {
    id: "data-act",
    short: "Data Act",
    name: "Data Act",
    question: "Can users access the data their connected product generates, without compromising its security?",
    uses: [1, 2, 3, 4, 9, 11, 12],
  },
  {
    id: "nis2",
    short: "NIS2",
    name: "NIS2",
    question: "Does the organisation manage cybersecurity risks, suppliers, incidents and continuity adequately?",
    uses: [5, 7, 8, 9, 12],
  },
  {
    id: "dora",
    short: "DORA",
    name: "DORA",
    question: "Does a financial entity manage ICT risk, third parties, incidents and resilience testing?",
    uses: [5, 6, 7, 8, 9, 12],
  },
];

// Key application dates. Status (applies / upcoming) is computed at runtime.
export const timeline: { date: string; law: string; what: string }[] = [
  { date: "2025-08-01", law: "Radio Equipment Directive", what: "Cybersecurity requirements for wireless products" },
  { date: "2026-09-11", law: "Cyber Resilience Act", what: "24 h and 72 h vulnerability and incident reporting" },
  { date: "2026-12-09", law: "Product Liability Directive", what: "Software and AI become products under liability rules" },
  { date: "2027-01-20", law: "Machinery Regulation", what: "Protection against corruption and cyber interference" },
  { date: "2027-12-02", law: "AI Act", what: "Obligations for stand-alone high-risk AI systems" },
  { date: "2027-12-11", law: "Cyber Resilience Act", what: "Full application: technical file and CE marking" },
  { date: "2028-08-02", law: "AI Act", what: "High-risk AI embedded in regulated products" },
];

// Date the Cyber Resilience Act applies in full. Drives the hero countdown.
export const CRA_FULL_APPLICATION = "2027-12-11";

// Tool categories developers already use. Names are illustrative examples, not a list of shipped integrations.
export const toolGroups = [
  { group: "Code and pipelines", tools: ["GitHub", "GitLab", "Azure DevOps"] },
  { group: "Security scanning", tools: ["Aikido", "Snyk", "SonarQube"] },
  { group: "SBOM and components", tools: ["CycloneDX", "SPDX", "Dependency-Track"] },
  { group: "Work and documentation", tools: ["Jira", "Confluence", "SharePoint"] },
];

// ---------------------------------------------------------------------------
// Homepage copy. The storyline and its reasoning live in WEBSITE.md; change it there first.
// ---------------------------------------------------------------------------

export const CTA = { label: "Book a walkthrough" };
export const APP_URL = "https://app.cyvidence.com";
export const LOGIN_LABEL = "Log in";
export const PARTNER_SUBJECT = "Partnership";

export const hero = {
  title: "Know where every product stands on cybersecurity",
  lead: "Cyvidence is the system of record for product cybersecurity. Built for CISOs and CIOs who answer to the board for products sold in the EU.",
  secondary: "See how it works",
};

export const shift = {
  eyebrow: "Why now",
  title: "Product cybersecurity is now a board-level obligation",
  lead: "Under NIS2, management bodies approve cybersecurity measures and can be held liable for them. The Cyber Resilience Act makes it a condition for selling in the EU, with fines up to €15 million or 2.5% of global turnover. From December 2026, software falls under product liability.",
  note: "Key application dates. Scope depends on the product and the company; always check the official texts.",
  bridge: "So the board asks. The question is how long the answer takes.",
};

export const moment = {
  eyebrow: "The quarterly review",
  title: "The board review is in two weeks. The answer is spread across your product teams.",
  questions: ["Where does each product stand?", "Which risks are open, and what are we doing about them?"],
  body: "Your team collects status from product teams, spreadsheets and scanner exports. By the meeting the deck is out of date, and nobody can show why a risk was accepted last year.",
  bridge: "Now picture the same review with the record already in place.",
};

export const promised = {
  eyebrow: "With Cyvidence",
  title: "Readiness that is current on the day you are asked",
  body: "For each product and release you see which laws apply, where it falls short, which risks are open and the countermeasure behind each one. The history is there too, version by version.",
  kicker: "The board report becomes a view, not a project.",
};

export const how = {
  eyebrow: "How it works",
  title: "From scattered status to a record that keeps itself",
  steps: [
    {
      verb: "Understand",
      text: "Your products, versions and components, with the EU laws that apply to each.",
    },
    {
      verb: "Assess",
      text: "Readiness per product and law. AI cross-checks your evidence against the templates and flags gaps; your people decide.",
    },
    {
      verb: "Act",
      text: "Each risk gets a countermeasure, an owner and a priority by deadline. Decisions are versioned, so you can show later why a risk was accepted.",
    },
    {
      verb: "Document",
      text: "The development lifecycle documents itself. Requirements, scan results, SBOMs, tests and releases flow in from the tools teams already use, tied to the right product and release.",
    },
  ],
  toolsNote: "Tool names are examples of what teams use today.",
  bridge: "This scales because the laws overlap more than they appear to.",
};

export const different = {
  eyebrow: "Why it is different",
  title: "Eight laws draw on the same twelve kinds of evidence",
  lead: "Each regulation asks for its own mix. Cyvidence keeps one evidence base per release and maps it to each law, so teams document once instead of once per regulation.",
  bridge: "A few questions usually come next.",
};

export const objections = {
  title: "Questions security leaders ask us",
  items: [
    {
      q: "Does this make us compliant?",
      a: "No tool can. Cyvidence produces the evidence and shows where it falls short. Formal conformity assessment stays where the law requires it.",
    },
    {
      q: "We already have a GRC tool.",
      a: "GRC tools track the organisation. Cyvidence tracks each product and release, and can feed the organisational view.",
    },
    {
      q: "Can our security partner work in it?",
      a: "Yes. Consultancies and auditors review and sign off in the same record, tied to the product version they covered.",
    },
  ],
};

export const audiences = {
  title: "Who it is for",
  items: [
    {
      title: "Connected-product manufacturers",
      image: "manufacturer" as const,
      text: "Machines, gateways, building and energy systems. Firmware, apps and cloud services in one portfolio.",
      chips: ["Industrial machinery", "Automation", "Building technology", "Energy", "Marine", "Medical devices"],
    },
    {
      title: "Software companies selling into the EU",
      image: "software" as const,
      text: "SaaS, apps and platforms that fall under the same rules, including suppliers to banks and insurers.",
      chips: ["SaaS platforms", "Mobile and desktop apps", "IoT and cloud platforms", "Embedded software"],
    },
  ],
};

export const finalCta = {
  title: "See your portfolio the way your board will",
  body: "A short walkthrough with a sample portfolio: readiness, open risks and the evidence behind them.",
};

// The walkthrough request form. Not connected to a backend yet: submitting shows the confirmation only.
export const walkthrough = {
  title: "Book a walkthrough",
  description: "We show Cyvidence with a sample portfolio and answer your questions. Leave your details and we will email you to find a time.",
  fields: {
    name: "Name",
    email: "Work email",
    company: "Company",
    role: "Role",
    rolePlaceholder: "e.g. CISO, CIO, Head of product security",
    note: "What would you like to see?",
    notePlaceholder: "Optional",
  },
  submit: "Send request",
  sentTitle: "Request sent",
  sentBody: (name: string) => `Thanks${name ? `, ${name}` : ""}. We will email you to find a time for the walkthrough.`,
  close: "Close",
};

export const footer = {
  tagline: "The system of record for product cybersecurity.",
  columns: [
    {
      title: "Product",
      links: [
        { label: "Why now", href: "#why-now" },
        { label: "How it works", href: "#how" },
        { label: "Regulations", href: "#regulations" },
        { label: "Who it is for", href: "#who" },
      ],
    },
    {
      title: "Company",
      links: [
        { label: "Security partners", href: mailto(PARTNER_SUBJECT) },
        { label: "Contact", href: `mailto:${site.contactEmail}` },
        { label: LOGIN_LABEL, href: APP_URL },
      ],
    },
  ],
  disclaimer:
    "Cyvidence helps companies that build digital products understand, improve and prove their cybersecurity. It does not replace formal conformity assessment where the law requires one.",
  backToTop: "Back to top",
};
