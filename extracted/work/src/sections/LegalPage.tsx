import { CloseIcon } from "../components/ui/icons";

export type LegalSlug = "privacy" | "terms" | "cookies" | "disclaimer" | "intellectual-property";

const legalContent: Record<LegalSlug, { title: string; updated: string; intro: string; sections: { heading: string; body: string }[] }> = {
  privacy: {
    title: "Privacy Policy",
    updated: "12 December 2026",
    intro: "This policy explains how information is handled when you visit the FORZA Athletic Manufacturing website or prepare an enquiry through its forms.",
    sections: [
      { heading: "Information you provide", body: "The quotation form may ask for your name, business name, business email address, country, product interests, estimated quantity, customization requirements and message. Please do not include passwords, payment-card details or other sensitive personal information." },
      { heading: "How the enquiry form currently works", body: "The website currently prepares an enquiry summary in your browser. Unless a working submission destination is clearly provided on the website, the form does not transmit your details to FORZA or store them on a FORZA server. You can review, copy or send the summary using your own email application." },
      { heading: "How information may be used", body: "If you choose to send an enquiry through an available communication channel, the information you provide may be used to respond to your request, discuss product requirements and maintain relevant business correspondence." },
      { heading: "Sharing and security", body: "Personal information should not be sold or shared for unrelated marketing. Information may be disclosed where required by applicable law. No website or electronic communication method can be guaranteed to be completely secure." },
      { heading: "Your choices", body: "You may choose what information to provide. If you have sent information through an external email or communication service, you can contact the recipient through that same channel to request an update or deletion, subject to applicable record-keeping requirements." },
      { heading: "Changes and contact", body: "This policy may be updated as the website's features and business operations change. Before collecting or storing enquiries through a live backend, the operator should update this policy to accurately describe that system and provide a suitable privacy contact." },
    ],
  },
  terms: {
    title: "Terms & Conditions",
    updated: "12 December 2026",
    intro: "These terms apply to your use of the FORZA Athletic Manufacturing website. By using the website, you agree to use it lawfully and respectfully.",
    sections: [
      { heading: "Website information", body: "The website provides general information about football products, construction options, customization and the enquiry process. Product images, descriptions and specifications are for initial discussion and may need confirmation against a written product specification." },
      { heading: "Enquiries and quotations", body: "Submitting or preparing an enquiry does not create an order, reserve production capacity or form a contract. Any product specification, price, minimum quantity, payment arrangement, production schedule, delivery term and other commercial condition must be confirmed in a separate written quotation or agreement accepted by the relevant parties." },
      { heading: "Product details", body: "Materials, construction methods, colours, sizes and customization options are subject to availability and written confirmation for the particular product. Do not rely on general website descriptions as a substitute for an approved sample or agreed specification." },
      { heading: "Acceptable use", body: "You must not misuse the website, attempt unauthorized access, interfere with its operation, upload malicious material or use its content in a way that violates another person's rights or applicable law." },
      { heading: "Intellectual property", body: "Website text, visual design, graphics and brand materials may be protected by intellectual-property laws. See the Intellectual Property Policy for further information. No right to reproduce or commercially use these materials is granted merely by visiting the website." },
      { heading: "Availability and changes", body: "Website content and features may be changed, suspended or withdrawn. The website is provided on an availability basis, without a guarantee that it will always be uninterrupted or error-free." },
      { heading: "Applicable law", body: "The applicable law and dispute-resolution terms for any actual sale or business relationship should be stated in the relevant signed agreement. These website terms do not invent or select a governing jurisdiction for the business." },
    ],
  },
  cookies: {
    title: "Cookie Policy",
    updated: "12 December 2026",
    intro: "This page explains the website's approach to cookies and similar browser technologies.",
    sections: [
      { heading: "Current website behaviour", body: "The supplied website application does not intentionally use advertising cookies, cross-site tracking cookies or analytics cookies. Its interactive features are designed to operate in the browser without requiring an account." },
      { heading: "Browser storage", body: "Your browser may temporarily retain technical resources such as cached images, fonts or scripts to help pages load. These are browser and performance functions, not a promise that the website uses tracking cookies." },
      { heading: "Third-party services", body: "If external services, embedded media, analytics, advertising tools or other third-party integrations are added later, they may use their own cookies or similar technologies. This policy should be updated before those features are enabled." },
      { heading: "Managing cookies", body: "You can review and manage cookie settings through your browser. Blocking all cookies may affect the operation of some websites or third-party services." },
      { heading: "Policy updates", body: "This policy should be reviewed whenever the website adds analytics, advertising, embedded content, online accounts or other features that use cookies or similar technologies." },
    ],
  },
  disclaimer: {
    title: "Website Disclaimer",
    updated: "12 December 2026",
    intro: "The information on this website is provided for general product and business enquiry purposes.",
    sections: [
      { heading: "Product information", body: "Descriptions of football types, materials, construction methods and customization are general information. Final product details must be confirmed in the written specification, approved sample and commercial agreement for each order." },
      { heading: "No automatic offer or order", body: "Website content and enquiry forms do not, by themselves, constitute a binding offer, acceptance, purchase order or guarantee of availability. Commercial commitments arise only when confirmed by the relevant parties in writing." },
      { heading: "Certifications and standards", body: "No certification, accreditation, approval, test result or compliance status should be inferred unless it is specifically identified and supported by current verifiable documentation. Buyers should request and review the relevant documents for any requirement that is material to their purchase." },
      { heading: "External links", body: "Links to external websites are provided for convenience. Their content, availability, security and privacy practices are controlled by their respective operators." },
      { heading: "Accuracy and availability", body: "Reasonable care should be taken to keep website information useful and current, but errors, omissions or temporary interruptions may occur. Contact the business through a verified channel to confirm details before relying on them." },
    ],
  },
  "intellectual-property": {
    title: "Intellectual Property Policy",
    updated: "12 December 2026",
    intro: "This policy explains the expected use of materials displayed on the FORZA Athletic Manufacturing website.",
    sections: [
      { heading: "Website materials", body: "Website text, page layouts, graphics, product presentations, catalogue pages, logos and other creative materials may be protected by copyright, trademark or other intellectual-property laws. Rights may belong to the relevant owner, creator or licensor." },
      { heading: "Permitted personal use", body: "You may view the website and share links to its public pages for ordinary, lawful informational purposes. This does not grant permission to reproduce, modify, distribute, sell or commercially exploit website materials." },
      { heading: "Brand names and third-party marks", body: "Names, logos and marks belonging to other businesses remain the property of their respective owners. Their appearance on the website does not imply endorsement, partnership or authorization." },
      { heading: "Custom artwork and buyer materials", body: "A buyer providing logos, artwork or other materials for a product enquiry should have the necessary rights or permission to provide them. Ownership, permitted use, production rights and any licensing conditions should be agreed in writing before production." },
      { heading: "Permission and concerns", body: "For permission to use website materials, or to raise an intellectual-property concern, contact the website operator through a verified business communication channel. Provide enough detail to identify the material and explain the requested use or concern." },
    ],
  },
};

