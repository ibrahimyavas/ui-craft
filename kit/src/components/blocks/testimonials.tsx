import * as React from "react";
import { Avatar } from "@/components/ui/avatar";
import { BlockShell, SectionHeading } from "./block-shell";

export interface Testimonial {
  quote: string;
  name: string;
  role: string;
  avatar?: string;
}

export interface TestimonialsProps {
  eyebrow?: React.ReactNode;
  title?: React.ReactNode;
  /** The first one is shown large. */
  items?: Testimonial[];
}

/** One large pull quote and a column of shorter ones. */
export function Testimonials({
  eyebrow = "From the people using it",
  title = "Less chasing, more drawing.",
  items = [
    {
      quote:
        "We used to spend the last Friday of every month on invoices and awkward emails. Now it is twenty minutes, and the reminders go out without anyone having to feel rude about it.",
      name: "Defne Aksoy",
      role: "Partner, Halic Architecture",
    },
    { quote: "The client portal alone was worth it. Nobody asks me for last year's PDFs any more.", name: "Lena Vogel", role: "Founder, Marlow Type Foundry" },
    { quote: "Simple enough that our bookkeeper set it up before I'd finished my coffee.", name: "Arjun Mehta", role: "Orbit Cycles" },
  ],
}: TestimonialsProps) {
  const [lead, ...rest] = items;
  return (
    <BlockShell>
      <div className="flex flex-col gap-14">
        <SectionHeading eyebrow={eyebrow} title={title} />
        <div className="grid gap-10 @4xl:grid-cols-[1.6fr_1fr] @4xl:gap-16">
          {lead && (
            <figure className="flex flex-col gap-8 border-t border-fg pt-8">
              <blockquote className="font-serif text-3xl leading-[1.2] tracking-[-0.02em] text-fg @3xl:text-4xl">
                “{lead.quote}”
              </blockquote>
              <Person {...lead} />
            </figure>
          )}
          <div className="flex flex-col">
            {rest.map((t) => (
              <figure key={t.name} className="flex flex-col gap-5 border-t border-line py-8 first:pt-8">
                <blockquote className="text-[15px] leading-relaxed text-fg-body">“{t.quote}”</blockquote>
                <Person {...t} small />
              </figure>
            ))}
          </div>
        </div>
      </div>
    </BlockShell>
  );
}

function Person({ name, role, avatar, small }: Testimonial & { small?: boolean }) {
  return (
    <figcaption className="flex items-center gap-3">
      <Avatar name={name} src={avatar} size={small ? "sm" : "md"} />
      <div className="flex flex-col leading-tight">
        <span className="text-sm font-medium text-fg">{name}</span>
        <span className="text-[13px] text-fg-muted">{role}</span>
      </div>
    </figcaption>
  );
}
