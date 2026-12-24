import type { Metadata } from "next";
import PrivacyPolicy from "@/views/PrivacyPolicy";
import { getLaunchpadSiteUrl } from "@/lib/launchpad/tokens";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "Read the AIVIZED privacy policy covering Launchpad registration data, how it is used, and your privacy rights.",
  alternates: { canonical: `${getLaunchpadSiteUrl()}/privacy-policy` },
};

export default function Page() {
  return <PrivacyPolicy />;
}
