import * as React from "react";
import {
  Archive,
  ArrowSquareOut,
  Copy,
  DotsThree,
  Link as LinkIcon,
  PencilSimple,
  PushPin,
  ShareNetwork,
  Tag,
  Trash,
  UserPlus,
} from "@phosphor-icons/react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogBody,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Tooltip } from "@/components/ui/tooltip";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { toast } from "@/components/ui/toast";
import { Input } from "@/components/ui/input";
import { Field } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Kbd } from "@/components/ui/kbd";
import { CommandDemo } from "./extras";
import { DemoGroup, Demo } from "../demo";

const lineItems = [
  { label: "Brand workshop (2 days)", amount: "€2,400.00" },
  { label: "Logo system and guidelines", amount: "€3,800.00" },
  { label: "Packaging, 3 SKUs", amount: "€1,950.00" },
];

export function Overlays() {
  const [pinned, setPinned] = React.useState(true);
  const [showArchived, setShowArchived] = React.useState(false);
  const [sort, setSort] = React.useState("updated");

  return (
    <DemoGroup
      id="overlays"
      index="04"
      title="Overlays"
      description="Built on Radix, so focus trapping, Esc to close, arrow keys and screen-reader labels come for free. They open with a short fade and scale."
    >
      <Demo id="dialog" title="Dialog" description='Centered modal for decisions. With side="right" or "left" it becomes a sheet.' files={["dialog"]}>
        <Dialog>
          <DialogTrigger asChild>
            <Button variant="secondary">
              <Archive weight="bold" /> Archive project
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Archive Marlow Type Foundry?</DialogTitle>
              <DialogDescription>
                The project leaves your sidebar and stops sending reminders. Invoices and files stay where they are,
                and you can restore it any time.
              </DialogDescription>
            </DialogHeader>
            <DialogFooter className="mt-4">
              <DialogClose asChild>
                <Button variant="ghost">Keep it</Button>
              </DialogClose>
              <DialogClose asChild>
                <Button onClick={() => toast({ title: "Project archived", action: { label: "Undo", onClick: () => toast.info("Restored") } })}>
                  Archive
                </Button>
              </DialogClose>
            </DialogFooter>
          </DialogContent>
        </Dialog>

        <Dialog>
          <DialogTrigger asChild>
            <Button variant="ghost">
              Open invoice sheet <ArrowSquareOut weight="bold" />
            </Button>
          </DialogTrigger>
          <DialogContent side="right">
            <DialogHeader>
              <span className="font-mono text-xs text-fg-subtle">INV-2041</span>
              <DialogTitle>Kuzey Bakery</DialogTitle>
              <div>
                <Badge tone="yellow" dot>Due in 3 days</Badge>
              </div>
            </DialogHeader>
            <DialogBody className="flex flex-col gap-6">
              <dl className="flex flex-col divide-y divide-line text-sm">
                {lineItems.map((li) => (
                  <div key={li.label} className="flex justify-between gap-4 py-3">
                    <dt className="text-fg-body">{li.label}</dt>
                    <dd className="font-mono tabular-nums text-fg">{li.amount}</dd>
                  </div>
                ))}
                <div className="flex justify-between gap-4 py-3 font-medium">
                  <dt className="text-fg">Total</dt>
                  <dd className="font-mono tabular-nums text-fg">€8,150.00</dd>
                </div>
              </dl>
              <Field label="Payment reference" htmlFor="ref">
                <Input id="ref" defaultValue="KB-2026-10" />
              </Field>
            </DialogBody>
            <DialogFooter>
              <DialogClose asChild>
                <Button variant="secondary">Close</Button>
              </DialogClose>
              <Button onClick={() => toast.success("Marked as paid")}>Mark as paid</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </Demo>

      <Demo id="dropdown-menu" title="Dropdown menu" description="Items, shortcuts, checkbox and radio items, submenus and a destructive action." files={["dropdown-menu"]}>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="secondary">
              Project actions <DotsThree weight="bold" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent className="w-60">
            <DropdownMenuLabel>Halic Architecture</DropdownMenuLabel>
            <DropdownMenuItem onSelect={() => toast({ title: "Renaming" })}>
              <PencilSimple weight="bold" /> Rename
              <DropdownMenuShortcut>F2</DropdownMenuShortcut>
            </DropdownMenuItem>
            <DropdownMenuItem>
              <Copy weight="bold" /> Duplicate
              <DropdownMenuShortcut>Ctrl D</DropdownMenuShortcut>
            </DropdownMenuItem>
            <DropdownMenuSub>
              <DropdownMenuSubTrigger>
                <Tag weight="bold" /> Set status
              </DropdownMenuSubTrigger>
              <DropdownMenuSubContent>
                <DropdownMenuItem>Active</DropdownMenuItem>
                <DropdownMenuItem>In review</DropdownMenuItem>
                <DropdownMenuItem>On hold</DropdownMenuItem>
              </DropdownMenuSubContent>
            </DropdownMenuSub>
            <DropdownMenuSeparator />
            <DropdownMenuCheckboxItem checked={pinned} onCheckedChange={setPinned}>
              Pin to sidebar
            </DropdownMenuCheckboxItem>
            <DropdownMenuCheckboxItem checked={showArchived} onCheckedChange={setShowArchived}>
              Show archived tasks
            </DropdownMenuCheckboxItem>
            <DropdownMenuSeparator />
            <DropdownMenuLabel>Sort tasks by</DropdownMenuLabel>
            <DropdownMenuRadioGroup value={sort} onValueChange={setSort}>
              <DropdownMenuRadioItem value="updated">Last updated</DropdownMenuRadioItem>
              <DropdownMenuRadioItem value="due">Due date</DropdownMenuRadioItem>
              <DropdownMenuRadioItem value="priority">Priority</DropdownMenuRadioItem>
            </DropdownMenuRadioGroup>
            <DropdownMenuSeparator />
            <DropdownMenuItem destructive onSelect={() => toast.error("Project deleted")}>
              <Trash weight="bold" /> Delete project
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </Demo>

      <Demo id="tooltip" title="Tooltip" description="Short labels for icon-only controls. Wrap the app in TooltipProvider once." files={["tooltip"]}>
        <div className="flex items-center gap-0.5 rounded-lg border border-line bg-surface p-1">
          <Tooltip content="Pin">
            <Button variant="ghost" size="icon-sm" aria-label="Pin">
              <PushPin weight="bold" />
            </Button>
          </Tooltip>
          <Tooltip content="Copy link">
            <Button variant="ghost" size="icon-sm" aria-label="Copy link">
              <LinkIcon weight="bold" />
            </Button>
          </Tooltip>
          <Tooltip content="Invite someone">
            <Button variant="ghost" size="icon-sm" aria-label="Invite someone">
              <UserPlus weight="bold" />
            </Button>
          </Tooltip>
          <Tooltip
            content={
              <>
                Archive <Kbd className="border-transparent bg-primary-fg/15 text-primary-fg">E</Kbd>
              </>
            }
          >
            <Button variant="ghost" size="icon-sm" aria-label="Archive">
              <Archive weight="bold" />
            </Button>
          </Tooltip>
        </div>
      </Demo>

      <Demo id="popover" title="Popover" description="Small, focused panels: share settings, quick filters, inline edits." files={["popover"]}>
        <Popover>
          <PopoverTrigger asChild>
            <Button variant="secondary">
              <ShareNetwork weight="bold" /> Share
            </Button>
          </PopoverTrigger>
          <PopoverContent className="flex w-80 flex-col gap-4">
            <div className="flex flex-col gap-1">
              <p className="font-medium text-fg">Share this proposal</p>
              <p className="text-[13px] text-fg-muted">Anyone with the link can view. Comments need an account.</p>
            </div>
            <div className="flex gap-2">
              <Input readOnly value="halic.design/p/marlow-q4" className="font-mono text-xs" aria-label="Share link" />
              <Button
                size="icon"
                variant="secondary"
                aria-label="Copy share link"
                onClick={() => toast.success("Link copied")}
              >
                <Copy weight="bold" />
              </Button>
            </div>
            <div className="flex items-center justify-between gap-3 border-t border-line pt-4">
              <Label htmlFor="comments" className="font-normal text-fg-body">
                Allow comments
              </Label>
              <Switch id="comments" defaultChecked />
            </div>
          </PopoverContent>
        </Popover>
      </Demo>

      <CommandDemo />

      <Demo id="toast" title="Toast" description="Mount <Toaster /> once, then call toast() from anywhere. Swipe right or press the close button to dismiss." files={["toast"]}>
        <Button variant="secondary" onClick={() => toast({ title: "Draft saved", description: "Last edit 14:32" })}>
          Neutral
        </Button>
        <Button variant="secondary" onClick={() => toast.success("Payment received", { description: "€8,150.00 from Kuzey Bakery" })}>
          Success
        </Button>
        <Button variant="secondary" onClick={() => toast.info("Sync paused", { description: "Reconnects when you are back online." })}>
          Info
        </Button>
        <Button variant="secondary" onClick={() => toast.warning("Invoice due tomorrow", { description: "INV-2039 · Marlow Type Foundry" })}>
          Warning
        </Button>
        <Button
          variant="secondary"
          onClick={() =>
            toast.error("Upload failed", {
              description: "brand-guidelines.pdf is over the 25 MB limit.",
              action: { label: "Try again", onClick: () => toast.info("Retrying upload") },
            })
          }
        >
          Error with action
        </Button>
      </Demo>
    </DemoGroup>
  );
}
