import { BORDO, BROWN, CRUDO, PINK, RED_LINE } from '../lib/arbolNavidad';

/* Piezas compartidas del módulo 19: moño y estampas de las fotos (la geometría vive en lib/arbolNavidad). */

/* Moño: dos lazos y dos colas, centrado en (x, y) */
export function Mono({ x, y, s = 1, color }: { x: number; y: number; s?: number; color: string }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M0 0 C-6 -10 -20 -12 -20 -3 C-20 5 -8 4 0 0 Z" fill={color} stroke="#00000033" strokeWidth="0.8" />
      <path d="M0 0 C6 -10 20 -12 20 -3 C20 5 8 4 0 0 Z" fill={color} stroke="#00000033" strokeWidth="0.8" />
      <path d="M-1 1 L-9 17 L-5 15 L-3 19 Z" fill={color} />
      <path d="M1 1 L9 17 L5 15 L3 19 Z" fill={color} />
      <circle cx="0" cy="0" r="3" fill={color} stroke="#00000040" strokeWidth="0.8" />
    </g>
  );
}

/* Estampas como <pattern>. `p` es un prefijo para que los ids no se repitan entre esquemas. */
export function Estampas({ p, escala = 1 }: { p: string; escala?: number }) {
  const t = `scale(${escala})`;
  return (
    <defs>
      <pattern id={`${p}-grid`} width="12" height="12" patternUnits="userSpaceOnUse" patternTransform={t}>
        <rect width="12" height="12" fill={PINK} />
        <path d="M0 0.5 H12 M0.5 0 V12" stroke={RED_LINE} strokeWidth="0.9" />
      </pattern>
      <pattern id={`${p}-rayas`} width="10" height="10" patternUnits="userSpaceOnUse" patternTransform={t}>
        <rect width="10" height="10" fill={PINK} />
        <rect width="5" height="10" fill={BORDO} />
      </pattern>
      <pattern id={`${p}-lunares`} width="10" height="10" patternUnits="userSpaceOnUse" patternTransform={t}>
        <rect width="10" height="10" fill={CRUDO} />
        <circle cx="2.5" cy="2.5" r="1.3" fill="#1a1a1a" />
        <circle cx="7.5" cy="7.5" r="1.3" fill="#1a1a1a" />
      </pattern>
      <pattern id={`${p}-lunaresBordo`} width="10" height="10" patternUnits="userSpaceOnUse" patternTransform={t}>
        <rect width="10" height="10" fill={CRUDO} />
        <circle cx="2.5" cy="2.5" r="1.2" fill={BORDO} />
        <circle cx="7.5" cy="7.5" r="1.2" fill={BORDO} />
      </pattern>
      <pattern id={`${p}-ondas`} width="12" height="7" patternUnits="userSpaceOnUse" patternTransform={t}>
        <rect width="12" height="7" fill={PINK} />
        <path d="M0 3.5 C3 0.5 3 0.5 6 3.5 C9 6.5 9 6.5 12 3.5" stroke={BORDO} strokeWidth="1" fill="none" />
      </pattern>
      <pattern id={`${p}-vichy`} width="8" height="8" patternUnits="userSpaceOnUse" patternTransform={t}>
        <rect width="8" height="8" fill="#ffffff" />
        <rect width="4" height="8" fill={RED_LINE} opacity="0.55" />
        <rect width="8" height="4" fill={RED_LINE} opacity="0.55" />
      </pattern>
      <pattern id={`${p}-vichyMarron`} width="8" height="8" patternUnits="userSpaceOnUse" patternTransform={t}>
        <rect width="8" height="8" fill="#ffffff" />
        <rect width="4" height="8" fill={BROWN} opacity="0.55" />
        <rect width="8" height="4" fill={BROWN} opacity="0.55" />
      </pattern>
      <pattern id={`${p}-cuadrilleMarron`} width="12" height="12" patternUnits="userSpaceOnUse" patternTransform={t}>
        <rect width="12" height="12" fill={CRUDO} />
        <path d="M0 0.6 H12 M0.6 0 V12" stroke={BROWN} strokeWidth="1.2" />
      </pattern>
    </defs>
  );
}

