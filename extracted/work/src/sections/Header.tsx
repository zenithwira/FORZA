// @ts-nocheck
import { useEffect, useRef, useState } from "react";
import { cn } from "../utils/cn";
import { Logo } from "../components/ui/Logo";
import { LinkButton } from "../components/ui/Button";
import { ChevronDownIcon, CloseIcon, MenuIcon } from "../components/ui/icons";
import { navGroups, primaryLinks } from "../data/navigation";

export function Header({ actions }) {
  const [f, d] = useState(null),
    [o, h] = useState(false),
    v = useRef(null);
  (useEffect(() => {
    const x = (C) => {
        v.current && !v.current.contains(C.target) && d(null);
      },
      g = (C) => {
        C.key === "Escape" && (d(null), h(false));
      };
    return (
      document.addEventListener("pointerdown", x),
      document.addEventListener("keydown", g),
      () => {
        (document.removeEventListener("pointerdown", x),
          document.removeEventListener("keydown", g));
      }
    );
  }, []),
    useEffect(() => {
      const x = window.matchMedia("(min-width: 1024px)"),
        g = () => x.matches && h(false);
      return (
        x.addEventListener("change", g),
        () => x.removeEventListener("change", g)
      );
    }, []));
  const M = (x) => {
      (d(null), h(false), x.filter && actions.showCollection(x.filter));
    },
    T =
      "inline-flex h-11 items-center rounded px-3 text-[13px] font-bold uppercase tracking-[0.07em] text-navy transition-colors hover:text-electric-dark";
  return (
    <>
      <header
        className="sticky top-0 z-40 border-b border-line bg-white/95 backdrop-blur"
        ref={v}
      >
        <div className="mx-auto flex h-16 max-w-[1280px] items-center justify-between gap-4 px-5 sm:px-8 lg:px-10">
          <a
            href="#top"
            aria-label="FORZA Athletic Manufacturing — home"
            className="shrink-0"
            onClick={() => M({})}
          >
            <Logo className="h-10 w-auto" compact={false} />
          </a>
          <nav
            aria-label="Primary"
            className="hidden items-center gap-1 lg:flex"
          >
            {navGroups.map((x) => (
              <div className="relative" key={x.label}>
                <button
                  type="button"
                  className={cn(T, "gap-1.5")}
                  aria-expanded={f === x.label}
                  aria-haspopup="true"
                  onClick={() => d(f === x.label ? null : x.label)}
                >
                  {x.label}
                  <ChevronDownIcon
                    className={cn(
                      "h-4 w-4 transition-transform",
                      f === x.label && "rotate-180",
                    )}
                  />
                </button>
                {f === x.label && (
                  <ul className="absolute left-0 top-full z-50 mt-2 w-64 rounded-xl border border-line bg-white p-2 shadow-[var(--shadow-lift)]">
                    {x.items.map((g) => (
                      <li key={g.label}>
                        <a
                          href={g.href}
                          onClick={() => M(g)}
                          className="block rounded-md px-3 py-2.5 text-sm font-semibold text-navy hover:bg-ice hover:text-electric-dark"
                        >
                          {g.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
            {primaryLinks.map((x) => (
              <a href={x.href} className={T} onClick={() => M(x)} key={x.href}>
                {x.label}
              </a>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <LinkButton
              href="#quote"
              size="sm"
              className="hidden sm:inline-flex"
              onClick={() => actions.requestQuote()}
            >
              Request a Quote
            </LinkButton>
            <button
              type="button"
              className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-line text-navy lg:hidden"
              aria-expanded={o}
              aria-controls="mobile-menu"
              aria-label={o ? "Close menu" : "Open menu"}
              onClick={() => h((x) => !x)}
            >
              {o ? (
                <CloseIcon className="h-6 w-6" />
              ) : (
                <MenuIcon className="h-6 w-6" />
              )}
            </button>
          </div>
        </div>
        {o && (
          <div
            id="mobile-menu"
            className="max-h-[calc(100svh-4rem)] overflow-y-auto border-t border-line bg-white lg:hidden"
          >
            <nav
              aria-label="Mobile"
              className="mx-auto max-w-[1280px] px-5 pb-6 pt-3 sm:px-8"
            >
              {navGroups.map((x) => (
                <div className="border-b border-line py-3" key={x.label}>
                  <p className="tech mb-1 text-[11px] uppercase tracking-[0.18em] text-slate">
                    {x.label}
                  </p>
                  <ul>
                    {x.items.map((g) => (
                      <li key={g.label}>
                        <a
                          href={g.href}
                          onClick={() => M(g)}
                          className="flex min-h-11 items-center text-[15px] font-bold text-navy"
                        >
                          {g.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
              <ul className="py-2">
                {primaryLinks.map((x) => (
                  <li key={x.href}>
                    <a
                      href={x.href}
                      onClick={() => M(x)}
                      className="flex min-h-11 items-center text-[15px] font-bold text-navy"
                    >
                      {x.label}
                    </a>
                  </li>
                ))}
              </ul>
              <LinkButton
                href="#quote"
                className="mt-2 w-full"
                onClick={() => {
                  (h(false), actions.requestQuote());
                }}
              >
                Request a Quote
              </LinkButton>
            </nav>
          </div>
        )}
      </header>
    </>
  );
}
