// @ts-nocheck

export const heroHighlights = [
  "Precision",
  "Performance",
  "Manufacturing",
  "Customization",
];

export const aboutPillars = [
  {
    title: "Football product development",
    text: "Every ball starts from a buyer's use case: match, training, retail or promotion. We present the options clearly so specifications are decided early.",
  },
  {
    title: "Customization",
    text: "Panel layout, colourways, logos and naming are treated as a structured specification, not an afterthought.",
  },
  {
    title: "Manufacturing processes",
    text: "Cutting, printing, backing, joining and finishing are explained in plain language so buyers know what to ask.",
  },
  {
    title: "Buyer requirements",
    text: "Sizes, materials, sampling, packaging and dispatch preparation are discussed up front, in writing.",
  },
];

export const footballLayers = [
  {
    id: "cover",
    name: "Outer surface",
    short: "Cover",
    text: "The outer cover is typically a synthetic leather such as PU or PVC, chosen for feel, grip, water resistance and print quality. Surface texture and thickness influence touch and durability.",
    ask: "Which cover material and thickness suits the intended use?",
  },
  {
    id: "panels",
    name: "Panel construction",
    short: "Panels",
    text: "Panels are cut from the cover material and arranged to form a sphere. The classic layout uses 12 pentagons and 20 hexagons (32 panels); other layouts use fewer, larger panels for a smoother, more consistent surface.",
    ask: "What panel count and layout match the target design?",
  },
  {
    id: "lining",
    name: "Lining & backing",
    short: "Lining",
    text: "Layers of fabric are laminated beneath the cover to control shape retention, rebound and feel. More layers generally increase stability and cost, and are chosen per product tier.",
    ask: "How many lining layers does each tier use?",
  },
  {
    id: "bladder",
    name: "Bladder",
    short: "Bladder",
    text: "The bladder holds the air. Butyl bladders are valued for air retention; latex bladders for a softer response. The valve position is reinforced so the sphere stays balanced.",
    ask: "Butyl or latex, and how is the valve area reinforced?",
  },
];

export const joiningMethods = [
  {
    method: "Machine-stitched",
    how: "Panels are sewn together with thread, then turned and fitted with a bladder.",
    suits: "Training, recreational and promotional balls",
    notes: "Durable and cost-efficient. Visible seams.",
  },
  {
    method: "Hand-stitched",
    how: "Panels are joined by hand with needle and thread using reinforced seams.",
    suits: "Premium or traditional ranges",
    notes: "Labour-intensive. Known for seam strength and a classic feel.",
  },
  {
    method: "Thermally bonded",
    how: "Panels are glued and heat-pressed together without stitching.",
    suits: "Match-style balls with a smooth surface",
    notes: "Smooth seams and low water uptake. Requires precise tooling.",
  },
];

export const processSteps = [
  {
    title: "Buyer Brief",
    text: "You share product type, quantities, markets and target price level.",
    input: "Brief & references",
  },
  {
    title: "Design",
    text: "Panel layout, colours and branding are drafted as visual mock-ups.",
    input: "Logos & brand colours",
  },
  {
    title: "Specifications",
    text: "Size, construction, materials and print areas are written into a spec sheet.",
    input: "Spec sign-off",
  },
  {
    title: "Material Selection",
    text: "Cover, lining and bladder options are chosen and approved against the specification.",
    input: "Material approval",
  },
  {
    title: "Production Preparation",
    text: "Cutting dies, print screens and a sample plan are prepared.",
    input: "Sample approval",
  },
  {
    title: "Manufacturing",
    text: "Panels are cut, printed, backed, joined and finished according to the approved sample.",
    input: "Progress updates",
  },
  {
    title: "Quality Inspection",
    text: "Visual, material and dimensional checks are carried out before packing.",
    input: "Inspection criteria",
  },
  {
    title: "Packaging",
    text: "Balls are packed to the agreed format: retail, bulk or branded cartons.",
    input: "Packaging artwork",
  },
  {
    title: "Dispatch Preparation",
    text: "Documentation and shipping arrangements are prepared with the buyer.",
    input: "Shipping preferences",
  },
];

