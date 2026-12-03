import * as React from "react";
import { ArrowLeft, EnvelopeSimple, GithubLogo, GoogleLogo } from "@phosphor-icons/react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Field } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { Alert } from "@/components/ui/alert";

export interface AuthSignInProps {
  brand?: React.ReactNode;
  title?: React.ReactNode;
  /** Return an error message to show it, or nothing on success. */
  onPasswordSignIn?: (email: string, password: string, remember: boolean) => Promise<string | void> | string | void;
  onMagicLink?: (email: string) => Promise<void> | void;
  /** Leave empty to hide social buttons. */
  providers?: { id: string; label: string; icon: React.ReactNode; onClick?: () => void }[];
  forgotHref?: string;
  signUpHref?: string;
}

/** Sign-in card with password and magic-link modes, plus optional social providers. */
export function AuthSignIn({
  brand = <span className="font-serif text-2xl tracking-[-0.02em] text-fg">Ledger</span>,
  title = "Welcome back",
  onPasswordSignIn,
  onMagicLink,
  providers = [
    { id: "google", label: "Google", icon: <GoogleLogo weight="bold" /> },
    { id: "github", label: "GitHub", icon: <GithubLogo weight="bold" /> },
  ],
  forgotHref = "#",
  signUpHref = "#",
}: AuthSignInProps) {
  const [mode, setMode] = React.useState<"password" | "magic" | "sent">("password");
  const [email, setEmail] = React.useState("");
  const [password, setPassword] = React.useState("");
  const [remember, setRemember] = React.useState(true);
  const [busy, setBusy] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setError(null);
    try {
      if (mode === "magic") {
        await (onMagicLink?.(email) ?? new Promise((r) => setTimeout(r, 700)));
        setMode("sent");
      } else {
        const msg = await (onPasswordSignIn?.(email, password, remember) ??
          new Promise<string>((r) => setTimeout(() => r("That email and password don't match. Try again or use a sign-in link."), 700)));
        if (msg) setError(msg);
      }
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="@container w-full max-w-sm rounded-xl border border-line bg-surface p-7 @[22rem]:p-9">
      <div className="flex flex-col gap-2">
        {brand}
        <h1 className="mt-6 text-xl font-semibold tracking-[-0.01em] text-fg">
          {mode === "sent" ? "Check your email" : title}
        </h1>
        <p className="text-sm text-fg-muted">
          {mode === "sent" ? (
            <>
              We sent a sign-in link to <span className="text-fg">{email}</span>. It works for 15 minutes.
            </>
          ) : mode === "magic" ? (
            "We'll email you a link. No password needed."
          ) : (
            "Sign in to your workspace."
          )}
        </p>
      </div>

      {mode === "sent" ? (
        <div className="mt-8 flex flex-col gap-3">
          <Button variant="secondary" onClick={() => setMode("magic")}>
            <ArrowLeft weight="bold" /> Use a different email
          </Button>
        </div>
      ) : (
        <>
          {providers.length > 0 && (
            <>
              <div className="mt-8 grid grid-cols-2 gap-2">
                {providers.map((p) => (
                  <Button key={p.id} variant="secondary" onClick={p.onClick} type="button">
                    {p.icon} {p.label}
                  </Button>
                ))}
              </div>
              <div className="my-6 flex items-center gap-3 text-xs text-fg-subtle">
                <span className="h-px flex-1 bg-line" /> or <span className="h-px flex-1 bg-line" />
              </div>
            </>
          )}
          <form onSubmit={submit} className={providers.length ? "flex flex-col gap-4" : "mt-8 flex flex-col gap-4"}>
            {error && <Alert tone="error">{error}</Alert>}
            <Field label="Email" htmlFor="si-email">
              <Input id="si-email" type="email" autoComplete="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@studio.com" />
            </Field>
            {mode === "password" && (
              <>
                <Field
                  label={
                    <span className="flex w-full items-center justify-between">
                      Password
                      <a href={forgotHref} className="font-normal text-fg-muted underline-offset-4 hover:text-fg hover:underline">
                        Forgot it?
                      </a>
                    </span>
                  }
                  htmlFor="si-password"
                >
                  <Input id="si-password" type="password" autoComplete="current-password" required value={password} onChange={(e) => setPassword(e.target.value)} invalid={!!error} />
                </Field>
                <div className="flex items-center gap-2">
                  <Checkbox id="si-remember" checked={remember} onCheckedChange={(v) => setRemember(v === true)} />
                  <Label htmlFor="si-remember" className="font-normal text-fg-body">
                    Keep me signed in for 30 days
                  </Label>
                </div>
              </>
            )}
            <Button type="submit" size="lg" loading={busy} className="mt-2">
              {mode === "magic" ? "Email me a link" : "Sign in"}
            </Button>
            <Button
              type="button"
              variant="ghost"
              onClick={() => {
                setError(null);
                setMode(mode === "magic" ? "password" : "magic");
              }}
            >
              {mode === "magic" ? "Use a password instead" : <><EnvelopeSimple weight="bold" /> Email me a sign-in link</>}
            </Button>
          </form>
        </>
      )}

      <p className="mt-8 border-t border-line pt-6 text-center text-[13px] text-fg-muted">
        New here?{" "}
        <a href={signUpHref} className="text-fg underline decoration-line-strong underline-offset-4 hover:decoration-fg">
          Create a workspace
        </a>
      </p>
    </div>
  );
}
