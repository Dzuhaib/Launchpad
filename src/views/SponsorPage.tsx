"use client";

import Script from "next/script";
import { motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  HeartHandshake,
  Mail,
  Megaphone,
  Rocket,
  Sparkles,
  Users,
  type LucideIcon,
} from "lucide-react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { SponsorshipForm } from "@/components/launchpad/SponsorshipForm";
import { LAUNCHPAD } from "@/data/launchpadData";

const TURNSTILE_SITE_KEY = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;

const reveal = {
  initial: { opacity: 0, y: 18 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-70px" },
  transition: { duration: 0.5, ease: "easeOut" as const },
};

const sponsorBenefits: Array<{
  icon: LucideIcon;
  title: string;
  description: string;
}> = [
  {
    icon: Users,
    title: "Support emerging AI talent",
    description:
      "Help students and developers build the product, communication, and validation skills that turn AI knowledge into real work.",
  },
  {
    icon: Rocket,
    title: "Back products, not just projects",
    description:
      "Participants spend two weeks shaping and testing a working AI product rather than stopping at a tutorial or demo.",
  },
  {
    icon: Sparkles,
    title: "Share tools and expertise",
    description:
      "Contribute credits, tools, workshops, or mentorship that directly shape how participants learn and build.",
  },
  {
    icon: Megaphone,
    title: "Join the launch story",
    description:
      "Work with our team on visibility that fits your goals, from community reach to celebrating participant launches.",
  },
];

const supportWays = [
  "Cash sponsorship",
  "Tools, credits & resources",
  "Mentorship & workshops",
  "Media & distribution",
  "Community partnership",
];

const SponsorPage = () => {
  return (
    <div className="min-h-screen overflow-x-clip bg-background text-foreground">
      <Header />
      <main id="main-content">
        {TURNSTILE_SITE_KEY ? (
          <Script src="https://challenges.cloudflare.com/turnstile/v0/api.js" strategy="lazyOnload" />
        ) : null}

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
                  <HeartHandshake className="h-3.5 w-3.5" aria-hidden="true" />
                  Sponsor AI Launchpad 2027
                </p>
                <h1 className="mt-5 font-serif text-[2.9rem] font-semibold leading-[0.98] tracking-[-0.035em] text-foreground sm:text-5xl lg:text-[3.85rem]">
                  Back the next generation of{" "}
                  <span className="block text-primary">AI builders.</span>
                </h1>
                <p className="mt-5 max-w-xl font-serif text-xl font-medium leading-snug text-foreground sm:text-2xl">
                  Help a free program turn learners into founders, makers, and product builders.
                </p>
                <p className="mt-4 max-w-xl text-base leading-relaxed text-muted-foreground md:text-lg">
                  AIVIZED AI Launchpad 2027 gives students and developers a focused two-week runway to build and
                  validate a real AI product. Sponsors help us keep that opportunity free and open.
                </p>
                <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                  <a href="#sponsor-form" className="btn-primary px-6 py-3.5 text-sm">
                    Start a sponsorship conversation
                    <ArrowRight className="h-4 w-4" />
                  </a>
                  <a
                    href={`mailto:${LAUNCHPAD.adminEmail}?subject=${encodeURIComponent("Sponsorship enquiry — AI Launchpad 2027")}`}
                    className="btn-secondary bg-card px-6 py-3.5 text-sm"
                  >
                    <Mail className="h-4 w-4" />
                    Email the team
                  </a>
                </div>
                <ul className="mt-8 flex flex-wrap gap-x-5 gap-y-2.5">
                  {["Flexible partnership options", "Cash or in-kind support", "Reply within two business days"].map(
                    (point) => (
                      <li key={point} className="flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
                        <Check className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                        {point}
                      </li>
                    ),
                  )}
                </ul>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.12, ease: "easeOut" }}
              >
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
                      className="pointer-events-none absolute -bottom-28 -left-20 h-64 w-64 rounded-full border border-[#F8F3EA]/10"
                    />
                    <div className="relative">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="rounded-full border border-[#F8F3EA]/15 bg-[#F8F3EA]/5 px-3 py-1 text-[0.62rem] font-semibold uppercase tracking-[0.16em] text-[#F0B59C]">
                          Partner with the Launchpad
                        </span>
                        <span className="font-mono text-[0.68rem] text-[#CBD7D0]/70">AVZ · 2027</span>
                      </div>

                      <h2 className="mt-5 font-serif text-2xl font-semibold leading-tight text-[#F8F3EA] sm:text-[1.8rem]">
                        Your support becomes someone&apos;s first real product.
                      </h2>
                      <p className="mt-3 text-sm leading-relaxed text-[#CBD7D0]/85">
                        Sponsors make room for more participants, better tools, and stronger launches.
                      </p>

                      <ul className="mt-6 space-y-3 border-t border-[#F8F3EA]/10 pt-5">
                        {[
                          "Keep the program free to join",
                          "Give builders access to tools and mentors",
                          "Help finished products reach real users",
                        ].map((item) => (
                          <li key={item} className="flex items-start gap-2.5 text-sm leading-snug text-[#F0EAE0]">
                            <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#F0B59C]/15 text-[#F0B59C]">
                              <Check className="h-3 w-3" aria-hidden="true" />
                            </span>
                            {item}
                          </li>
                        ))}
                      </ul>

                      <div className="mt-6 flex flex-wrap gap-2 border-t border-[#F8F3EA]/10 pt-5">
                        {["Cash", "In-kind", "Mentorship", "Media"].map((item) => (
                          <span
                            key={item}
                            className="rounded-full border border-[#F8F3EA]/12 bg-[#F8F3EA]/5 px-2.5 py-1 text-[0.68rem] text-[#DCE6E0]"
                          >
                            {item}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        <section className="section-padding">
          <div className="container-narrow">
            <motion.div {...reveal} className="max-w-2xl">
              <p className="editorial-rule">Why sponsor</p>
              <h2 className="mt-4 font-serif text-3xl font-semibold leading-tight text-foreground md:text-[2.6rem]">
                A small program with a practical payoff.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-muted-foreground">
                The Launchpad is hands-on by design. Sponsorship goes directly toward helping participants move from
                learning AI to building something people can use.
              </p>
            </motion.div>

            <div className="mt-10 grid gap-4 md:grid-cols-2">
              {sponsorBenefits.map((benefit, index) => {
                const Icon = benefit.icon;
                return (
                  <motion.article
                    key={benefit.title}
                    {...reveal}
                    transition={{ ...reveal.transition, delay: index * 0.05 }}
                    className="rounded-[1.25rem] border border-border/70 bg-card p-6 shadow-[var(--shadow-card)]"
                  >
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent/10 text-accent">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <h3 className="mt-4 font-serif text-xl font-semibold text-foreground">{benefit.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{benefit.description}</p>
                  </motion.article>
                );
              })}
            </div>

            <motion.div
              {...reveal}
              className="mt-8 rounded-[1.25rem] border border-border/70 surface-warm p-6 md:p-7"
            >
              <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
                <div>
                  <p className="text-[0.65rem] font-semibold uppercase tracking-[0.16em] text-primary">
                    Ways to support
                  </p>
                  <h3 className="mt-2 font-serif text-xl font-semibold text-foreground">
                    Not sure what fits? We&apos;ll shape it together.
                  </h3>
                </div>
                <ul className="flex flex-wrap gap-2">
                  {supportWays.map((way) => (
                    <li
                      key={way}
                      className="rounded-full border border-border/70 bg-card px-3 py-1.5 text-xs font-medium text-muted-foreground"
                    >
                      {way}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          </div>
        </section>

        <section id="sponsor-form" className="section-padding surface-warm border-y border-border/60">
          <div className="container-narrow">
            <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-14">
              <motion.div {...reveal}>
                <div className="lg:sticky lg:top-28">
                  <p className="editorial-rule">Start a conversation</p>
                  <h2 className="mt-4 font-serif text-3xl font-semibold leading-tight text-foreground md:text-[2.6rem]">
                    Sponsor the next launch.
                  </h2>
                  <p className="mt-4 text-base leading-relaxed text-muted-foreground">
                    Share a little about your organization and what you have in mind. We&apos;ll reply by email to
                    explore a partnership that makes sense for both sides.
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                    No commitment at this stage — this form is an enquiry, not a payment.
                  </p>

                  <ul className="mt-6 space-y-3">
                    {[
                      "Tell us how you would like to support",
                      "We reply within two business days",
                      "Scope and deliverables agreed in writing",
                    ].map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-sm text-foreground">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                        {item}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-7 rounded-2xl border border-border/70 bg-card p-5">
                    <p className="text-xs font-semibold uppercase tracking-[0.16em] text-muted-foreground">
                      Prefer email?
                    </p>
                    <a
                      href={`mailto:${LAUNCHPAD.adminEmail}?subject=${encodeURIComponent("Sponsorship enquiry — AI Launchpad 2027")}`}
                      className="mt-2 inline-flex items-center gap-1.5 break-all text-sm font-medium text-primary transition-colors hover:underline"
                    >
                      {LAUNCHPAD.adminEmail}
                      <ArrowUpRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    </a>
                    <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
                      You can also reach out directly if the form is not working for you.
                    </p>
                  </div>
                </div>
              </motion.div>

              <motion.div {...reveal} transition={{ ...reveal.transition, delay: 0.08 }}>
                <SponsorshipForm />
              </motion.div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default SponsorPage;
