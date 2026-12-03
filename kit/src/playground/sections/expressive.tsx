import * as React from "react";
import { ArrowDown, Compass, Heart, ShareNetwork, VideoCamera } from "@phosphor-icons/react";
import { SegmentedControl } from "@/components/ui/segmented-control";
import { Slider } from "@/components/ui/slider";
import { Label } from "@/components/ui/label";
import { toast } from "@/components/ui/toast";
import {
  ArrowPillButton,
  AuroraMeshButton,
  ChromeRimButton,
  CyberGlowButton,
  ElectricGlassButton,
  LiquidGlassButton,
  NeonPillDock,
  RainbowAuraButton,
} from "@/components/expressive/fancy-buttons";
import { GradientText } from "@/components/expressive/gradient-text";
import { RotatingText } from "@/components/expressive/rotating-text";
import { StaggeredText } from "@/components/expressive/staggered-text";
import { ScrollRevealText } from "@/components/expressive/scroll-reveal-text";
import { CircularText } from "@/components/expressive/circular-text";
import { HighlightText } from "@/components/expressive/highlight-text";
import { AuroraBackground } from "@/components/expressive/aurora-background";
import { SpotlightBackground } from "@/components/expressive/spotlight-background";
import { MeshGradient } from "@/components/expressive/mesh-gradient";
import { DitherWave, DITHER_PALETTES } from "@/components/expressive/dither-wave";
import { AsciiWaves, ASCII_TONES } from "@/components/expressive/ascii-waves";
import { TerminalLoader, OrbLoader, DotsLoader } from "@/components/expressive/loaders";
import { DemoGroup, Demo } from "../demo";

const x = (name: string) => `expressive/${name}`;

function Stage({ children, className, dark = true }: { children: React.ReactNode; className?: string; dark?: boolean }) {
  return (
    <div
      className={
        "flex min-h-56 w-full flex-wrap items-center justify-center gap-6 rounded-xl border p-8 sm:p-12 " +
        (dark ? "border-white/5 bg-[#0a0c12] text-white " : "border-line bg-[#eef2f8] ") +
        (className ?? "")
      }
    >
      {children}
    </div>
  );
}

function Controls({ children }: { children: React.ReactNode }) {
  return <div className="flex flex-wrap items-end gap-x-8 gap-y-4">{children}</div>;
}

function BackgroundDemos() {
  const [dither, setDither] = React.useState<keyof typeof DITHER_PALETTES>("electric");
  const [pixel, setPixel] = React.useState([3]);
  const [ascii, setAscii] = React.useState<keyof typeof ASCII_TONES>("silver");
  const [mesh, setMesh] = React.useState<"pastel" | "sunset" | "midnight">("pastel");

  return (
    <>
      <Demo id="aurora" title="Aurora" description="Blurred color blobs drifting slowly. CSS transforms only." files={[x("aurora-background")]} plain>
        <AuroraBackground className="h-80 rounded-xl">
          <div className="flex size-full flex-col items-center justify-center gap-3 text-center text-white">
            <span className="font-mono text-xs uppercase tracking-[0.2em] opacity-70">Now in beta</span>
            <p className="font-serif text-5xl tracking-[-0.03em]">Quiet tools, loud results.</p>
          </div>
        </AuroraBackground>
      </Demo>

      <Demo id="spotlight" title="Spotlight" description="Move the pointer: a soft light follows it and reveals a grid." files={[x("spotlight-background")]} plain>
        <SpotlightBackground className="h-80 rounded-xl">
          <div className="flex size-full items-center justify-center p-8 text-center">
            <p className="max-w-md font-serif text-4xl leading-tight tracking-[-0.02em] text-white">Find the thing you lost in the dark.</p>
          </div>
        </SpotlightBackground>
      </Demo>

      <Demo id="mesh" title="Mesh gradient" description="Four-corner mesh with a hairline grid. Static, so it costs nothing." files={[x("mesh-gradient")]} plain>
        <Controls>
          <SegmentedControl aria-label="Mesh preset" size="sm" value={mesh} onValueChange={setMesh} options={[{ value: "pastel", label: "Pastel" }, { value: "sunset", label: "Sunset" }, { value: "midnight", label: "Midnight" }]} />
        </Controls>
        <MeshGradient preset={mesh} className="h-72 rounded-xl border border-line">
          <div className={"flex size-full items-center justify-center " + (mesh === "midnight" ? "text-white" : "text-[#111]")}>
            <p className="font-serif text-5xl tracking-[-0.03em]">Soft light, sharp work.</p>
          </div>
        </MeshGradient>
      </Demo>

      <Demo id="dither" title="Dither wave" description="Ordered dithering on a canvas. Pauses off-screen; one still frame with reduced motion." files={[x("dither-wave")]} plain>
        <Controls>
          <SegmentedControl
            aria-label="Dither palette"
            size="sm"
            value={dither}
            onValueChange={setDither}
            options={(Object.keys(DITHER_PALETTES) as (keyof typeof DITHER_PALETTES)[]).map((k) => ({ value: k, label: k[0].toUpperCase() + k.slice(1) }))}
          />
          <div className="flex w-48 flex-col gap-2">
            <Label>Pixel size: {pixel[0]}</Label>
            <Slider value={pixel} onValueChange={setPixel} min={1} max={6} step={1} thumbLabels={["Pixel size"]} />
          </div>
        </Controls>
        <DitherWave palette={dither} pixelSize={pixel[0]} className="h-80 rounded-xl" />
      </Demo>

      <Demo id="ascii" title="ASCII waves" description="A field of characters; denser glyphs mark the crests. Hover to push the wave." files={[x("ascii-waves")]} plain>
        <Controls>
          <SegmentedControl
            aria-label="ASCII tone"
            size="sm"
            value={ascii}
            onValueChange={setAscii}
            options={(Object.keys(ASCII_TONES) as (keyof typeof ASCII_TONES)[]).map((k) => ({ value: k, label: k[0].toUpperCase() + k.slice(1) }))}
          />
        </Controls>
        <AsciiWaves tone={ascii} className="h-80 rounded-xl" />
      </Demo>
    </>
  );
}

