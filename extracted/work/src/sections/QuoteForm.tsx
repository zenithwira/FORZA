// @ts-nocheck
import { useEffect, useMemo, useRef, useState } from "react";
import { cn } from "../utils/cn";
import { Button, LinkButton } from "../components/ui/Button";
import { siteConfig } from "../config/site";
import { CheckIcon, CopyIcon } from "../components/ui/icons";
import { Section, SectionHeading } from "../components/ui/Section";
import { products, teamwearItems } from "../data/products";

export const countries = [
  "Argentina",
  "Australia",
  "Austria",
  "Bahrain",
  "Bangladesh",
  "Belgium",
  "Brazil",
  "Canada",
  "Chile",
  "China",
  "Colombia",
  "Denmark",
  "Egypt",
  "Finland",
  "France",
  "Germany",
  "Ghana",
  "Greece",
  "India",
  "Indonesia",
  "Ireland",
  "Italy",
  "Japan",
  "Jordan",
  "Kenya",
  "Kuwait",
  "Malaysia",
  "Mexico",
  "Morocco",
  "Netherlands",
  "New Zealand",
  "Nigeria",
  "Norway",
  "Oman",
  "Pakistan",
  "Poland",
  "Portugal",
  "Qatar",
  "Saudi Arabia",
  "Singapore",
  "South Africa",
  "South Korea",
  "Spain",
  "Sweden",
  "Switzerland",
  "Turkey",
  "United Arab Emirates",
  "United Kingdom",
  "United States",
  "Other",
];

export const quoteCategories = [
  ...Array.from(new Set(products.map((u) => u.collectionLabel))),
  "Teamwear",
  "Other / not sure yet",
];

export function productOptionsFor(u) {
  return u === "Teamwear"
    ? teamwearItems.map((f) => `${f.name}`)
    : products.filter((f) => f.collectionLabel === u).map((f) => `${f.name}`);
}

export function enquiryText(O) {
  return [
    "FORZA quote enquiry",
    `Name: ${O.name}`,
    `Business: ${O.business}`,
    `Email: ${O.email}`,
    `Country: ${O.country}`,
    `Category: ${O.category}`,
    `Product: ${O.product || "No preference"}`,
    `Estimated quantity: ${O.quantity} pcs`,
    `Customization:
${O.customisation || "—"}`,
    `Message:
${O.message || "—"}`,
  ].join(`
`);
}

function mailtoHref(O) {
  const subject = encodeURIComponent(`Quote enquiry — ${O.business}`);
  return `mailto:${siteConfig.contactEmail}?subject=${subject}&body=${encodeURIComponent(enquiryText(O))}`;
}

export const emptyEnquiry = {
  name: "",
  business: "",
  email: "",
  country: "",
  category: "",
  product: "",
  quantity: "",
  customisation: "",
  message: "",
  consent: false,
};

export function validateEnquiry(u) {
  const f = {};
  return (
    u.name.trim().length < 2 && (f.name = "Please enter your full name."),
    u.business.trim().length < 2 &&
      (f.business = "Please enter your business name."),
    u.email.trim()
      ? /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(u.email.trim()) ||
        (f.email = "Enter a valid email address, e.g. name@company.com.")
      : (f.email = "Please enter your business email."),
    u.country.trim() || (f.country = "Please choose or type your country."),
    u.category || (f.category = "Please select a product category."),
    u.quantity
      ? !/^\d+$/.test(u.quantity) || Number(u.quantity) < 1
        ? (f.quantity = "Enter a whole number of 1 or more.")
        : Number(u.quantity) > 1e7 &&
          (f.quantity = "Please enter a realistic quantity.")
      : (f.quantity = "Please enter an estimated quantity."),
    u.consent ||
      (f.consent =
        "Please confirm that we may use these details to respond to your enquiry."),
    f
  );
}

export const fieldClass = (u) =>
  cn(
    "w-full rounded-md border bg-white px-4 text-[15px] text-navy placeholder:text-slate/70 focus:border-electric",
    u ? "border-red-600" : "border-line",
  );

