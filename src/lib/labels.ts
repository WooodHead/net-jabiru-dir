import { CATEGORY_MAP, type TierKind } from "./catalog";
import type { Messages } from "./i18n/en";

export function categoryLabel(cat: string, isZh: boolean): string {
  const row = CATEGORY_MAP[cat];
  if (!row) return cat;
  return isZh ? row.labelZh : row.labelEn;
}
export function tierLabel(tier: TierKind, m: Messages): string {
  if (tier === "commercial") return m.tierCommercial;
  if (tier === "freemium") return m.tierFreemium;
  if (tier === "oss") return m.tierOss;
  return m.tierQuote;
}
