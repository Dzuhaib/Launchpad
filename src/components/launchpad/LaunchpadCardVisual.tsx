"use client";

import { motion, type Variants } from "framer-motion";
import { ArrowRight, CheckCircle2, Target, Users } from "lucide-react";

interface VisualFrameProps {
  label: string;
  meta?: string;
  className?: string;
  children: React.ReactNode;
}

const VisualFrame = ({ label, meta, className = "", children }: VisualFrameProps) => (
  <div
    className={`relative overflow-hidden rounded-2xl border border-border/60 bg-card text-foreground shadow-[var(--shadow-frame)] ${className}`}
  >
    <div
      className="flex items-center justify-between gap-3 border-b border-border/50 bg-card px-4 py-2.5"
      aria-hidden="true"
    >
      <div className="flex min-w-0 items-center gap-2.5">
        <span className="flex items-center gap-1">
          <span className="h-1.5 w-1.5 rounded-full bg-border" />
          <span className="h-1.5 w-1.5 rounded-full bg-border" />
          <span className="h-1.5 w-1.5 rounded-full bg-border" />
        </span>
        <span className="h-3 w-px bg-border/80" />
        <span className="truncate text-[0.6rem] font-semibold uppercase tracking-[0.17em] text-muted-foreground/90">
          {label}
        </span>
      </div>
      {meta ? (
        <span className="flex shrink-0 items-center gap-1.5 rounded-full bg-surface-warm px-2.5 py-1 text-[0.55rem] font-medium uppercase tracking-[0.12em] text-muted-foreground">
          <span className="h-1 w-1 rounded-full bg-primary/60" />
          {meta}
        </span>
      ) : null}
    </div>
    <div className="relative p-4">{children}</div>
  </div>
);

const MicroLabel = ({ children }: { children: React.ReactNode }) => (
  <p className="text-[0.62rem] font-medium uppercase tracking-[0.16em] text-muted-foreground">
    {children}
  </p>
);

const listStagger: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08 } },
};

const reveal: Variants = {
  hidden: { opacity: 0, y: 10 },
  show: { opacity: 1, y: 0, transition: { duration: 0.4, ease: "easeOut" } },
};

export const LaunchpadCardVisual = () => (
  <VisualFrame label="participant card" meta="Included" className="h-full">
    <motion.div
      variants={listStagger}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.3 }}
      className="space-y-2.5"
    >
      <motion.div
        variants={reveal}
        className="flex items-start justify-between gap-3 rounded-md bg-surface-warm px-2.5 py-2"
      >
        <div>
          <MicroLabel>AI Launchpad 2027</MicroLabel>
          <p className="mt-0.5 font-serif text-base font-semibold leading-tight">Your participant card</p>
        </div>
        <span className="shrink-0 rounded-full bg-accent/10 px-2 py-0.5 text-[0.58rem] font-semibold uppercase tracking-[0.12em] text-accent">
          Free
        </span>
      </motion.div>
      {[
        { label: "Register as", value: "Solo or team owner", icon: Users },
        { label: "Team size", value: "2–4 including the owner", icon: Target },
        { label: "You get", value: "PNG + PDF · Verified link", icon: CheckCircle2 },
      ].map((row) => (
        <motion.div key={row.label} variants={reveal} className="rounded-md bg-surface-warm px-2.5 py-2">
          <div className="mb-1 flex items-center gap-1.5">
            <row.icon className="h-3 w-3 text-primary" />
            <span className="text-[0.6rem] uppercase tracking-[0.12em] text-muted-foreground">
              {row.label}
            </span>
          </div>
          <p className="text-[0.68rem] font-medium">{row.value}</p>
        </motion.div>
      ))}
      <motion.div
        variants={reveal}
        className="flex items-center justify-between rounded-md bg-primary px-3 py-2 text-primary-foreground"
      >
        <span className="text-[0.68rem] font-medium">Claim your card</span>
        <ArrowRight className="h-3.5 w-3.5" />
      </motion.div>
    </motion.div>
  </VisualFrame>
);
