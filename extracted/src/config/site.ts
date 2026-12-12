/**
 * Business details used across the site.
 *
 * Only fill in values that are real and verified. Anything left empty is simply
 * not shown on the website, and no placeholder text is ever displayed.
 */
export interface VerifiedCertification {
  /** e.g. the standard or approval name exactly as issued */
  name: string;
  /** the issuing body */
  issuer: string;
  /** certificate / approval number */
  number: string;
  /** optional link to the public verification page */
  url?: string;
}

export const siteConfig = {
  brand: "FORZA Athletic Manufacturing",
  /** Where enquiries should be sent, e.g. "sales@yourdomain.com". Leave empty until confirmed. */
  contactEmail: "",
  /** Public phone / WhatsApp number. Leave empty until confirmed. */
  phone: "",
  /** Public business address. Leave empty until confirmed. */
  address: "",
  /**
   * Certifications that can be verified (certificate number + issuing body).
   * Leave empty to show Quality Standards only. Never add unverified entries.
   */
  certifications: [] as VerifiedCertification[],
};
