import { useState } from "react";
import { ArrowDown, ArrowRight, ArrowUp, CalendarClock, Check } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button, ButtonLink } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import {
  APP_URL,
  CRA_FULL_APPLICATION,
  CTA,
  LOGIN_LABEL,
  audiences,
  categories,
  different,
  finalCta,
  footer,
  hero,
  how,
  site,
  moment,
  objections,
  promised,
  regulations,
  shift,
  timeline,
  toolGroups,
} from "./content";
import { SoftwareVisual } from "./release-timeline";
import { HeroMock } from "./hero-mock";
import { Logo } from "./logo";
import { ProductRecord } from "./product-record";
import { useWalkthrough } from "./walkthrough";
// Imagery is generated in Figma (file "Cyvidence Marketing Imagery") and exported as WebP. See WEBSITE.md.
import boardReviewImg from "@/assets/images/board-review.webp";
import ctaWavesImg from "@/assets/images/cta-waves.webp";
import manufacturerImg from "@/assets/images/manufacturer.webp";
import softwareImg from "@/assets/images/software.webp";

const audienceImages = { manufacturer: manufacturerImg, software: softwareImg } as const;

// Section order and copy follow the homepage outline in WEBSITE.md. Each section answers one reader question
// and ends with a bridge line that sets up the next one.

function Eyebrow({ children, className }: { children: string; className?: string }) {
  return <p className={cn("text-label-md text-muted-foreground", className)}>{children}</p>;
}

function Bridge({ children, className }: { children: string; className?: string }) {
  return (
    <p className={cn("mt-16 flex items-center gap-2 text-label-md text-muted-foreground md:mt-20", className)}>
      <ArrowDown className="size-4" aria-hidden />
      {children}
    </p>
  );
}

function daysUntil(date: string) {
  const ms = new Date(date + "T00:00:00").getTime() - Date.now();
  return Math.ceil(ms / 86_400_000);
}

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const fmtDate = (iso: string) => {
  const d = new Date(iso + "T00:00:00");
  return `${MONTHS[d.getMonth()]} ${d.getFullYear()}`;
};

export function Nav() {
  return (
    <header className="dark sticky top-0 z-50 border-b border-border text-foreground backdrop-blur-xl [background:color-mix(in_srgb,var(--background)_82%,transparent)]">
      <div className="container-page flex h-16 items-center gap-8">
        <a href="#top" aria-label="Cyvidence home">
          <Logo />
        </a>
        <nav className="hidden items-center gap-6 md:flex" aria-label="Main">
          {footer.columns[0].links.map((l) => (
            <a key={l.href} href={l.href} className="text-label-md text-muted-foreground transition-colors hover:text-foreground">
              {l.label}
            </a>
          ))}
        </nav>
        <ButtonLink href={APP_URL} size="sm" variant="outline" className="ml-auto">
          {LOGIN_LABEL}
        </ButtonLink>
      </div>
    </header>
  );
}

// 1. What is this, is it for me? Dark split hero: the claim on the left, the real portfolio view on the right,
// angled into the page and cropped by the viewport edge, lit from behind.
export function Hero() {
  const days = daysUntil(CRA_FULL_APPLICATION);
  const openWalkthrough = useWalkthrough();
  return (
    <section id="top" className="dark relative isolate -mt-16 overflow-hidden bg-background pt-16 text-foreground">
      <div className="container-page grid items-center gap-14 pt-16 pb-20 md:pt-24 lg:min-h-[min(calc(100svh-4rem),880px)] lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-12 lg:py-24">
        <div className="flex flex-col items-start">
          <Badge variant="outline" className="mb-8 h-7 gap-1.5 px-3 text-label-sm">
            <CalendarClock aria-hidden />
            {days > 0 ? `The Cyber Resilience Act applies in full in ${days} days` : "The Cyber Resilience Act now applies in full"}
          </Badge>
          <h1 className="text-heading-md sm:text-heading-lg xl:text-heading-xl text-balance">{hero.title}</h1>
          <p className="mt-6 max-w-md text-body-lg text-muted-foreground text-pretty">{hero.lead}</p>
          <div className="mt-10 flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
            <Button size="lg" onClick={openWalkthrough}>
              {CTA.label}
              <ArrowRight />
            </Button>
            <ButtonLink href="#how" size="lg" variant="ghost">
              {hero.secondary}
            </ButtonLink>
          </div>
        </div>
        <div className="relative lg:w-[880px] lg:[perspective:2400px]">
          <div
            aria-hidden
            className="pointer-events-none absolute -inset-x-24 -inset-y-32 -z-10 bg-[radial-gradient(closest-side,color-mix(in_srgb,var(--foreground)_14%,transparent),transparent)]"
          />
          <div className="lg:origin-left lg:[transform:rotateY(-16deg)_rotateX(5deg)]">
            <HeroMock />
          </div>
        </div>
      </div>
    </section>
  );
}

