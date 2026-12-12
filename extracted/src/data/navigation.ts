export interface NavItem {
  label: string;
  href: string;
  filter?: string;
}

export const legalLinks: NavItem[] = [
  { label: "Privacy Policy", href: "#/privacy" },
  { label: "Terms & Conditions", href: "#/terms" },
  { label: "Cookie Policy", href: "#/cookies" },
  { label: "Disclaimer", href: "#/disclaimer" },
  { label: "Intellectual Property", href: "#/intellectual-property" },
];

const productItems: NavItem[] = [
  { label: "Match Footballs", href: "#collection", filter: "match" },
  { label: "Training Footballs", href: "#collection", filter: "training" },
  {
    label: "Recreational Footballs",
    href: "#collection",
    filter: "recreational",
  },
  {
    label: "Promotional Footballs",
    href: "#collection",
    filter: "promotional",
  },
  { label: "Custom-Branded Footballs", href: "#collection", filter: "custom" },
];

export const navGroups = [
  {
    label: "Products",
    items: [
      ...productItems,
      { label: "Flipbook Catalogue", href: "#catalogue" },
      { label: "Teamwear (secondary range)", href: "#teamwear" },
    ] as NavItem[],
  },
  {
    label: "Manufacturing",
    items: [
      { label: "Football Construction", href: "#construction" },
      { label: "Brief to Production", href: "#process" },
      { label: "Manufacturing Process", href: "#capabilities" },
      { label: "Quality Assurance", href: "#quality" },
    ] as NavItem[],
  },
];

export const primaryLinks: NavItem[] = [
  { label: "Customization Studio", href: "#studio" },
  { label: "Buyer Guide", href: "#buyers" },
  { label: "Contact", href: "#quote" },
];

export const footerLinks = {
  navigation: [
    { label: "About", href: "#about" },
    { label: "Football Collection", href: "#collection" },
    { label: "Flipbook Catalogue", href: "#catalogue" },
    { label: "Construction", href: "#construction" },
    { label: "Customization Studio", href: "#studio" },
    { label: "Brief to Production", href: "#process" },
  ] as NavItem[],
  products: [
    ...productItems,
    { label: "Teamwear", href: "#teamwear" },
  ] as NavItem[],
  buyers: [
    { label: "Quality Assurance", href: "#quality" },
    { label: "Buyer Guide & FAQ", href: "#buyers" },
    { label: "Request a Quote", href: "#quote" },
  ] as NavItem[],
};