export function Field({ id, label, required, error, hint, children }) {
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-sm font-extrabold">
        {label}{" "}
        {required ? (
          <span aria-hidden className="text-electric-dark">
            *
          </span>
        ) : (
          <span className="font-medium text-slate">(optional)</span>
        )}
      </label>
      {children}
      {hint && !error && (
        <p id={`${id}-hint`} className="mt-1 text-xs text-slate">
          {hint}
        </p>
      )}
      {error && (
        <p id={`${id}-err`} className="mt-1 text-xs font-bold text-red-700">
          {error}
        </p>
      )}
    </div>
  );
}

export function QuoteForm({ prefill }) {
  const [f, d] = useState(emptyEnquiry),
    [o, h] = useState({}),
    [v, M] = useState(null),
    [T, x] = useState(false),
    g = useRef(null),
    C = useRef(null);
  useEffect(() => {
    prefill.nonce &&
      (M(null),
      h({}),
      d((O) => ({
        ...O,
        category: prefill.category ?? O.category,
        product: prefill.product ?? (prefill.category ? "" : O.product),
        customisation: prefill.customisation ?? O.customisation,
      })));
  }, [prefill]);
  const z = useMemo(() => productOptionsFor(f.category), [f.category]),
    Q = (O, le) => {
      (d((ve) => ({
        ...ve,
        [O]: le,
      })),
        o[O] &&
          h((ve) => ({
            ...ve,
            [O]: undefined,
          })));
    },
    Z = (O, le) => ({
      "aria-invalid": o[O] ? true : undefined,
      "aria-describedby": o[O] ? `${O}-err` : le ? `${O}-hint` : undefined,
    }),
    ee = (O) => {
      O.preventDefault();
      const le = validateEnquiry(f);
      h(le);
      const ve = Object.keys(le)[0];
      if (ve) {
        g.current?.querySelector(`[name="${ve}"]`)?.focus();
        return;
      }
      (M(f), setTimeout(() => C.current?.focus(), 30));
    },
    F = enquiryText,
    ae = async () => {
      try {
        (await navigator.clipboard.writeText(F(v)),
          x(true),
          setTimeout(() => x(false), 2200));
      } catch {
        x(false);
      }
    },
    te = Object.entries(o).filter(([, O]) => O);
  return (
    <Section id="quote" tone="deep" labelledBy="quote-title">
      <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <SectionHeading
            id="quote-title"
            dark
            className="mb-8"
            title="Tell us what you want to build."
            intro="Share your product, quantity and branding needs. We will reply in writing with questions, samples and next steps."
          />
          <ol className="space-y-4 text-[15px] text-white/80">
            {[
              "Choose a category and product",
              "Add quantity and customization needs",
              "Review your enquiry summary",
            ].map((O, le) => (
              <li className="flex items-center gap-4" key={O}>
                <span className="tech flex h-9 w-9 items-center justify-center rounded-full border border-electric text-sm">
                  {le + 1}
                </span>
                {O}
              </li>
            ))}
          </ol>
        </div>
        <div className="lg:col-span-7">
          <div className="rounded-[var(--radius-card)] bg-white p-6 text-navy shadow-[var(--shadow-lift)] sm:p-9">
            {v ? (
              <div ref={C} tabIndex={-1} className="outline-none" role="status">
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-electric text-white">
                  <CheckIcon className="h-6 w-6" strokeWidth={3} />
                </span>
                <h3 className="mt-5 text-2xl font-extrabold">
                  Your enquiry is ready
                </h3>
                <p className="mt-2 text-[15px] leading-relaxed text-slate">
                  {"Thanks, "}
                  {v.name.split(" ")[0]}
                  {
                    ". Your details have been checked and the summary is below. "
                  }
                  {siteConfig.contactEmail ? (
                    <>
                      Use <strong className="text-navy">Send by email</strong>{" "}
                      to open your email app with this enquiry filled in.
                    </>
                  ) : (
                    <>
                      This form does not send messages yet, so your enquiry has{" "}
                      <strong className="text-navy">not been sent</strong>. Copy
                      the summary and send it to us by email.
                    </>
                  )}
                </p>
                <dl className="tech mt-6 divide-y divide-line rounded-lg border border-line text-[12.5px]">
                  {[
                    ["Name", v.name],
                    ["Business", v.business],
                    ["Email", v.email],
                    ["Country", v.country],
                    ["Category", v.category],
                    ["Product", v.product || "No preference"],
                    ["Quantity", `${v.quantity} pcs (estimate)`],
                  ].map(([O, le]) => (
                    <div
                      className="grid grid-cols-[6.5rem_1fr] gap-3 px-4 py-2.5"
                      key={O}
                    >
                      <dt className="text-slate">{O}</dt>
                      <dd className="break-words font-medium">{le}</dd>
                    </div>
                  ))}
                  {v.customisation && (
                    <div className="grid grid-cols-[6.5rem_1fr] gap-3 px-4 py-2.5">
                      <dt className="text-slate">Customization</dt>
                      <dd className="whitespace-pre-wrap break-words font-medium">
                        {v.customisation}
                      </dd>
                    </div>
                  )}
                  {v.message && (
                    <div className="grid grid-cols-[6.5rem_1fr] gap-3 px-4 py-2.5">
                      <dt className="text-slate">Message</dt>
                      <dd className="whitespace-pre-wrap break-words font-medium">
                        {v.message}
                      </dd>
                    </div>
                  )}
                </dl>
                <div className="mt-6 flex flex-wrap gap-3">
                  {siteConfig.contactEmail && (
                    <LinkButton href={mailtoHref(v)}>Send by email</LinkButton>
                  )}
                  <Button
                    variant={siteConfig.contactEmail ? "ghost-dark" : "primary"}
                    onClick={ae}
                  >
                    <CopyIcon className="h-4 w-4" />{" "}
                    {T ? "Copied" : "Copy enquiry"}
                  </Button>
                  <Button variant="ghost-dark" onClick={() => M(null)}>
                    Edit enquiry
                  </Button>
                  <Button
                    variant="ghost-dark"
                    onClick={() => {
                      (d(emptyEnquiry), M(null));
                    }}
                  >
                    Start a new one
                  </Button>
                </div>
              </div>
            ) : (
              <form
                ref={g}
                onSubmit={ee}
                noValidate
                aria-label="Request a quote"
              >
                {te.length > 0 && (
                  <div
                    role="alert"
                    className="mb-6 rounded-md border border-red-300 bg-red-50 p-4 text-sm text-red-800"
                  >
                    <p className="font-extrabold">
                      {"Please fix "}
                      {te.length} {te.length === 1 ? "field" : "fields"}
                      {" to continue:"}
                    </p>
                    <ul className="mt-1 list-disc pl-5">
                      {te.map(([O, le]) => (
                        <li key={O}>{le}</li>
                      ))}
                    </ul>
                  </div>
                )}
                <div className="grid gap-5 sm:grid-cols-2">
                  <Field id="name" label="Full name" required error={o.name}>
                    <input
                      id="name"
                      name="name"
                      autoComplete="name"
                      value={f.name}
                      onChange={(O) => Q("name", O.target.value)}
                      className={cn(fieldClass(o.name), "h-12")}
                      {...Z("name")}
                    />
                  </Field>
                  <Field
                    id="business"
                    label="Business name"
                    required
                    error={o.business}
                  >
                    <input
                      id="business"
                      name="business"
                      autoComplete="organization"
                      value={f.business}
                      onChange={(O) => Q("business", O.target.value)}
                      className={cn(fieldClass(o.business), "h-12")}
                      {...Z("business")}
                    />
                  </Field>
                  <Field
                    id="email"
                    label="Business email"
                    required
                    error={o.email}
                  >
                    <input
                      id="email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      inputMode="email"
                      value={f.email}
                      onChange={(O) => Q("email", O.target.value)}
                      className={cn(fieldClass(o.email), "h-12")}
                      {...Z("email")}
                    />
                  </Field>
                  <Field
                    id="country"
                    label="Country"
                    required
                    error={o.country}
                  >
                    <input
                      id="country"
                      name="country"
                      list="country-list"
                      autoComplete="country-name"
                      value={f.country}
                      onChange={(O) => Q("country", O.target.value)}
                      className={cn(fieldClass(o.country), "h-12")}
                      {...Z("country")}
                    />
                    <datalist id="country-list">
                      {countries.map((O) => (
                        <option value={O} key={O} />
                      ))}
                    </datalist>
                  </Field>
                  <Field
                    id="category"
                    label="Product category"
                    required
                    error={o.category}
                  >
                    <select
                      id="category"
                      name="category"
                      value={f.category}
                      onChange={(O) => {
                        (Q("category", O.target.value),
                          d((le) => ({
                            ...le,
                            category: O.target.value,
                            product: "",
                          })));
                      }}
                      className={cn(fieldClass(o.category), "h-12")}
                      {...Z("category")}
                    >
                      <option value="">Select a category…</option>
                      {quoteCategories.map((O) => (
                        <option value={O} key={O}>
                          {O}
                        </option>
                      ))}
                    </select>
                  </Field>
                  <Field
                    id="product"
                    label="Product selection"
                    hint={
                      f.category
                        ? undefined
                        : "Choose a category first, or leave blank if you need advice."
                    }
                  >
                    <select
                      id="product"
                      name="product"
                      value={f.product}
                      onChange={(O) => Q("product", O.target.value)}
                      disabled={z.length === 0}
                      className={cn(
                        fieldClass(),
                        "h-12 disabled:bg-ice disabled:text-slate",
                      )}
                      {...Z("product", !f.category)}
                    >
                      <option value="">
                        {z.length ? "No preference / need advice" : "—"}
                      </option>
                      {z.map((O) => (
                        <option value={O} key={O}>
                          {O}
                        </option>
                      ))}
                    </select>
                  </Field>
                  <Field
                    id="quantity"
                    label="Estimated order quantity (pieces)"
                    required
                    error={o.quantity}
                    hint="An estimate is fine. It is not a commitment."
                  >
                    <input
                      id="quantity"
                      name="quantity"
                      type="number"
                      inputMode="numeric"
                      min={1}
                      step={1}
                      value={f.quantity}
                      onChange={(O) => Q("quantity", O.target.value)}
                      className={cn(fieldClass(o.quantity), "h-12")}
                      {...Z("quantity", true)}
                    />
                  </Field>
                </div>
                <div className="mt-5 space-y-5">
                  <Field
                    id="customisation"
                    label="Customization requirements"
                    hint="Studio designs and card selections are added here automatically."
                  >
                    <textarea
                      id="customisation"
                      name="customisation"
                      rows={5}
                      value={f.customisation}
                      onChange={(O) => Q("customisation", O.target.value)}
                      className={cn(fieldClass(), "py-3 tech text-[13px]")}
                      {...Z("customisation", true)}
                    />
                  </Field>
                  <Field id="message" label="Additional message">
                    <textarea
                      id="message"
                      name="message"
                      rows={3}
                      value={f.message}
                      onChange={(O) => Q("message", O.target.value)}
                      className={cn(fieldClass(), "py-3")}
                    />
                  </Field>
                  <div>
                    <label className="flex cursor-pointer items-start gap-3 text-sm">
                      <input
                        type="checkbox"
                        name="consent"
                        checked={f.consent}
                        onChange={(O) => Q("consent", O.target.checked)}
                        className="mt-0.5 h-5 w-5 shrink-0 accent-[#1479E8]"
                        {...Z("consent")}
                      />
                      <span className="leading-snug text-slate">
                        {
                          "I agree that my details may be used to respond to this enquiry, as described in the "
                        }
                        <a
                          href="#/privacy"
                          className="font-bold text-electric-dark underline"
                        >
                          Privacy Policy
                        </a>
                        .
                      </span>
                    </label>
                    {o.consent && (
                      <p
                        id="consent-err"
                        className="mt-1 text-xs font-bold text-red-700"
                      >
                        {o.consent}
                      </p>
                    )}
                  </div>
                </div>
                <Button
                  type="submit"
                  size="lg"
                  className="mt-7 w-full sm:w-auto"
                >
                  {"Review enquiry"}
                </Button>
              </form>
            )}
          </div>
        </div>
      </div>
    </Section>
  );
}