// 2. Why now? One statement and the dated milestones behind it.
export function Shift() {
  return (
    <section id="why-now" className="border-b border-border bg-muted/50 py-24 md:py-32">
      <div className="container-page">
        <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-20">
          <div className="flex flex-col gap-4">
            <Eyebrow>{shift.eyebrow}</Eyebrow>
            <h2 className="text-heading-md md:text-heading-lg text-balance">{shift.title}</h2>
          </div>
          <p className="text-body-lg text-muted-foreground text-pretty lg:pt-10">{shift.lead}</p>
        </div>

        <ol className="mt-16 grid border-t border-border sm:grid-cols-2 lg:grid-cols-7">
          {timeline.map((t) => {
            const now = daysUntil(t.date) <= 0;
            return (
              <li key={t.date + t.law} className="relative flex flex-col gap-2 border-b border-border py-5 pr-4 lg:border-b-0 lg:pt-6">
                <span
                  className={cn(
                    "absolute -top-[5px] left-0 hidden size-2.5 rounded-full lg:block",
                    now ? "bg-foreground" : "border border-muted-foreground bg-background",
                  )}
                  aria-hidden
                />
                <time dateTime={t.date} className={cn("text-code-sm", now ? "text-foreground" : "text-muted-foreground")}>
                  {fmtDate(t.date)}
                  {now && <span className="ml-2 text-success">applies</span>}
                </time>
                <p className="text-label-md">{t.law}</p>
                <p className="text-body-sm text-muted-foreground">{t.what}</p>
              </li>
            );
          })}
        </ol>
        <p className="mt-6 text-caption text-muted-foreground">{shift.note}</p>
        <Bridge>{shift.bridge}</Bridge>
      </div>
    </section>
  );
}

// 3. Do you get my situation? A text-led scene, no product.
export function Moment() {
  return (
    <section id="problem" className="py-24 md:py-32">
      <div className="container-page grid items-center gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-16">
        <div>
          <Eyebrow>{moment.eyebrow}</Eyebrow>
          <h2 className="mt-4 text-heading-md md:text-heading-lg text-balance">{moment.title}</h2>
          <div className="mt-10 flex flex-col gap-2 border-l-2 border-foreground pl-6">
            {moment.questions.map((q) => (
              <p key={q} className="text-heading-sm text-balance">
                {q}
              </p>
            ))}
          </div>
          <p className="mt-10 text-body-lg text-muted-foreground text-pretty">{moment.body}</p>
          <Bridge>{moment.bridge}</Bridge>
        </div>
        <img
          src={boardReviewImg}
          alt="A security leader reviewing a status dashboard in an office at dusk"
          width={1536}
          height={864}
          loading="lazy"
          decoding="async"
          className="aspect-[4/3] w-full rounded-3xl object-cover object-[60%_center] shadow-lg"
        />
      </div>
    </section>
  );
}

// 4. What would good look like? One product record, shown large.
export function PromisedLand() {
  return (
    <section id="record" className="bg-muted/50 py-24 md:py-32">
      <div className="container-page grid items-center gap-12 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-20">
        <div className="flex flex-col gap-5">
          <Eyebrow>{promised.eyebrow}</Eyebrow>
          <h2 className="text-heading-md md:text-heading-lg text-balance">{promised.title}</h2>
          <p className="text-body-lg text-muted-foreground text-pretty">{promised.body}</p>
          <p className="text-title-lg">{promised.kicker}</p>
        </div>
        <ProductRecord />
      </div>
    </section>
  );
}

// 5. How do I get there? A numbered sequence; step 4 shows the lifecycle documenting itself.
export function HowItWorks() {
  return (
    <section id="how" className="py-24 md:py-32">
      <div className="container-page">
        <div className="mb-14 flex max-w-2xl flex-col gap-4">
          <Eyebrow>{how.eyebrow}</Eyebrow>
          <h2 className="text-heading-md md:text-heading-lg text-balance">{how.title}</h2>
        </div>

        <div className="grid grid-cols-[minmax(0,1fr)] gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-20">
          <ol className="flex flex-col">
            {how.steps.map((s, i) => (
              <li key={s.verb} className="grid grid-cols-[48px_minmax(0,1fr)] gap-4 border-t border-border py-6">
                <span className="text-code-sm text-muted-foreground">0{i + 1}</span>
                <div className="flex flex-col gap-2">
                  <h3 className="text-title-lg">{s.verb}</h3>
                  <p className="text-body-md text-muted-foreground text-pretty">{s.text}</p>
                </div>
              </li>
            ))}
          </ol>

          <div className="flex flex-col gap-4 lg:sticky lg:top-24 lg:self-start">
            <p className="text-label-md text-muted-foreground">04 Document, as teams ship</p>
            <SoftwareVisual />
            <div className="flex flex-wrap gap-1.5">
              {toolGroups.flatMap((g) => g.tools).map((t) => (
                <Badge key={t} variant="secondary">
                  {t}
                </Badge>
              ))}
            </div>
            <p className="text-caption text-muted-foreground">{how.toolsNote}</p>
          </div>
        </div>
        <Bridge>{how.bridge}</Bridge>
      </div>
    </section>
  );
}

