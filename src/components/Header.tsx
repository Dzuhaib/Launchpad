"use client";

import { useState } from "react";
import { Menu, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

const navItems = [
  { label: "Program", href: "/#program" },
  { label: "How it works", href: "/#process" },
  { label: "Roadmap", href: "/#roadmap" },
  { label: "FAQ", href: "/#faq" },
  { label: "Sponsor", href: "/sponsor" },
];

export const Header = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-border/70 bg-background">
      <div className="container-narrow flex h-16 items-center justify-between gap-4">
        <Link href="/" aria-label="AIVIZED AI Launchpad 2027 home" className="flex items-center">
          <Image
            src="/logo/logo.png"
            alt="AIVIZED"
            width={600}
            height={200}
            sizes="128px"
            priority
            decoding="async"
            className="h-9 w-auto md:h-10"
          />
        </Link>

        <nav className="hidden items-center gap-6 lg:flex">
          {navItems.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="text-sm text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center lg:flex">
          <Link
            href="/#register"
            className="rounded-lg bg-foreground px-4 py-2 text-sm font-semibold text-background transition-colors hover:bg-foreground/90"
          >
            Register for free
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setIsOpen((open) => !open)}
          className="rounded-lg border border-border p-2 text-foreground transition-colors hover:border-foreground/30 lg:hidden"
          aria-label={isOpen ? "Close menu" : "Open menu"}
          aria-expanded={isOpen}
        >
          {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {isOpen ? (
        <div className="border-t border-border/70 bg-background px-4 pb-4 pt-3 lg:hidden">
          <nav className="flex flex-col gap-1">
            {navItems.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                onClick={() => setIsOpen(false)}
                className="rounded-lg px-3 py-2.5 text-base font-medium text-muted-foreground transition-colors hover:text-foreground"
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <Link
            href="/#register"
            onClick={() => setIsOpen(false)}
            className="mt-3 inline-flex w-full items-center justify-center rounded-lg bg-foreground px-5 py-3 text-sm font-semibold text-background transition-colors hover:bg-foreground/90"
          >
            Register for free
          </Link>
        </div>
      ) : null}
    </header>
  );
};
