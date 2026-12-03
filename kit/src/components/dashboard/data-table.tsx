import * as React from "react";
import { ArrowDown, ArrowUp, ArrowsDownUp, CaretLeft, CaretRight, SlidersHorizontal } from "@phosphor-icons/react";
import { cn } from "@/lib/utils";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Checkbox } from "@/components/ui/checkbox";
import { Button } from "@/components/ui/button";
import { SearchInput } from "@/components/ui/search-input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

export interface Column<T> {
  id: string;
  header: string;
  cell: (row: T) => React.ReactNode;
  /** Makes the column sortable. */
  sortValue?: (row: T) => string | number;
  align?: "left" | "right";
  className?: string;
  /** Can be hidden from the Columns menu. Default true. */
  hideable?: boolean;
}

export interface Facet<T> {
  id: string;
  label: string;
  options: { value: string; label: string }[];
  value: (row: T) => string;
}

export interface DataTableProps<T> {
  data: T[];
  columns: Column<T>[];
  getRowId: (row: T) => string;
  /** Text searched by the search box. Omit to hide search. */
  searchText?: (row: T) => string;
  searchPlaceholder?: string;
  facets?: Facet<T>[];
  pageSize?: number;
  selectable?: boolean;
  /** Shown in place of the toolbar while rows are selected. */
  bulkActions?: (selected: T[], clear: () => void) => React.ReactNode;
  empty?: React.ReactNode;
  className?: string;
}

type Sort = { id: string; dir: "asc" | "desc" } | null;