// 6. Why not my current way? The regulation and evidence-area matrix.
export function Regulations() {
  const [hover, setHover] = useState<{ row?: string; col?: number }>({});
  const colCount = (id: number) => regulations.filter((r) => r.uses.includes(id as never)).length;
  return (
    <section id="regulations" className="bg-muted/50 py-24 md:py-32">
      <div className="container-page">
        <div className="mb-12 flex max-w-2xl flex-col gap-4 md:mb-16">
          <Eyebrow>{different.eyebrow}</Eyebrow>
          <h2 className="text-heading-md md:text-heading-lg text-balance">{different.title}</h2>
          <p className="text-body-lg text-muted-foreground text-pretty">{different.lead}</p>
        </div>

        <div className="overflow-x-auto rounded-3xl border border-border bg-card shadow-lg" onMouseLeave={() => setHover({})}>
          <table className="w-full min-w-[800px] border-collapse md:min-w-[920px] text-left">
            <caption className="sr-only">Evidence areas each EU regulation draws on</caption>
            <thead>
              <tr>
                <th scope="col" className="sticky left-0 z-10 bg-card p-4 align-bottom text-label-sm text-muted-foreground">
                  <span className="md:hidden">Law</span>
                  <span className="hidden md:inline">Regulation</span>
                </th>
                {categories.map((c) => (
                  <th
                    key={c.id}
                    scope="col"
                    title={c.name}
                    onMouseEnter={() => setHover({ col: c.id })}
                    className={cn("h-48 w-14 px-1 pb-4 align-bottom transition-colors", hover.col === c.id && "bg-accent")}
                  >
                    <div className="mx-auto flex flex-col items-center gap-2">
                      <span className="text-label-sm whitespace-nowrap [writing-mode:vertical-rl] rotate-180">{c.short}</span>
                      <span className="text-code-sm text-muted-foreground">{String(c.id).padStart(2, "0")}</span>
                    </div>
                  </th>
                ))}
                <th scope="col" className="px-4 pb-4 align-bottom text-right text-label-sm text-muted-foreground">
                  Areas
                </th>
              </tr>
            </thead>
            <tbody>
              {regulations.map((r) => (
                <tr key={r.id} className="border-t border-border" onMouseEnter={() => setHover({ row: r.id })}>
                  <th
                    scope="row"
                    title={r.question}
                    className={cn(
                      "sticky left-0 z-10 bg-card px-4 py-3 text-label-md whitespace-nowrap transition-colors",
                      hover.row === r.id && "bg-accent",
                    )}
                  >
                    <span className="md:hidden">{r.short}</span>
                    <span className="hidden md:inline">{r.name}</span>
                  </th>
                  {categories.map((c) => {
                    const on = r.uses.includes(c.id);
                    const lit = hover.row === r.id || hover.col === c.id;
                    return (
                      <td
                        key={c.id}
                        onMouseEnter={() => setHover({ row: r.id, col: c.id })}
                        className={cn("h-12 text-center transition-colors", lit && "bg-accent")}
                      >
                        <span
                          aria-label={on ? "Required" : "Not required"}
                          className={cn(
                            "inline-block rounded-full transition-transform",
                            on ? "size-3 bg-primary" : "size-1.5 bg-border",
                            on && lit && "scale-125",
                          )}
                        />
                      </td>
                    );
                  })}
                  <td className={cn("px-4 text-right text-code-sm text-muted-foreground", hover.row === r.id && "bg-accent")}>
                    {r.uses.length}
                  </td>
                </tr>
              ))}
              <tr className="border-t border-border">
                <th scope="row" className="sticky left-0 z-10 bg-card px-4 py-3 text-label-sm text-muted-foreground">
                  <span className="md:hidden">Used by</span>
                  <span className="hidden md:inline">Regulations using it</span>
                </th>
                {categories.map((c) => (
                  <td key={c.id} className={cn("text-center text-code-sm text-muted-foreground", hover.col === c.id && "bg-accent")}>
                    {colCount(c.id)}
                  </td>
                ))}
                <td />
              </tr>
              <tr className="border-t border-border bg-success-subtle">
                <th scope="row" className="sticky left-0 z-10 bg-success-subtle px-4 py-4 text-label-md whitespace-nowrap">
                  <span className="md:hidden">Covered</span>
                  <span className="hidden md:inline">Covered by Cyvidence</span>
                </th>
                {categories.map((c) => (
                  <td key={c.id} className="text-center">
                    <span className="inline-flex size-6 items-center justify-center rounded-full bg-success text-success-foreground">
                      <Check className="size-3.5" aria-label="Covered" />
                    </span>
                  </td>
                ))}
                <td className="px-4 text-right text-label-md text-success">All 12</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="mt-4 text-caption text-muted-foreground">
          <span className="md:hidden">Swipe to see all twelve areas. </span>
          <span className="hidden md:inline">Hover a regulation or an evidence area to trace it. </span>
          Scope depends on the product; Cyvidence shows only what applies to yours.
        </p>
        <Bridge>{different.bridge}</Bridge>
      </div>
    </section>
  );
}

