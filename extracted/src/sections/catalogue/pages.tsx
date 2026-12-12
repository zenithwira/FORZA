import type { ReactNode } from "react";
import { Logo } from "../../components/ui/Logo";
import { ArrowRightIcon } from "../../components/ui/icons";
import { images } from "../../data/images";
import { cn } from "../../utils/cn";

export const PAGE_W = 420;
export const PAGE_H = 560;

export interface CatalogueActions {
  requestQuote: (data?: Record<string, unknown>) => void;
  showCollection: (filter: string) => void;
  goToFace: (face: number) => void;
}
export interface CatalogueFace { label: string; node: ReactNode; cover?: boolean; }

function PageShell({ children, number, className }: { children: ReactNode; number: number; className?: string }) {
  return <div className={cn("flex h-full flex-col bg-[#fffdf8] px-8 pb-6 pt-8 text-navy", className)}>
    <div className="min-h-0 flex-1">{children}</div>
    <div className="tech mt-3 flex items-center justify-between border-t border-[#d9d6ce] pt-3 text-[10px] text-slate"><span className="font-semibold tracking-[.18em]">FORZA / FIELD NOTES</span><span>{String(number).padStart(2,"0")}</span></div>
  </div>;
}
function Kicker({ children }: { children: ReactNode }) { return <p className="tech mb-3 text-[10px] font-semibold uppercase tracking-[.2em] text-electric-dark">{children}</p>; }
function Heading({ children }: { children: ReactNode }) { return <h3 className="text-[27px] font-extrabold leading-[1.08] tracking-tight">{children}</h3>; }
function Copy({ children }: { children: ReactNode }) { return <p className="mt-3 text-[13px] leading-[1.65] text-slate">{children}</p>; }
function DiagramBall({ variant="panels" }: { variant?: string }) {
  return <div className="relative mx-auto my-5 flex h-[190px] w-full items-center justify-center overflow-hidden rounded-xl bg-[#eaf0f6]">
    <div className="absolute h-44 w-44 rounded-full border border-electric/15" />
    <div className="absolute h-36 w-36 rounded-full border border-electric/20" />
    <div className="relative flex h-32 w-32 items-center justify-center rounded-full border-[7px] border-white bg-gradient-to-br from-white via-[#e6edf5] to-[#9fb1c5] shadow-[12px_18px_25px_rgba(7,18,37,.22)]">
      <div className="absolute inset-2 rounded-full border border-slate/30" />
      <div className="absolute h-9 w-9 rotate-12 rounded-md border-2 border-navy/70 bg-electric/20" />
      <div className="absolute -left-2 top-7 h-7 w-7 rotate-45 rounded-md border border-navy/50 bg-white/80" />
      <div className="absolute -right-2 bottom-6 h-7 w-7 -rotate-12 rounded-md border border-navy/50 bg-white/80" />
      {variant==="layers" && <div className="absolute -right-10 top-0 h-32 w-2 rotate-12 bg-electric/70 shadow-[0_0_0_5px_rgba(20,121,232,.12)]" />}
    </div>
    <span className="absolute bottom-3 left-4 tech text-[9px] uppercase tracking-widest text-slate">Illustrative construction study</span>
  </div>;
}
function Note({ label, children }: { label: string; children: ReactNode }) {
  return <div className="mt-3 border-l-[3px] border-electric pl-3"><p className="tech text-[9px] uppercase tracking-[.16em] text-electric-dark">{label}</p><p className="mt-1 text-[12px] leading-relaxed text-slate">{children}</p></div>;
}
function CoverFront() {
  return <div className="relative flex h-full flex-col overflow-hidden bg-[#f4eee5] px-8 py-9 text-navy">
    <div className="flex items-center justify-between"><Logo tone="dark" className="h-11 w-auto" /><span className="tech text-[9px] font-bold uppercase tracking-[.18em] text-slate">FORZA / FIELD NOTES</span></div>
    <div className="relative z-10 mt-12">
      <p className="tech text-[10px] font-bold uppercase tracking-[.2em] text-electric-dark">An illustrated guide</p>
      <h3 className="mt-3 max-w-[330px] text-[42px] font-extrabold uppercase leading-[.96] tracking-tight">Inside the<br/>game<span className="text-electric">.</span></h3>
      <p className="mt-3 max-w-[235px] text-[14px] font-semibold leading-relaxed text-slate">The anatomy of a football — materials, motion and the details behind the game.</p>
    </div>
    <div className="relative -mx-8 mt-auto h-[230px] overflow-hidden">
      <img src={images.hero} alt="Football on a stadium pitch" draggable={false} className="h-full w-full object-cover object-[72%_50%]" />
      <div className="absolute inset-0 bg-gradient-to-t from-deep/55 via-transparent to-transparent"/>
      <div className="absolute bottom-4 left-8 right-8 flex items-end justify-between text-white"><span className="tech text-[9px] uppercase tracking-[.18em]">A closer look at the beautiful game</span><span className="text-3xl font-black text-electric-soft">01</span></div>
    </div>
    <div className="absolute right-0 top-[245px] h-2 w-24 bg-electric"/>
  </div>;
}
function CoverBack({ actions }: { actions: CatalogueActions }) {
  return <div className="on-dark relative flex h-full flex-col items-center justify-center overflow-hidden bg-deep px-9 text-center text-white">
    <div className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-electric/20 blur-3xl" />
    <Logo tone="light" className="h-14 w-auto" />
    <p className="tech mt-10 text-[10px] uppercase tracking-[.2em] text-electric-soft">The next chapter</p>
    <h3 className="mt-3 text-[30px] font-extrabold uppercase leading-[1.05]">Make your<br/><span className="text-electric-soft">mark on the game.</span></h3>
    <p className="mt-4 max-w-[270px] text-sm leading-relaxed text-white/70">Have an idea, a team identity or a brief to develop? Start a conversation with FORZA.</p>
    <button type="button" onClick={() => actions.requestQuote()} className="mt-8 inline-flex h-11 items-center gap-2 rounded-md bg-electric px-6 text-xs font-extrabold uppercase tracking-wider text-white">Start a conversation <ArrowRightIcon className="h-4 w-4"/></button>
  </div>;
}