/** Search, faceted filters, sorting, row selection, column visibility and pagination. */
export function DataTable<T>({
  data,
  columns,
  getRowId,
  searchText,
  searchPlaceholder = "Search",
  facets = [],
  pageSize = 8,
  selectable,
  bulkActions,
  empty = "Nothing matches these filters.",
  className,
}: DataTableProps<T>) {
  const [query, setQuery] = React.useState("");
  const [facetValues, setFacetValues] = React.useState<Record<string, string>>({});
  const [sort, setSort] = React.useState<Sort>(null);
  const [hidden, setHidden] = React.useState<Set<string>>(new Set());
  const [selected, setSelected] = React.useState<Set<string>>(new Set());
  const [page, setPage] = React.useState(0);

  const filtered = React.useMemo(() => {
    const q = query.trim().toLowerCase();
    let rows = data.filter(
      (r) =>
        (!q || !searchText || searchText(r).toLowerCase().includes(q)) &&
        facets.every((f) => !facetValues[f.id] || facetValues[f.id] === "all" || f.value(r) === facetValues[f.id]),
    );
    const col = sort && columns.find((c) => c.id === sort.id);
    if (col?.sortValue && sort) {
      const get = col.sortValue;
      rows = [...rows].sort((a, b) => {
        const av = get(a);
        const bv = get(b);
        const cmp = typeof av === "number" && typeof bv === "number" ? av - bv : String(av).localeCompare(String(bv));
        return sort.dir === "asc" ? cmp : -cmp;
      });
    }
    return rows;
  }, [data, query, facetValues, sort, columns, facets, searchText]);

  const pages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const current = Math.min(page, pages - 1);
  const rows = filtered.slice(current * pageSize, current * pageSize + pageSize);
  const visible = columns.filter((c) => !hidden.has(c.id));

  React.useEffect(() => {
    setPage(0);
  }, [query, facetValues]);

  const pageIds = rows.map(getRowId);
  const allOnPage = pageIds.length > 0 && pageIds.every((id) => selected.has(id));
  const someOnPage = pageIds.some((id) => selected.has(id));
  const selectedRows = data.filter((r) => selected.has(getRowId(r)));
  const clear = () => setSelected(new Set());

  function toggleSort(id: string) {
    setSort((s) => (s?.id !== id ? { id, dir: "asc" } : s.dir === "asc" ? { id, dir: "desc" } : null));
  }

  function toggleRow(id: string) {
    setSelected((s) => {
      const n = new Set(s);
      if (n.has(id)) n.delete(id);
      else n.add(id);
      return n;
    });
  }

  function togglePage() {
    setSelected((s) => {
      const n = new Set(s);
      pageIds.forEach((id) => (allOnPage ? n.delete(id) : n.add(id)));
      return n;
    });
  }

  return (
    <div className={cn("@container flex flex-col rounded-xl border border-line bg-surface", className)}>
      <div className="flex min-h-14 flex-wrap items-center gap-2 border-b border-line px-4 py-2.5">
        {selectable && selected.size > 0 && bulkActions ? (
          <>
            <span className="text-sm text-fg">
              <span className="font-mono tabular-nums">{selected.size}</span> selected
            </span>
            <Button variant="link" size="sm" onClick={clear} className="mr-auto">
              Clear
            </Button>
            {bulkActions(selectedRows, clear)}
          </>
        ) : (
          <>
            {searchText && (
              <SearchInput value={query} onValueChange={setQuery} placeholder={searchPlaceholder} aria-label={searchPlaceholder} className="w-full @xl:max-w-64" />
            )}
            {facets.map((f) => (
              <Select key={f.id} value={facetValues[f.id] ?? "all"} onValueChange={(v) => setFacetValues((s) => ({ ...s, [f.id]: v }))}>
                <SelectTrigger aria-label={f.label} className="w-auto min-w-36">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All {f.label.toLowerCase()}</SelectItem>
                  {f.options.map((o) => (
                    <SelectItem key={o.value} value={o.value}>
                      {o.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            ))}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="secondary" className="ml-auto">
                  <SlidersHorizontal weight="bold" /> Columns
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuLabel>Show columns</DropdownMenuLabel>
                {columns
                  .filter((c) => c.hideable !== false)
                  .map((c) => (
                    <DropdownMenuCheckboxItem
                      key={c.id}
                      checked={!hidden.has(c.id)}
                      onSelect={(e) => e.preventDefault()}
                      onCheckedChange={(v) =>
                        setHidden((h) => {
                          const n = new Set(h);
                          if (v) n.delete(c.id);
                          else n.add(c.id);
                          return n;
                        })
                      }
                    >
                      {c.header}
                    </DropdownMenuCheckboxItem>
                  ))}
              </DropdownMenuContent>
            </DropdownMenu>
          </>
        )}
      </div>

      <div className="px-4">
        <Table>
          <TableHeader>
            <TableRow className="hover:bg-transparent">
              {selectable && (
                <TableHead className="w-8">
                  <Checkbox
                    aria-label="Select all rows on this page"
                    checked={allOnPage ? true : someOnPage ? "indeterminate" : false}
                    onCheckedChange={togglePage}
                  />
                </TableHead>
              )}
              {visible.map((c) => {
                const dir = sort?.id === c.id ? sort.dir : null;
                return (
                  <TableHead
                    key={c.id}
                    aria-sort={dir === "asc" ? "ascending" : dir === "desc" ? "descending" : c.sortValue ? "none" : undefined}
                    className={cn(c.align === "right" && "text-right", c.className)}
                  >
                    {c.sortValue ? (
                      <button
                        type="button"
                        onClick={() => toggleSort(c.id)}
                        className={cn("inline-flex items-center gap-1 uppercase hover:text-fg", dir && "text-fg", c.align === "right" && "flex-row-reverse")}
                      >
                        {c.header}
                        {dir === "asc" ? (
                          <ArrowUp weight="bold" className="size-3" />
                        ) : dir === "desc" ? (
                          <ArrowDown weight="bold" className="size-3" />
                        ) : (
                          <ArrowsDownUp weight="bold" className="size-3 opacity-50" />
                        )}
                      </button>
                    ) : (
                      c.header
                    )}
                  </TableHead>
                );
              })}
            </TableRow>
          </TableHeader>
          <TableBody>
            {rows.length ? (
              rows.map((r) => {
                const id = getRowId(r);
                const isSel = selected.has(id);
                return (
                  <TableRow key={id} data-state={isSel ? "selected" : undefined}>
                    {selectable && (
                      <TableCell>
                        <Checkbox aria-label={`Select row ${id}`} checked={isSel} onCheckedChange={() => toggleRow(id)} />
                      </TableCell>
                    )}
                    {visible.map((c) => (
                      <TableCell key={c.id} className={cn(c.align === "right" && "text-right", c.className)}>
                        {c.cell(r)}
                      </TableCell>
                    ))}
                  </TableRow>
                );
              })
            ) : (
              <TableRow className="hover:bg-transparent">
                <TableCell colSpan={visible.length + (selectable ? 1 : 0)} className="h-40 text-center text-fg-muted">
                  {empty}
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>

      <div className="flex items-center justify-between gap-3 border-t border-line px-4 py-3 text-[13px] text-fg-muted">
        <span>
          {filtered.length ? (
            <>
              <span className="font-mono tabular-nums text-fg">
                {current * pageSize + 1}–{Math.min(filtered.length, (current + 1) * pageSize)}
              </span>{" "}
              of <span className="font-mono tabular-nums">{filtered.length}</span>
            </>
          ) : (
            "0 results"
          )}
        </span>
        <div className="flex items-center gap-1">
          <span className="mr-2 hidden @md:inline">
            Page {current + 1} of {pages}
          </span>
          <Button variant="secondary" size="icon-sm" aria-label="Previous page" disabled={current === 0} onClick={() => setPage(current - 1)}>
            <CaretLeft weight="bold" />
          </Button>
          <Button variant="secondary" size="icon-sm" aria-label="Next page" disabled={current >= pages - 1} onClick={() => setPage(current + 1)}>
            <CaretRight weight="bold" />
          </Button>
        </div>
      </div>
    </div>
  );
}
