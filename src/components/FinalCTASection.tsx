"use client";

import type { ReactNode } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, Check, Mail } from "lucide-react";

export interface FinalCTASectionProps {
  eyebrow: string;
  eyebrowNote?: string;
  heading: ReactNode;
  description: ReactNode;
  ctaLabel: string;
  ctaHref: string;
  secondaryLabel?: string;
  secondaryHref?: string;
  assurances?: readonly string[];
  footnote?: ReactNode;
  visual?: ReactNode;
}

export const FinalCTASection = ({
  eyebrow,
  eyebrowNote,
  heading,
  description,
  ctaLabel,
  ctaHref,
  secondaryLabel,
  secondaryHref,
  assurances = [],
  footnote,
  visual,
}: FinalCTASectionProps) => {
  return (
    <section className="pb-10 md:pb-14">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <div className="relative overflow-hidden rounded-[1.5rem] border border-foreground/10 bg-foreground text-background shadow-[var(--shadow-frame)]">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full border border-background/10"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-28 -left-20 h-72 w-72 rounded-full border border-background/[0.06]"
          />

          <div className="relative grid gap-10 p-7 md:p-10 lg:grid-cols-[1.05fr_0.75fr] lg:gap-16 lg:p-12">
            <div>
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="mb-5 flex flex-wrap items-center gap-3"
              >
                <span className="inline-flex items-center gap-2 rounded-full border border-background/15 bg-background/[0.06] px-3 py-1 text-[0.62rem] font-semibold uppercase tracking-[0.16em] text-background/80">
                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[hsl(16_72%_66%)]" />
                  {eyebrow}
                </span>
                {eyebrowNote ? (
                  <span className="text-[0.62rem] uppercase tracking-[0.16em] text-background/40">
                    {eyebrowNote}
                  </span>
                ) : null}
              </motion.div>

              <motion.h2
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.05 }}
                className="mb-5 max-w-xl font-serif text-2xl font-semibold leading-tight md:text-3xl lg:text-4xl"
              >
                {heading}
              </motion.h2>

              <motion.p
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="mb-7 max-w-lg text-base leading-relaxed text-background/65 md:text-lg"
              >
                {description}
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.16 }}
                className="flex flex-col items-start gap-3 sm:flex-row sm:items-center"
              >
                <Link href={ctaHref} className="btn-primary group">
                  {ctaLabel}
                  <ArrowRight className="ml-2 inline-block h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
                {secondaryLabel && secondaryHref ? (
                  <a
                    href={secondaryHref}
                    className="inline-flex items-center gap-2 px-1 py-2 text-sm text-background/60 transition-colors hover:text-background"
                  >
                    <Mail className="h-4 w-4" />
                    {secondaryLabel}
                  </a>
                ) : null}
              </motion.div>

              {assurances.length > 0 ? (
                <motion.ul
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.2 }}
                  className="mt-7 flex flex-wrap gap-x-5 gap-y-2"
                >
                  {assurances.map((item) => (
                    <li key={item} className="flex items-center gap-1.5 text-xs text-background/55">
                      <Check className="h-3.5 w-3.5 text-[hsl(16_72%_66%)]" />
                      {item}
                    </li>
                  ))}
                </motion.ul>
              ) : null}

              {footnote ? (
                <motion.p
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.24 }}
                  className="mt-7 text-xs text-background/40"
                >
                  {footnote}
                </motion.p>
              ) : null}
            </div>

            {visual ? (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.12 }}
                className="lg:self-center"
              >
                {visual}
              </motion.div>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  );
};
