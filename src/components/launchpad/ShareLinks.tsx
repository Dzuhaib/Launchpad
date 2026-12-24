"use client";

import { useEffect, useState } from "react";
import {
  AtSign,
  Check,
  Facebook,
  Github,
  Link2,
  Linkedin,
  MessageCircle,
  Send,
} from "lucide-react";
import { LAUNCHPAD } from "@/data/launchpadData";
import { cn } from "@/lib/utils";

interface ShareLinksProps {
  verificationUrl: string;
  shareUrl?: string;
}

const linkClass =
  "inline-flex items-center justify-center gap-2 rounded-lg border border-border/80 bg-card px-3 py-2.5 text-xs font-medium text-foreground transition-colors hover:border-primary/50 hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2";

async function copyText(value: string) {
  try {
    await navigator.clipboard.writeText(value);
    return true;
  } catch {
    try {
      const textarea = document.createElement("textarea");
      textarea.value = value;
      textarea.setAttribute("readonly", "");
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.select();
      const ok = document.execCommand("copy");
      document.body.removeChild(textarea);
      return ok;
    } catch {
      return false;
    }
  }
}

export function ShareLinks({ verificationUrl, shareUrl }: ShareLinksProps) {
  const [copied, setCopied] = useState<string | null>(null);
  const [copyError, setCopyError] = useState(false);

  useEffect(() => {
    if (!copied && !copyError) return;
    const timer = window.setTimeout(() => {
      setCopied(null);
      setCopyError(false);
    }, 2200);
    return () => window.clearTimeout(timer);
  }, [copied, copyError]);

  const launchpadUrl = shareUrl || `${new URL(verificationUrl).origin}/`;
  const ogImageUrl = `${new URL(launchpadUrl).origin}/launchpad-og.png`;
  const shareText = `I'm registered for ${LAUNCHPAD.name} — ${LAUNCHPAD.tagline} Join the Launchpad:`;
  const encodedUrl = encodeURIComponent(verificationUrl);
  const encodedText = encodeURIComponent(shareText);
  const combined = encodeURIComponent(`${shareText} ${verificationUrl}`);

  const markdown = `[![${LAUNCHPAD.name}](${ogImageUrl})](${verificationUrl})

I'm registered for **${LAUNCHPAD.name}** — ${LAUNCHPAD.tagline} [View my verified participant pass](${verificationUrl})`;

  const socials = [
    {
      label: "LinkedIn",
      href: `https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`,
      icon: Linkedin,
    },
    {
      label: "X",
      href: `https://twitter.com/intent/tweet?text=${encodedText}&url=${encodedUrl}`,
      icon: AtSign,
    },
    {
      label: "WhatsApp",
      href: `https://wa.me/?text=${combined}`,
      icon: MessageCircle,
    },
    {
      label: "Telegram",
      href: `https://t.me/share/url?url=${encodedUrl}&text=${encodedText}`,
      icon: Send,
    },
    {
      label: "Facebook",
      href: `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`,
      icon: Facebook,
    },
  ];

  const handleCopy = async (value: string, key: string) => {
    const ok = await copyText(value);
    if (ok) {
      setCopied(key);
      setCopyError(false);
    } else {
      setCopied(null);
      setCopyError(true);
    }
  };

  return (
    <div>
      <div className="mb-3 flex items-center gap-2">
        <p className="text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-foreground/70">
          Share your participation
        </p>
        <span className="h-px flex-1 bg-border/70" />
      </div>
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
        {socials.map(({ label, href, icon: Icon }) => (
          <a
            key={label}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className={linkClass}
          >
            <Icon className="h-3.5 w-3.5" />
            {label}
          </a>
        ))}
        <button
          type="button"
          onClick={() => handleCopy(verificationUrl, "link")}
          className={linkClass}
        >
          {copied === "link" ? <Check className="h-3.5 w-3.5 text-accent" /> : <Link2 className="h-3.5 w-3.5" />}
          {copied === "link" ? "Link copied" : "Copy link"}
        </button>
        <button
          type="button"
          onClick={() => handleCopy(markdown, "github")}
          className={cn(linkClass, "col-span-2 sm:col-span-2")}
        >
          {copied === "github" ? (
            <Check className="h-3.5 w-3.5 text-accent" />
          ) : (
            <Github className="h-3.5 w-3.5" />
          )}
          {copied === "github" ? "GitHub Markdown copied" : "Copy GitHub README Markdown"}
        </button>
      </div>
      <p className="mt-2.5 text-xs leading-relaxed text-muted-foreground">
        The verification page only shows your name, participant ID, program, and registered status — never your
        email or private details.
      </p>
      <p className="sr-only" aria-live="polite">
        {copied ? "Copied to clipboard." : copyError ? "Copy failed. Please copy the link manually." : ""}
      </p>
      {copyError ? (
        <p className="mt-2 text-xs text-destructive" role="alert">
          Copy failed. Please copy this link manually: <span className="break-all">{verificationUrl}</span>
        </p>
      ) : null}
    </div>
  );
}
