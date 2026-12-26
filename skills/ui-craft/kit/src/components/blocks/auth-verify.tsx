import * as React from "react";
import { DeviceMobile } from "@phosphor-icons/react";
import { Button } from "@/components/ui/button";
import { OtpInput } from "@/components/ui/otp-input";

export interface AuthVerifyProps {
  title?: React.ReactNode;
  /** Where the code went, e.g. "your phone ending 42". */
  destination?: React.ReactNode;
  length?: number;
  /** Return true when the code is right. */
  onVerify?: (code: string) => Promise<boolean> | boolean;
  onResend?: () => void;
  /** Seconds before "Resend" is available again. */
  resendAfter?: number;
  onUseBackup?: () => void;
}

/** Two-step verification: a code input that submits itself when complete. */
export function AuthVerify({
  title = "Enter the code",
  destination = "the authenticator app on your phone",
  length = 6,
  onVerify,
  onResend,
  resendAfter = 30,
  onUseBackup,
}: AuthVerifyProps) {
  const [code, setCode] = React.useState("");
  const [state, setState] = React.useState<"idle" | "checking" | "wrong" | "ok">("idle");
  const [wait, setWait] = React.useState(resendAfter);

  React.useEffect(() => {
    if (wait <= 0) return;
    const t = window.setTimeout(() => setWait((w) => w - 1), 1000);
    return () => window.clearTimeout(t);
  }, [wait]);

  async function verify(value: string) {
    setState("checking");
    // Demo default: "123456" is accepted.
    const ok = await (onVerify?.(value) ?? new Promise<boolean>((r) => setTimeout(() => r(value === "123456"), 600)));
    setState(ok ? "ok" : "wrong");
    if (!ok) setCode("");
  }

  return (
    <div className="@container w-full max-w-sm rounded-xl border border-line bg-surface p-7 @[22rem]:p-9">
      <span className="relative grid size-11 place-items-center rounded-lg border border-line bg-surface text-fg">
        <span aria-hidden className="absolute -right-1.5 -top-1.5 size-3.5 rounded-[3px] bg-tint-blue" />
        <DeviceMobile weight="bold" className="relative size-5" />
      </span>
      <h1 className="mt-6 text-xl font-semibold tracking-[-0.01em] text-fg">{state === "ok" ? "You're in" : title}</h1>
      <p className="mt-2 text-sm text-fg-muted">
        {state === "ok" ? "Verified. Taking you to your workspace." : <>We sent a {length}-digit code to {destination}.</>}
      </p>

      {state !== "ok" && (
        <div className="mt-8 flex flex-col gap-4">
          <OtpInput
            value={code}
            onChange={(v) => {
              setCode(v);
              if (state === "wrong") setState("idle");
            }}
            onComplete={verify}
            length={length}
            groupSize={length === 6 ? 3 : undefined}
            invalid={state === "wrong"}
            disabled={state === "checking"}
            autoFocus
          />
          <p aria-live="polite" className={state === "wrong" ? "text-[13px] text-ink-red" : "text-[13px] text-fg-muted"}>
            {state === "wrong" ? "That code didn't work. Check the latest one and try again." : state === "checking" ? "Checking…" : "Tip: the demo accepts 123456."}
          </p>
          <Button size="lg" loading={state === "checking"} disabled={code.length < length} onClick={() => verify(code)}>
            Verify
          </Button>
          <div className="flex items-center justify-between text-[13px]">
            <button
              type="button"
              disabled={wait > 0}
              onClick={() => {
                onResend?.();
                setWait(resendAfter);
              }}
              className="text-fg underline decoration-line-strong underline-offset-4 hover:decoration-fg disabled:text-fg-subtle disabled:no-underline"
            >
              {wait > 0 ? `Resend in ${wait}s` : "Resend code"}
            </button>
            <button type="button" onClick={onUseBackup} className="text-fg-muted hover:text-fg">
              Use a backup code
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
