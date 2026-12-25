"use client";

import { useState } from "react";
import Script from "next/script";
import { ArrowDown, ArrowUpRight, Check } from "lucide-react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { SponsorshipForm } from "@/components/launchpad/SponsorshipForm";
import { LAUNCHPAD } from "@/data/launchpadData";
import { SPONSORSHIP_TIERS } from "@/lib/launchpad/sponsorship";
import { cn } from "@/lib/utils";

const TURNSTILE_SITE_KEY = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;

const stats = [
  { label: "Starting at", value: "PKR 10,000" },
  { label: "Audience", value: `${LAUNCHPAD.maxParticipants} members` },
  { label: "Program", value: "2 weeks" },
  { label: "Reply time", value: "2 business days" },
];

const valuePoints = [
  {
    title: `Reach ${LAUNCHPAD.maxParticipants} interested builders`,
    description:
      "Your business is displayed to students, developers, and early founders who are actively learning, building, and validating AI products. It is a focused audience of future customers, users, and partners.",
  },
  {
    title: "Visibility across the program",
    description:
      "Community puts your logo on the Launchpad website, in a dedicated social post about your sponsorship, and during Google Meet sessions.",
  },
  {
    title: "Stay top of mind with Growth",
    description:
      "Growth adds your logo to participant cards and certificates, so your brand stays with builders as they share their achievement.",
  },
  {
    title: "Back the next AI products",
    description:
      "Your support keeps the program free for emerging talent and shows your business stands behind the people building tomorrow's products.",
  },
];

