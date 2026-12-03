import * as React from "react";
import { Columns, ListBullets, SquaresFour } from "@phosphor-icons/react";
import { DatePicker, DateRangePicker } from "@/components/ui/date-picker";
import { Calendar, addDays, startOfDay, type DateRange } from "@/components/ui/calendar";
import { Slider } from "@/components/ui/slider";
import { MultiSelect } from "@/components/ui/multi-select";
import { SearchInput } from "@/components/ui/search-input";
import { Dropzone, FileItem } from "@/components/ui/dropzone";
import { SegmentedControl } from "@/components/ui/segmented-control";
import { Field } from "@/components/ui/label";
import { toast } from "@/components/ui/toast";
import { DemoGroup, Demo } from "../demo";

const skills = [
  { value: "brand", label: "Brand identity", description: "Logos, guidelines, naming" },
  { value: "web", label: "Web design", description: "Marketing sites and portfolios" },
  { value: "product", label: "Product design", description: "Apps and dashboards" },
  { value: "type", label: "Type design" },
  { value: "motion", label: "Motion" },
  { value: "illustration", label: "Illustration" },
  { value: "packaging", label: "Packaging" },
  { value: "3d", label: "3D", disabled: true },
];

const projects = ["Halic Architecture", "Kuzey Bakery", "Marlow Type Foundry", "Fennel & Co.", "Orbit Cycles"];

type Upload = { id: number; name: string; size: number; progress: number; status: "uploading" | "done" | "error"; error?: string };