export function LegalPage({ slug, onClose }: { slug: LegalSlug; onClose: () => void }) {
  const page = legalContent[slug];
  return (
    <div className="fixed inset-0 z-[120] overflow-y-auto bg-ice animate-forza-modal" role="dialog" aria-modal="true" aria-labelledby="legal-title">
      <header className="sticky top-0 z-10 border-b border-line bg-white/95 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-5 sm:px-8">
          <a href="#top" onClick={onClose} className="font-extrabold tracking-tight text-navy">FORZA <span className="font-medium text-slate">/ Legal</span></a>
          <button type="button" onClick={onClose} className="inline-flex h-10 items-center gap-2 rounded-md border border-line px-4 text-sm font-bold text-navy transition-colors hover:bg-ice" aria-label="Close policy">
            <CloseIcon className="h-4 w-4" /> Close
          </button>
        </div>
      </header>
      <main className="mx-auto max-w-4xl px-5 py-12 sm:px-8 sm:py-16">
        <p className="tech text-xs uppercase tracking-[0.16em] text-electric-dark">FORZA Athletic Manufacturing</p>
        <h1 id="legal-title" className="mt-3 text-4xl font-extrabold tracking-tight text-navy sm:text-5xl">{page.title}</h1>
        <p className="mt-4 text-sm text-slate">Last updated: {page.updated}</p>
        <p className="mt-8 max-w-3xl text-lg leading-relaxed text-slate">{page.intro}</p>
        <div className="mt-10 space-y-8">
          {page.sections.map((section) => (
            <section key={section.heading} className="border-t border-line pt-6">
              <h2 className="text-xl font-extrabold text-navy">{section.heading}</h2>
              <p className="mt-3 max-w-3xl leading-relaxed text-slate">{section.body}</p>
            </section>
          ))}
        </div>
        <div className="mt-12 border-t border-line pt-6">
          <a href="#top" onClick={onClose} className="font-bold text-electric-dark underline underline-offset-4 hover:text-navy">Return to website</a>
        </div>
      </main>
    </div>
  );
}
