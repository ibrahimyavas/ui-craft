import * as React from "react";
import { CheckCircle, Clock, EnvelopeSimple, MapPin, Phone } from "@phosphor-icons/react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Field } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { SegmentedControl } from "@/components/ui/segmented-control";
import { BlockShell, SectionHeading } from "./block-shell";

export interface ContactMessage {
  name: string;
  email: string;
  topic: string;
  budget: string;
  message: string;
}

export interface ContactSplitProps {
  eyebrow?: React.ReactNode;
  title?: React.ReactNode;
  description?: React.ReactNode;
  details?: { icon: React.ReactNode; label: string; value: React.ReactNode }[];
  topics?: string[];
  budgets?: string[];
  onSubmit?: (message: ContactMessage) => void | Promise<void>;
}

/** Contact details on one side, a short project brief form on the other. */
export function ContactSplit({
  eyebrow = "Contact",
  title = "Tell us about the project.",
  description = "A few lines is enough. We reply within two working days, usually with questions.",
  details = [
    { icon: <EnvelopeSimple weight="bold" />, label: "Email", value: <a href="mailto:studio@halic.design" className="underline decoration-line-strong underline-offset-4 hover:decoration-fg">studio@halic.design</a> },
    { icon: <Phone weight="bold" />, label: "Phone", value: "+90 212 555 01 42" },
    { icon: <MapPin weight="bold" />, label: "Studio", value: "Kuzguncuk Cd. 18, Üsküdar, Istanbul" },
    { icon: <Clock weight="bold" />, label: "Hours", value: "Mon–Fri, 09:30–18:00" },
  ],
  topics = ["New building", "Renovation", "Interior", "Competition", "Something else"],
  budgets = ["< €50k", "€50–200k", "€200k+", "Not sure"],
  onSubmit,
}: ContactSplitProps) {
  const [form, setForm] = React.useState<ContactMessage>({ name: "", email: "", topic: "", budget: budgets[1] ?? "", message: "" });
  const [state, setState] = React.useState<"idle" | "sending" | "sent">("idle");
  const set = <K extends keyof ContactMessage>(k: K) => (v: ContactMessage[K]) => setForm((f) => ({ ...f, [k]: v }));

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setState("sending");
    await (onSubmit?.(form) ?? new Promise((r) => setTimeout(r, 900)));
    setState("sent");
  }

  return (
    <BlockShell>
      <div className="grid gap-14 @4xl:grid-cols-[1fr_1.3fr] @4xl:gap-20">
        <div className="flex flex-col gap-10">
          <SectionHeading eyebrow={eyebrow} title={title} description={description} />
          <dl className="flex flex-col divide-y divide-line border-y border-line">
            {details.map((d) => (
              <div key={d.label} className="flex items-start gap-4 py-4">
                <span className="mt-0.5 text-fg-muted [&_svg]:size-4">{d.icon}</span>
                <dt className="w-16 shrink-0 text-[13px] text-fg-muted">{d.label}</dt>
                <dd className="text-sm text-fg">{d.value}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="rounded-xl border border-line bg-surface p-6 @3xl:p-8">
          {state === "sent" ? (
            <div className="flex min-h-80 flex-col items-center justify-center gap-3 text-center">
              <CheckCircle weight="fill" className="size-8 text-ink-green" />
              <p className="font-serif text-3xl tracking-[-0.02em] text-fg">Thank you, {form.name.split(" ")[0] || "we got it"}.</p>
              <p className="max-w-xs text-sm text-fg-muted">We'll reply to {form.email || "your email"} within two working days.</p>
              <Button variant="ghost" className="mt-2" onClick={() => setState("idle")}>
                Send another
              </Button>
            </div>
          ) : (
            <form onSubmit={submit} className="grid gap-5 @2xl:grid-cols-2">
              <Field label="Name" htmlFor="c-name">
                <Input id="c-name" required autoComplete="name" value={form.name} onChange={(e) => set("name")(e.target.value)} />
              </Field>
              <Field label="Email" htmlFor="c-email">
                <Input id="c-email" type="email" required autoComplete="email" value={form.email} onChange={(e) => set("email")(e.target.value)} />
              </Field>
              <Field label="What is it?" htmlFor="c-topic" className="@2xl:col-span-2">
                <Select value={form.topic} onValueChange={set("topic")}>
                  <SelectTrigger id="c-topic">
                    <SelectValue placeholder="Pick one" />
                  </SelectTrigger>
                  <SelectContent>
                    {topics.map((t) => (
                      <SelectItem key={t} value={t}>
                        {t}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </Field>
              <Field label="Rough budget" className="@2xl:col-span-2">
                <SegmentedControl aria-label="Rough budget" fullWidth value={form.budget} onValueChange={set("budget")} options={budgets.map((b) => ({ value: b, label: b }))} />
              </Field>
              <Field label="Message" htmlFor="c-msg" className="@2xl:col-span-2" hint="Site, timeline, anything you already know.">
                <Textarea id="c-msg" required rows={5} value={form.message} onChange={(e) => set("message")(e.target.value)} />
              </Field>
              <div className="flex items-center justify-between gap-4 @2xl:col-span-2">
                <p className="text-xs text-fg-muted">We never share your details.</p>
                <Button type="submit" size="lg" loading={state === "sending"}>
                  Send message
                </Button>
              </div>
            </form>
          )}
        </div>
      </div>
    </BlockShell>
  );
}
