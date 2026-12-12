import { Logo } from "../components/ui/Logo";
import { Container } from "../components/ui/Section";
import { footerLinks, legalLinks, type NavItem } from "../data/navigation";
import { siteConfig } from "../config/site";

interface FooterProps {
  actions: { showCollection: (filter: string) => void };
}

const headingClass =
  "tech text-xs font-medium uppercase tracking-[0.18em] text-electric-soft";

export function Footer({ actions }: FooterProps) {
  const column = (title: string, links: NavItem[]) => (
    <div>
      <h3 className={headingClass}>{title}</h3>
      <ul className="mt-4 space-y-1">
        {links.map((link) => (
          <li key={link.label}>
            <a
              href={link.href}
              onClick={() => link.filter && actions.showCollection(link.filter)}
              className="inline-flex min-h-9 items-center text-[15px] text-white/75 hover:text-white"
            >
              {link.label}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );

  const contactLines = [
    siteConfig.address,
    siteConfig.contactEmail,
    siteConfig.phone,
  ].filter(Boolean);

  return (
    <footer className="on-dark bg-deep text-white">
      <Container className="py-16">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Logo tone="light" className="h-14 w-auto" />
            <p className="mt-5 max-w-sm text-[15px] font-bold uppercase leading-snug tracking-wide">
              Engineered for the game.
              <br />
              <span className="text-electric-soft">Built for performance.</span>
            </p>
            {contactLines.length > 0 && (
              <ul className="tech mt-5 space-y-1.5 text-[13px] text-white/70">
                {contactLines.map((line) => (
                  <li key={line}>{line}</li>
                ))}
              </ul>
            )}
          </div>
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-8">
            {column("Navigation", footerLinks.navigation)}
            {column("Football", footerLinks.products)}
            <div className="col-span-2 sm:col-span-1">
              {column("Buyers", footerLinks.buyers)}
            </div>
          </div>
        </div>
        <div className="mt-12 border-t border-white/12 pt-8">
          <nav aria-label="Legal">
            <h3 className={headingClass}>Legal</h3>
            <ul className="mt-3 flex flex-wrap gap-x-6 gap-y-1">
              {legalLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="inline-flex min-h-9 items-center text-[15px] text-white/75 hover:text-white"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
        <div className="mt-8 flex flex-col gap-3 border-t border-white/12 pt-6 text-xs text-white/55 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} FORZA Athletic Manufacturing. All
            rights reserved.
          </p>
          <a
            href="#top"
            className="inline-flex min-h-9 items-center font-bold uppercase tracking-wider text-white/80 hover:text-white"
          >
            Back to top ↑
          </a>
        </div>
      </Container>
    </footer>
  );
}
