'use client';
import React from 'react';
import { STAGES } from '@/lib/detailing-stages';
interface Props {
  children: React.ReactNode;
  currentStage?: number;
  setCurrentStage?: (stage: number) => void;
  onStageChange?: (stage: number) => void;
  scrollProgress?: number;
  setScrollProgress?: (progress: number) => void;
}
export const HorizontalScroll = ({ children, currentStage = 2, setCurrentStage, onStageChange }: Props) => (
  <section id="hero" className="relative w-full overflow-hidden bg-[#11191f]" style={{ height: 'min(920px, 100svh)', minHeight: 560 }}>
    {children}
    <div className="pointer-events-none absolute inset-x-0 bottom-0 h-64 bg-gradient-to-t from-black to-transparent" />
    <div className="hero-intro absolute left-6 top-28 z-10 max-w-[340px] pointer-events-none md:left-12 md:top-32 md:max-w-[520px]">
      <p className="mb-5 text-xs uppercase tracking-[.24em] text-emerald-300">Prime Detail / студия детейлинга</p>
      <h1 className="text-[clamp(2.4rem,4.5vw,4rem)] font-light leading-[1.03] tracking-[-.045em]">Совершенство.<br /><span className="text-white/55">В каждой линии.</span></h1>
      <p className="mt-5 max-w-[280px] text-sm leading-relaxed text-white/60">Бережный уход. Выразительный блеск.<br />Защита, которая сохраняет красоту.</p>
    </div>
    <div className="absolute left-6 bottom-32 z-10 max-w-[260px] md:left-12 md:bottom-12">
      <div key={currentStage} className="stage-copy" aria-live="polite">
        <p className="mb-2 text-[11px] uppercase tracking-[.2em] text-emerald-300">{String(currentStage + 1).padStart(2, '0')} / уход за кузовом</p>
        <h2 className="text-xl font-light tracking-tight text-white md:text-2xl">{STAGES[currentStage].name}</h2>
        <p className="mt-2 text-sm leading-relaxed text-white/50">{STAGES[currentStage].description}</p>
      </div>
    </div>
    <div className="stage-switch absolute bottom-7 left-6 right-6 z-10 flex gap-1 rounded-full border border-white/15 bg-black/40 p-1.5 backdrop-blur-md md:left-auto md:right-12 md:bottom-12" aria-label="Этапы обработки">
      {STAGES.map((stage, index) => <button key={stage.id} aria-pressed={currentStage === index} onClick={() => { setCurrentStage?.(index); onStageChange?.(index); }} className={`flex-1 rounded-full px-4 py-3 text-xs transition-all duration-300 md:flex-none ${currentStage === index ? 'bg-emerald-300 text-[#082219] shadow-lg shadow-emerald-400/10' : 'text-white/65 hover:bg-white/10 hover:text-white'}`}>{['До', 'Плёнка', 'Керамика'][index]}</button>)}
    </div>
    <a href="https://sketchfab.com/models/57bf6cc56931426e87494f554df1dab6" target="_blank" rel="noreferrer" className="absolute right-6 top-24 z-10 text-[9px] tracking-wide text-white/40 md:right-12">458 Italia · vicent091036 · CC BY</a>
  </section>
);
export const StageSection = ({ children }: { children: React.ReactNode; id: string }) => <>{children}</>;
