import type { Metadata } from "next";
import PrivacyPolicy from "@/views/PrivacyPolicy";
import { getPrivacyMetadata } from "@/lib/launchpad/seo";

export const metadata: Metadata = getPrivacyMetadata();

export default function Page() {
  return <PrivacyPolicy />;
}
