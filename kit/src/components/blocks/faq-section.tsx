import * as React from "react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { SearchInput } from "@/components/ui/search-input";
import { SegmentedControl } from "@/components/ui/segmented-control";
import { Button } from "@/components/ui/button";
import { BlockShell, SectionHeading } from "./block-shell";

export interface FaqItem {
  question: string;
  answer: React.ReactNode;
  category?: string;
}

export interface FaqSectionProps {
  eyebrow?: React.ReactNode;
  title?: React.ReactNode;
  description?: React.ReactNode;
  items?: FaqItem[];
  /** Shows a search field above the list. */
  searchable?: boolean;
  contact?: { label: string; href?: string; onClick?: () => void };
}

const defaults: FaqItem[] = [
  { category: "Billing", question: "Why was my card charged twice this month?", answer: "Usually one charge is a temporary hold from your bank when you updated the card. It drops off within five working days. If both charges settle, write to us and we refund the duplicate the same day." },
  { category: "Billing", question: "Do you offer discounts for nonprofits or schools?", answer: "Yes, 50% off any paid plan. Send us a document showing your status from the billing page and we apply it to the next invoice." },
  { category: "Account", question: "How do I move the workspace to a colleague?", answer: "Open Settings, then Members, and choose Transfer ownership next to their name. They need to accept by email before the change takes effect." },
  { category: "Account", question: "Can I merge two accounts under one email?", answer: "Not on your own yet. Contact support from the email you want to keep and we merge clients, invoices and files for you." },
  { category: "Data", question: "Can I export everything?", answer: "Any time, from Settings, then Export. You get CSV files for clients and invoices, and a zip with every PDF you have sent." },
  { category: "Data", question: "Where is my data stored?", answer: "In Frankfurt, on encrypted disks, with nightly backups kept for 30 days in a second EU region." },
];

/** FAQ with category filter and optional search, on a box-free accordion. */
export function FaqSection({
  eyebrow = "Questions",
  title = "Things people ask before they switch.",
  description = "Can't find it here? We answer email within a working day.",
  items = defaults,
  searchable = true,
  contact = { label: "Write to support", href: "#" },
}: FaqSectionProps) {
  const categories = ["All", ...Array.from(new Set(items.map((i) => i.category).filter(Boolean) as string[]))];
  const [category, setCategory] = React.useState("All");
  const [query, setQuery] = React.useState("");

  const q = query.trim().toLowerCase();
  const visible = items.filter(
    (i) =>
      (category === "All" || i.category === category) &&
      (!q || i.question.toLowerCase().includes(q) || (typeof i.answer === "string" && i.answer.toLowerCase().includes(q))),
  );

  return (
    <BlockShell>
      <div className="grid gap-12 @4xl:grid-cols-[1fr_1.6fr] @4xl:gap-16">
        <div className="flex flex-col gap-8 @4xl:sticky @4xl:top-24 @4xl:self-start">
          <SectionHeading eyebrow={eyebrow} title={title} description={description} />
          {contact && (
            <Button variant="secondary" className="self-start" asChild>
              <a href={contact.href} onClick={contact.onClick}>
                {contact.label}
              </a>
            </Button>
          )}
        </div>
        <div className="flex flex-col gap-6">
          <div className="flex flex-col gap-3 @xl:flex-row @xl:items-center @xl:justify-between">
            {categories.length > 2 && (
              <SegmentedControl
                aria-label="Category"
                size="sm"
                value={category}
                onValueChange={setCategory}
                options={categories.map((c) => ({ value: c, label: c }))}
                className="self-start overflow-x-auto"
              />
            )}
            {searchable && (
              <SearchInput value={query} onValueChange={setQuery} placeholder="Search questions" aria-label="Search questions" className="@xl:max-w-56" />
            )}
          </div>
          {visible.length ? (
            <Accordion type="single" collapsible className="border-t border-line">
              {visible.map((i) => (
                <AccordionItem key={i.question} value={i.question}>
                  <AccordionTrigger>{i.question}</AccordionTrigger>
                  <AccordionContent>{i.answer}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          ) : (
            <p className="border-t border-line py-10 text-center text-sm text-fg-muted">
              Nothing matches "{query}". Try fewer words, or write to us.
            </p>
          )}
        </div>
      </div>
    </BlockShell>
  );
}