// 7. Will it fit how we work? Plain questions and answers, no cards.
export function Objections() {
  return (
    <section id="questions" className="py-24 md:py-32">
      <div className="container-page grid gap-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-20">
        <h2 className="text-heading-md md:text-heading-lg text-balance">{objections.title}</h2>
        <dl className="flex flex-col">
          {objections.items.map((o) => (
            <div key={o.q} className="grid gap-2 border-t border-border py-6 md:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] md:gap-8">
              <dt className="text-title-md">{o.q}</dt>
              <dd className="text-body-md text-muted-foreground text-pretty">{o.a}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

// 8. Which version is me? Two short columns.
export function Audiences() {
  return (
    <section id="who" className="border-t border-border py-24">
      <div className="container-page">
        <Eyebrow className="mb-10">{audiences.title}</Eyebrow>
        <div className="grid gap-12 md:grid-cols-2 md:gap-16">
          {audiences.items.map((a) => (
            <div key={a.title} className="flex flex-col gap-4">
              <img
                src={audienceImages[a.image]}
                alt=""
                width={1200}
                height={675}
                loading="lazy"
                decoding="async"
                className="mb-2 aspect-[16/9] w-full rounded-2xl object-cover"
              />
              <h3 className="text-heading-sm text-balance">{a.title}</h3>
              <p className="text-body-lg text-muted-foreground text-pretty">{a.text}</p>
              <div className="flex flex-wrap gap-2">
                {a.chips.map((c) => (
                  <Badge key={c} variant="outline" className="h-7 px-3 text-label-sm">
                    {c}
                  </Badge>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// 9. What next?
export function FinalCta() {
  const openWalkthrough = useWalkthrough();
  return (
    <section className="pb-24">
      <div className="container-page">
        <div className="relative isolate flex flex-col items-center overflow-hidden rounded-4xl bg-primary px-6 py-16 text-center text-primary-foreground md:py-24">
          <img
            src={ctaWavesImg}
            alt=""
            width={1920}
            height={640}
            loading="lazy"
            decoding="async"
            className="absolute inset-0 -z-10 size-full object-cover object-right opacity-60 dark:hidden"
          />
          <h2 className="max-w-3xl text-heading-md md:text-heading-lg text-balance">{finalCta.title}</h2>
          <p className="mt-5 max-w-xl text-body-lg opacity-75 text-pretty">{finalCta.body}</p>
          <Button
            size="lg"
            onClick={openWalkthrough}
            className="mt-10 bg-primary-foreground text-primary hover:bg-primary-foreground/90"
          >
            {CTA.label}
            <ArrowRight />
          </Button>
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-border bg-muted/40">
      <div className="container-page grid gap-12 py-16 md:grid-cols-[minmax(0,2fr)_minmax(0,1fr)_minmax(0,1fr)] md:gap-8">
        <div className="flex flex-col gap-4">
          <Logo />
          <p className="max-w-xs text-body-md text-muted-foreground">{footer.tagline}</p>
          <a
            href={`mailto:${site.contactEmail}`}
            className="self-start text-label-md text-foreground underline-offset-4 hover:underline"
          >
            {site.contactEmail}
          </a>
        </div>
        {footer.columns.map((col) => (
          <nav key={col.title} aria-label={col.title} className="flex flex-col gap-4">
            <p className="text-label-md text-foreground">{col.title}</p>
            <ul className="flex flex-col gap-3">
              {col.links.map((l) => (
                <li key={l.label}>
                  <a href={l.href} className="text-body-sm text-muted-foreground transition-colors hover:text-foreground">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>
      <div className="border-t border-border">
        <div className="container-page flex flex-col gap-4 py-6 md:flex-row md:items-center md:justify-between md:gap-12">
          <p className="max-w-2xl text-caption text-muted-foreground">
            © {new Date().getFullYear()} Cyvidence. {footer.disclaimer}
          </p>
          <a
            href="#top"
            className="inline-flex shrink-0 items-center gap-1.5 text-label-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            <ArrowUp className="size-3.5" aria-hidden />
            {footer.backToTop}
          </a>
        </div>
      </div>
    </footer>
  );
}
