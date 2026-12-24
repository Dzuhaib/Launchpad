"use client";

import Script from "next/script";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  Check,
  ChevronDown,
  Code2,
  Compass,
  GraduationCap,
  Lightbulb,
  Presentation,
  Rocket,
  Sparkles,
  Target,
  Users,
  type LucideIcon,
} from "lucide-react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { RegistrationForm } from "@/components/launchpad/RegistrationForm";
import {
  AUDIENCES,
  BENEFITS,
  FAQS,
  LAUNCHPAD,
  ROADMAP,
  RULES,
  STAGES,
  TEAM_LIMITS,
} from "@/data/launchpadData";

const TURNSTILE_SITE_KEY = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;

const benefitIcons: Record<string, LucideIcon> = {
  compass: Compass,
  code: Code2,
  target: Target,
  presentation: Presentation,
  users: Users,
  badge: BadgeCheck,
};

const audienceIcons: Record<string, LucideIcon> = {
  graduation: GraduationCap,
  code: Code2,
  lightbulb: Lightbulb,
  rocket: Rocket,
};

const stats = [
  { label: "Cost to join", value: "Free" },
  { label: "Program", value: "2 weeks" },
  { label: "Format", value: "Solo or team" },
  { label: "Participant card", value: "PNG + PDF" },
];

const registrationPoints = [
  "Solo or team registration",
  `Teams: ${TEAM_LIMITS.minSize}–${TEAM_LIMITS.maxSize} incl. owner`,
  "PNG + PDF card with a verified link",
  "Free · No account needed",
];

