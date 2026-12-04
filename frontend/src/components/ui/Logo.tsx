import React from 'react';
import { LOGO_PATHS as P } from './logoPaths';

interface LogoMarkProps {
  className?: string;
  /** Kemiringan neraca dalam derajat. Positif berarti sisi kanan lebih berat. */
  tilt?: number;
}

export function LogoMark({ className = 'h-9', tilt = 0 }: LogoMarkProps) {
  return (
    <svg
      viewBox="600 350 800 1005"
      aria-hidden="true"
      className={`mizan w-auto shrink-0 overflow-visible ${className}`}
      style={{ '--tilt': `${tilt}deg` } as React.CSSProperties}
    >
      <path d={P.frameNavy + P.pillarNavy} className="fill-[#1c395b] dark:fill-[#8fa9cc]" />
      <path d={P.frame + P.pillarGreen} fillRule="evenodd" className="fill-emerald-700 dark:fill-emerald-400" />
      <path d={P.pillarGold} className="fill-[#c5a157]" />
      <path d={P.ornament} className="fill-amber-400" />
      <path d={P.beam} className="mizan-beam fill-emerald-700 dark:fill-emerald-400" />
      <g className="mizan-pan-left">
        <path d={P.panLeftGold} fillRule="evenodd" className="fill-[#c5a157]" />
        <path d={P.panLeftLeaf} className="fill-emerald-700 dark:fill-emerald-400" />
      </g>
      <g className="mizan-pan-right">
        <path d={P.panRightGold} fillRule="evenodd" className="fill-[#c5a157]" />
        <path d={P.panRightLeaf} className="fill-emerald-700 dark:fill-emerald-400" />
      </g>
    </svg>
  );
}

export function Logo() {
  return (
    <span className="flex items-center gap-2.5">
      <LogoMark />
      <svg viewBox="420 1415 1152 150" role="img" aria-label="SaumaMizan" className="h-[17px] w-auto">
        <path d={P.wordSauma} fillRule="evenodd" className="fill-gray-900 dark:fill-white" />
        <path d={P.wordMizan} fillRule="evenodd" className="fill-amber-500 dark:fill-amber-400" />
      </svg>
    </span>
  );
}
