import * as React from "react";
import { cn } from "@/lib/utils";
import { BlockShell } from "./block-shell";

export interface Logo {
  name: string;
  /** Pass an <img> or <svg>. Without one, the name is set as a wordmark. */
  mark?: React.ReactNode;
}

export interface LogoCloudProps {
  title?: React.ReactNode;
  logos?: Logo[];
}

const wordmarkStyles = [
  "font-serif text-2xl tracking-[-0.02em]",
  "font-sans text-lg font-semibold tracking-[-0.04em]",
  "font-mono text-sm uppercase tracking-[0.12em]",
  "font-serif text-xl italic",
  "font-sans text-base font-medium uppercase tracking-[0.2em]",
  "font-sans text-xl font-bold tracking-[-0.06em]",
];

/** A quiet row of client names. Wordmarks rotate type styles so plain text still reads as logos. */
export function LogoCloud({
  title = "Trusted by small studios and the people they work with",
  logos = [
    { name: "Halic" },
    { name: "Kuzey" },
    { name: "Marlow" },
    { name: "fennel&co" },
    { name: "ORBIT" },
    { name: "Tessera" },
  ],
}: LogoCloudProps) {
  return (
    <BlockShell spacing="sm">
      <div className="flex flex-col items-center gap-8">
        <p className="text-center text-[13px] text-fg-muted">{title}</p>
        <ul className="grid w-full grid-cols-2 items-center gap-x-6 gap-y-8 @xl:grid-cols-3 @4xl:grid-cols-6">
          {logos.map((l, i) => (
            <li key={l.name} className="flex justify-center text-fg-subtle transition-colors hover:text-fg">
              {l.mark ?? <span className={cn(wordmarkStyles[i % wordmarkStyles.length])}>{l.name}</span>}
            </li>
          ))}
        </ul>
      </div>
    </BlockShell>
  );
}