const LaunchpadPage = () => {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />
      <main id="main-content">
        {TURNSTILE_SITE_KEY ? (
          <Script src="https://challenges.cloudflare.com/turnstile/v0/api.js" strategy="lazyOnload" />
        ) : null}

        {/* Hero */}
        <section className="border-b border-border/70 bg-background pt-32 pb-14 md:pt-40 md:pb-20">
          <div className="container-narrow">
            <div className="max-w-4xl">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary">
                Free community initiative · AI Launchpad {LAUNCHPAD.year}
              </p>
              <h1 className="mt-4 font-sans text-4xl font-semibold leading-[1.02] tracking-[-0.04em] text-foreground sm:text-5xl lg:text-6xl">
                Stop building projects. Start building products.
              </h1>
              <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground md:text-lg">
                A free two-week program for students and developers to build, test, and present a working AI
                product. No finished idea or prior AI experience required.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <Link
                  href="#register"
                  className="inline-flex items-center gap-2 rounded-lg bg-foreground px-5 py-3 text-sm font-semibold text-background transition-colors hover:bg-foreground/90"
                >
                  Register for free
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  href="#roadmap"
                  className="inline-flex items-center gap-2 rounded-lg border border-border px-5 py-3 text-sm font-semibold text-foreground transition-colors hover:border-foreground/30"
                >
                  View the roadmap
                </Link>
              </div>
            </div>

            <dl className="mt-12 grid max-w-4xl grid-cols-2 gap-x-8 gap-y-5 border-t border-border/70 pt-7 sm:grid-cols-4">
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

        {/* Why this exists */}
        <section id="why" className="border-b border-border/70 py-12 md:py-16">
          <div className="container-narrow">
            <div className="grid gap-8 lg:grid-cols-2 lg:gap-16">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary">Why this exists</p>
                <h2 className="mt-3 font-sans text-3xl font-semibold tracking-[-0.03em] text-foreground md:text-4xl">
                  The world doesn&apos;t need another tutorial. It needs more builders.
                </h2>
              </div>
              <div className="space-y-4">
                <p className="text-sm leading-relaxed text-muted-foreground md:text-base">
                  AI education is everywhere. What is still rare is a supported path from finishing a lesson to
                  shipping something real.
                </p>
                <p className="text-sm font-medium leading-relaxed text-foreground md:text-base">
                  The best way to learn AI is to build something people can use.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Benefits */}
        <section id="program" className="border-b border-border/70 py-16 md:py-24">
          <div className="container-narrow">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary">
                What participants get
              </p>
              <h2 className="mt-3 font-sans text-3xl font-semibold tracking-[-0.03em] text-foreground md:text-4xl">
                Practical support from idea to working product.
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground md:text-base">
                Structure, feedback, and a community to help you finish something real.
              </p>
            </div>

            <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {BENEFITS.map((benefit) => {
                const Icon = benefitIcons[benefit.icon] || Sparkles;
                return (
                  <article key={benefit.title} className="flex h-full flex-col rounded-xl border border-border/80 bg-card p-6">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-border/80 text-foreground">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <h3 className="mt-4 font-sans text-base font-semibold text-foreground">{benefit.title}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{benefit.description}</p>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* Process */}
        <section id="process" className="border-b border-border/70 py-16 md:py-24">
          <div className="container-narrow">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary">How it works</p>
              <h2 className="mt-3 font-sans text-3xl font-semibold tracking-[-0.03em] text-foreground md:text-4xl">
                Four stages. One finished product story.
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground md:text-base">
                Each stage ends with something concrete you can show or test.
              </p>
            </div>

            <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
              {STAGES.map((stage) => (
                <article key={stage.number} className="flex h-full flex-col rounded-xl border border-border/80 bg-card p-6">
                  <div className="flex items-center justify-between gap-3">
                    <span className="font-mono text-xs font-semibold text-primary">{stage.number}</span>
                    <span className="rounded-md border border-border px-2 py-0.5 text-[0.65rem] font-semibold uppercase tracking-[0.12em] text-muted-foreground">
                      {stage.title}
                    </span>
                  </div>
                  <h3 className="mt-5 font-sans text-lg font-semibold leading-snug text-foreground">
                    {stage.heading}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{stage.description}</p>
                  <div className="mt-auto pt-6">
                    <div className="border-t border-border/70 pt-4">
                      <p className="text-[0.65rem] font-semibold uppercase tracking-[0.12em] text-muted-foreground">
                        You leave with
                      </p>
                      <p className="mt-1.5 text-sm leading-relaxed text-foreground">{stage.output}</p>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Who should join */}
        <section id="who" className="border-b border-border/70 py-16 md:py-24">
          <div className="container-narrow">
            <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary">Who should join</p>
                <h2 className="mt-3 font-sans text-3xl font-semibold tracking-[-0.03em] text-foreground md:text-4xl">
                  You don&apos;t need a finished idea. You need a problem you care about.
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-muted-foreground md:text-base">
                  Built for students and developers who want to build with AI — no finished idea or prior
                  experience required.
                </p>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                {AUDIENCES.map((audience) => {
                  const Icon = audienceIcons[audience.icon] || Users;
                  return (
                    <article key={audience.title} className="rounded-xl border border-border/80 bg-card p-5">
                      <Icon className="h-5 w-5 text-foreground" aria-hidden="true" />
                      <h3 className="mt-4 font-sans text-base font-semibold leading-snug text-foreground">
                        {audience.title}
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{audience.description}</p>
                    </article>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* Roadmap */}
        <section id="roadmap" className="border-b border-border/70 py-16 md:py-24">
          <div className="container-narrow">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary">Two-week roadmap</p>
              <h2 className="mt-3 font-sans text-3xl font-semibold tracking-[-0.03em] text-foreground md:text-4xl">
                A simple structure for a messy, real-world build.
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground md:text-base">
                Two practical weeks, each ending with something real you can show. Session dates, resources, and
                community updates are shared after registration.
              </p>
            </div>

            <div className="mt-10 grid gap-5 lg:grid-cols-2">
              {ROADMAP.map((week) => (
                <article key={week.week} className="flex h-full flex-col rounded-xl border border-border/80 bg-card p-6 md:p-7">
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="text-xs font-semibold uppercase tracking-[0.14em] text-primary">
                      {week.week}
                    </span>
                    <span className="rounded-md border border-border px-2 py-0.5 text-[0.65rem] font-semibold uppercase tracking-[0.12em] text-muted-foreground">
                      {week.phase}
                    </span>
                  </div>
                  <h3 className="mt-4 font-sans text-xl font-semibold leading-snug text-foreground">
                    {week.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{week.focus}</p>

                  <div className="mt-6">
                    <p className="text-[0.65rem] font-semibold uppercase tracking-[0.12em] text-muted-foreground">
                      What you do
                    </p>
                    <ul className="mt-3 space-y-2.5">
                      {week.activities.map((activity) => (
                        <li key={activity} className="flex items-start gap-2.5 text-sm leading-snug text-foreground">
                          <Check className="mt-0.5 h-4 w-4 shrink-0 text-foreground" aria-hidden="true" />
                          <span>{activity}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-auto pt-6">
                    <div className="border-t border-border/70 pt-4">
                      <p className="text-[0.65rem] font-semibold uppercase tracking-[0.12em] text-muted-foreground">
                        You leave with
                      </p>
                      <p className="mt-1.5 text-sm font-medium leading-relaxed text-foreground">{week.outcome}</p>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Rules */}
        <section id="rules" className="border-b border-border/70 py-16 md:py-24">
          <div className="container-narrow">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary">
                Program rules &amp; code of conduct
              </p>
              <h2 className="mt-3 font-sans text-3xl font-semibold tracking-[-0.03em] text-foreground md:text-4xl">
                Clear expectations. A better community.
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground md:text-base">
                The Launchpad works when people build honestly and respect each other.
              </p>
            </div>

            <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {RULES.map((rule, index) => (
                <article key={rule.title} className="rounded-xl border border-border/80 bg-card p-6">
                  <span className="font-mono text-xs font-semibold text-primary">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mt-2 font-sans text-base font-semibold leading-snug text-foreground">
                    {rule.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{rule.description}</p>
                </article>
              ))}
            </div>

            <div className="mt-6 flex flex-col items-start justify-between gap-4 rounded-xl border border-border/80 bg-card p-6 sm:flex-row sm:items-center">
              <div>
                <p className="font-sans text-base font-semibold text-foreground">Privacy, in plain language</p>
                <p className="mt-1 max-w-2xl text-sm leading-relaxed text-muted-foreground">
                  We use your details to create your card, confirm your registration, and share Launchpad
                  updates. Your email and WhatsApp number are never published.
                </p>
              </div>
              <Link
                href="/privacy-policy"
                className="inline-flex shrink-0 items-center gap-1.5 text-sm font-medium text-foreground underline underline-offset-4 transition-colors hover:text-primary"
              >
                Read the privacy policy
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </section>

        {/* Registration */}
        <section id="register" className="border-b border-border/70 bg-background py-16 md:py-24">
          <div className="container-narrow">
            <div className="grid gap-10 lg:grid-cols-[0.65fr_1.35fr] lg:gap-16">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary">Registration</p>
                <h2 className="mt-3 font-sans text-3xl font-semibold tracking-[-0.03em] text-foreground md:text-4xl">
                  Register for free.
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-muted-foreground md:text-base">
                  Register solo or as a team of {TEAM_LIMITS.minSize}–{TEAM_LIMITS.maxSize}. Your participant card
                  is generated instantly and emailed with a verified link.
                </p>

                <ul className="mt-6 space-y-2.5">
                  {registrationPoints.map((point) => (
                    <li key={point} className="flex items-start gap-2.5 text-sm text-muted-foreground">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-foreground" aria-hidden="true" />
                      {point}
                    </li>
                  ))}
                </ul>

                <div className="mt-6 border-t border-border/70 pt-5">
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                    Need help?
                  </p>
                  <a
                    href={`mailto:${LAUNCHPAD.adminEmail}`}
                    className="mt-1.5 inline-flex items-center gap-1.5 break-all text-sm font-medium text-foreground underline underline-offset-4 transition-colors hover:text-primary"
                  >
                    {LAUNCHPAD.adminEmail}
                    <ArrowUpRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  </a>
                </div>
              </div>

              <RegistrationForm />
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section id="faq" className="border-b border-border/70 py-16 md:py-24">
          <div className="container-narrow">
            <div className="grid gap-10 lg:grid-cols-[0.7fr_1.3fr] lg:gap-16">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary">FAQ</p>
                <h2 className="mt-3 font-sans text-3xl font-semibold tracking-[-0.03em] text-foreground md:text-4xl">
                  Questions, answered plainly.
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-muted-foreground md:text-base">
                  Still have questions? Email{" "}
                  <a
                    href={`mailto:${LAUNCHPAD.adminEmail}`}
                    className="font-medium text-foreground underline underline-offset-4 transition-colors hover:text-primary"
                  >
                    {LAUNCHPAD.adminEmail}
                  </a>
                  .
                </p>
              </div>

              <div className="divide-y divide-border/70 border-y border-border/70">
                {FAQS.map((faq) => (
                  <details key={faq.question} className="group py-1 [&_summary::-webkit-details-marker]:hidden">
                    <summary className="flex cursor-pointer list-none items-start justify-between gap-5 py-4 text-left font-sans text-base font-semibold leading-snug text-foreground transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2">
                      <span>{faq.question}</span>
                      <ChevronDown
                        className="mt-1 h-4 w-4 shrink-0 text-muted-foreground transition-transform duration-200 group-open:rotate-180"
                        aria-hidden="true"
                      />
                    </summary>
                    <p className="pb-5 pr-8 text-sm leading-relaxed text-muted-foreground">{faq.answer}</p>
                  </details>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Sponsor CTA */}
        <section id="sponsor" className="py-16 md:py-24">
          <div className="container-narrow">
            <div className="rounded-xl border border-border/80 bg-card p-6 md:p-8">
              <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between md:gap-10">
                <div className="max-w-2xl">
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary">
                    Sponsor the Launchpad
                  </p>
                  <h2 className="mt-3 font-sans text-2xl font-semibold tracking-[-0.02em] text-foreground md:text-3xl">
                    Want to help more builders launch?
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground md:text-base">
                    Sponsorship starts from PKR 10,000 and helps keep the program free for every participant.
                  </p>
                </div>
                <div className="shrink-0">
                  <Link
                    href="/sponsor"
                    className="inline-flex items-center justify-center gap-2 rounded-lg bg-foreground px-5 py-3 text-sm font-semibold text-background transition-colors hover:bg-foreground/90"
                  >
                    Become a sponsor
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default LaunchpadPage;
