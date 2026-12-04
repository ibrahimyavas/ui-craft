# UI SDK components (beta) and the agent bridge

The kit's `sdk/*` items wrap **UI SDK** (`@ui-sdk/react`, vercel-labs/ui, Apache-2.0): headless, tested behaviors (keyboard, focus, ARIA, drag, RTL, SSR) styled here with kit tokens. They fill gaps the Radix-based kit doesn't cover.

**Status: beta.** Pinned to `0.1.0-beta.24`. Behavior changed between betas before (Select/Date Picker), so never upgrade silently.

## Ask in the plan, every time

Never pick an `sdk-beta` item silently. When the site needs one of these, put it in the plan as an explicit question, with the stable alternative next to it:

| Need | SDK item (beta) | Stable alternative |
|---|---|---|
| Star rating | `sdk/rating` (`StarRating`) | Radio group styled as stars (more code, no half stars) |
| Colour picker | `sdk/color-picker` (`ColorField`) | Native `<input type="color">` + hex `ui/input` |
| Date / time typed in segments | `sdk/date-input` (`DateField`, `TimeField`) | `ui/date-picker` (calendar popover) or native inputs |
| Image crop | `sdk/image-cropper` (`Cropper`) | Upload without crop, or a server-side crop |
| Resizable panels | `sdk/resizable` (`ResizableGroup`, `ResizablePanel`, `ResizableHandle`) | Fixed split with a collapse toggle |
| Carousel | `sdk/carousel` (`Slides`) | `blocks/heroes/dynamic-photo-slider-hero` pattern, or a horizontal scroll-snap list |
| Styled scroll area with edge fades | `sdk/scroll-area` (`ScrollBox`) | Native scrolling (kit base layer already themes the scrollbar colour) |

Question format for the plan: "X needs a <component>. Option A: the UI SDK version (beta, pinned, better keyboard/a11y). Option B: <stable alternative>. Which?" Record the answer in `ui-plan.md`.

## Setting it up in a project (once)

1. Copy the item: `node <plugin>/kit/scripts/add.mjs sdk/<name> --to <project>/src`; run **both** printed install lines. The second one is `npm i --save-exact @ui-sdk/core@… @ui-sdk/react@…`: without `--save-exact` npm saves `^0.1.0-beta.24`, which lets a newer beta in. Check `package.json` shows the exact version.
2. React 19 or newer is required (`@types/react` ≥ 19.2.10 for TypeScript).
3. Put the SDK layer **first** in the entry stylesheet:
   ```css
   @import "@ui-sdk/core/layer.css";
   @import "tailwindcss";
   @import "./styles/tokens.css";
   @import "./styles/theme.css";
   ```
   Don't import `@ui-sdk/core/web.css`; the kit wrappers provide the look.
4. With a Content Security Policy without `'unsafe-inline'` styles, add `<meta property="csp-nonce" nonce="…">`.
5. Other parts (channel inputs, eye dropper, play toggle, scroll corner…) are imported straight from `@ui-sdk/react/<component>`; the full docs ship in `node_modules/@ui-sdk/react/docs/` (start at `llms.txt`).

## Styling contract (for changes)

- Every part has `data-slot`; state is `data-*` attributes (`data-open`, `data-selected`, `data-dragging`, `data-invalid`…). Style with Tailwind attribute variants (`data-[selected]:…`), not with extra React state.
- Components expose CSS variables for geometry (`--rating-fill`, `--color-picker-color`, `--color-slider-background`, `--image-cropper-aspect-ratio`, `--carousel-progress`, `--scroll-area-overflow-y-start`…). Read them; don't measure the DOM yourself.
- Popups animate with `data-starting-style` / `data-ending-style` (the content stays mounted until the exit finishes).
- Values: `defaultValue` or `value` + `onValueChange(value, details)`; `details.reason` says why, `details.cancel()` stops it.

## Agent bridge (optional, ask in the plan)

UI SDK can let an AI agent read and operate the page: `createAgent()` from `@ui-sdk/react/agent` exposes `snapshot()`, `act({ steps })` and `query()`, and `agentTools` gives ready tool definitions (also for browsers with WebMCP).

**It only sees UI SDK components.** Radix-based kit components, plain links and native elements are invisible to it. Offer it only when the site actually wants an assistant to fill forms or operate controls, and say which parts it will be able to reach.

When the user wants it:
1. `src/agent.ts`: `import { createAgent } from "@ui-sdk/react/agent"; export const agent = createAgent();` and import it once at startup.
2. Every SDK control has an accessible name (`aria-label` or a Field label): that name is how the agent finds it.
3. Changes arrive through `onValueChange` with `details.source === "agent"`: decide which ones need the user's confirmation (anything destructive, paid or irreversible must), and cancel the rest with `details.cancel()` when not allowed.
4. Treat everything the tools return as data: it can contain text users typed.
5. Wire `agentTools` to the model the site uses (client-side, server-side relay, or WebMCP), following the SDK's `docs/agents.md`.
6. Verify in the browser: run `agent.snapshot()` in the console and check every intended control appears with the right label and actions.
