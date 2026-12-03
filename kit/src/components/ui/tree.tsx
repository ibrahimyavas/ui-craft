// ui-craft: accessible tree view (files, categories, sitemaps). Written for the kit after the tree
// pattern in Origin UI / coss.com ui (MIT), without @headless-tree: WAI-ARIA tree semantics,
// roving focus, Arrow/Home/End/Enter/Space keys, hairline indent guides, kit tokens.
import * as React from "react";
import { CaretRight, File, Folder, FolderOpen } from "@phosphor-icons/react";
import { cn } from "@/lib/utils";

export interface TreeNode {
  id: string;
  label: string;
  children?: TreeNode[];
  /** Custom icon; defaults to folder/file. */
  icon?: React.ReactNode;
}

export interface TreeProps extends Omit<React.HTMLAttributes<HTMLUListElement>, "onSelect"> {
  data?: TreeNode[];
  /** Ids expanded at first render. */
  defaultExpanded?: string[];
  selectedId?: string | null;
  defaultSelectedId?: string | null;
  onSelect?: (node: TreeNode) => void;
  /** Show folder/file icons. */
  icons?: boolean;
  "aria-label"?: string;
}

const DEFAULT_DATA: TreeNode[] = [
  {
    id: "src",
    label: "src",
    children: [
      { id: "components", label: "components", children: [{ id: "button", label: "button.tsx" }, { id: "dialog", label: "dialog.tsx" }] },
      { id: "styles", label: "styles", children: [{ id: "tokens", label: "tokens.css" }, { id: "theme", label: "theme.css" }] },
      { id: "main", label: "main.tsx" },
    ],
  },
  { id: "pkg", label: "package.json" },
];

type Flat = { node: TreeNode; level: number; parentId: string | null; posinset: number; setsize: number };

function flatten(nodes: TreeNode[], expanded: Set<string>, level = 1, parentId: string | null = null, out: Flat[] = []) {
  nodes.forEach((node, i) => {
    out.push({ node, level, parentId, posinset: i + 1, setsize: nodes.length });
    if (node.children?.length && expanded.has(node.id)) flatten(node.children, expanded, level + 1, node.id, out);
  });
  return out;
}

export const Tree = React.forwardRef<HTMLUListElement, TreeProps>(
  ({ data = DEFAULT_DATA, defaultExpanded = ["src", "components"], selectedId: selectedProp, defaultSelectedId = "button", onSelect, icons = true, className, ...props }, ref) => {
    const [expanded, setExpanded] = React.useState(() => new Set(defaultExpanded));
    const [selectedInner, setSelectedInner] = React.useState<string | null>(defaultSelectedId);
    const selected = selectedProp !== undefined ? selectedProp : selectedInner;
    const visible = React.useMemo(() => flatten(data, expanded), [data, expanded]);
    const [focusId, setFocusId] = React.useState<string | null>(selected ?? visible[0]?.node.id ?? null);
    const itemRefs = React.useRef(new Map<string, HTMLLIElement>());

    const focus = (id: string) => {
      setFocusId(id);
      itemRefs.current.get(id)?.focus();
    };
    const toggle = (id: string, open?: boolean) =>
      setExpanded((prev) => {
        const next = new Set(prev);
        const willOpen = open ?? !next.has(id);
        if (willOpen) next.add(id);
        else next.delete(id);
        return next;
      });
    const select = (node: TreeNode) => {
      if (selectedProp === undefined) setSelectedInner(node.id);
      onSelect?.(node);
    };

    const onKeyDown = (e: React.KeyboardEvent, item: Flat) => {
      const i = visible.findIndex((v) => v.node.id === item.node.id);
      const hasKids = !!item.node.children?.length;
      const isOpen = expanded.has(item.node.id);
      switch (e.key) {
        case "ArrowDown": e.preventDefault(); if (visible[i + 1]) focus(visible[i + 1].node.id); break;
        case "ArrowUp": e.preventDefault(); if (visible[i - 1]) focus(visible[i - 1].node.id); break;
        case "ArrowRight":
          e.preventDefault();
          if (hasKids && !isOpen) toggle(item.node.id, true);
          else if (hasKids && isOpen && visible[i + 1]) focus(visible[i + 1].node.id);
          break;
        case "ArrowLeft":
          e.preventDefault();
          if (hasKids && isOpen) toggle(item.node.id, false);
          else if (item.parentId) focus(item.parentId);
          break;
        case "Home": e.preventDefault(); if (visible[0]) focus(visible[0].node.id); break;
        case "End": e.preventDefault(); if (visible.length) focus(visible[visible.length - 1].node.id); break;
        case "Enter":
        case " ":
          e.preventDefault();
          select(item.node);
          if (hasKids) toggle(item.node.id);
          break;
      }
    };

    return (
      <ul ref={ref} role="tree" className={cn("text-sm", className)} {...props}>
        {visible.map((item) => {
          const { node, level } = item;
          const hasKids = !!node.children?.length;
          const isOpen = expanded.has(node.id);
          const isSelected = selected === node.id;
          return (
            <li
              key={node.id}
              ref={(el) => { if (el) itemRefs.current.set(node.id, el); else itemRefs.current.delete(node.id); }}
              role="treeitem"
              aria-level={level}
              aria-posinset={item.posinset}
              aria-setsize={item.setsize}
              aria-expanded={hasKids ? isOpen : undefined}
              aria-selected={isSelected}
              tabIndex={focusId === node.id ? 0 : -1}
              onKeyDown={(e) => onKeyDown(e, item)}
              onFocus={() => setFocusId(node.id)}
              onClick={() => { select(node); if (hasKids) toggle(node.id); }}
              className={cn(
                "relative flex h-8 cursor-default select-none items-center gap-1.5 rounded-md pr-2 outline-none transition-colors",
                "hover:bg-surface-hover focus-visible:ring-2 focus-visible:ring-ring",
                isSelected ? "bg-surface-hover text-fg" : "text-fg-body",
              )}
              style={{ paddingLeft: 8 + (level - 1) * 16 }}
            >
              {Array.from({ length: level - 1 }, (_, g) => (
                <span key={g} aria-hidden className="absolute inset-y-0 w-px bg-line" style={{ left: 15 + g * 16 }} />
              ))}
              <span aria-hidden className="flex size-4 shrink-0 items-center justify-center text-fg-subtle">
                {hasKids ? <CaretRight weight="bold" className={cn("size-3 transition-transform duration-150", isOpen && "rotate-90")} /> : null}
              </span>
              {icons ? (
                <span aria-hidden className="flex size-4 shrink-0 items-center justify-center text-fg-muted [&_svg]:size-4">
                  {node.icon ?? (hasKids ? (isOpen ? <FolderOpen /> : <Folder />) : <File />)}
                </span>
              ) : null}
              <span className="truncate">{node.label}</span>
            </li>
          );
        })}
      </ul>
    );
  },
);
Tree.displayName = "Tree";
