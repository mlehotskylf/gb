const BASE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.globalbunkers.us";

export interface ServiceMeta {
  title: string;
  description: string;
  keywords: string[];
  canonical: string;
}

export const serviceMetaMap: Record<string, ServiceMeta> = {
  bunkers: {
    title: "Custom Bunkers & Bomb Shelters | Bay Area & California",
    description:
      "Custom underground bunkers and bomb shelters engineered for extreme conditions. Serving the San Francisco Bay Area and all of California since 1988. Free consultation.",
    keywords: [
      "bunkers California",
      "bunker contractor Bay Area",
      "underground bunker San Francisco",
      "bomb shelter California",
      "custom bunker installation",
      "survival shelter Bay Area",
      "private bunker builder",
    ],
    canonical: `${BASE_URL}/services/bunkers`,
  },
  "panic-safe-rooms": {
    title: "Panic Rooms & Safe Rooms | Bay Area & California",
    description:
      "Custom panic rooms and safe rooms seamlessly integrated into homes and businesses across the Bay Area and California. Reinforced walls, air filtration, and communications. Free consultation.",
    keywords: [
      "panic room California",
      "panic room contractor Bay Area",
      "safe room installation",
      "panic room cost",
      "panic room San Francisco",
      "safe room Silicon Valley",
      "panic room Marin County",
      "panic room Palo Alto",
      "secure room California",
    ],
    canonical: `${BASE_URL}/services/panic-safe-rooms`,
  },
  "vault-rooms": {
    title: "Vault Doors and Room | Bank-Grade Security | Bay Area & California",
    description:
      "Purpose-built vault rooms fabricated from heavy steel plate with reinforced concrete, ballistic doors, and advanced locking mechanisms. Protecting valuables, firearms, and sensitive assets across the Bay Area and California since 1988.",
    keywords: [
      "vault room California",
      "bank-grade vault room",
      "steel vault room Bay Area",
      "vault door installation",
      "secure vault contractor California",
      "private vault builder",
      "wine cellar vault",
    ],
    canonical: `${BASE_URL}/services/vault-rooms`,
  },
  "bulletproof-glass": {
    title: "Bulletproof Glass Doors & Windows | Bay Area & California",
    description:
      "Military-grade bulletproof glass for windows, doors, and partitions. Protecting homes and businesses across the Bay Area and California since 1988. Free consultation.",
    keywords: [
      "bulletproof glass California",
      "ballistic glass Bay Area",
      "transparent armor",
      "bulletproof windows",
      "security glass installation California",
      "UL752 bulletproof glass",
      "bulletproof glass cost",
    ],
    canonical: `${BASE_URL}/services/bulletproof-glass`,
  },
  "bank-liquidation": {
    title: "Bank Vault Liquidation | Decommissioned Security Equipment",
    description:
      "Acquire bank-grade vaults, safes, and security equipment from decommissioned financial institutions. Serving the Bay Area and California. Free consultation.",
    keywords: [
      "bank vault liquidation",
      "bank safe liquidation California",
      "used bank vaults",
      "decommissioned bank equipment",
      "vault acquisition Bay Area",
      "bank-grade safe",
    ],
    canonical: `${BASE_URL}/services/bank-liquidation`,
  },
  safes: {
    title: "High-Security Safes | Installation in Bay Area & California",
    description:
      "Compact personal safes to large vault systems for homes and businesses across the Bay Area and California. Expert installation and consultation. Free quote.",
    keywords: [
      "high security safes California",
      "safe installation Bay Area",
      "vault systems",
      "gun safe California",
      "fireproof safe Bay Area",
      "jewelry safe",
      "TL-rated safe",
    ],
    canonical: `${BASE_URL}/services/safes`,
  },
  "safe-deposit-boxes": {
    title: "Safe Deposit Boxes | Sale & Installation | Bay Area & California",
    description:
      "Bank-grade safe deposit boxes sold and installed for homes, private vaults, and businesses across California. Individual units and complete modular systems. Free consultation.",
    keywords: [
      "safe deposit boxes California",
      "safe deposit box installation Bay Area",
      "private safe deposit box",
      "home safe deposit box",
      "modular safe deposit system",
      "bank-grade deposit box",
      "safe deposit vault California",
    ],
    canonical: `${BASE_URL}/services/safe-deposit-boxes`,
  },
  "digital-windows": {
    title: "Liquid Digital Windows | LiquidView Authorized Dealer | California",
    description:
      "Authorized LiquidView dealer serving California. 8K digital windows for bunkers, panic rooms, and luxury interiors. Stanford-validated wellness benefits. Starting at $9,999. Free consultation.",
    keywords: [
      "digital windows California",
      "LiquidView dealer California",
      "digital window bunker",
      "windowless room solution",
      "8K digital window",
      "luxury digital window Bay Area",
      "panic room digital window",
      "LiquidView installation",
    ],
    canonical: `${BASE_URL}/services/digital-windows`,
  },
};
