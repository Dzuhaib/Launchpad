import LaunchpadPage from "@/views/LaunchpadPage";
import { getLaunchpadSchema } from "@/lib/launchpad/seo";

export function LaunchpadRoute() {
  const schema = getLaunchpadSchema();
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <LaunchpadPage />
    </>
  );
}
