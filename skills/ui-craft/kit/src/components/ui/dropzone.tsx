import * as React from "react";
import { CheckCircle, File, FileImage, FilePdf, FileZip, UploadSimple, WarningCircle, X } from "@phosphor-icons/react";
import { cn } from "@/lib/utils";
import { Progress } from "./progress";

export interface FileRejection {
  file: File;
  reason: "type" | "size";
}

export interface DropzoneProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onDrop" | "title"> {
  onFiles: (files: File[]) => void;
  onReject?: (rejections: FileRejection[]) => void;
  /** Same format as <input accept>: ".pdf,image/*". */
  accept?: string;
  multiple?: boolean;
  /** Bytes. */
  maxSize?: number;
  disabled?: boolean;
  title?: React.ReactNode;
  description?: React.ReactNode;
}

export function formatBytes(bytes: number) {
  if (bytes < 1024) return `${bytes} B`;
  const units = ["KB", "MB", "GB"];
  let n = bytes / 1024;
  let i = 0;
  while (n >= 1024 && i < units.length - 1) {
    n /= 1024;
    i++;
  }
  return `${n.toFixed(n < 10 ? 1 : 0)} ${units[i]}`;
}

function matchesAccept(file: File, accept?: string) {
  if (!accept) return true;
  const name = file.name.toLowerCase();
  const type = file.type.toLowerCase();
  return accept
    .split(",")
    .map((s) => s.trim().toLowerCase())
    .some((rule) =>
      rule.startsWith(".") ? name.endsWith(rule) : rule.endsWith("/*") ? type.startsWith(rule.slice(0, -1)) : type === rule,
    );
}

export function Dropzone({
  onFiles,
  onReject,
  accept,
  multiple = true,
  maxSize,
  disabled,
  title = "Drop files here or click to browse",
  description,
  className,
  ...props
}: DropzoneProps) {
  const inputRef = React.useRef<HTMLInputElement>(null);
  const [dragging, setDragging] = React.useState(false);
  const depth = React.useRef(0);

  function handle(list: FileList | null) {
    if (!list || disabled) return;
    const files = Array.from(list).slice(0, multiple ? undefined : 1);
    const ok: File[] = [];
    const rejected: FileRejection[] = [];
    for (const f of files) {
      if (!matchesAccept(f, accept)) rejected.push({ file: f, reason: "type" });
      else if (maxSize && f.size > maxSize) rejected.push({ file: f, reason: "size" });
      else ok.push(f);
    }
    if (ok.length) onFiles(ok);
    if (rejected.length) onReject?.(rejected);
  }

  const hint =
    description ??
    [accept?.split(",").map((s) => s.trim().replace(/^\./, "").toUpperCase()).join(", "), maxSize && `up to ${formatBytes(maxSize)}`]
      .filter(Boolean)
      .join(" · ");

  return (
    <div
      role="button"
      tabIndex={disabled ? -1 : 0}
      aria-disabled={disabled || undefined}
      onClick={() => inputRef.current?.click()}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          inputRef.current?.click();
        }
      }}
      onDragEnter={(e) => {
        e.preventDefault();
        depth.current++;
        setDragging(true);
      }}
      onDragOver={(e) => e.preventDefault()}
      onDragLeave={() => {
        depth.current--;
        if (depth.current <= 0) setDragging(false);
      }}
      onDrop={(e) => {
        e.preventDefault();
        depth.current = 0;
        setDragging(false);
        handle(e.dataTransfer.files);
      }}
      className={cn(
        "group flex cursor-pointer flex-col items-center justify-center gap-3 rounded-xl border border-dashed border-line-strong bg-surface px-6 py-10 text-center",
        "transition-colors hover:border-fg-muted hover:bg-surface-muted",
        dragging && "border-fg bg-canvas-subtle",
        disabled && "pointer-events-none opacity-50",
        className,
      )}
      {...props}
    >
      <span
        className={cn(
          "grid size-10 place-items-center rounded-lg border border-line bg-surface text-fg-muted transition-transform duration-200",
          dragging && "-translate-y-1 text-fg",
        )}
      >
        <UploadSimple weight="bold" className="size-4" />
      </span>
      <div className="flex flex-col gap-1">
        <p className="text-sm font-medium text-fg">{dragging ? "Release to upload" : title}</p>
        {hint && <p className="text-[13px] text-fg-muted">{hint}</p>}
      </div>
      <input
        ref={inputRef}
        type="file"
        hidden
        accept={accept}
        multiple={multiple}
        disabled={disabled}
        onChange={(e) => {
          handle(e.target.files);
          e.target.value = "";
        }}
      />
    </div>
  );
}

function fileIcon(name: string) {
  const ext = name.split(".").pop()?.toLowerCase() ?? "";
  if (["png", "jpg", "jpeg", "gif", "webp", "svg", "avif"].includes(ext)) return <FileImage weight="bold" />;
  if (ext === "pdf") return <FilePdf weight="bold" />;
  if (["zip", "rar", "7z", "gz"].includes(ext)) return <FileZip weight="bold" />;
  return <File weight="bold" />;
}

export interface FileItemProps extends React.HTMLAttributes<HTMLDivElement> {
  name: string;
  size: number;
  /** 0–100 while uploading. */
  progress?: number;
  status?: "uploading" | "done" | "error";
  error?: string;
  onRemove?: () => void;
}

/** One row in an upload list. */
export function FileItem({ name, size, progress = 0, status = "done", error, onRemove, className, ...props }: FileItemProps) {
  return (
    <div className={cn("flex items-center gap-3 rounded-lg border border-line bg-surface p-3", className)} {...props}>
      <span
        className={cn(
          "grid size-9 shrink-0 place-items-center rounded-md bg-canvas-subtle text-fg-muted [&_svg]:size-4",
          status === "error" && "bg-tint-red text-ink-red",
        )}
      >
        {fileIcon(name)}
      </span>
      <div className="flex min-w-0 flex-1 flex-col gap-1.5">
        <div className="flex items-center gap-2">
          <span className="truncate text-sm text-fg">{name}</span>
          {status === "done" && <CheckCircle weight="fill" className="size-3.5 shrink-0 text-ink-green" />}
          {status === "error" && <WarningCircle weight="fill" className="size-3.5 shrink-0 text-ink-red" />}
        </div>
        {status === "uploading" ? (
          <Progress value={progress} aria-label={`Uploading ${name}`} />
        ) : (
          <span className={cn("font-mono text-[11px]", status === "error" ? "text-ink-red" : "text-fg-subtle")}>
            {status === "error" ? error ?? "Upload failed" : formatBytes(size)}
          </span>
        )}
      </div>
      {status === "uploading" && <span className="w-9 text-right font-mono text-[11px] tabular-nums text-fg-muted">{Math.round(progress)}%</span>}
      {onRemove && (
        <button
          type="button"
          onClick={onRemove}
          aria-label={`Remove ${name}`}
          className="grid size-7 shrink-0 place-items-center rounded-md text-fg-subtle transition-colors hover:bg-surface-hover hover:text-fg"
        >
          <X weight="bold" className="size-3.5" />
        </button>
      )}
    </div>
  );
}
