import { useCallback, useEffect, useRef, useState, type KeyboardEvent, type PointerEvent } from "react";
import { ArrowRightIcon } from "../../components/ui/icons";
import { PAGE_H, PAGE_W, type CatalogueFace } from "./pages";

interface FlipbookProps { faces: CatalogueFace[]; face: number; onFaceChange: (face: number) => void; }
const MAX_PAGE_W = 520;
const SPREAD_MIN_WIDTH = 720;
export const spreadOf = (face: number) => Math.ceil(face / 2);
export const faceOfSpread = (spread: number, last: number) => spread <= 0 ? 0 : Math.min(2 * spread - 1, last);

export function Flipbook({ faces, face, onFaceChange }: FlipbookProps) {
  const hostRef = useRef<HTMLDivElement>(null);
  const pointer = useRef<{x:number;y:number;id:number}|null>(null);
  const [hostWidth,setHostWidth] = useState(0);
  useEffect(() => {
    const el=hostRef.current; if(!el) return;
    const update=()=>setHostWidth(el.clientWidth);
    update(); const ro=new ResizeObserver(update); ro.observe(el);
    return ()=>ro.disconnect();
  },[]);
  const last=faces.length-1;
  const spreadMode=hostWidth>=SPREAD_MIN_WIDTH;
  const pageW=Math.floor(spreadMode?Math.min(hostWidth/2,MAX_PAGE_W):Math.min(hostWidth||PAGE_W,440));
  const pageH=Math.round(pageW*PAGE_H/PAGE_W);
  const spread=spreadOf(face);
  const lastSpread=Math.ceil(last/2);
  const next=useCallback(()=>onFaceChange(spreadMode?faceOfSpread(Math.min(lastSpread,spread+1),last):Math.min(last,face+1)),[onFaceChange,spreadMode,lastSpread,spread,last,face]);
  const prev=useCallback(()=>onFaceChange(spreadMode?faceOfSpread(Math.max(0,spread-1),last):Math.max(0,face-1)),[onFaceChange,spreadMode,spread,last,face]);
  const atStart=spreadMode?spread===0:face===0;
  const atEnd=spreadMode?spread===lastSpread:face===last;
  const indicator=spreadMode?(spread===0?`Cover · ${faces.length} pages`:spread===lastSpread?`Back cover · ${faces.length} pages`:`Pages ${2*spread}–${2*spread+1} of ${faces.length}`):`Page ${face+1} of ${faces.length}`;
  const onKeyDown=(e:KeyboardEvent<HTMLDivElement>)=>{if(e.key==="ArrowRight"){e.preventDefault();next()}else if(e.key==="ArrowLeft"){e.preventDefault();prev()}};
  const onPointerDown=(e:PointerEvent<HTMLDivElement>)=>{pointer.current={x:e.clientX,y:e.clientY,id:e.pointerId}};
  const onPointerUp=(e:PointerEvent<HTMLDivElement>)=>{
    const start=pointer.current; pointer.current=null; if(!start||start.id!==e.pointerId)return;
    const dx=e.clientX-start.x,dy=e.clientY-start.y;
    if(Math.abs(dx)>45&&Math.abs(dx)>Math.abs(dy)*1.2){dx<0?next():prev();return}
    if(spreadMode&&Math.abs(dx)<6&&Math.abs(dy)<6&&e.pointerType!=="touch"){
      if((e.target as HTMLElement).closest("button,a,input"))return;
      const rect=e.currentTarget.getBoundingClientRect(); e.clientX>rect.left+rect.width/2?next():prev();
    }
  };
  const visible=spreadMode?(spread===0?[0]:spread===lastSpread?[last]:[2*spread-1,2*spread]):[face];
  return <div ref={hostRef} className="mx-auto w-full" style={{maxWidth:MAX_PAGE_W*2}}>
    <div className="relative mx-auto flex items-center justify-center outline-offset-8" style={{height:pageH+24,touchAction:"pan-y"}} tabIndex={0} role="group" aria-roledescription="page-turning book" aria-label="Inside the Game: The Anatomy of a Football. Use arrow keys or swipe to turn pages." onKeyDown={onKeyDown} onPointerDown={onPointerDown} onPointerUp={onPointerUp} onPointerCancel={()=>pointer.current=null}>
      <div key={`${spreadMode?"spread":"page"}-${spreadMode?spread:face}`} className="forza-page-arrive relative flex overflow-hidden rounded-[3px] bg-[#fffdf8] shadow-[0_22px_45px_-18px_rgba(0,0,0,.65)] ring-1 ring-white/15" style={{width:pageW*(spreadMode?visible.length:1),height:pageH}}>
        {visible.map((index,i)=><div key={faces[index].label} className="relative h-full shrink-0 overflow-hidden" style={{width:pageW}}>
          <div className="absolute inset-0" style={{width:PAGE_W,height:PAGE_H,transform:`scale(${pageW/PAGE_W})`,transformOrigin:"top left"}}>{faces[index].node}</div>
          <div aria-hidden className={`pointer-events-none absolute inset-y-0 w-[5%] ${spreadMode?(i===0?"right-0 bg-gradient-to-l":"left-0 bg-gradient-to-r"):"right-0 bg-gradient-to-l"} from-black/15 to-transparent`}/>
        </div>)}
        {spreadMode&&visible.length===2&&<div aria-hidden className="absolute inset-y-0 left-1/2 z-10 w-px bg-black/15 shadow-[0_0_12px_3px_rgba(0,0,0,.12)]"/>}
      </div>
    </div>
    <div className="mt-5 flex items-center justify-center gap-3 sm:gap-6">
      <button type="button" onClick={prev} disabled={atStart} aria-label="Previous page" className="inline-flex h-11 min-w-11 items-center justify-center gap-2 rounded-md border border-white/40 px-4 text-sm font-extrabold uppercase tracking-wider text-white transition-colors hover:bg-white hover:text-navy disabled:cursor-not-allowed disabled:opacity-40"><ArrowRightIcon className="h-5 w-5 rotate-180"/><span className="hidden sm:inline">Previous</span></button>
      <p role="status" aria-live="polite" className="tech min-w-[10rem] text-center text-xs text-white/75">{indicator}</p>
      <button type="button" onClick={next} disabled={atEnd} aria-label="Next page" className="inline-flex h-11 min-w-11 items-center justify-center gap-2 rounded-md bg-electric px-4 text-sm font-extrabold uppercase tracking-wider text-white transition-colors hover:bg-electric-dark disabled:cursor-not-allowed disabled:opacity-40"><span className="hidden sm:inline">Next</span><ArrowRightIcon className="h-5 w-5"/></button>
    </div>
  </div>;
}
export { SPREAD_MIN_WIDTH };
