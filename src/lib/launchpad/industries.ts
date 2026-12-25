import { INDUSTRIES } from "@/data/launchpadData";

export function getIndustryLabel(value: string | undefined | null) {
  return INDUSTRIES.find((item) => item.value === value)?.label || value || "Not provided";
}
