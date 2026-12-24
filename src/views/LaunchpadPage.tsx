"use client";

import Script from "next/script";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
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
import { FinalCTASection } from "@/components/FinalCTASection";
import { LaunchpadCardVisual } from "@/components/launchpad/LaunchpadCardVisual";
import { RegistrationForm } from "@/components/launchpad/RegistrationForm";
import {
  AUDIENCES,
  BENEFITS,
  FAQS,
  HERO_STEPS,
  HERO_TRUST_POINTS,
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

const reveal = {
  initial: { opacity: 0, y: 18 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-70px" },
  transition: { duration: 0.5, ease: "easeOut" as const },
};

function HeroVisual() {
  return (
    <div className="relative">
      <div
        aria-hidden="true"
        className="absolute -inset-4 -z-10 rounded-[2.5rem] border border-border/60 bg-card/50"
      />
      <div className="relative overflow-hidden rounded-[2rem] border border-[#0B211B] bg-[#112B24] p-5 text-[#F8F3EA] shadow-[var(--shadow-lift)] sm:p-7">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-primary/20 blur-2xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-28 -left-16 h-64 w-64 rounded-full bg-[#79A58D]/15 blur-2xl"
        />

        <div className="relative flex items-center justify-between gap-4">
          <div className="rounded-2xl bg-[#F5EFE4] px-3.5 py-2">
            <Image
              src="/logo/logo.png"
              alt="AIVIZED"
              width={600}
              height={200}
              className="h-8 w-auto"
            />
          </div>
          <span className="rounded-full border border-[#F8F3EA]/15 bg-[#F8F3EA]/5 px-3 py-1.5 text-[0.65rem] font-semibold uppercase tracking-[0.16em] text-[#D9C9B7]">
            {LAUNCHPAD.year}
          </span>
        </div>

        <div className="relative mt-8">
          <p className="text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-[#C8B8A7]">
            The Launchpad journey
          </p>
          <h2 className="mt-2 font-serif text-2xl font-semibold leading-tight text-[#F8F3EA] sm:text-[1.75rem]">
            From learning to launching.
          </h2>
        </div>

        <ol className="relative mt-6">
          {HERO_STEPS.map((step, index) => (
            <li
              key={step.number}
              className={
                index === HERO_STEPS.length - 1
                  ? "flex items-center gap-4 py-3.5"
                  : "flex items-center gap-4 border-b border-[#F8F3EA]/10 py-3.5"
              }
            >
              <span className="font-mono text-[0.68rem] font-semibold tracking-wider text-[#BE5A38]">
                {step.number}
              </span>
              <span className="text-sm font-medium text-[#F8F3EA] sm:text-[0.95rem]">{step.title}</span>
              <Check className="ml-auto h-4 w-4 text-[#8FB6A0]" aria-hidden="true" />
            </li>
          ))}
        </ol>

        <div className="relative mt-7 rounded-2xl border border-[#112B24]/10 bg-[#F3EBDD] p-4 text-[#112B24] sm:p-5">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-[0.6rem] font-bold uppercase tracking-[0.18em] text-[#9A5538]">
                Included free
              </p>
              <p className="mt-1.5 font-serif text-lg font-semibold leading-tight">
                Your participant card
              </p>
            </div>
            <span className="rounded-full bg-[#BE5A38] px-2.5 py-1 text-[0.58rem] font-bold uppercase tracking-[0.14em] text-[#F8F3EA]">
              Registered
            </span>
          </div>
          <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-[#112B24]/10 pt-3.5 text-xs text-[#4E6057]">
            <span className="font-mono font-semibold text-[#112B24]">AVZ-LP27-••••••</span>
            <span>PNG + PDF</span>
            <span>Verified link</span>
          </div>
        </div>
      </div>
    </div>
  );
}

const LaunchpadPage = () => {
  return (
    <div className="min-h-screen overflow-x-clip bg-background text-foreground">
      <Header />
      <main id="main-content">
        {TURNSTILE_SITE_KEY ? (
          <Script src="https://challenges.cloudflare.com/turnstile/v0/api.js" strategy="lazyOnload" />
        ) : null}

        {/* Hero */}
        <section className="relative overflow-hidden surface-warm pt-32 pb-16 md:pt-40 md:pb-24">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-[28rem] bg-[radial-gradient(ellipse_at_top_left,hsl(var(--primary)/0.08),transparent_58%)]"
          />
          <div className="container-narrow relative z-10">
            <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, ease: "easeOut" }}
              >
                <p className="pill-badge border-primary/20 bg-card text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-primary">
                  <span className="h-1.5 w-1.5 rounded-full bg-primary" aria-hidden="true" />
                  Free community initiative
                </p>
                <h1 className="mt-5 font-serif text-[2.9rem] font-semibold leading-[0.98] tracking-[-0.035em] text-foreground sm:text-5xl lg:text-[3.85rem]">
                  AIVIZED Launchpad
                  <span className="mt-1 block text-primary">2027</span>
                </h1>
                <p className="mt-5 max-w-xl font-serif text-xl font-medium leading-snug text-foreground sm:text-2xl">
                  Stop building projects. Start building products.
                </p>
                <p className="mt-4 max-w-xl text-base leading-relaxed text-muted-foreground md:text-lg">
                  A free two-week program for students and developers to build, test, and present a working AI
                  product.
                </p>
                <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                  <Link href="#register" className="btn-primary px-6 py-3.5 text-sm">
                    Register for Free
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                  <Link href="#roadmap" className="btn-secondary bg-card px-6 py-3.5 text-sm">
                    View the Roadmap
                    <ArrowUpRight className="h-4 w-4" />
                  </Link>
                </div>
                <ul className="mt-8 flex flex-wrap gap-x-5 gap-y-2.5">
                  {HERO_TRUST_POINTS.map((point) => (
                    <li key={point} className="flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
                      <Check className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                      {point}
                    </li>
                  ))}
                </ul>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.12, ease: "easeOut" }}
              >
                <HeroVisual />
              </motion.div>
            </div>
          </div>
        </section>

        {/* Why we are organizing this */}
        <section id="why" className="section-padding">
          <div className="container-narrow">
            <div className="grid gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:items-end lg:gap-16">
              <motion.div {...reveal}>
                <p className="editorial-rule">Why this exists</p>
                <h2 className="mt-4 font-serif text-3xl font-semibold leading-tight text-foreground md:text-[2.6rem]">
                  The world doesn&apos;t need another tutorial. It needs more builders.
                </h2>
              </motion.div>
              <motion.div {...reveal} transition={{ ...reveal.transition, delay: 0.08 }} className="space-y-5">
                <p className="text-base leading-relaxed text-muted-foreground md:text-lg">
                  AI education is everywhere. What is still rare is a supported path from finishing a lesson to
                  shipping something real.
                </p>
                <p className="border-l-2 border-accent pl-4 font-serif text-xl font-medium leading-snug text-foreground md:text-[1.35rem]">
                  The best way to learn AI is to build something people can use.
                </p>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Benefits */}
        <section id="program" className="section-padding surface-warm">
          <div className="container-narrow">
            <motion.div {...reveal} className="max-w-3xl">
              <p className="editorial-rule">What participants get</p>
              <h2 className="mt-4 font-serif text-3xl font-semibold leading-tight text-foreground md:text-[2.6rem]">
                More than a course. A launchpad for your first real product.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-muted-foreground md:text-lg">
                Practical support from first idea to working prototype.
              </p>
            </motion.div>

            <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {BENEFITS.map((benefit, index) => {
                const Icon = benefitIcons[benefit.icon] || Sparkles;
                return (
                  <motion.article
                    key={benefit.title}
                    {...reveal}
                    transition={{ ...reveal.transition, delay: Math.min(index * 0.04, 0.24) }}
                    className="group flex h-full flex-col rounded-2xl border border-border/70 bg-card p-5 shadow-[var(--shadow-card)] transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/30 hover:shadow-[var(--shadow-lift)]"
                  >
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <h3 className="mt-4 font-serif text-lg font-semibold leading-snug text-foreground">
                      {benefit.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{benefit.description}</p>
                  </motion.article>
                );
              })}
            </div>
          </div>
        </section>

        {/* Process */}
        <section id="process" className="section-padding">
          <div className="container-narrow">
            <motion.div {...reveal} className="max-w-3xl">
              <p className="editorial-rule">How it works</p>
              <h2 className="mt-4 font-serif text-3xl font-semibold leading-tight text-foreground md:text-[2.6rem]">
                Four stages. One finished product story.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-muted-foreground md:text-lg">
                Each stage ends with something concrete you can show or test.
              </p>
            </motion.div>

            <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
              {STAGES.map((stage, index) => (
                <motion.article
                  key={stage.number}
                  {...reveal}
                  transition={{ ...reveal.transition, delay: Math.min(index * 0.05, 0.2) }}
                  className="relative flex h-full flex-col rounded-2xl border border-border/70 bg-card p-5 shadow-[var(--shadow-card)]"
                >
                  <div className="flex items-center justify-between gap-3">
                    <span className="font-serif text-4xl font-semibold leading-none text-primary/25">
                      {stage.number}
                    </span>
                    <span className="rounded-full border border-border/70 surface-warm px-2.5 py-1 text-[0.6rem] font-semibold uppercase tracking-[0.15em] text-foreground/60">
                      {stage.title}
                    </span>
                  </div>
                  <h3 className="mt-5 font-serif text-xl font-semibold leading-snug text-foreground">
                    {stage.heading}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{stage.description}</p>
                  <div className="mt-auto pt-5">
                    <div className="rounded-xl border border-accent/20 bg-accent/5 px-3.5 py-3">
                      <p className="text-[0.6rem] font-semibold uppercase tracking-[0.15em] text-accent">
                        What you leave with
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-foreground">{stage.output}</p>
                    </div>
                  </div>
                </motion.article>
              ))}
            </div>
          </div>
        </section>

        {/* Who should join */}
        <section id="who" className="section-padding surface-warm">
          <div className="container-narrow">
            <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14">
              <motion.div {...reveal} className="lg:self-center">
                <p className="editorial-rule">Who should join</p>
                <h2 className="mt-4 font-serif text-3xl font-semibold leading-tight text-foreground md:text-[2.6rem]">
                  You don&apos;t need a finished idea. You need a problem you care about.
                </h2>
                <p className="mt-4 text-base leading-relaxed text-muted-foreground">
                  Built for students and developers who want to build with AI — no finished idea or prior
                  experience required.
                </p>
              </motion.div>

              <div className="grid gap-4 sm:grid-cols-2">
                {AUDIENCES.map((audience, index) => {
                  const Icon = audienceIcons[audience.icon] || Users;
                  return (
                    <motion.article
                      key={audience.title}
                      {...reveal}
                      transition={{ ...reveal.transition, delay: Math.min(index * 0.05, 0.15) }}
                      className="rounded-2xl border border-border/70 bg-card p-5 shadow-[var(--shadow-card)]"
                    >
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent/10 text-accent">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <h3 className="mt-4 font-serif text-lg font-semibold leading-snug text-foreground">
                        {audience.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{audience.description}</p>
                    </motion.article>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* Roadmap */}
        <section id="roadmap" className="section-padding">
          <div className="container-narrow">
            <div className="grid gap-8 lg:grid-cols-[1fr_340px] lg:items-end lg:gap-16">
              <motion.div {...reveal} className="max-w-3xl">
                <p className="editorial-rule">Two-week roadmap</p>
                <h2 className="mt-4 font-serif text-3xl font-semibold leading-tight text-foreground md:text-[2.6rem]">
                  A simple structure for a messy, real-world build.
                </h2>
                <p className="mt-4 text-base leading-relaxed text-muted-foreground md:text-lg">
                  Two practical weeks, each ending with something real you can show. Session dates, resources,
                  and community updates are shared after registration.
                </p>
              </motion.div>

              <motion.aside
                {...reveal}
                transition={{ ...reveal.transition, delay: 0.08 }}
                className="border-l border-foreground/15 pl-5 lg:mb-1"
              >
                <p className="text-[0.62rem] font-semibold uppercase tracking-[0.18em] text-foreground/50">
                  Indicative structure
                </p>
                <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">
                  Move at your own pace. Use this structure to keep momentum and finish.
                </p>
              </motion.aside>
            </div>

            <div className="mt-10 border-y border-foreground/15 md:mt-12">
              <div className="grid lg:grid-cols-2">
                {ROADMAP.map((week, index) => (
                  <motion.article
                    key={week.week}
                    {...reveal}
                    transition={{ ...reveal.transition, delay: Math.min(index * 0.08, 0.12) }}
                    className={`flex h-full flex-col py-9 md:py-11 ${
                      index === 0
                        ? "border-b border-foreground/15 lg:border-b-0 lg:border-r lg:pr-12"
                        : "lg:pl-12"
                    }`}
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <span className="font-mono text-[0.68rem] font-semibold uppercase tracking-[0.2em] text-accent">
                          {week.week}
                        </span>
                        <p className="mt-2 text-[0.64rem] font-semibold uppercase tracking-[0.18em] text-muted-foreground">
                          {week.phase}
                        </p>
                      </div>
                      <span
                        aria-hidden="true"
                        className="font-serif text-6xl font-semibold leading-[0.8] text-foreground/[0.08] md:text-7xl"
                      >
                        {String(index + 1).padStart(2, "0")}
                      </span>
                    </div>

                    <h3 className="mt-6 max-w-md font-serif text-2xl font-semibold leading-tight text-foreground md:text-[1.85rem]">
                      {week.title}
                    </h3>
                    <p className="mt-3 max-w-md text-sm leading-relaxed text-muted-foreground md:text-[0.95rem]">
                      {week.focus}
                    </p>

                    <div className="mt-8">
                      <p className="text-[0.62rem] font-semibold uppercase tracking-[0.16em] text-foreground/50">
                        What you do
                      </p>
                      <ul className="mt-4 space-y-3">
                        {week.activities.map((activity, activityIndex) => (
                          <li key={activity} className="flex gap-3 text-sm leading-snug text-foreground/85">
                            <span className="mt-0.5 shrink-0 font-mono text-[0.64rem] font-semibold tracking-wider text-accent">
                              {String(activityIndex + 1).padStart(2, "0")}
                            </span>
                            <span>{activity}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-auto pt-9">
                      <div className="border-t border-foreground/15 pt-5">
                        <p className="text-[0.62rem] font-semibold uppercase tracking-[0.16em] text-accent">
                          You leave with
                        </p>
                        <p className="mt-2 max-w-md font-serif text-lg font-medium leading-snug text-foreground">
                          {week.outcome}
                        </p>
                      </div>
                    </div>
                  </motion.article>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Rules */}
        <section id="rules" className="section-padding surface-warm">
          <div className="container-narrow">
            <motion.div {...reveal} className="max-w-3xl">
              <p className="editorial-rule">Program rules &amp; code of conduct</p>
              <h2 className="mt-4 font-serif text-3xl font-semibold leading-tight text-foreground md:text-[2.6rem]">
                Clear expectations. A better community.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-muted-foreground md:text-lg">
                The Launchpad works when people build honestly and respect each other.
              </p>
            </motion.div>

            <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {RULES.map((rule, index) => (
                <motion.article
                  key={rule.title}
                  {...reveal}
                  transition={{ ...reveal.transition, delay: Math.min(index * 0.04, 0.2) }}
                  className="rounded-2xl border border-border/70 bg-card p-5 shadow-[var(--shadow-card)]"
                >
                  <span className="font-mono text-xs font-semibold text-primary/70">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mt-2 font-serif text-lg font-semibold leading-snug text-foreground">
                    {rule.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{rule.description}</p>
                </motion.article>
              ))}
            </div>

            <motion.div
              {...reveal}
              className="mt-6 flex flex-col items-start justify-between gap-4 rounded-2xl border border-border/70 bg-card p-5 sm:flex-row sm:items-center sm:p-6"
            >
              <div>
                <p className="font-serif text-lg font-semibold text-foreground">Privacy, in plain language</p>
                <p className="mt-1 max-w-2xl text-sm leading-relaxed text-muted-foreground">
                  We use your details to create your card, confirm your registration, and share Launchpad
                  updates. Your email and WhatsApp number are never published.
                </p>
              </div>
              <Link
                href="/privacy-policy"
                className="inline-flex shrink-0 items-center gap-1.5 text-sm font-medium text-primary hover:text-primary/80"
              >
                Read the privacy policy
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </motion.div>
          </div>
        </section>

        {/* Registration */}
        <section
          id="register"
          className="relative scroll-mt-24 overflow-hidden bg-[#112B24] py-16 text-[#F8F3EA] md:py-24"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-24 top-10 h-80 w-80 rounded-full bg-[#BE5A38]/20 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-32 -left-20 h-80 w-80 rounded-full bg-[#79A58D]/15 blur-3xl"
          />
          <div className="container-narrow relative z-10">
            <motion.div {...reveal} className="mx-auto max-w-2xl text-center">
              <p className="flex items-center justify-center gap-3 text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-[#D9C9B7]">
                <span className="h-px w-8 bg-[#BE5A38]" aria-hidden="true" />
                Registration
                <span className="h-px w-8 bg-[#BE5A38]" aria-hidden="true" />
              </p>
              <h2 className="mt-4 font-serif text-3xl font-semibold leading-tight text-[#F8F3EA] md:text-[2.7rem]">
                Your participant card is waiting.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#CBD7D0]">
                Register solo or as a team of {TEAM_LIMITS.minSize}–{TEAM_LIMITS.maxSize}. Your card is
                generated instantly and emailed with a verified link.
              </p>
            </motion.div>

            <motion.div {...reveal} transition={{ ...reveal.transition, delay: 0.08 }} className="mx-auto mt-8 max-w-3xl">
              <RegistrationForm />
            </motion.div>

            <ul className="mx-auto mt-7 flex max-w-3xl flex-wrap items-center justify-center gap-2.5">
              {[
                "Solo or team registration",
                "Teams: 2–4 incl. owner",
                "PNG + PDF card",
                "Free · No account needed",
              ].map((item) => (
                <li
                  key={item}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#F8F3EA]/12 bg-[#F8F3EA]/5 px-3 py-1.5 text-xs text-[#DCE6E0]"
                >
                  <Check className="h-3 w-3 shrink-0 text-[#F0B59C]" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>

            <p className="mx-auto mt-6 max-w-2xl text-center text-xs leading-relaxed text-[#CBD7D0]/80">
              Trouble receiving your card? Email{" "}
              <a
                href={`mailto:${LAUNCHPAD.adminEmail}`}
                className="font-medium text-[#F0B59C] underline underline-offset-2"
              >
                {LAUNCHPAD.adminEmail}
              </a>
              .
            </p>
          </div>
        </section>

        {/* FAQ */}
        <section id="faq" className="section-padding">
          <div className="container-narrow">
            <div className="grid gap-10 lg:grid-cols-[0.7fr_1.3fr] lg:gap-14">
              <motion.div {...reveal}>
                <div className="lg:sticky lg:top-28">
                  <p className="editorial-rule">FAQ</p>
                  <h2 className="mt-4 font-serif text-3xl font-semibold leading-tight text-foreground md:text-[2.6rem]">
                    Questions, answered plainly.
                  </h2>
                  <p className="mt-4 text-base leading-relaxed text-muted-foreground">
                    Still have questions? Email{" "}
                    <a
                      href={`mailto:${LAUNCHPAD.adminEmail}`}
                      className="font-medium text-primary underline underline-offset-2"
                    >
                      {LAUNCHPAD.adminEmail}
                    </a>
                    .
                  </p>
                </div>
              </motion.div>

              <motion.div {...reveal} className="divide-y divide-border/70 border-y border-border/70">
                {FAQS.map((faq) => (
                  <details key={faq.question} className="group py-1 [&_summary::-webkit-details-marker]:hidden">
                    <summary className="flex cursor-pointer list-none items-start justify-between gap-5 py-4 text-left font-serif text-lg font-semibold leading-snug text-foreground transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2">
                      <span>{faq.question}</span>
                      <ChevronDown
                        className="mt-1 h-4 w-4 shrink-0 text-muted-foreground transition-transform duration-200 group-open:rotate-180"
                        aria-hidden="true"
                      />
                    </summary>
                    <p className="pb-5 pr-8 text-sm leading-relaxed text-muted-foreground">{faq.answer}</p>
                  </details>
                ))}
              </motion.div>
            </div>
          </div>
        </section>

        {/* Sponsor CTA */}
        <section id="sponsor" className="pb-10 md:pb-14">
          <div className="container-narrow">
            <motion.div
              {...reveal}
              className="relative overflow-hidden rounded-[1.5rem] border border-border/70 surface-warm p-7 shadow-[var(--shadow-card)] md:p-10"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-20 -top-24 h-56 w-56 rounded-full border border-primary/15"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-24 -left-16 h-52 w-52 rounded-full border border-accent/10"
              />
              <div className="relative flex flex-col gap-6 md:flex-row md:items-center md:justify-between md:gap-10">
                <div className="max-w-2xl">
                  <p className="editorial-rule">Sponsor the Launchpad</p>
                  <h2 className="mt-3 font-serif text-2xl font-semibold leading-tight text-foreground md:text-[2.1rem]">
                    Want to help more builders launch?
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground md:text-base">
                    Partner with AIVIZED to keep the Launchpad free and give students and developers the tools,
                    mentors, and reach they need to build real AI products.
                  </p>
                </div>
                <div className="shrink-0">
                  <Link href="/sponsor" className="btn-primary px-6 py-3.5 text-sm">
                    Become a Sponsor
                    <ArrowUpRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Final CTA */}
        <FinalCTASection
          eyebrow="AIVIZED AI Launchpad 2027"
          eyebrowNote="Free registration"
          heading="From learning AI to building real businesses."
          description="Register free, claim your participant card, and start turning what you know into something people can use."
          ctaLabel="Register for Free"
          ctaHref="#register"
          secondaryLabel="Email the team"
          secondaryHref={`mailto:${LAUNCHPAD.adminEmail}`}
          assurances={[
            "Solo or team registration",
            "Free to join · No account needed",
            "PNG + PDF with a verified link",
          ]}
          footnote="AIVIZED Community Initiative · Open to students and developers."
          visual={<LaunchpadCardVisual />}
        />
      </main>
      <Footer />
    </div>
  );
};

export default LaunchpadPage;