export const processPhases = [
  {
    label: "Define",
    range: [0, 3],
  },
  {
    label: "Prepare & make",
    range: [3, 6],
  },
  {
    label: "Check & ship",
    range: [6, 9],
  },
];

export const manufacturingStages = [
  {
    stage: "Material cutting",
    what: "Cover and lining materials are die-cut into panel shapes.",
    ask: "How is cutting accuracy controlled?",
  },
  {
    stage: "Printing & branding",
    what: "Logos, graphics and text are printed on panels before assembly.",
    ask: "Which print methods and colour-matching tools are used?",
  },
  {
    stage: "Lamination & backing",
    what: "Lining layers are bonded to panels to set rebound and shape retention.",
    ask: "What lining construction does each tier use?",
  },
  {
    stage: "Stitching or bonding",
    what: "Panels are joined by stitching or thermal bonding around the bladder.",
    ask: "Which joining method suits the target price and performance?",
  },
  {
    stage: "Finishing",
    what: "Surface treatment, valve area checks and final cleaning.",
    ask: "How are cosmetic standards defined?",
  },
  {
    stage: "Inflation & packing",
    what: "Balls are inflated for inspection, then deflated or packed as agreed.",
    ask: "What packing formats are available?",
  },
];

export const qualityChecks = [
  {
    icon: "eye",
    title: "Visual inspection",
    text: "Surface defects, print alignment, colour consistency and seam finish are checked against the approved sample.",
  },
  {
    icon: "layers",
    title: "Material checks",
    text: "Incoming cover, lining and bladder materials are verified against the written specification.",
  },
  {
    icon: "ruler",
    title: "Dimensional checks",
    text: "Circumference, roundness and panel alignment are measured for the specified size.",
  },
  {
    icon: "repeat",
    title: "Product consistency",
    text: "Sample units from a batch are compared with each other and with the approved reference.",
  },
  {
    icon: "sparkle",
    title: "Finishing",
    text: "Valve area, surface cleanliness and edge quality are reviewed before packing.",
  },
  {
    icon: "package",
    title: "Packaging inspection",
    text: "Carton labelling, counts and protection are checked before dispatch preparation.",
  },
];

export const faqItems = [
  {
    q: "How do I choose the right football?",
    a: "Start with the use case: match, training, recreational or promotional. Each product card lists construction, materials and sizes. If you are unsure, describe the players, surface and market in the quote form and a recommendation can be discussed.",
  },
  {
    q: "What can be customized?",
    a: "Panel colours and layout, logo placement, brand name, custom text and packaging can all be specified. Use the Customization Studio to build a visual brief and attach it to your quote request.",
  },
  {
    q: "How does sampling work?",
    a: "In a typical B2B process a pre-production sample is produced from the agreed specification and approved by the buyer before bulk production. Sample timing and costs are confirmed in writing for each project.",
  },
  {
    q: "How are specifications documented?",
    a: "Size, construction, materials, colours, print areas and packaging are written into a specification sheet that both parties approve.",
  },
  {
    q: "How are orders discussed?",
    a: "Quantity, timeline, target market and budget are discussed after the enquiry. Pricing, minimum order quantities and payment terms are confirmed in writing after the enquiry.",
  },
  {
    q: "How will we communicate?",
    a: "Enquiries are handled in writing so that every decision on specification, samples and shipping is recorded. Use the Request a Quote form to get started.",
  },
  {
    q: "What packaging options exist?",
    a: "Common options include bulk cartons, individually boxed or polybagged balls, and retail-ready branded packaging. Available formats are confirmed during specification.",
  },
  {
    q: "Can I ask for company details, test requirements or references?",
    a: "Yes. List any documentation you need in your enquiry, such as company details, test requirements or references, and we will reply in writing with what can be provided for your project.",
  },
  {
    q: "How is shipping arranged?",
    a: "Dispatch preparation includes carton counts, labelling and shipping documents. Shipping method, Incoterms and forwarder selection are agreed with the buyer.",
  },
];

export const buyerChecklist = [
  "Product category and approximate size range",
  "Estimated quantity per size or colourway",
  "Logo files and brand colours (when ready)",
  "Target market and timeline",
  "Packaging preferences",
];