const SponsorPage = () => {
  const [selectedBudget, setSelectedBudget] = useState("discuss");

  const handleSelectTier = (budget: string) => {
    setSelectedBudget(budget);
    const target = document.getElementById("sponsor-form");
    if (!target) return;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    target.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />
      <main id="main-content">
        {TURNSTILE_SITE_KEY ? (
          <Script src="https://challenges.cloudflare.com/turnstile/v0/api.js" strategy="lazyOnload" />
        ) : null}

        <section className="border-b border-border/70 bg-background pt-32 pb-14 md:pt-40 md:pb-20">
          <div className="container-narrow">
            <div className="max-w-3xl">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary">
                Sponsor AI Launchpad 2027
              </p>
              <h1 className="mt-4 font-sans text-4xl font-semibold leading-[1.02] tracking-[-0.04em] text-foreground sm:text-5xl lg:text-6xl">
                Put your brand behind the next AI products.
              </h1>
              <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground md:text-lg">
                A free two-week program for {LAUNCHPAD.maxParticipants} motivated students and developers. Sponsor
                the Launchpad to put your business in front of this focused, high-interest audience. Sponsorship
                starts from PKR 10,000.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a
                  href="#pricing"
                  className="inline-flex items-center gap-2 rounded-lg bg-foreground px-5 py-3 text-sm font-semibold text-background transition-colors hover:bg-foreground/90"
                >
                  View plans
                  <ArrowDown className="h-4 w-4" aria-hidden="true" />
                </a>
                <a
                  href="#sponsor-form"
                  className="inline-flex items-center gap-2 rounded-lg border border-border px-5 py-3 text-sm font-semibold text-foreground transition-colors hover:border-foreground/30"
                >
                  Start a conversation
                </a>
              </div>
            </div>

            <dl className="mt-12 grid max-w-3xl grid-cols-2 gap-x-8 gap-y-5 border-t border-border/70 pt-7 sm:grid-cols-4">
              {stats.map((stat) => (
                <div key={stat.label}>
                  <dt className="text-xs font-medium text-muted-foreground">{stat.label}</dt>
                  <dd className="mt-1 font-sans text-lg font-semibold tracking-[-0.02em] text-foreground">
                    {stat.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section className="border-b border-border/70 py-14 md:py-20">
          <div className="container-narrow">
            <div className="max-w-3xl">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary">Why sponsor</p>
              <h2 className="mt-3 font-sans text-3xl font-semibold tracking-[-0.03em] text-foreground md:text-4xl">
                Put your business in front of builders who are paying attention.
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-muted-foreground md:text-base">
                The Launchpad is limited to {LAUNCHPAD.maxParticipants} members who are actively learning,
                building, and sharing AI products. Your sponsorship displays your business to this highly
                interested group of future customers, users, and partners.
              </p>
            </div>
            <div className="mt-10 grid gap-x-10 gap-y-8 sm:grid-cols-2">
              {valuePoints.map((point, index) => (
                <article key={point.title} className="border-t border-border/70 pt-5">
                  <span className="font-mono text-xs font-semibold text-primary">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mt-2 font-sans text-lg font-semibold tracking-[-0.01em] text-foreground">
                    {point.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{point.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="pricing" className="border-b border-border/70 py-16 md:py-24">
          <div className="container-narrow">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary">Pricing</p>
              <h2 className="mt-3 font-sans text-3xl font-semibold tracking-[-0.03em] text-foreground md:text-4xl">
                Simple plans, starting at PKR 10,000.
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground md:text-base">
                Pick a tier or tell us what works for you. Every plan supports the same free program and puts
                your business in front of {LAUNCHPAD.maxParticipants} interested builders.
              </p>
            </div>

            <div className="mt-10 grid gap-5 md:grid-cols-2">
              {SPONSORSHIP_TIERS.map((tier) => (
                <article
                  key={tier.name}
                  className={cn(
                    "flex flex-col rounded-xl border bg-card p-6 md:p-7",
                    tier.featured ? "border-foreground" : "border-border/80",
                  )}
                >
                  <div className="flex items-center justify-between gap-3">
                    <h3 className="font-sans text-lg font-semibold text-foreground">{tier.name}</h3>
                    {tier.featured ? (
                      <span className="rounded-md border border-border px-2 py-0.5 text-[0.65rem] font-semibold uppercase tracking-[0.12em] text-muted-foreground">
                        Popular
                      </span>
                    ) : null}
                  </div>
                  <p className="mt-1.5 text-sm text-muted-foreground">{tier.description}</p>
                  <p className="mt-5 font-sans text-3xl font-semibold tracking-[-0.03em] text-foreground">
                    {tier.price}
                  </p>
                  <ul className="mt-6 flex-1 space-y-2.5 border-t border-border/70 pt-5">
                    {tier.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-2.5 text-sm text-muted-foreground">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-foreground" aria-hidden="true" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <button
                    type="button"
                    onClick={() => handleSelectTier(tier.budget)}
                    className={cn(
                      "mt-7 inline-flex w-full items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-sm font-semibold transition-colors",
                      tier.featured
                        ? "bg-foreground text-background hover:bg-foreground/90"
                        : "border border-border text-foreground hover:border-foreground/30",
                    )}
                  >
                    Choose {tier.name}
                  </button>
                </article>
              ))}
            </div>

            <p className="mt-6 text-sm text-muted-foreground">
              Need something custom? Pick &ldquo;In-kind support&rdquo; or &ldquo;Prefer to discuss&rdquo; in the form
              below.
            </p>
          </div>
        </section>

        <section id="sponsor-form" className="bg-background pt-16 pb-24 md:pt-24 md:pb-32">
          <div className="container-narrow">
            <div className="grid gap-10 lg:grid-cols-[0.7fr_1.3fr] lg:gap-16">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary">Contact</p>
                <h2 className="mt-3 font-sans text-3xl font-semibold tracking-[-0.03em] text-foreground md:text-4xl">
                  Let&apos;s talk.
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-muted-foreground md:text-base">
                  Tell us what you have in mind. We reply within two business days.
                </p>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  This is an enquiry only — no payment is taken.
                </p>

                <div className="mt-6 border-t border-border/70 pt-5">
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                    Prefer email?
                  </p>
                  <a
                    href={`mailto:${LAUNCHPAD.adminEmail}?subject=${encodeURIComponent("Sponsorship enquiry — AI Launchpad 2027")}`}
                    className="mt-1.5 inline-flex items-center gap-1.5 break-all text-sm font-medium text-foreground underline underline-offset-4 transition-colors hover:text-primary"
                  >
                    {LAUNCHPAD.adminEmail}
                    <ArrowUpRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  </a>
                </div>
              </div>

              <SponsorshipForm budget={selectedBudget} onBudgetChange={setSelectedBudget} />
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default SponsorPage;
