import { motion, useReducedMotion } from 'framer-motion';
import { useRevealOnScroll } from '../hooks/useRevealOnScroll';
import { GOLD, PINE, WINE } from '../lib/navidad20';

const ease = [0.22, 1, 0.36, 1] as const;

/* ── Nieve: copos cayendo + destellos dorados, de fondo en los heros ── */

const COPOS = Array.from({ length: 22 }).map((_, i) => ({
  left: (i * 29 + 5) % 100,
  size: 3 + (i % 4) * 1.6,
  dur: 8 + (i % 6) * 2.1,
  delay: -((i * 1.9) % 10),
  dorado: i % 4 === 0,
}));

const ESTRELLAS = Array.from({ length: 9 }).map((_, i) => ({
  left: (i * 43 + 9) % 94,
  top: (i * 31 + 6) % 70,
  size: 7 + (i % 3) * 3,
  delay: (i % 5) * 0.8,
}));

export function Nieve() {
  const reduce = useReducedMotion();
  if (reduce) return null;
  return (
    <div aria-hidden="true" className="absolute inset-0 pointer-events-none overflow-hidden">
      {COPOS.map((c, i) => (
        <motion.span
          key={i}
          className="absolute top-0 rounded-full"
          style={{
            left: `${c.left}%`,
            width: c.size,
            height: c.size,
            background: c.dorado ? `${GOLD}99` : 'hsl(var(--dark) / 0.14)',
            boxShadow: c.dorado ? `0 0 6px ${GOLD}55` : 'none',
          }}
          initial={{ y: '-5vh' }}
          animate={{ y: '105vh', x: [0, 14, -10, 0] }}
          transition={{
            y: { duration: c.dur, repeat: Infinity, ease: 'linear', delay: c.delay },
            x: { duration: c.dur / 2, repeat: Infinity, ease: 'easeInOut', delay: c.delay },
          }}
        />
      ))}
      {ESTRELLAS.map((d, i) => (
        <motion.svg
          key={`e-${i}`}
          viewBox="-8 -8 16 16"
          className="absolute"
          style={{ left: `${d.left}%`, top: `${d.top}%`, width: d.size, height: d.size }}
          initial={{ opacity: 0, scale: 0.6 }}
          animate={{ opacity: [0, 0.6, 0], scale: [0.6, 1, 0.6] }}
          transition={{ duration: 3.8, delay: d.delay, repeat: Infinity, ease: 'easeInOut' }}
        >
          <path d="M0 -7 L1.8 -1.8 L7 0 L1.8 1.8 L0 7 L-1.8 1.8 L-7 0 L-1.8 -1.8 Z" fill={GOLD} />
        </motion.svg>
      ))}
    </div>
  );
}

/* ── Bolita: adorno redondo con lazo, usado como bullet en listas ── */

export function Bolita({ color = WINE, size = 20 }: { color?: string; size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <line x1="10" y1="0" x2="10" y2="4.5" stroke="#00000055" strokeWidth="1.1" />
      <rect x="8" y="2.6" width="4" height="2.2" rx="0.6" fill="#00000030" />
      <circle cx="10" cy="12.5" r="7" fill={color} stroke="#00000022" strokeWidth="0.6" />
      <ellipse cx="7.4" cy="9.6" rx="1.9" ry="1.3" fill="#ffffff" opacity="0.35" />
    </svg>
  );
}

/* ── Copo: ícono chico de copo de nieve, para bullets alternativos ── */

export function CopoIcon({ size = 16, color = '#1a1a1a', className }: { size?: number; color?: string; className?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.5" strokeLinecap="round" className={className} aria-hidden="true">
      <path d="M12 2v20M4 7l16 10M20 7L4 17" />
      <path d="M12 2l-2 2M12 2l2 2M12 22l-2-2M12 22l2-2M4 7l1.4 2.6M4 7l2.8.4M20 7l-1.4 2.6M20 7l-2.8.4M4 17l1.4-2.6M4 17l2.8-.4M20 17l-1.4-2.6M20 17l-2.8-.4" />
    </svg>
  );
}

/* ── Acebo (holly): hojita + bayas, acento pequeño junto a títulos ── */

export function Acebo({ size = 22 }: { size?: number }) {
  return (
    <svg width={size} height={size * 0.7} viewBox="0 0 30 21" fill="none" aria-hidden="true">
      <path d="M15 10.5 C11 2 3 6 3 10.5 C3 15 11 19 15 10.5Z" fill={PINE} />
      <path d="M15 10.5 C19 2 27 6 27 10.5 C27 15 19 19 15 10.5Z" fill={PINE} />
      <circle cx="12.5" cy="11.5" r="2.2" fill={WINE} />
      <circle cx="17.5" cy="11.5" r="2.2" fill={WINE} />
      <circle cx="15" cy="14.2" r="2.2" fill={WINE} />
    </svg>
  );
}

/* ── Guirnalda: divisor festivo con cordón que se despliega y bolitas que cuelgan ── */

function Cordon({ revealed, fromRight }: { revealed: boolean; fromRight?: boolean }) {
  const hidden = fromRight ? 'inset(0 0 0 100%)' : 'inset(0 100% 0 0)';
  const shown = fromRight ? 'inset(0 0 0 0%)' : 'inset(0 0% 0 0)';
  const puntos = fromRight ? [40, 110, 180] : [60, 130, 200];
  return (
    <motion.svg
      width="100%"
      height="30"
      viewBox="0 0 240 30"
      preserveAspectRatio="none"
      initial={{ clipPath: hidden }}
      animate={revealed ? { clipPath: shown } : { clipPath: hidden }}
      transition={{ duration: 0.9, ease }}
      style={{ display: 'block', overflow: 'visible' }}
      aria-hidden="true"
    >
      <path d="M0 6 Q120 26 240 6" stroke={PINE} strokeWidth="1.6" fill="none" opacity="0.55" />
      {puntos.map((x, i) => {
        const t = x / 240;
        const curveY = 6 + 20 * 4 * t * (1 - t);
        return (
          <motion.g
            key={x}
            animate={{ rotate: [-4, 4, -4] }}
            transition={{ duration: 2.6 + i * 0.3, repeat: Infinity, ease: 'easeInOut' }}
            style={{ transformOrigin: `${x}px ${curveY}px` }}
          >
            <line x1={x} y1={curveY} x2={x} y2={curveY + 5} stroke="#00000040" strokeWidth="1" />
            <circle cx={x} cy={curveY + 8.5} r="3.4" fill={i % 2 === 0 ? WINE : GOLD} stroke="#00000022" strokeWidth="0.5" />
          </motion.g>
        );
      })}
    </motion.svg>
  );
}

export function GuirnaldaDivider({ label }: { label: string }) {
  const [ref, revealed] = useRevealOnScroll<HTMLDivElement>();

  return (
    <section className="bg-cream px-6 py-8">
      <div ref={ref} className="max-w-2xl mx-auto flex items-center gap-4">
        <div className="flex-1">
          <Cordon revealed={revealed} />
        </div>
        <span className="flex items-center gap-2 shrink-0">
          <Acebo size={16} />
          <span className="font-body text-xs uppercase tracking-[0.3em] text-dark/40">{label}</span>
          <Acebo size={16} />
        </span>
        <div className="flex-1">
          <Cordon revealed={revealed} fromRight />
        </div>
      </div>
    </section>
  );
}
