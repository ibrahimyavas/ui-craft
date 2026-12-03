import * as React from "react";
import { ArrowRight, DownloadSimple, PaperPlaneTilt, Plus, Trash } from "@phosphor-icons/react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Field, Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectSeparator,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { Switch } from "@/components/ui/switch";
import { Badge } from "@/components/ui/badge";
import { Card, CardBody, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Kbd } from "@/components/ui/kbd";
import { Tooltip } from "@/components/ui/tooltip";
import { toast } from "@/components/ui/toast";
import { DemoGroup, Demo, Row } from "../demo";

export function Core() {
  const [sending, setSending] = React.useState(false);
  const [email, setEmail] = React.useState("billing@kuzeybakery");
  const emailInvalid = !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email);

  function send() {
    setSending(true);
    window.setTimeout(() => {
      setSending(false);
      toast.success("Invoice sent", { description: "INV-2042 is on its way to Kuzey Bakery." });
    }, 1200);
  }

  return (
    <DemoGroup
      id="core"
      index="01"
      title="Core primitives"
      description="The everyday pieces: actions, fields, labels and surfaces. Flat, hairline-bordered, with one solid color reserved for the main action."
    >
      <Demo id="button" title="Button" description="Primary is the only solid fill. Everything else stays quiet." files={["button"]}>
        <Row label="Variants">
          <Button>Create invoice</Button>
          <Button variant="secondary">Save draft</Button>
          <Button variant="ghost">Cancel</Button>
          <Button variant="danger">
            <Trash weight="bold" /> Delete
          </Button>
          <Button variant="link">View history</Button>
        </Row>
        <Row label="Sizes and states">
          <Button size="sm">Small</Button>
          <Button size="md">Medium</Button>
          <Button size="lg">
            Continue <ArrowRight weight="bold" />
          </Button>
          <Button loading>Saving</Button>
          <Button disabled variant="secondary">
            Disabled
          </Button>
          <Tooltip content="New project">
            <Button size="icon" variant="secondary" aria-label="New project">
              <Plus weight="bold" />
            </Button>
          </Tooltip>
          <Tooltip content="Export CSV">
            <Button size="icon" variant="ghost" aria-label="Export CSV">
              <DownloadSimple weight="bold" />
            </Button>
          </Tooltip>
        </Row>
      </Demo>

      <Demo
        id="inputs"
        title="Inputs"
        description="Input, Textarea, Select, Checkbox and Switch share one field style. Field adds the label and hint or error."
        files={["input", "textarea", "label", "select", "checkbox", "switch"]}
        className="items-stretch"
      >
        <Card className="w-full max-w-xl">
          <CardHeader>
            <CardTitle>New invoice</CardTitle>
            <CardDescription>Sent from studio@halic.design. The client gets a PDF and a payment link.</CardDescription>
          </CardHeader>
          <CardBody className="grid gap-5 sm:grid-cols-2">
            <Field label="Client" htmlFor="client">
              <Input id="client" defaultValue="Kuzey Bakery" />
            </Field>
            <Field
              label="Billing email"
              htmlFor="email"
              error={emailInvalid ? "That address is missing a domain ending." : undefined}
              hint="Invoices and reminders go here."
            >
              <Input id="email" value={email} onChange={(e) => setEmail(e.target.value)} invalid={emailInvalid} />
            </Field>
            <Field label="Currency" htmlFor="currency">
              <Select defaultValue="eur">
                <SelectTrigger id="currency">
                  <SelectValue placeholder="Pick a currency" />
                </SelectTrigger>
                <SelectContent>
                  <SelectGroup>
                    <SelectLabel>Common</SelectLabel>
                    <SelectItem value="eur">EUR · Euro</SelectItem>
                    <SelectItem value="usd">USD · US dollar</SelectItem>
                    <SelectItem value="try">TRY · Turkish lira</SelectItem>
                  </SelectGroup>
                  <SelectSeparator />
                  <SelectGroup>
                    <SelectLabel>Other</SelectLabel>
                    <SelectItem value="gbp">GBP · Pound sterling</SelectItem>
                    <SelectItem value="chf">CHF · Swiss franc</SelectItem>
                    <SelectItem value="jpy" disabled>
                      JPY · Japanese yen
                    </SelectItem>
                  </SelectGroup>
                </SelectContent>
              </Select>
            </Field>
            <Field label="Due in" htmlFor="due" hint="Net days after sending.">
              <Input id="due" type="number" defaultValue={14} min={0} />
            </Field>
            <Field label="Note to client" htmlFor="note" className="sm:col-span-2">
              <Textarea
                id="note"
                rows={3}
                defaultValue="Thanks for the smooth rebrand sprint. Bank details are on page two."
              />
            </Field>
            <div className="flex flex-col gap-3 sm:col-span-2">
              <div className="flex items-center gap-2.5">
                <Checkbox id="copy" defaultChecked />
                <Label htmlFor="copy" className="font-normal text-fg-body">
                  Send me a copy
                </Label>
              </div>
              <div className="flex items-center gap-2.5">
                <Switch id="remind" defaultChecked />
                <Label htmlFor="remind" className="font-normal text-fg-body">
                  Remind the client 7 days after the due date
                </Label>
              </div>
              <div className="flex items-center gap-2.5">
                <Checkbox id="locked" disabled />
                <Label htmlFor="locked" className="font-normal text-fg-body">
                  Lock line items (needs a paid plan)
                </Label>
              </div>
            </div>
          </CardBody>
          <CardFooter className="justify-end">
            <Button variant="ghost">Save draft</Button>
            <Button onClick={send} loading={sending} disabled={emailInvalid}>
              {!sending && <PaperPlaneTilt weight="bold" />} Send invoice
            </Button>
          </CardFooter>
        </Card>
      </Demo>

      <Demo id="badge" title="Badge" description="Small uppercase pills on the pastel tints. Use them for status, not decoration." files={["badge"]}>
        <Row>
          <Badge>Draft</Badge>
          <Badge tone="blue">Sent</Badge>
          <Badge tone="green" dot>
            Paid
          </Badge>
          <Badge tone="yellow" dot>
            Due soon
          </Badge>
          <Badge tone="red" dot>
            Overdue
          </Badge>
          <Badge tone="solid">New</Badge>
        </Row>
      </Demo>

      <Demo id="card" title="Card" description="One hairline border, 12px radius, generous padding. Interactive cards lift slightly on hover." files={["card"]} className="items-stretch">
        <div className="grid w-full gap-4 md:grid-cols-3">
          <Card interactive>
            <CardHeader>
              <Badge tone="green" className="self-start">Active</Badge>
              <CardTitle className="mt-2">Halic Architecture</CardTitle>
              <CardDescription>Website and portfolio CMS</CardDescription>
            </CardHeader>
            <CardBody className="font-mono text-xs text-fg-muted">12 tasks · due Oct 24</CardBody>
          </Card>
          <Card interactive>
            <CardHeader>
              <Badge tone="yellow" className="self-start">Review</Badge>
              <CardTitle className="mt-2">Marlow Type Foundry</CardTitle>
              <CardDescription>Specimen site for the Marlow Serif release</CardDescription>
            </CardHeader>
            <CardBody className="font-mono text-xs text-fg-muted">3 tasks · due Oct 9</CardBody>
          </Card>
          <Card className="bg-canvas-subtle">
            <CardHeader>
              <CardTitle>Plain card</CardTitle>
              <CardDescription>Not clickable, so no hover lift. Muted background for secondary panels.</CardDescription>
            </CardHeader>
            <CardBody />
          </Card>
        </div>
      </Demo>

      <Demo id="kbd" title="Kbd" description="Keyboard shortcuts drawn as physical keys." files={["kbd"]}>
        <p className="flex flex-wrap items-center gap-1.5 text-sm text-fg-muted">
          Search with <Kbd>Ctrl</Kbd> <Kbd>K</Kbd>, jump between sections with <Kbd>J</Kbd> / <Kbd>K</Kbd>, close with{" "}
          <Kbd>Esc</Kbd>
        </p>
      </Demo>
    </DemoGroup>
  );
}
