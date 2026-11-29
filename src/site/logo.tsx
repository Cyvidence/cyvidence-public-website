import { cn } from "@/lib/utils";

// Logo concept B ("Verified seal") from the Figma file "Cyvidence Logo Concepts".
// A C drawn as a shield; the dot is the verified point. Follows the current text color.
const SHIELD_C =
  "M207 65L178 96C164 85 147 78 128 74C111 77 95 82 80 89V103C80 138 99 167 128 186C143 176 156 163 167 148L198 173C179 197 155 216 128 230C74 201 40 157 40 103V59C66 44 97 34 128 28C159 34 186 46 207 65Z";

export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="19 24 210 210" className={cn("size-6", className)} fill="currentColor" aria-hidden>
      <path d={SHIELD_C} />
      <circle cx="188" cy="124" r="13" />
    </svg>
  );
}

export function Logo({ className }: { className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-2 text-title-md text-foreground", className)}>
      <LogoMark />
      Cyvidence
    </span>
  );
}
