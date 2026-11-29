import { Boxes, FileCheck2, GitMerge, ScanSearch } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

// Illustrative release timeline used in "How it works" (step 4, Document). Fictional data.

function Stage({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <div
      className={cn(
        "relative flex min-h-[360px] items-center justify-center overflow-hidden rounded-4xl bg-muted/70 p-4 sm:p-10",
        className,
      )}
      aria-hidden
    >
      <div className="pointer-events-none absolute inset-0 [background-image:radial-gradient(var(--border)_1px,transparent_1px)] [background-size:18px_18px] opacity-70" />
      <div className="relative w-full max-w-md">{children}</div>
    </div>
  );
}

const steps = [
  { icon: GitMerge, title: "Code merged to main", detail: "GitHub" },
  { icon: ScanSearch, title: "Dependency scan, 2 findings triaged", detail: "Aikido" },
  { icon: Boxes, title: "SBOM updated", detail: "CycloneDX" },
  { icon: FileCheck2, title: "Evidence filed for release 2.5", detail: "Cyvidence" },
];

export function SoftwareVisual() {
  return (
    <Stage>
      <div className="rounded-3xl border border-border bg-card p-6 shadow-xl">
        <div className="mb-5 flex items-center justify-between gap-3">
          <div>
            <p className="text-caption text-muted-foreground">Customer portal</p>
            <p className="text-title-md">Release 2.5</p>
          </div>
          <Badge variant="success">Ready to ship</Badge>
        </div>
        <ol className="relative flex flex-col gap-4 before:absolute before:top-3 before:bottom-3 before:left-[15px] before:w-px before:bg-border">
          {steps.map((s, i) => (
            <li key={s.title} className="relative flex items-center gap-3">
              <span
                className={cn(
                  "relative z-10 flex size-8 shrink-0 items-center justify-center rounded-full border border-border bg-card",
                  i === steps.length - 1 && "border-primary bg-primary text-primary-foreground",
                )}
              >
                <s.icon className="size-4" />
              </span>
              <div className="min-w-0 flex-1">
                <p className="truncate text-label-md">{s.title}</p>
                <p className="text-caption text-muted-foreground">{s.detail}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </Stage>
  );
}
