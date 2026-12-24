import type { Metadata } from "next";
import { LaunchpadRoute } from "@/components/launchpad/LaunchpadRoute";
import { getLaunchpadMetadata } from "@/lib/launchpad/seo";

export const metadata: Metadata = getLaunchpadMetadata();

export default function Page() {
  return <LaunchpadRoute />;
}
