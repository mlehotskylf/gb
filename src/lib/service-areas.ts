// Single source of truth for geographic areas Global Bunkers serves.
// Used by:
//   - LocalBusiness JSON-LD (homepage) — drives Google's understanding of service area
//   - /locations page "We also serve" listing — visible to users

export interface ServiceArea {
  name: string;
  type: "City" | "AdministrativeArea" | "State";
}

export const serviceAreaGroups: { label: string; areas: ServiceArea[] }[] = [
  {
    label: "Bay Area",
    areas: [
      { name: "San Francisco", type: "City" },
      { name: "Oakland", type: "City" },
      { name: "San Jose", type: "City" },
      { name: "Berkeley", type: "City" },
      { name: "Palo Alto", type: "City" },
      { name: "Atherton", type: "City" },
      { name: "Hillsborough", type: "City" },
      { name: "Woodside", type: "City" },
      { name: "Los Altos Hills", type: "City" },
      { name: "Marin County", type: "AdministrativeArea" },
      { name: "Silicon Valley", type: "AdministrativeArea" },
      { name: "Peninsula", type: "AdministrativeArea" },
      { name: "East Bay", type: "AdministrativeArea" },
      { name: "North Bay", type: "AdministrativeArea" },
    ],
  },
  {
    label: "Wine Country",
    areas: [
      { name: "Napa", type: "City" },
      { name: "Sonoma", type: "City" },
      { name: "Healdsburg", type: "City" },
      { name: "Napa Valley", type: "AdministrativeArea" },
      { name: "Sonoma County", type: "AdministrativeArea" },
    ],
  },
  {
    label: "Northern California",
    areas: [
      { name: "Sacramento", type: "City" },
      { name: "Redding", type: "City" },
      { name: "Chico", type: "City" },
      { name: "Eureka", type: "City" },
      { name: "Shasta County", type: "AdministrativeArea" },
      { name: "Northern California", type: "AdministrativeArea" },
    ],
  },
  {
    label: "Sierra Nevada & Lake Tahoe",
    areas: [
      { name: "South Lake Tahoe", type: "City" },
      { name: "Truckee", type: "City" },
      { name: "Bear Valley", type: "City" },
      { name: "Mammoth Lakes", type: "City" },
      { name: "Lake Tahoe", type: "AdministrativeArea" },
      { name: "Sierra Nevada", type: "AdministrativeArea" },
      { name: "Alpine County", type: "AdministrativeArea" },
    ],
  },
  {
    label: "Central Coast",
    areas: [
      { name: "Monterey", type: "City" },
      { name: "Carmel", type: "City" },
      { name: "San Luis Obispo", type: "City" },
      { name: "Central Coast", type: "AdministrativeArea" },
      { name: "Monterey County", type: "AdministrativeArea" },
      { name: "San Luis Obispo County", type: "AdministrativeArea" },
    ],
  },
];

// Flattened list — used for JSON-LD areaServed schema
export const allServiceAreas: ServiceArea[] = [
  ...serviceAreaGroups.flatMap((g) => g.areas),
  { name: "California", type: "State" },
];
