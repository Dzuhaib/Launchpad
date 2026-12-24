"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";

const navItems = [
  { label: "Program", href: "/launchpad#program" },
  { label: "How it works", href: "/launchpad#process" },
  { label: "Roadmap", href: "/launchpad#roadmap" },
  { label: "FAQ", href: "/launchpad#faq" },
  { label: "Sponsor", href: "/sponsor" },
];

export const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 12);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="fixed inset-x-0 top-0 z-50 px-4 pt-4 md:px-6"
    >
      <div
        className={cn(
          "mx-auto max-w-6xl rounded-2xl border backdrop-blur-xl transition-all duration-300",
          scrolled
            ? "border-border/70 bg-background/90 shadow-[var(--shadow-frame)]"
            : "border-border/40 bg-background/75 shadow-sm"
        )}
      >
        <div className="flex h-16 items-center justify-between gap-4 px-4 md:px-5">
          <Link href="/launchpad" aria-label="AIVIZED AI Launchpad 2027 home" className="flex items-center">
            <motion.div className="flex items-center" whileHover={{ scale: 1.02 }}>
              <Image
                src="/logo/logo.png"
                alt="AIVIZED"
                width={600}
                height={200}
                priority
                className="h-10 w-auto md:h-11"
              />
            </motion.div>
          </Link>

          <nav className="hidden items-center gap-5 lg:flex xl:gap-7">
            {navItems.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className="relative rounded-sm text-sm text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="hidden items-center lg:flex">
            <Link href="/launchpad#register" className="btn-primary px-5 py-2.5 text-xs">
              Register for Free
            </Link>
          </div>

          <button
            type="button"
            onClick={() => setIsOpen((open) => !open)}
            className="rounded-xl border border-border/60 bg-card p-2 text-foreground transition-colors hover:border-primary/40 hover:text-primary lg:hidden"
            aria-label={isOpen ? "Close menu" : "Open menu"}
            aria-expanded={isOpen}
          >
            {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {isOpen ? (
          <div className="border-t border-border/50 px-4 pb-4 pt-3 lg:hidden">
            <nav className="flex flex-col gap-1">
              {navItems.map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  onClick={() => setIsOpen(false)}
                  className="rounded-lg px-3 py-2.5 text-base font-medium text-muted-foreground transition-colors hover:bg-muted/50 hover:text-foreground"
                >
                  {item.label}
                </Link>
              ))}
            </nav>
            <Link
              href="/launchpad#register"
              onClick={() => setIsOpen(false)}
              className="btn-primary mt-3 w-full px-5 py-3 text-sm"
            >
              Register for Free
            </Link>
          </div>
        ) : null}
      </div>
    </motion.header>
  );
};
