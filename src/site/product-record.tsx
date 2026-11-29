import { History } from "lucide-react";
import { Badge } from "@/components/ui/badge";

// Illustrative single-product record for the "promised land" section. Fictional data.

const laws = [
  { name: "Cyber Resilience Act", short: "CRA", readiness: 78 },
  { name: "Machinery Regulation", short: "MR", readiness: 64 },
  { name: "Radio Equipment Directive", short: "RED", readiness: 91 },
];

type RiskState = "done" | "progress" | "accepted";
const riskBadge: Record<RiskState, { label: string; variant: "success" | "info" | "secondary" }> = {
  done: { label: "Mitigated", variant: "success" },
  progress: { label: "In progress", variant: "info" },
  accepted: { label: "Accepted", variant: "secondary" },
};

const risks: { risk: string; countermeasure: string; meta: string; state: RiskState }[] = [
  {
    risk: "Unsigned firmware updates",
    countermeasure: "Secure boot with signed images",
    meta: "Platform team · due in 3.3",
    state: "progress",
  },
  {
    risk: "Shared default service password",
    countermeasure: "Per-device credentials at commissioning",
    meta: "Field service team · shipped in 3.2",
    state: "done",
  },
  {
    risk: "Third-party library with a known flaw, not reachable",
    countermeasure: "Upgrade scheduled; exposure analysis attached",
    meta: "Approved by CISO · review in 3.3",
    state: "accepted",
  },
];

const versions = [
  { v: "3.2", note: "Current release", readiness: 78 },
  { v: "3.1", note: "4 risks closed", readiness: 61 },
  { v: "3.0", note: "First assessment", readiness: 42 },
];

export function ProductRecord() {
  return (
    <div
      className="overflow-hidden rounded-3xl border border-border bg-card text-left shadow-xl"
      role="img"
      aria-label="Illustration of a Cyvidence product record: readiness per law, open risks with countermeasures and version history"
    >
      <div className="flex flex-wrap items-start justify-between gap-3 border-b border-border p-5 md:px-6">
        <div>
          <p className="text-caption text-muted-foreground">Northwind Machines · Product record</p>
          <p className="text-title-lg">Machine controller</p>
        </div>
        <Badge variant="outline" className="h-7 px-3 text-label-sm">
          Firmware 3.2
        </Badge>
      </div>

      <div className="grid gap-6 p-5 md:p-6">
        <div className="grid gap-3">
          <p className="text-label-sm text-muted-foreground">Readiness by law</p>
          {laws.map((l) => (
            <div key={l.short} className="grid grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)_40px] items-center gap-3">
              <span className="truncate text-label-md">
                <span className="sm:hidden">{l.short}</span>
                <span className="hidden sm:inline">{l.name}</span>
              </span>
              <div className="h-1.5 overflow-hidden rounded-full bg-muted">
                <div className="h-full rounded-full bg-primary" style={{ width: `${l.readiness}%` }} />
              </div>
              <span className="text-right text-code-sm text-muted-foreground">{l.readiness}%</span>
            </div>
          ))}
        </div>

        <div className="grid gap-1">
          <p className="mb-1 text-label-sm text-muted-foreground">Risks and countermeasures</p>
          {risks.map((r) => {
            const b = riskBadge[r.state];
            return (
              <div key={r.risk} className="flex items-start gap-3 border-t border-border py-3 first:border-0 first:pt-0">
                <div className="min-w-0 flex-1">
                  <p className="text-label-md">{r.risk}</p>
                  <p className="text-body-sm text-muted-foreground">{r.countermeasure}</p>
                  <p className="mt-0.5 text-caption text-muted-foreground">{r.meta}</p>
                </div>
                <Badge variant={b.variant}>{b.label}</Badge>
              </div>
            );
          })}
        </div>

        <div className="rounded-xl bg-muted/60 p-4">
          <p className="mb-3 flex items-center gap-1.5 text-label-sm text-muted-foreground">
            <History className="size-3.5" aria-hidden />
            Version history
          </p>
          <ol className="flex flex-col gap-2 sm:flex-row sm:gap-0">
            {versions.map((v, i) => (
              <li key={v.v} className="flex flex-1 items-baseline gap-2 sm:flex-col sm:gap-0.5">
                <span className={i === 0 ? "text-label-md" : "text-label-md text-muted-foreground"}>{v.v}</span>
                <span className="text-caption text-muted-foreground">
                  {v.note} · {v.readiness}%
                </span>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </div>
  );
}
