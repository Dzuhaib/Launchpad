import type { Metadata } from "next";
import SponsorPage from "@/views/SponsorPage";
import { getSponsorMetadata, getSponsorSchema } from "@/lib/launchpad/seo";

export const metadata: Metadata = getSponsorMetadata();

export default function Page() {
  const schema = getSponsorSchema();
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <SponsorPage />
    </>
  );
}
