import * as React from "react";
import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog } from "@/components/ui/dialog";
import { Input, Textarea } from "@/components/ui/form";
import { walkthrough as copy } from "./content";

// "Book a walkthrough" opens this form from anywhere on the page via useWalkthrough().
// It is not connected to a backend yet: sending shows the confirmation and nothing is transmitted.

const WalkthroughContext = React.createContext<() => void>(() => {});
export const useWalkthrough = () => React.useContext(WalkthroughContext);

export function WalkthroughProvider({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = React.useState(false);
  const [sentTo, setSentTo] = React.useState<string | null>(null);

  const onOpenChange = (next: boolean) => {
    setOpen(next);
    if (!next) setTimeout(() => setSentTo(null), 250);
  };

  const submit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const name = String(new FormData(e.currentTarget).get("name") ?? "").trim().split(" ")[0];
    setSentTo(name);
  };

  return (
    <WalkthroughContext.Provider value={() => setOpen(true)}>
      {children}
      <Dialog
        open={open}
        onOpenChange={onOpenChange}
        title={sentTo === null ? copy.title : copy.sentTitle}
        description={sentTo === null ? copy.description : undefined}
      >
        {sentTo === null ? (
          <form onSubmit={submit} className="flex flex-col gap-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <Input name="name" label={copy.fields.name} autoComplete="name" required />
              <Input name="company" label={copy.fields.company} autoComplete="organization" required />
            </div>
            <Input name="email" type="email" label={copy.fields.email} autoComplete="email" required />
            <Input name="role" label={copy.fields.role} placeholder={copy.fields.rolePlaceholder} autoComplete="organization-title" />
            <Textarea name="note" label={copy.fields.note} placeholder={copy.fields.notePlaceholder} rows={3} />
            <Button type="submit" size="lg" className="mt-2">
              {copy.submit}
            </Button>
          </form>
        ) : (
          <div className="flex flex-col items-start gap-6">
            <span className="flex size-10 items-center justify-center rounded-full bg-success-subtle">
              <Check className="size-5 text-success" aria-hidden />
            </span>
            <p className="text-body-md text-muted-foreground text-pretty">{copy.sentBody(sentTo)}</p>
            <Button variant="outline" onClick={() => onOpenChange(false)}>
              {copy.close}
            </Button>
          </div>
        )}
      </Dialog>
    </WalkthroughContext.Provider>
  );
}
