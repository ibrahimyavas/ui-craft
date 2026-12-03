import { GithubLogo, GoogleLogo } from "@phosphor-icons/react";
import { toast } from "@/components/ui/toast";
import { SiteHeader } from "@/components/blocks/site-header";
import { HeroEditorial } from "@/components/blocks/hero-editorial";
import { HeroSplit } from "@/components/blocks/hero-split";
import { LogoCloud } from "@/components/blocks/logo-cloud";
import { FeatureGrid } from "@/components/blocks/feature-grid";
import { StatsBand } from "@/components/blocks/stats-band";
import { Testimonials } from "@/components/blocks/testimonials";
import { PricingTiers } from "@/components/blocks/pricing-tiers";
import { PricingComparison } from "@/components/blocks/pricing-comparison";
import { FaqSection } from "@/components/blocks/faq-section";
import { CtaBanner } from "@/components/blocks/cta-banner";
import { ContactSplit } from "@/components/blocks/contact-split";
import { AuthSignIn } from "@/components/blocks/auth-sign-in";
import { AuthVerify } from "@/components/blocks/auth-verify";
import { SiteFooter } from "@/components/blocks/site-footer";
import { NotFound } from "@/components/blocks/not-found";
import { DemoGroup } from "../demo";
import { BlockFrame } from "../block-frame";

const b = (name: string) => `blocks/${name}`;

const providers = [
  { id: "google", label: "Google", icon: <GoogleLogo weight="bold" />, onClick: () => toast({ title: "Continue with Google" }) },
  { id: "github", label: "GitHub", icon: <GithubLogo weight="bold" />, onClick: () => toast({ title: "Continue with GitHub" }) },
];

export function Blocks() {
  return (
    <>
      <DemoGroup
        id="marketing"
        index="01"
        title="Marketing"
        description="Headers, heroes and the sections in between. Every block takes its content as props and ships with realistic defaults."
      >
        <BlockFrame id="site-header" title="Site header" description="Links with menus, actions, and a side sheet in narrow containers." files={[b("site-header")]}>
          <SiteHeader sticky={false} active="Pricing" />
          <div className="h-40" />
        </BlockFrame>
        <BlockFrame id="hero-editorial" title="Hero: editorial" description="Serif headline, wide photo and a row of facts. For studios and portfolios." files={[b("hero-editorial")]}>
          <HeroEditorial />
        </BlockFrame>
        <BlockFrame id="hero-split" title="Hero: split" description="Copy on the left, a product preview on the right. Pass your own preview." files={[b("hero-split")]}>
          <HeroSplit />
        </BlockFrame>
        <BlockFrame id="logo-cloud" title="Logo cloud" files={[b("logo-cloud")]}>
          <LogoCloud />
        </BlockFrame>
        <BlockFrame id="feature-grid" title="Feature grid" files={[b("feature-grid")]}>
          <FeatureGrid />
        </BlockFrame>
        <BlockFrame id="stats-band" title="Stats band" files={[b("stats-band")]}>
          <StatsBand />
        </BlockFrame>
        <BlockFrame id="testimonials" title="Testimonials" files={[b("testimonials")]}>
          <Testimonials />
        </BlockFrame>
        <BlockFrame id="cta-banner" title="Call to action" description="Pass onSubmit for an email field, or an action for a single button." files={[b("cta-banner")]}>
          <CtaBanner onSubmit={() => new Promise((r) => setTimeout(r, 700))} />
        </BlockFrame>
      </DemoGroup>

      <DemoGroup id="commerce" index="02" title="Pricing & support" description="Plans, comparison, questions and contact.">
        <BlockFrame id="pricing-tiers" title="Pricing tiers" description="Monthly and yearly billing, with one plan emphasized." files={[b("pricing-tiers")]}>
          <PricingTiers onSelect={(p, billing) => toast({ title: `${p.name} selected`, description: `Billed ${billing}` })} />
        </BlockFrame>
        <BlockFrame id="pricing-comparison" title="Plan comparison" description="Grouped feature matrix with a pinned first column." files={[b("pricing-comparison")]}>
          <PricingComparison />
        </BlockFrame>
        <BlockFrame id="faq-section" title="FAQ" description="Category filter and search on top of the accordion." files={[b("faq-section")]}>
          <FaqSection />
        </BlockFrame>
        <BlockFrame id="contact-split" title="Contact" description="Details beside a short brief form, with a sent state." files={[b("contact-split")]}>
          <ContactSplit />
        </BlockFrame>
      </DemoGroup>

      <DemoGroup id="app" index="03" title="Auth & system pages" description="Sign-in flows and the pages people hit when something goes wrong.">
        <BlockFrame id="auth-sign-in" title="Sign in" description="Password and magic-link modes. The demo always rejects the password, so you can see the error." files={[b("auth-sign-in")]} center>
          <AuthSignIn providers={providers} />
        </BlockFrame>
        <BlockFrame id="auth-verify" title="Verify code" description="Submits itself when the last digit is in. The demo accepts 123456." files={[b("auth-verify")]} center>
          <AuthVerify onResend={() => toast.info("New code sent")} />
        </BlockFrame>
        <BlockFrame id="site-footer" title="Site footer" files={[b("site-footer")]}>
          <SiteFooter />
        </BlockFrame>
        <BlockFrame id="not-found" title="404" files={[b("not-found")]}>
          <NotFound onSearch={(q) => toast({ title: `Searching for "${q}"` })} />
        </BlockFrame>
      </DemoGroup>
    </>
  );
}