export function buildFaces(actions: CatalogueActions): CatalogueFace[] {
 const articles = [
  { label:"A sphere with a purpose", kicker:"01 / The form", title:"Why the sphere?", body:"A football's shape is more than an icon. A near-spherical form lets force travel around the surface, gives the ball predictable contact points and helps it roll and travel in every direction.", note:"THE DESIGN QUESTION" },
  { label:"The outer touch", kicker:"02 / The cover", title:"The first point of contact", body:"The outer cover shapes the feel under a player's foot. Synthetic materials such as PU and PVC can be selected for different combinations of softness, grip, water resistance, print quality and cost.", note:"LOOK CLOSER" },
  { label:"Panels make the pattern", kicker:"03 / Panel geometry", title:"A pattern becomes a sphere", body:"Panels begin as flat shapes. Their number, size and arrangement influence the ball's visual identity and how the pieces come together. The familiar 32-panel pattern is only one of several possible constructions.", note:"DESIGN DETAIL" },
  { label:"What sits underneath", kicker:"04 / The hidden layers", title:"A little structure inside", body:"Beneath the cover, fabric layers can be laminated to help support shape retention and tune the feel. The exact build depends on the intended use, performance target and agreed specification.", note:"THINK IN LAYERS" },
  { label:"The heart of the ball", kicker:"05 / The bladder", title:"Where the air lives", body:"The bladder holds the air and contributes to the ball's response. Butyl is commonly valued for air retention, while latex is often chosen for a softer response. Valve placement and reinforcement matter too.", note:"THE SMALL DETAIL" },
  { label:"Three ways to join", kicker:"06 / Construction", title:"Stitch, bond or combine", body:"Machine stitching, hand stitching and thermal bonding are different ways to bring panels together. Each has its own process requirements, appearance and use cases; there is no single method for every brief.", note:"BUYER'S LENS" },
  { label:"The science of flight", kicker:"07 / In motion", title:"Why the ball moves", body:"A ball in flight responds to speed, spin, orientation and air movement. When it spins, pressure differences around its surface can bend its path. This is the familiar curve players try to control.", note:"ON THE PITCH" },
  { label:"The feel of the game", kicker:"08 / Touch & control", title:"Feel is a combination", body:"Touch is influenced by surface texture, inflation, construction and the conditions of play. A ball used for training, recreation or competitive play may need a different balance of durability, feel and price.", note:"NO ONE-SIZE ANSWER" },
  { label:"From idea to object", kicker:"09 / The design journey", title:"A graphic has to work in 3D", body:"A striking panel graphic must wrap around a curved surface. Colour placement, logo size, seam position and print areas all need to be considered together so the final design reads clearly from every angle.", note:"DESIGN CHECK" },
  { label:"The final inspection", kicker:"10 / Consistency", title:"Details earn confidence", body:"A finished ball can be reviewed for appearance, dimensions, roundness, print alignment, seam finish and packaging. The inspection criteria should be agreed against a written specification and approved reference sample.", note:"THE TAKEAWAY" },
 ];
 const faces: CatalogueFace[] = [{label:"Front cover",cover:true,node:<CoverFront/>}];
 articles.forEach((a,i)=>faces.push({label:a.label,node:<PageShell number={i+2}>
   <Kicker>{a.kicker}</Kicker><Heading>{a.title}</Heading>
   {i===0 || i===2 || i===4 || i===6 || i===8 ? <DiagramBall variant={i===4?"layers":"panels"}/> : <div className="relative mt-5 h-[175px] overflow-hidden rounded-lg bg-[#eaf0f6]"><img src={i===9?images.construction:images.hero} alt="" className="h-full w-full object-cover opacity-85" draggable={false}/><div className="absolute inset-0 bg-gradient-to-t from-deep/55 to-transparent"/><span className="absolute bottom-3 left-4 tech text-[9px] uppercase tracking-[.18em] text-white">FORZA / FIELD STUDY</span></div>}
   <Copy>{a.body}</Copy><Note label={a.note}>A thoughtful specification brings together design intent, intended use and construction choices.</Note>
 </PageShell>}));
 faces.push({label:"Back cover",cover:true,node:<CoverBack actions={actions}/>});
 return faces;
}
