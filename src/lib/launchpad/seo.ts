import type { Metadata } from "next";
import { FAQS } from "@/data/launchpadData";
import { getLaunchpadSiteUrl } from "@/lib/launchpad/tokens";
import { SPONSORSHIP_TIERS } from "@/lib/launchpad/sponsorship";

const TITLE = "AIVIZED AI Launchpad 2027 | From Learning AI to Building Real Businesses";
const DESCRIPTION =
  "Join AIVIZED AI Launchpad 2027, a free two-week program for students and developers. Learn product thinking, build AI prototypes, validate with real users, and earn a downloadable digital participant card.";
const SPONSOR_TITLE = "Sponsor AI Launchpad 2027 | AIVIZED";
const SPONSOR_DESCRIPTION =
  "Sponsor AIVIZED AI Launchpad 2027. Plans start from PKR 10,000 and help students and developers build, validate, and launch real AI products.";
const PRIVACY_TITLE = "Privacy Policy | AIVIZED AI Launchpad 2027";
const PRIVACY_DESCRIPTION =
  "Read the AIVIZED privacy policy covering Launchpad registration data, how it is used, and your privacy rights.";

export function getLaunchpadMetadata(): Metadata {
  const siteUrl = getLaunchpadSiteUrl();
  return {
    title: { absolute: TITLE },
    description: DESCRIPTION,
    alternates: { canonical: `${siteUrl}/launchpad` },
    openGraph: {
      title: TITLE,
      description: DESCRIPTION,
      url: `${siteUrl}/launchpad`,
      type: "website",
      siteName: "AIVIZED",
      images: [
        {
          url: `${siteUrl}/launchpad-og.png`,
          width: 1200,
          height: 630,
          alt: "AIVIZED AI Launchpad 2027 — Stop Building Projects. Start Building Products.",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: TITLE,
      description: DESCRIPTION,
      images: [`${siteUrl}/launchpad-og.png`],
    },
  };
}

export function getSponsorMetadata(): Metadata {
  const siteUrl = getLaunchpadSiteUrl();
  return {
    title: { absolute: SPONSOR_TITLE },
    description: SPONSOR_DESCRIPTION,
    alternates: { canonical: `${siteUrl}/sponsor` },
    openGraph: {
      title: SPONSOR_TITLE,
      description: SPONSOR_DESCRIPTION,
      url: `${siteUrl}/sponsor`,
      type: "website",
      siteName: "AIVIZED",
      images: [
        {
          url: `${siteUrl}/launchpad-og.png`,
          width: 1200,
          height: 630,
          alt: "Sponsor AIVIZED AI Launchpad 2027",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: SPONSOR_TITLE,
      description: SPONSOR_DESCRIPTION,
      images: [`${siteUrl}/launchpad-og.png`],
    },
  };
}

export function getPrivacyMetadata(): Metadata {
  const siteUrl = getLaunchpadSiteUrl();
  return {
    title: { absolute: PRIVACY_TITLE },
    description: PRIVACY_DESCRIPTION,
    alternates: { canonical: `${siteUrl}/privacy-policy` },
    openGraph: {
      title: PRIVACY_TITLE,
      description: PRIVACY_DESCRIPTION,
      url: `${siteUrl}/privacy-policy`,
      type: "website",
      siteName: "AIVIZED",
      images: [
        {
          url: `${siteUrl}/og-image.png`,
          width: 1200,
          height: 630,
          alt: "AIVIZED — AI Systems, Automation & Digital Growth",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: PRIVACY_TITLE,
      description: PRIVACY_DESCRIPTION,
      images: [`${siteUrl}/og-image.png`],
    },
  };
}

export function getLaunchpadSchema() {
  const siteUrl = getLaunchpadSiteUrl();
  const orgId = `${siteUrl}/#organization`;
  const websiteId = `${siteUrl}/#website`;

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        "@id": `${siteUrl}/launchpad#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${siteUrl}/` },
          { "@type": "ListItem", position: 2, name: "AI Launchpad 2027", item: `${siteUrl}/launchpad` },
        ],
      },
      {
        "@type": "WebSite",
        "@id": websiteId,
        url: siteUrl,
        name: "AIVIZED AI Launchpad 2027",
        inLanguage: "en",
        publisher: { "@id": orgId },
      },
      {
        "@type": "WebPage",
        "@id": `${siteUrl}/launchpad#webpage`,
        url: `${siteUrl}/launchpad`,
        name: TITLE,
        description: DESCRIPTION,
        inLanguage: "en",
        isPartOf: { "@id": websiteId },
        about: { "@id": orgId },
        publisher: { "@id": orgId },
        primaryImageOfPage: {
          "@type": "ImageObject",
          url: `${siteUrl}/launchpad-og.png`,
          width: 1200,
          height: 630,
        },
      },
      {
        "@type": "FAQPage",
        "@id": `${siteUrl}/launchpad#faq`,
        isPartOf: { "@id": `${siteUrl}/launchpad#webpage` },
        mainEntity: FAQS.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: { "@type": "Answer", text: faq.answer },
        })),
      },
      {
        "@type": "Organization",
        "@id": orgId,
        name: "AIVized",
        url: siteUrl,
        logo: { "@type": "ImageObject", url: `${siteUrl}/favicon.png`, width: 512, height: 512 },
        email: "aivized.com@gmail.com",
        description:
          "AIVIZED AI Launchpad 2027 is a free two-week community initiative for students and developers to build and validate real AI products.",
        sameAs: [
          "https://www.linkedin.com/company/ai-vized/",
          "https://twitter.com/aivized",
          "https://www.facebook.com/aivized",
          "https://www.instagram.com/aivizedofficial/",
        ],
      },
    ],
  };
}

