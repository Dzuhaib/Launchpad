"use client";

import Image from "next/image";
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
  Presentation,
  Sparkles,
  Target,
  Users,
  type LucideIcon,
} from "lucide-react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import GhostFibers from "@/components/GhostFibers";
import { ParticipantCardPreview } from "@/components/launchpad/ParticipantCardPreview";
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

const communityBenefit = BENEFITS.find((benefit) => benefit.icon === "users") ?? BENEFITS[BENEFITS.length - 1];
const otherBenefits = BENEFITS.filter((benefit) => benefit !== communityBenefit);
const participantCardBenefit = otherBenefits.find((benefit) => benefit.icon === "badge");
const standardBenefits = otherBenefits.filter((benefit) => benefit.icon !== "badge");

const roadmapImages = [
  {
    src: "/images/build-desk.webp",
    alt: "Top-down workspace with laptops, notebooks, and coffee during a build sprint",
  },
  {
    src: "/images/validation-conversation.webp",
    alt: "Builders discussing product feedback beside a laptop",
  },
] as const;

const registrationPoints = [
  "Solo or team registration",
  `Teams: ${TEAM_LIMITS.minSize}–${TEAM_LIMITS.maxSize} incl. owner`,
  "Choose an industry or Open Innovation",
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
        <section className="relative isolate flex min-h-[600px] items-center overflow-hidden border-b border-white/10 bg-[#0D231D] pt-28 pb-16 text-[#F8F3EA] md:min-h-[720px] md:pt-32 md:pb-24">
          <div className="pointer-events-none absolute inset-0 z-0" aria-hidden="true">
            <GhostFibers
              className="h-full w-full"
              glowColor="#E08A63"
              secondaryColor="#5A9E88"
              lineColor="#F8E9D8"
              gradient="along"
              speed={0.35}
              scale={1.05}
              rotation={16}
              rollSpeed={0.12}
              layers={3}
              waves={0.95}
              twist={1.15}
              threads={72}
              volume={0.7}
              spread={1}
              density={0.95}
              thickness={0.9}
              flow={0.3}
              tips={0.15}
              foldGlow={1.1}
              perspective={0.65}
              depthOfField={1}
              focusDepth={0.05}
              particles={0.35}
              sparkle={0.45}
              glow={0.9}
              brightness={1.05}
              vignette={0.35}
              grain={0.04}
              mouseStrength={0.8}
              dpr={1.75}
            />
          </div>
          <div
            className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-b from-[#0D231D]/85 via-[#0D231D]/65 to-[#0D231D]/85 md:bg-gradient-to-r md:from-[#0D231D] md:via-[#0D231D]/75 md:to-transparent"
            aria-hidden="true"
          />
          <div className="container-narrow relative z-10">
            <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(300px,380px)] lg:gap-12 xl:gap-16">
              <div className="order-2 max-w-2xl lg:order-1 lg:max-w-xl xl:max-w-2xl">
                <p className="inline-flex items-center gap-2 rounded-full border border-[#E9B79C]/25 bg-[#E9B79C]/10 px-3.5 py-1.5 font-sans text-sm font-semibold text-[#F2B18F] backdrop-blur-sm md:text-base">
                  <Sparkles className="h-4 w-4 shrink-0" aria-hidden="true" />
                  Build AI skills into real-world products.
                </p>
                <h1 className="mt-5 font-sans text-4xl font-semibold leading-[1.02] tracking-[-0.04em] text-[#F8F3EA] sm:text-5xl lg:text-6xl">
                  AIVIZED AI LAUNCHPAD <span className="text-[#E9A27F]">{LAUNCHPAD.year}</span>
                </h1>
                <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#D6C8B8] md:text-lg">
                  A free online initiative for emerging developers to build, collaborate, and turn ideas into
                  opportunities.
                </p>
                <div className="mt-8 flex flex-wrap items-center gap-3">
                  <Link
                    href="#register"
                    className="inline-flex items-center gap-2 rounded-lg bg-[#F8F3EA] px-5 py-3 text-sm font-semibold text-[#0D231D] transition-colors hover:bg-white"
                  >
                    Join the Launchpad
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                  <Link
                    href="/sponsor"
                    className="inline-flex items-center gap-2 rounded-lg border border-white/25 bg-white/5 px-5 py-3 text-sm font-semibold text-[#F8F3EA] backdrop-blur-sm transition-colors hover:border-[#E9B79C]/60 hover:bg-white/10"
                  >
                    Become a Sponsor
                  </Link>
                </div>
                <p className="mt-7 flex flex-wrap items-center gap-x-2 gap-y-1 text-sm font-bold text-[#E9B79C]">
                  <span>Free to Join</span>
                  <span aria-hidden="true" className="text-[#E9B79C]/40">•</span>
                  <span>Fully Online</span>
                  <span aria-hidden="true" className="text-[#E9B79C]/40">•</span>
                  <span>Built for Emerging Talent</span>
                  <span aria-hidden="true" className="text-[#E9B79C]/40">•</span>
                  <span>Only {LAUNCHPAD.maxParticipants} Members</span>
                </p>
              </div>
              <div className="relative order-1 mx-auto w-full max-w-[270px] sm:max-w-[310px] lg:order-2 lg:mx-0 lg:max-w-none">
                <div
                  className="pointer-events-none absolute -inset-8 rounded-full bg-[#E08A63]/20 blur-3xl"
                  aria-hidden="true"
                />
                <div className="relative motion-safe:animate-[card-float_7s_ease-in-out_infinite]">
                  <div className="rotate-[3.5deg] transition-transform duration-500 ease-out hover:rotate-[1deg] motion-reduce:transition-none">
                    <ParticipantCardPreview />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Why this exists */}
        <section id="why" className="border-b border-border/70 py-16 md:py-24">
          <div className="container-narrow">
            <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary">Why this exists</p>
                <h2 className="mt-3 font-sans text-3xl font-semibold tracking-[-0.03em] text-foreground md:text-4xl">
                  The world doesn&apos;t need another tutorial. It needs more builders.
                </h2>
                <p className="mt-5 text-sm leading-relaxed text-muted-foreground md:text-base">
                  AI education is everywhere. What is still rare is a supported path from finishing a lesson to
                  shipping something real.
                </p>
                <p className="mt-5 border-l-2 border-primary pl-4 text-base font-medium leading-relaxed text-foreground">
                  The best way to learn AI is to build something people can use.
                </p>
              </div>

              <div className="relative">
                <div className="overflow-hidden rounded-3xl shadow-[var(--shadow-lift)]">
                  <Image
                    src="/images/whiteboard-workshop.webp"
                    alt="Students mapping an AI product idea with sticky notes on a whiteboard"
                    width={1400}
                    height={933}
                    sizes="(min-width: 1024px) 48vw, 100vw"
                    loading="lazy"
                    decoding="async"
                    quality={82}
                    className="aspect-[4/3] w-full bg-[#EFE8DD] object-cover"
                  />
                </div>
                <div className="absolute inset-x-4 bottom-4 rounded-2xl bg-[#112B24]/90 p-4 text-[#F8F3EA] shadow-[var(--shadow-card)] backdrop-blur sm:inset-x-auto sm:left-6 sm:max-w-xs">
                  <p className="text-[0.6rem] font-semibold uppercase tracking-[0.16em] text-[#F0B49B]">
                    Builders, not spectators
                  </p>
                  <p className="mt-1.5 text-sm font-medium leading-snug">
                    From a blank page to a product real users can try.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Benefits */}
        <section id="program" className="border-b border-border/70 py-16 md:py-24">
          <div className="container-narrow">
            <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
              <div className="max-w-2xl">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary">
                  What participants get
                </p>
                <h2 className="mt-3 font-sans text-3xl font-semibold tracking-[-0.03em] text-foreground md:text-4xl">
                  Practical support from idea to working product.
                </h2>
              </div>
              <p className="max-w-sm text-sm leading-relaxed text-muted-foreground md:text-right md:text-base">
                Structure, feedback, and a community to help you finish something real.
              </p>
            </div>

            <div className="mt-10 grid gap-4 lg:grid-cols-12">
              <article className="relative min-h-[420px] overflow-hidden rounded-3xl lg:col-span-5">
                <Image
                  src="/images/community-builders.webp"
                  alt="Students and developers collaborating on laptops around a table"
                  fill
                  sizes="(min-width: 1024px) 40vw, 100vw"
                  loading="lazy"
                  decoding="async"
                  quality={82}
                  className="bg-[#EFE8DD] object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0B1F1A] via-[#0B1F1A]/45 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-6 text-[#F8F3EA] md:p-8">
                  <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-[0.62rem] font-semibold uppercase tracking-[0.14em] backdrop-blur-sm">
                    <Users className="h-3 w-3" aria-hidden="true" />
                    {communityBenefit.title}
                  </span>
                  <h3 className="mt-4 font-sans text-2xl font-semibold leading-tight tracking-[-0.02em] md:text-3xl">
                    Build alongside people who ship.
                  </h3>
                  <p className="mt-2 max-w-sm text-sm leading-relaxed text-[#D7E1DC]">
                    {communityBenefit.description}
                  </p>
                </div>
              </article>

              <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
                {standardBenefits.map((benefit) => {
                  const Icon = benefitIcons[benefit.icon] || Sparkles;
                  return (
                    <article
                      key={benefit.title}
                      className="flex h-full flex-col rounded-2xl bg-[#F7F3EC] p-6 transition-colors hover:bg-[#F2ECE2]"
                    >
                      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-primary shadow-sm">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <h3 className="mt-4 font-sans text-base font-semibold text-foreground">{benefit.title}</h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{benefit.description}</p>
                    </article>
                  );
                })}

                {participantCardBenefit ? (
                  <article className="overflow-hidden rounded-2xl bg-[#112B24] p-6 text-[#F8F3EA] sm:col-span-2 sm:flex sm:items-center sm:justify-between sm:gap-6">
                    <div className="max-w-md">
                      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-[#F0B49B]">
                        <BadgeCheck className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <h3 className="mt-4 font-sans text-base font-semibold">{participantCardBenefit.title}</h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-[#C7D4CE]">
                        {participantCardBenefit.description}
                      </p>
                    </div>
                    <div className="mt-5 shrink-0 rounded-2xl border border-white/15 bg-white/[0.06] p-4 sm:mt-0 sm:w-56">
                      <p className="text-[0.58rem] uppercase tracking-[0.16em] text-[#F0B49B]">
                        AIVIZED AI Launchpad 2027
                      </p>
                      <p className="mt-2 font-mono text-sm font-semibold">AVZ-LP27-••••••</p>
                      <div className="mt-4 flex items-center justify-between border-t border-white/10 pt-3 text-[0.62rem] uppercase tracking-[0.12em] text-[#C7D4CE]">
                        <span>Registered</span>
                        <BadgeCheck className="h-3.5 w-3.5 text-[#E78F69]" aria-hidden="true" />
                      </div>
                    </div>
                  </article>
                ) : null}
              </div>
            </div>
          </div>
        </section>

        {/* Process */}
        <section id="process" className="border-b border-border/70 bg-[#F7F3EC] py-16 md:py-24">
          <div className="container-narrow">
            <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
              <div className="lg:sticky lg:top-24 lg:self-start">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary">How it works</p>
                <h2 className="mt-3 font-sans text-3xl font-semibold tracking-[-0.03em] text-foreground md:text-4xl">
                  Four stages. One finished product story.
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-muted-foreground md:text-base">
                  Each stage ends with something concrete you can show or test.
                </p>
                <div className="mt-8 overflow-hidden rounded-3xl shadow-[var(--shadow-card)]">
                  <Image
                    src="/images/build-desk.webp"
                    alt="Top-down workspace with laptops, notebooks, and coffee during a build sprint"
                    width={1400}
                    height={933}
                    sizes="(min-width: 1024px) 38vw, 100vw"
                    loading="lazy"
                    decoding="async"
                    quality={82}
                    className="aspect-[4/3] w-full bg-[#EFE8DD] object-cover"
                  />
                </div>
              </div>

              <ol className="divide-y divide-border/70 border-y border-border/70">
                {STAGES.map((stage) => (
                  <li key={stage.number} className="py-7">
                    <div className="grid gap-3 sm:grid-cols-[3.5rem_1fr] sm:gap-5">
                      <span className="font-mono text-sm font-semibold text-primary">{stage.number}</span>
                      <div>
                        <div className="flex flex-wrap items-center gap-3">
                          <h3 className="font-sans text-xl font-semibold leading-snug text-foreground">
                            {stage.heading}
                          </h3>
                          <span className="rounded-full border border-border/80 bg-card px-2.5 py-0.5 text-[0.62rem] font-semibold uppercase tracking-[0.12em] text-muted-foreground">
                            {stage.title}
                          </span>
                        </div>
                        <p className="mt-2 max-w-xl text-sm leading-relaxed text-muted-foreground">
                          {stage.description}
                        </p>
                        <p className="mt-3 flex items-start gap-2 text-sm leading-relaxed text-foreground">
                          <Check className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                          <span>
                            <span className="font-semibold">You leave with:</span> {stage.output}
                          </span>
                        </p>
                      </div>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>

        {/* Who should join */}
        <section id="who" className="border-b border-border/70 py-16 md:py-24">
          <div className="container-narrow">
            <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary">Who should join</p>
                <h2 className="mt-3 font-sans text-3xl font-semibold tracking-[-0.03em] text-foreground md:text-4xl">
                  You don&apos;t need a finished idea. You need a problem you care about.
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-muted-foreground md:text-base">
                  Built for students and developers who want to build with AI — no finished idea or prior
                  experience required.
                </p>

                <ul className="mt-8 divide-y divide-border/70 border-y border-border/70">
                  {AUDIENCES.map((audience, index) => (
                    <li key={audience.title} className="flex gap-4 py-4">
                      <span className="mt-0.5 font-mono text-xs font-semibold text-primary">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <div>
                        <h3 className="font-sans text-base font-semibold leading-snug text-foreground">
                          {audience.title}
                        </h3>
                        <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{audience.description}</p>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="relative overflow-hidden rounded-3xl shadow-[var(--shadow-card)]">
                <Image
                  src="/images/students-collaborating.webp"
                  alt="Three students laughing while working together on laptops"
                  width={1400}
                  height={933}
                  sizes="(min-width: 1024px) 48vw, 100vw"
                  loading="lazy"
                  decoding="async"
                  quality={82}
                  className="aspect-[4/3] w-full bg-[#EFE8DD] object-cover"
                />
                <div className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1.5 text-[0.62rem] font-semibold uppercase tracking-[0.14em] text-[#112B24] shadow-sm backdrop-blur">
                  Students · Developers · Founders
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Roadmap */}
        <section id="roadmap" className="border-b border-border/70 py-16 md:py-24">
          <div className="container-narrow">
            <div className="max-w-3xl">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary">Two-week roadmap</p>
              <h2 className="mt-3 font-sans text-3xl font-semibold tracking-[-0.03em] text-foreground md:text-4xl">
                A simple structure for a messy, real-world build.
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground md:text-base">
                Two practical weeks, each ending with something real you can show. Session dates, resources, and
                community updates are shared after registration.
              </p>
            </div>

            <div className="mt-10 grid gap-6 lg:grid-cols-2">
              {ROADMAP.map((week, index) => {
                const image = roadmapImages[index] ?? roadmapImages[0];
                return (
                  <article
                    key={week.week}
                    className="group flex h-full flex-col overflow-hidden rounded-3xl border border-border/70 bg-card shadow-[var(--shadow-card)]"
                  >
                    <div className="relative aspect-[16/10] overflow-hidden">
                      <Image
                        src={image.src}
                        alt={image.alt}
                        fill
                        sizes="(min-width: 1024px) 50vw, 100vw"
                        loading="lazy"
                        decoding="async"
                        quality={82}
                        className="bg-[#EFE8DD] object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#0B1F1A]/80 via-[#0B1F1A]/20 to-transparent" />
                      <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5 text-white">
                        <span className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-white/85">
                          {week.week}
                        </span>
                        <span className="rounded-full border border-white/20 bg-white/10 px-3 py-1 text-[0.62rem] font-semibold uppercase tracking-[0.12em] backdrop-blur-sm">
                          {week.phase}
                        </span>
                      </div>
                    </div>

                    <div className="flex flex-1 flex-col p-6 md:p-7">
                      <h3 className="font-sans text-xl font-semibold leading-snug text-foreground">
                        {week.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{week.focus}</p>

                      <div className="mt-6">
                        <p className="text-[0.62rem] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                          What you do
                        </p>
                        <ul className="mt-3 space-y-2.5">
                          {week.activities.map((activity) => (
                            <li
                              key={activity}
                              className="flex items-start gap-2.5 text-sm leading-snug text-foreground"
                            >
                              <Check className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                              <span>{activity}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="mt-auto pt-6">
                        <div className="rounded-2xl bg-[#F7F3EC] p-4">
                          <p className="text-[0.62rem] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                            You leave with
                          </p>
                          <p className="mt-1.5 text-sm font-medium leading-relaxed text-foreground">
                            {week.outcome}
                          </p>
                        </div>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* Rules */}
        <section id="rules" className="border-b border-border/70 py-16 md:py-24">
          <div className="container-narrow">
            <div className="grid gap-10 lg:grid-cols-[0.72fr_1.28fr] lg:gap-16">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary">
                  Program rules &amp; code of conduct
                </p>
                <h2 className="mt-3 font-sans text-3xl font-semibold tracking-[-0.03em] text-foreground md:text-4xl">
                  Clear expectations. A better community.
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-muted-foreground md:text-base">
                  The Launchpad works when people build honestly and respect each other.
                </p>
              </div>

              <div>
                <div className="grid gap-x-10 sm:grid-cols-2">
                  {RULES.map((rule, index) => (
                    <article key={rule.title} className="border-t border-border/70 py-5">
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

                <div className="mt-2 flex flex-col items-start justify-between gap-4 rounded-2xl bg-[#F7F3EC] p-5 sm:flex-row sm:items-center md:p-6">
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
            </div>
          </div>
        </section>

        {/* Registration */}
        <section id="register" className="border-b border-border/70 bg-[#F7F3EC] py-16 md:py-24">
          <div className="container-narrow">
            <div className="grid gap-10 lg:grid-cols-[0.65fr_1.35fr] lg:gap-16">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary">Registration</p>
                <h2 className="mt-3 font-sans text-3xl font-semibold tracking-[-0.03em] text-foreground md:text-4xl">
                  Register for free.
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-muted-foreground md:text-base">
                  Register solo or as a team of {TEAM_LIMITS.minSize}–{TEAM_LIMITS.maxSize}. Choose your industry
                  or Open Innovation, and your participant card is generated instantly and emailed with a verified
                  link.
                </p>

                <p className="mt-4 inline-flex items-center gap-2 rounded-lg border border-primary/25 bg-background px-3.5 py-2 text-sm font-semibold text-primary">
                  <Users className="h-4 w-4 shrink-0" aria-hidden="true" />
                  Only {LAUNCHPAD.maxParticipants} members accepted for this cohort.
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
            <div className="relative overflow-hidden rounded-3xl bg-[#112B24]">
              <Image
                src="/images/launch-presentation.webp"
                alt="A mentor presenting a product demo to a small group"
                fill
                sizes="(min-width: 1280px) 1152px, 100vw"
                loading="lazy"
                decoding="async"
                quality={82}
                className="bg-[#EFE8DD] object-cover"
              />
              <div className="absolute inset-0 bg-[#0B1F1A]/80" />
              <div className="relative flex flex-col gap-6 p-7 md:flex-row md:items-center md:justify-between md:gap-10 md:p-10">
                <div className="max-w-2xl">
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#F0B49B]">
                    Sponsor the Launchpad
                  </p>
                  <h2 className="mt-3 font-sans text-2xl font-semibold tracking-[-0.02em] text-[#F8F3EA] md:text-3xl">
                    Want to help more builders launch?
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-[#C7D4CE] md:text-base">
                    Sponsorship starts from PKR 10,000 and puts your business in front of {LAUNCHPAD.maxParticipants}{" "}
                    motivated builders while keeping the program free.
                  </p>
                </div>
                <div className="shrink-0">
                  <Link
                    href="/sponsor"
                    className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#F8F3EA] px-5 py-3 text-sm font-semibold text-[#0B1F1A] transition-colors hover:bg-white"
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
