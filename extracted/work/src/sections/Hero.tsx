// @ts-nocheck
import { LinkButton } from "../components/ui/Button";
import { ArrowRightIcon } from "../components/ui/icons";
import { Container } from "../components/ui/Section";
import { images } from "../data/images";

const tickerItems = ["Built around the game", "Materials with purpose", "Designed to be played", "Made for every moment"];

export function Hero({ actions }) {
  return (
    <section id="top" aria-labelledby="hero-title" className="on-dark relative isolate flex min-h-[calc(100svh-4rem)] flex-col overflow-hidden bg-deep text-white lg:min-h-0">
      <img src={images.hero} alt="A white and electric-blue football resting on stadium grass under floodlights" className="absolute inset-0 -z-20 h-full w-full object-cover object-[72%_50%] sm:object-right" fetchPriority="high" width={1800} height={1013} />
      <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-r from-deep via-deep/80 to-deep/10 max-sm:bg-gradient-to-b max-sm:from-deep/85 max-sm:via-deep/60 max-sm:to-deep/90" />
      <Container className="flex min-h-[calc(100svh-8.25rem)] flex-1 flex-col justify-center py-14 sm:py-20 lg:min-h-[calc(100svh-4rem)] lg:max-h-[860px] lg:flex-none">
        <h1 id="hero-title" className="max-w-3xl text-[2.5rem] font-extrabold uppercase leading-[1.02] tracking-tight animate-forza-rise sm:text-6xl lg:text-7xl">
          Engineered for the game.
          <span className="block text-electric-soft">Built for performance.</span>
        </h1>
        <div className="mt-14 flex flex-col gap-3 animate-forza-rise-delayed sm:mt-16 sm:flex-row">
          <LinkButton href="#collection" size="lg" onClick={() => actions.showCollection("all")}>{"Explore Football Collection "}<ArrowRightIcon className="h-5 w-5" /></LinkButton>
          <LinkButton href="#quote" size="lg" variant="ghost-light" onClick={() => actions.requestQuote()}>Request a Quote</LinkButton>
        </div>
      </Container>
      <div className="forza-guide-banner hero-ticker absolute inset-x-0 bottom-0 z-10 overflow-hidden border-t border-white/10 bg-deep/85 py-3 backdrop-blur-sm" aria-label="FORZA brand principles">
        <div className="forza-guide-banner-track flex w-max items-center" aria-hidden="true">
          {[0,1].map((copy) => <div className="hero-ticker-group flex flex-none items-center" key={copy}>{tickerItems.map((item) => <span className="hero-ticker-item" key={item}><i />{item}</span>)}</div>)}
        </div>
        <span className="sr-only">{tickerItems.join(" · ")}</span>
      </div>
    </section>
  );
}
