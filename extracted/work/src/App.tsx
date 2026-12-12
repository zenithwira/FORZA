import { useCallback, useEffect, useMemo, useState } from "react";
import { Header } from "./sections/Header";
import { Hero } from "./sections/Hero";
import { About } from "./sections/About";
import { Collection } from "./sections/Collection";
import { Catalogue } from "./sections/Catalogue";
import { Construction } from "./sections/Construction";
import { Studio } from "./sections/Studio";
import { Process } from "./sections/Process";
import { Capabilities } from "./sections/Capabilities";
import { Quality } from "./sections/Quality";
import { Teamwear } from "./sections/Teamwear";
import { Buyers } from "./sections/Buyers";
import { QuoteForm } from "./sections/QuoteForm";
import { Footer } from "./sections/Footer";
import { LegalPage, type LegalSlug } from "./sections/LegalPage";

export default function App() {
  const [filter, setFilter] = useState("all");
  const [prefill, setPrefill] = useState({ nonce: 0 });
  const [legalSlug, setLegalSlug] = useState<LegalSlug | null>(null);

  useEffect(() => {
    const syncLegalPage = () => {
      const match = window.location.hash.match(/^#\/(privacy|terms|cookies|disclaimer|intellectual-property)$/);
      setLegalSlug(match ? (match[1] as LegalSlug) : null);
      if (match) window.scrollTo(0, 0);
    };
    syncLegalPage();
    window.addEventListener("hashchange", syncLegalPage);
    return () => window.removeEventListener("hashchange", syncLegalPage);
  }, []);

  useEffect(() => {
    if ("scrollRestoration" in history) history.scrollRestoration = "manual";
    if (!window.location.hash) window.scrollTo(0, 0);
  }, []);

  const requestQuote = useCallback((data = {}) => {
    setPrefill((p) => ({ ...data, nonce: p.nonce + 1 }));
    requestAnimationFrame(() =>
      document.getElementById("quote")?.scrollIntoView(),
    );
  }, []);
  const actions = useMemo(
    () => ({ requestQuote, showCollection: setFilter }),
    [requestQuote],
  );

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-[100] focus:rounded focus:bg-electric focus:px-4 focus:py-2 focus:font-bold focus:text-white"
      >
        Skip to content
      </a>
      <Header actions={actions} />
      <main id="main">
        <Hero actions={actions} />
        <About />
        <Collection filter={filter} setFilter={setFilter} actions={actions} />
        <Catalogue actions={actions} />
        <Construction />
        <Studio actions={actions} />
        <Process />
        <Capabilities />
        <Quality />
        <Teamwear actions={actions} />
        <Buyers />
        <QuoteForm prefill={prefill} />
      </main>
      <Footer actions={actions} />
      {legalSlug && <LegalPage slug={legalSlug} onClose={() => { setLegalSlug(null); window.location.hash = "top"; }} />}
    </>
  );
}
