import * as React from "react";
import { Button } from "@/components/ui/button";
import { Alert } from "@/components/ui/alert";
import { Progress, CircularProgress } from "@/components/ui/progress";
import { Spinner } from "@/components/ui/spinner";
import { Stepper } from "@/components/ui/stepper";
import { DemoGroup, Demo, Row } from "../demo";

const onboarding = [
  { title: "Studio details", description: "Name, address, VAT" },
  { title: "Invite team", description: "Up to 5 seats" },
  { title: "Connect bank", description: "For payment links" },
  { title: "First invoice" },
];

export function Feedback() {
  const [dismissed, setDismissed] = React.useState(false);
  const [step, setStep] = React.useState(1);

  return (
    <DemoGroup
      id="feedback"
      index="03"
      title="Feedback & progress"
      description="Ways to tell people what is happening: messages, progress, waiting and multi-step flows. Color only appears when it carries meaning."
    >
      <Demo id="alert" title="Alert" description="Inline messages. Warnings and errors are announced to screen readers right away." files={["alert"]} className="flex-col items-stretch">
        <Alert title="Bank details changed">Payment links created before Oct 4 still point to the old account.</Alert>
        <Alert tone="info" title="Sync paused">Changes save locally and upload when you are back online.</Alert>
        <Alert tone="success" title="All invoices sent">Five clients will get their October invoices this morning.</Alert>
        <Alert
          tone="warning"
          title="Trial ends in 3 days"
          actions={
            <Button size="sm" variant="secondary">
              Choose a plan
            </Button>
          }
        >
          Your projects stay, but you won't be able to send new invoices.
        </Alert>
        {!dismissed && (
          <Alert tone="error" title="Payment failed" onDismiss={() => setDismissed(true)}>
            The card ending 4417 was declined. Update it to keep your workspace active.
          </Alert>
        )}
      </Demo>

      <Demo id="progress" title="Progress" description="Linear and circular. Indeterminate when you can't tell how long it will take." files={["progress"]} className="items-start">
        <div className="grid w-full gap-6 sm:grid-cols-2">
          <Progress label="Storage" value={18.4} max={25} showValue={(v, m) => `${v} of ${m} GB`} />
          <Progress label="Monthly hours" value={118} max={140} tone="yellow" showValue />
          <Progress label="Invoices paid" value={41} max={48} tone="green" showValue />
          <Progress label="Importing contacts" indeterminate />
        </div>
        <Row label="Circular">
          <CircularProgress value={72}>72</CircularProgress>
          <CircularProgress value={40} tone="blue" size={36} thickness={3} />
          <CircularProgress value={92} tone="red" size={56} thickness={5}>
            92%
          </CircularProgress>
        </Row>
      </Demo>

      <Demo id="spinner" title="Spinner" description="For short waits. Inherits the text color." files={["spinner"]}>
        <Spinner size="xs" />
        <Spinner size="sm" />
        <Spinner size="md" />
        <Spinner size="lg" className="text-fg" />
        <span className="flex items-center gap-2 text-sm text-fg-muted">
          <Spinner size="sm" /> Generating PDF
        </span>
      </Demo>

      <Demo id="stepper" title="Stepper" description="Horizontal or vertical. Completed steps can be clickable so people can go back." files={["stepper"]} className="flex-col items-stretch gap-10">
        <Stepper steps={onboarding} current={step} onStepClick={setStep} />
        <div className="grid gap-8 sm:grid-cols-[1fr_auto]">
          <Stepper steps={onboarding} current={step} orientation="vertical" onStepClick={setStep} />
          <div className="flex items-start gap-2">
            <Button variant="secondary" size="sm" disabled={step === 0} onClick={() => setStep((s) => s - 1)}>
              Back
            </Button>
            <Button size="sm" disabled={step === onboarding.length} onClick={() => setStep((s) => s + 1)}>
              {step >= onboarding.length - 1 ? "Finish" : "Next step"}
            </Button>
          </div>
        </div>
      </Demo>
    </DemoGroup>
  );
}
