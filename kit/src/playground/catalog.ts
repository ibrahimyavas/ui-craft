// Every addable component file, discovered at build time and loaded on demand.
import type * as React from "react";
import schemaJson from "./props.generated.json";
import { EXAMPLES } from "./examples";

export type PropKind = "boolean" | "enum" | "string" | "number" | "node" | "function" | "json";

export interface PropSpec {
  name: string;
  required: boolean;
  kind: PropKind;
  options?: string[];
  numeric?: boolean;
  type?: string;
  default?: string;
  doc?: string;
}

export interface ComponentSpec {
  export: string;
  props: PropSpec[];
}

export interface CatalogItem {
  /** "blocks/heroes/dark-launch-hero" */
  id: string;
  collection: string;
  /** "heroes", "" for top-level files */
  group: string;
  name: string;
  title: string;
  /** Exported components with their props; the first is the main one. */
  components: ComponentSpec[];
  load: () => Promise<Record<string, unknown>>;
}

const schema = schemaJson as Record<string, ComponentSpec[]>;

const modules = import.meta.glob<Record<string, unknown>>([
  "/src/components/{ui,elements,blocks,dashboard,expressive,sdk}/**/*.tsx",
  "!/src/components/**/_*/**",
]);

const pascal = (s: string) => s.replace(/(^|-)([a-z0-9])/g, (_, __, c: string) => c.toUpperCase());
const titleCase = (s: string) => s.replace(/-/g, " ").replace(/^\w/, (c) => c.toUpperCase());

export const CATALOG: CatalogItem[] = Object.entries(modules)
  .map(([file, load]) => {
    const rel = file.replace("/src/components/", "").replace(/\.tsx$/, "");
    const parts = rel.split("/");
    const collection = parts[0];
    const name = parts[parts.length - 1];
    const group = parts.slice(1, -1).join("/");
    const comps = [...(schema[rel] ?? [])];
    // main export: the one named after the file, else one that works without required props
    const rank = (c: ComponentSpec) =>
      (c.export === pascal(name) ? 4 : 0) + (EXAMPLES[rel]?.[c.export] ? 2 : 0) + (c.props.some((p) => p.required) ? 0 : 1);
    comps.sort((a, b) => rank(b) - rank(a));
    return { id: rel, collection, group, name, title: titleCase(name), components: comps, load };
  })
  .filter((i) => i.components.length > 0)
  .sort((a, b) => a.id.localeCompare(b.id));

export const byId = (id: string) => CATALOG.find((i) => i.id === id);

/** Groups of a collection, in a stable order, e.g. blocks -> heroes, features, ... */
export function groupsOf(collection: string, opts: { ported?: boolean } = {}) {
  const map = new Map<string, CatalogItem[]>();
  for (const item of CATALOG) {
    if (item.collection !== collection) continue;
    if (opts.ported !== undefined && (item.group !== "") !== opts.ported) continue;
    if (!map.has(item.group)) map.set(item.group, []);
    map.get(item.group)!.push(item);
  }
  return [...map].map(([group, items]) => ({ group, items }));
}

export type AnyComponent = React.ComponentType<Record<string, unknown>>;

export async function loadComponent(item: CatalogItem, exportName = item.components[0]?.export) {
  const mod = await item.load();
  return mod[exportName] as AnyComponent | undefined;
}