export function Forms() {
  const today = startOfDay(new Date());
  const [date, setDate] = React.useState<Date | null>(addDays(today, 3));
  const [range, setRange] = React.useState<DateRange>({ from: addDays(today, -6), to: today });
  const [inlineRange, setInlineRange] = React.useState<DateRange>({ from: addDays(today, 2), to: addDays(today, 6) });
  const [budget, setBudget] = React.useState([4000, 12000]);
  const [hours, setHours] = React.useState([32]);
  const [picked, setPicked] = React.useState(["brand", "web"]);
  const [query, setQuery] = React.useState("");
  const [view, setView] = React.useState<"list" | "board" | "grid">("board");
  const [density, setDensity] = React.useState<"compact" | "comfortable">("comfortable");
  const [uploads, setUploads] = React.useState<Upload[]>([
    { id: 1, name: "facade-elevations-v3.pdf", size: 4_812_000, progress: 100, status: "done" },
    { id: 2, name: "site-photos.zip", size: 31_400_000, progress: 0, status: "error", error: "Over the 25 MB limit" },
  ]);

  const matches = projects.filter((p) => p.toLowerCase().includes(query.trim().toLowerCase()));

  function addFiles(files: File[]) {
    const next = files.map((f, i) => ({ id: Date.now() + i, name: f.name, size: f.size, progress: 0, status: "uploading" as const }));
    setUploads((u) => [...next, ...u]);
    // Simulated upload so the progress bars move.
    for (const item of next) {
      const timer = window.setInterval(() => {
        setUploads((list) =>
          list.map((u) => {
            if (u.id !== item.id || u.status !== "uploading") return u;
            const progress = Math.min(u.progress + 8 + Math.random() * 18, 100);
            if (progress >= 100) window.clearInterval(timer);
            return { ...u, progress, status: progress >= 100 ? "done" : "uploading" };
          }),
        );
      }, 220);
    }
  }

  const eur = (n: number) => `€${n.toLocaleString("en-IE")}`;

  return (
    <DemoGroup
      id="forms"
      index="02"
      title="Forms & input"
      description="The richer controls: dates, ranges, multi-pick, search and uploads. They share the same field border and focus ring as the basic inputs."
    >
      <Demo id="date-picker" title="Date picker" description="Single date or a range with presets. Arrow keys move by day, Page Up and Page Down by month." files={["date-picker", "calendar"]} className="items-start">
        <div className="grid w-full gap-6 lg:grid-cols-[1fr_auto]">
          <div className="flex flex-col gap-5">
            <Field label="Kick-off meeting" htmlFor="kickoff">
              <DatePicker id="kickoff" value={date} onChange={setDate} min={today} className="max-w-64" />
            </Field>
            <Field label="Report period" htmlFor="period" hint="Presets on the left, or pick two days.">
              <DateRangePicker id="period" value={range} onChange={setRange} className="max-w-80" />
            </Field>
          </div>
          <div className="rounded-xl border border-line bg-surface p-4">
            <Calendar mode="range" value={inlineRange} onChange={setInlineRange} isDateDisabled={(d) => d.getDay() === 0} />
            <p className="mt-2 px-1 text-[13px] text-fg-muted">Inline calendar, Sundays disabled.</p>
          </div>
        </div>
      </Demo>

      <Demo id="slider" title="Slider" description="One value or two. Arrow keys step, Shift moves faster." files={["slider"]} className="items-start">
        <div className="grid w-full gap-8 sm:grid-cols-2">
          <Field label="Project budget">
            <Slider value={budget} onValueChange={setBudget} min={0} max={20000} step={500} minStepsBetweenThumbs={2} thumbLabels={["Minimum budget", "Maximum budget"]} />
            <div className="flex justify-between font-mono text-xs tabular-nums text-fg-muted">
              <span>{eur(budget[0])}</span>
              <span>{eur(budget[1])}</span>
            </div>
          </Field>
          <Field label="Weekly capacity">
            <Slider value={hours} onValueChange={setHours} max={60} step={1} thumbLabels={["Hours per week"]} />
            <span className="font-mono text-xs tabular-nums text-fg-muted">{hours[0]} h / week</span>
          </Field>
        </div>
      </Demo>

      <Demo id="multi-select" title="Multi-select" description="Searchable, with removable chips, an optional limit and a clear button." files={["multi-select"]} className="items-start">
        <Field label="Services" htmlFor="services" hint="Pick up to five." className="w-full max-w-md">
          <MultiSelect id="services" options={skills} value={picked} onChange={setPicked} max={5} placeholder="Choose services" searchPlaceholder="Search services" />
        </Field>
      </Demo>

      <Demo id="search-input" title="Search input" description="Clear button, Esc to clear, a shortcut hint while empty, and a loading spinner." files={["search-input"]} className="flex-col items-stretch">
        <SearchInput value={query} onValueChange={setQuery} placeholder="Filter projects" shortcut="/" className="max-w-sm" aria-label="Filter projects" />
        <ul className="flex max-w-sm flex-col divide-y divide-line rounded-lg border border-line bg-surface text-sm">
          {matches.length ? (
            matches.map((p) => (
              <li key={p} className="px-3 py-2.5 text-fg-body">
                {p}
              </li>
            ))
          ) : (
            <li className="px-3 py-6 text-center text-fg-muted">No project called "{query}".</li>
          )}
        </ul>
      </Demo>

      <Demo id="dropzone" title="Dropzone" description="Drag files in or click to browse. Checks type and size before handing files to you." files={["dropzone", "progress"]} className="flex-col items-stretch">
        <Dropzone
          accept=".pdf,.zip,image/*"
          maxSize={25 * 1024 * 1024}
          onFiles={addFiles}
          onReject={(r) =>
            toast.error(`${r.length} file${r.length > 1 ? "s" : ""} skipped`, {
              description: r.map((x) => `${x.file.name}: ${x.reason === "size" ? "too large" : "wrong type"}`).join(", "),
            })
          }
        />
        <div className="flex flex-col gap-2">
          {uploads.map((u) => (
            <FileItem
              key={u.id}
              name={u.name}
              size={u.size}
              progress={u.progress}
              status={u.status}
              error={u.error}
              onRemove={() => setUploads((list) => list.filter((x) => x.id !== u.id))}
            />
          ))}
        </div>
      </Demo>

      <Demo id="segmented-control" title="Segmented control" description="Pick exactly one value. Use Tabs instead when each option shows different content." files={["segmented-control"]}>
        <SegmentedControl
          aria-label="View"
          value={view}
          onValueChange={setView}
          options={[
            { value: "list", label: "List", icon: <ListBullets weight="bold" /> },
            { value: "board", label: "Board", icon: <Columns weight="bold" /> },
            { value: "grid", label: "Grid", icon: <SquaresFour weight="bold" /> },
          ]}
        />
        <SegmentedControl
          aria-label="Density"
          size="sm"
          value={density}
          onValueChange={setDensity}
          options={[
            { value: "compact", label: "Compact" },
            { value: "comfortable", label: "Comfortable" },
          ]}
        />
      </Demo>
    </DemoGroup>
  );
}