export function getSponsorSchema() {
  const siteUrl = getLaunchpadSiteUrl();
  const orgId = `${siteUrl}/#organization`;
  const websiteId = `${siteUrl}/#website`;

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        "@id": `${siteUrl}/sponsor#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${siteUrl}/` },
          { "@type": "ListItem", position: 2, name: "Sponsor", item: `${siteUrl}/sponsor` },
        ],
      },
      {
        "@type": "WebSite",
        "@id": websiteId,
        url: siteUrl,
        name: "AIVIZED AI Launchpad 2027",
        inLanguage: "en",
        publisher: { "@id": orgId },
      },
      {
        "@type": "WebPage",
        "@id": `${siteUrl}/sponsor#webpage`,
        url: `${siteUrl}/sponsor`,
        name: SPONSOR_TITLE,
        description: SPONSOR_DESCRIPTION,
        inLanguage: "en",
        isPartOf: { "@id": websiteId },
        about: { "@id": orgId },
        publisher: { "@id": orgId },
        primaryImageOfPage: {
          "@type": "ImageObject",
          url: `${siteUrl}/launchpad-og.png`,
          width: 1200,
          height: 630,
        },
      },
      {
        "@type": "Service",
        "@id": `${siteUrl}/sponsor#sponsorship`,
        name: "AI Launchpad 2027 sponsorship",
        provider: { "@id": orgId },
        areaServed: "Worldwide",
        offers: SPONSORSHIP_TIERS.map((tier) => ({
          "@type": "Offer",
          name: `${tier.name} sponsorship`,
          price: tier.amount,
          priceCurrency: "PKR",
          url: `${siteUrl}/sponsor#pricing`,
        })),
      },
      {
        "@type": "Organization",
        "@id": orgId,
        name: "AIVized",
        url: siteUrl,
        logo: { "@type": "ImageObject", url: `${siteUrl}/favicon.png`, width: 512, height: 512 },
        email: "aivized.com@gmail.com",
        sameAs: [
          "https://www.linkedin.com/company/ai-vized/",
          "https://twitter.com/aivized",
          "https://www.facebook.com/aivized",
          "https://www.instagram.com/aivizedofficial/",
        ],
      },
    ],
  };
}