export function Expressive() {
  const [dock, setDock] = React.useState("home");

  return (
    <>
      <DemoGroup
        id="buttons-x"
        index="01"
        title="Buttons"
        description="Glass, chrome and glow. Use one on a page, for the action that matters most. All have loading and disabled states and calm down with reduced motion."
      >
        <Demo id="glow-buttons" title="Glow & glass" files={[x("fancy-buttons")]} plain>
          <Stage>
            <RainbowAuraButton onClick={() => toast({ title: "Rainbow aura" })}>Get unlimited access</RainbowAuraButton>
            <CyberGlowButton glow="cyan">Deploy</CyberGlowButton>
            <CyberGlowButton glow="violet">Mint</CyberGlowButton>
            <CyberGlowButton glow="emerald" loading>
              Syncing
            </CyberGlowButton>
            <ElectricGlassButton>Start free trial</ElectricGlassButton>
          </Stage>
        </Demo>
        <Demo id="chrome-buttons" title="Chrome, aurora & arrow" files={[x("fancy-buttons")]} plain>
          <Stage>
            <ChromeRimButton companion={{ label: "Ask the assistant", onClick: () => toast({ title: "Assistant" }) }}>Get started</ChromeRimButton>
            <AuroraMeshButton variant="ruby">Reserve a table</AuroraMeshButton>
            <AuroraMeshButton variant="lagoon">Book the cabin</AuroraMeshButton>
            <ArrowPillButton>Continue</ArrowPillButton>
            <ArrowPillButton arrow="left" size="sm">
              Back
            </ArrowPillButton>
          </Stage>
        </Demo>
        <Demo id="liquid" title="Liquid glass & neon dock" files={[x("fancy-buttons")]} plain>
          <Stage dark={false}>
            <LiquidGlassButton size="lg">Liquid glass</LiquidGlassButton>
            <NeonPillDock
              primary={{ id: "home", label: "Home" }}
              value={dock}
              onValueChange={setDock}
              items={[
                { id: "video", label: "Video", icon: <VideoCamera weight="bold" /> },
                { id: "explore", label: "Explore", icon: <Compass weight="bold" /> },
                { id: "share", label: "Share", icon: <ShareNetwork weight="bold" /> },
                { id: "like", label: "Like", icon: <Heart weight="bold" /> },
              ]}
            />
          </Stage>
        </Demo>
      </DemoGroup>

      <DemoGroup id="text-x" index="02" title="Text effects" description="Headline treatments. The full text always stays readable to screen readers, and motion stops when people ask for less.">
        <Demo id="gradient-text" title="Gradient text" files={[x("gradient-text")]} plain>
          <Stage className="flex-col">
            <GradientText as="h3" className="font-serif text-6xl tracking-[-0.03em]">
              Made with patience.
            </GradientText>
            <GradientText border colors={["#40ffaa", "#4079ff", "#40ffaa", "#4079ff", "#40ffaa"]} duration={4} pauseOnHover className="text-sm font-medium">
              New: recurring invoices
            </GradientText>
          </Stage>
        </Demo>
        <Demo id="rotating-text" title="Rotating text" description="Words change letter by letter." files={[x("rotating-text")]} plain>
          <Stage dark={false} className="bg-surface">
            <h3 className="flex flex-wrap items-baseline justify-center gap-x-3 font-serif text-5xl tracking-[-0.03em] text-fg sm:text-6xl">
              Invoices for
              <RotatingText words={["architects", "bakers", "type designers", "studios"]} wordClassName="rounded-lg bg-primary px-3 pb-1 text-primary-fg" />
            </h3>
          </Stage>
        </Demo>
        <Demo id="staggered-text" title="Staggered text" description="Sharpens into place word by word, or letter by letter." files={[x("staggered-text")]} plain>
          <Stage dark={false} className="flex-col bg-surface">
            <StaggeredText as="h3" text="Fewer things, done well." className="font-serif text-6xl tracking-[-0.03em] text-fg" />
            <StaggeredText text="Every letter takes its time." by="letters" delay={0.03} className="text-lg text-fg-muted" />
          </Stage>
        </Demo>
        <Demo id="highlight-text" title="Highlight" description="A glowing marker sweeps under a word when it scrolls in." files={[x("highlight-text")]} plain>
          <Stage>
            <h3 className="max-w-2xl text-center font-serif text-5xl leading-tight tracking-[-0.02em]">
              Get paid <HighlightText tone="violet">nine days</HighlightText> sooner, on <HighlightText tone="cyan">every</HighlightText> invoice.
            </h3>
          </Stage>
        </Demo>
        <Demo id="circular-text" title="Circular text" description="A turning badge. Hover to speed it up." files={[x("circular-text")]} plain>
          <Stage dark={false} className="bg-surface text-fg">
            <CircularText text="Scroll down · See the work · " center={<ArrowDown weight="bold" className="size-6" />} />
            <CircularText text="Open studio · Istanbul · 2014 · " size={120} fontSize={11} onHover="pause" center={<span className="font-serif text-2xl">H</span>} />
          </Stage>
        </Demo>
        <Demo id="scroll-reveal-text" title="Scroll reveal" description="Words light up as the paragraph scrolls through the screen. Scroll slowly past it." files={[x("scroll-reveal-text")]} plain>
          <div className="rounded-xl border border-line bg-surface px-6 py-16 sm:px-12">
            <ScrollRevealText
              className="max-w-3xl font-serif text-4xl leading-[1.15] tracking-[-0.02em] text-fg"
              text="We started Ledger because the last Friday of every month was for invoices, awkward emails and spreadsheets. Now it takes twenty minutes, and the reminders go out on their own."
            />
          </div>
        </Demo>
      </DemoGroup>

      <DemoGroup id="backgrounds-x" index="03" title="Backgrounds" description="Surfaces to put a hero on. Canvas ones pause when off-screen and in background tabs.">
        <BackgroundDemos />
      </DemoGroup>

      <DemoGroup id="loaders-x" index="04" title="Loaders" description="Waiting, with some character. For full-panel loads; use Spinner or Skeleton inside regular UI.">
        <Demo id="loaders" title="Terminal, orb & dots" files={[x("loaders")]} plain>
          <div className="grid gap-4 md:grid-cols-2">
            <Stage className="min-h-72">
              <TerminalLoader />
            </Stage>
            <Stage className="min-h-72 flex-col">
              <OrbLoader label="Preparing report" />
              <DotsLoader className="text-2xl text-white/70" />
            </Stage>
          </div>
        </Demo>
      </DemoGroup>
    </>
  );
}
