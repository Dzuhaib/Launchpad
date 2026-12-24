import type { Metadata } from "next";
import SponsorPage from "@/views/SponsorPage";
import { getSponsorMetadata } from "@/lib/launchpad/seo";

export const metadata: Metadata = getSponsorMetadata();

export default function Page() {
  return <SponsorPage />;
}
