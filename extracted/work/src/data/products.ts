// @ts-nocheck
import { images } from "./images";

export const collectionFilters = [
  {
    id: "all",
    label: "All footballs",
  },
  {
    id: "match",
    label: "Match",
  },
  {
    id: "training",
    label: "Training",
  },
  {
    id: "recreational",
    label: "Recreational",
  },
  {
    id: "promotional",
    label: "Promotional",
  },
  {
    id: "custom",
    label: "Custom-branded",
  },
];

export const products = [
  {
    id: "match-series",
    collection: "match",
    collectionLabel: "Match Footballs",
    name: "Match Series Football",
    summary:
      "Seamless-look match ball with a smooth, consistent surface for competitive play.",
    image: images.products.match,
    imageAlt:
      "White football with electric blue and navy panels on a clean studio background",
    construction: "Thermally bonded panels",
    material: "Multi-layer synthetic cover with laminated backing",
    sizes: ["Size 5", "Size 4"],
    colours: [
      {
        name: "White / Blue",
        hex: "#1479E8",
      },
      {
        name: "White / Navy",
        hex: "#0B1930",
      },
      {
        name: "Signal Yellow",
        hex: "#F5C400",
      },
    ],
    intendedUse: "Competitive matches on grass or artificial turf",
    customisation: ["Panel colours", "Logo print", "Brand name print"],
  },
  {
    id: "training-series",
    collection: "training",
    collectionLabel: "Training Footballs",
    name: "Training Series Football",
    summary:
      "Durable machine-stitched ball built for repeated club and academy sessions.",
    image: images.products.training,
    imageAlt:
      "Navy and white machine-stitched training football on a studio background",
    construction: "Machine-stitched panels",
    material: "Abrasion-resistant synthetic cover, reinforced lining",
    sizes: ["Size 5", "Size 4", "Size 3"],
    colours: [
      {
        name: "Navy / White",
        hex: "#0B1930",
      },
      {
        name: "Black / White",
        hex: "#111827",
      },
      {
        name: "Orange / Navy",
        hex: "#F26B1D",
      },
    ],
    intendedUse: "Daily team training, academies and schools",
    customisation: [
      "Panel colours",
      "Club or brand logo",
      "Bulk set packaging",
    ],
  },
  {
    id: "recreational",
    collection: "recreational",
    collectionLabel: "Recreational Footballs",
    name: "Recreational Football",
    summary:
      "Soft-touch, accessible ball for casual play, retail ranges and community use.",
    image: images.products.rec,
    imageAlt:
      "Sky blue and white recreational football with a soft-touch textured surface",
    construction: "Machine-stitched or laminated (to be specified)",
    material: "Soft-touch textured synthetic cover",
    sizes: ["Size 5", "Size 4", "Size 3", "Mini"],
    colours: [
      {
        name: "Sky / White",
        hex: "#5AB1F5",
      },
      {
        name: "Green / White",
        hex: "#1FA463",
      },
      {
        name: "Red / White",
        hex: "#D63A3A",
      },
    ],
    intendedUse: "Casual play, parks, retail and community programmes",
    customisation: [
      "Colourways for retail ranges",
      "Private-label print",
      "Retail packaging",
    ],
  },
  {
    id: "promotional",
    collection: "promotional",
    collectionLabel: "Promotional Footballs",
    name: "Promotional Football",
    summary:
      "Large, clean panel areas designed to carry campaign artwork for events and giveaways.",
    image: images.products.promo,
    imageAlt:
      "Plain white promotional football with clean panels ready for branding",
    construction: "Machine-stitched panels",
    material: "Print-friendly synthetic cover",
    sizes: ["Size 5", "Size 3", "Mini"],
    colours: [
      {
        name: "White",
        hex: "#FFFFFF",
      },
      {
        name: "Electric Blue",
        hex: "#1479E8",
      },
      {
        name: "Navy",
        hex: "#0B1930",
      },
    ],
    intendedUse: "Campaigns, events, sponsorship and corporate gifting",
    customisation: [
      "Multi-panel print",
      "Campaign artwork",
      "Individual or bulk packing",
    ],
  },
  {
    id: "custom-branded",
    collection: "custom",
    collectionLabel: "Custom-Branded Footballs",
    name: "Custom-Branded Football",
    summary:
      "Developed around your brand: panel layout, colours, logo and naming agreed with the buyer.",
    image: images.products.custom,
    imageAlt:
      "Navy and electric blue football with a clean front panel ready for a custom logo",
    construction: "Stitched or bonded (agreed per project)",
    material: "Specified with the buyer during material selection",
    sizes: ["Size 5", "Size 4", "Size 3", "Mini"],
    colours: [
      {
        name: "Navy / Blue",
        hex: "#0B1930",
      },
      {
        name: "Custom Pantone",
        hex: "#8A94A6",
      },
    ],
    intendedUse: "Brand ranges, distributor private labels and club programmes",
    customisation: [
      "Full colour specification",
      "Logo and brand name",
      "Custom text",
      "Packaging",
    ],
  },
];

export const teamwearItems = [
  {
    id: "jerseys",
    name: "Jerseys",
    description:
      "Match and replica jerseys with team colours, numbers and sponsor placement.",
    options: [
      "Sublimated or sewn graphics",
      "Player names & numbers",
      "Crest placement",
    ],
  },
  {
    id: "training-wear",
    name: "Training Wear",
    description:
      "Lightweight training tops and bibs for squads, academies and schools.",
    options: ["Colour-coded sets", "Logo print", "Size runs"],
  },
  {
    id: "shorts",
    name: "Shorts",
    description:
      "Matching shorts to complete a kit, with branding on the leg or waistband.",
    options: ["Colour matching", "Leg print", "Elastic or drawcord waist"],
  },
  {
    id: "tracksuits",
    name: "Tracksuits",
    description:
      "Zip-through jackets and pants for travel, warm-up and team presentation.",
    options: ["Embroidered crest", "Contrast trims", "Team packs"],
  },
];
