import { useEffect, useRef, useState } from 'react';
import type { CSSProperties, ReactNode } from 'react';
import { Link } from 'react-router-dom';
import {
  AnimatePresence,
  motion,
  MotionConfig,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'framer-motion';
import { ArrowRight, ChevronDown, Heart, Sparkles } from 'lucide-react';
import { useRevealOnScroll } from '../hooks/useRevealOnScroll';
import { CintaDivider, Rise, SectionHead } from '../components/ModuloUI';
import { CarruselModulo19Teoria } from '../components/CarruselModulo19Teoria';
import { Estampas, Mono } from '../components/ArbolNavidad';
import { BORDO, BROWN, CRUDO, KRAFT, PINE, PINK, RED_LINE, arbol, fillEstampa } from '../lib/arbolNavidad';
import type { Estampa } from '../lib/arbolNavidad';

const ease = [0.22, 1, 0.36, 1] as const;
const ACCENT = '#9B4B57';
const BOW = '#F7F1E6';
const INK = '#1a1a1a';

const OUTLINE: CSSProperties = { outline: '1px solid hsl(var(--border) / 0.5)' };

/* ── Datos ── */

const PLAN = [
  {
    t: 'Cómo interpretar un molde',
    d: 'Leé todo lo que trae escrito: el nombre de la pieza, las flechas, las líneas de doblez y las medidas.',
  },
  {
    t: 'Cómo identificar las piezas y sus cantidades',
    d: 'Cada pieza dice cuántas veces se corta: × 1 doble, × 2, × 4… como el árbol de la práctica.',
  },
  {
    t: 'Cómo marcar la tela y respetar el sentido del hilo',
    d: 'La flecha del molde va paralela al orillo. Marcá del lado del revés, con tiza o lápiz para tela.',
  },
  {
    t: 'Si existen o no márgenes de costura',
    d: 'Fijate si el molde ya los incluye. Si no, sumalos alrededor de cada pieza antes de cortar.',
  },
  {
    t: 'Qué son los piquetes y para qué sirven',
    d: 'Son pequeños cortes o marcas en el borde: indican dónde se encuentran las piezas y, en curvas y esquinas, evitan que la tela quede tirante al dar vuelta.',
  },
  {
    t: 'Cómo calcular el consumo de tela y reducir desperdicios',
    d: 'Acomodá todas las piezas sobre la tela antes de cortar y encastralas para aprovechar el ancho. Abajo lo ves.',
  },
];

const DETALLES = [
  'Una combinación de colores especial',
  'Una terminación particular',
  'Un pequeño detalle que la vuelve irrepetible',
];

const IDENTIDADES: {
  key: string;
  nombre: string;
  sensacion: string;
  izq: Estampa;
  der: Estampa;
  mono: string;
  paleta: string[];
}[] = [
  { key: 'rosa', nombre: 'Rosa y bordó', sensacion: 'Dulce y moderna', izq: 'grid', der: 'rayas', mono: BOW, paleta: [PINK, BORDO, RED_LINE, CRUDO] },
  { key: 'bordo', nombre: 'Bordó y crudo', sensacion: 'Cálida y elegante', izq: 'cuadrilleMarron', der: 'lunaresBordo', mono: BROWN, paleta: [BORDO, CRUDO, BROWN] },
  { key: 'vichy', nombre: 'Vichy clásico', sensacion: 'Clásica y hogareña', izq: 'vichy', der: 'vichy', mono: PINE, paleta: [RED_LINE, '#ffffff', PINE] },
  { key: 'natural', nombre: 'Natural', sensacion: 'Simple y serena', izq: 'liso', der: 'vichyMarron', mono: KRAFT, paleta: [CRUDO, BROWN, KRAFT] },
];

const MOOD = [
  { key: 'imagen', label: 'Una imagen que represente la idea que querés transmitir' },
  { key: 'paleta', label: 'Una paleta de dos a cuatro colores' },
  { key: 'telas', label: 'Muestras de las telas que te gustaría combinar' },
  { key: 'estampados', label: 'Referencias de estampados y detalles decorativos' },
  { key: 'producto', label: 'Una fotografía del tipo de producto que querés realizar' },
] as const;
type MoodKey = (typeof MOOD)[number]['key'];

const CONJUNTO_CLAVES = ['Misma paleta de colores', 'Estampados que se repiten', 'Terminaciones con el mismo estilo'];

/* ── Planificar: cada punto se abre y se marca como visto ── */

function Planificador() {
  const [abierto, setAbierto] = useState<number | null>(null);
  const [vistos, setVistos] = useState<boolean[]>(PLAN.map(() => false));
  const cantidad = vistos.filter(Boolean).length;

  const tocar = (i: number) => {
    setAbierto((a) => (a === i ? null : i));
    setVistos((v) => v.map((x, j) => (j === i ? true : x)));
  };

  return (
    <div className="bg-white px-5 py-6 sm:px-8" style={OUTLINE}>
      <div className="flex items-center gap-5 mb-3">
        <div className="relative w-[60px] h-[60px] shrink-0">
          <svg viewBox="0 0 60 60" className="absolute inset-0" aria-hidden="true">
            <circle cx="30" cy="30" r="26" fill="none" stroke="hsl(var(--border))" strokeWidth="2" opacity="0.6" />
            <motion.circle
              cx="30"
              cy="30"
              r="26"
              fill="none"
              stroke={ACCENT}
              strokeWidth="2.4"
              strokeLinecap="round"
              transform="rotate(-90 30 30)"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: cantidad / PLAN.length }}
              transition={{ type: 'spring', stiffness: 160, damping: 24 }}
            />
          </svg>
          <span className="absolute inset-0 flex items-center justify-center font-display text-dark tabular-nums text-lg">
            {cantidad}/{PLAN.length}
          </span>
        </div>
        <p className="text-sm text-dark/60 leading-relaxed">
          Tocá cada punto para leerlo. Cuando los recorras todos, tenés el plan listo para cortar.
        </p>
      </div>

      <ul className="divide-y divide-border/30">
        {PLAN.map((p, i) => {
          const open = abierto === i;
          return (
            <li key={p.t}>
              <button
                type="button"
                aria-expanded={open}
                onClick={() => tocar(i)}
                className="w-full flex items-center gap-4 py-4 min-h-[44px] text-left cursor-pointer"
              >
                <span
                  className={`w-6 h-6 rounded-full flex items-center justify-center shrink-0 transition-colors duration-200 ${
                    vistos[i] ? 'bg-dark' : 'bg-cream'
                  }`}
                  style={{ outline: vistos[i] ? 'none' : '1px solid hsl(var(--border))' }}
                >
                  <Heart
                    size={11}
                    strokeWidth={2}
                    className={`transition-opacity duration-200 ${vistos[i] ? 'opacity-100' : 'opacity-0'}`}
                    style={{ color: 'hsl(var(--cream))' }}
                    fill="currentColor"
                  />
                </span>
                <span
                  className="flex-1 font-display text-dark leading-snug"
                  style={{ fontSize: 'clamp(1.02rem, 2.8vw, 1.25rem)', fontWeight: 400 }}
                >
                  {p.t}
                </span>
                <ChevronDown
                  size={16}
                  strokeWidth={1.6}
                  className={`shrink-0 text-dark/40 transition-transform duration-300 ${open ? 'rotate-180' : ''}`}
                />
              </button>
              <AnimatePresence initial={false}>
                {open && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease }}
                    className="overflow-hidden"
                  >
                    <p className="pl-10 pb-4 pr-2 text-sm text-dark/65 leading-relaxed">{p.d}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </li>
          );
        })}
      </ul>

      <div className="min-h-[1.6rem] mt-2" aria-live="polite">
        <AnimatePresence>
          {cantidad === PLAN.length && (
            <motion.p
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3, ease }}
              className="text-sm font-bold text-dark text-center"
            >
              Plan listo: ahora sí, a cortar.
            </motion.p>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

/* ── Consumo de tela: las mismas 4 piezas, separadas o encastradas ── */

const MK = 0.34;
const SUELTO = [63, 163, 263, 363];
const ENCASTRE = [63, 119, 175, 231];

function MesaDeCorte() {
  const [ref, revealed] = useRevealOnScroll<HTMLDivElement>();
  const [plan, setPlan] = useState(false);
  const tocado = useRef(false);

  // Demostración única: las piezas se encastran solas hasta que la persona elige
  useEffect(() => {
    if (!revealed) return;
    const t = setTimeout(() => {
      if (!tocado.current) setPlan(true);
    }, 1300);
    return () => clearTimeout(t);
  }, [revealed]);

  const xs = plan ? ENCASTRE : SUELTO;
  const fin = xs[3] + 127 * MK + 6;
  const ancho = fin - 16;

  return (
    <div ref={ref} className="bg-white px-4 py-7 sm:px-8" style={OUTLINE}>
      <div className="flex justify-center mb-5">
        <div
          className="relative grid grid-cols-2 p-1 bg-cream rounded-full"
          style={{ outline: '1px solid hsl(var(--border) / 0.8)' }}
          role="group"
          aria-label="Ubicación de las piezas sobre la tela"
        >
          {[false, true].map((v) => (
            <button
              key={String(v)}
              type="button"
              aria-pressed={plan === v}
              onClick={() => {
                tocado.current = true;
                setPlan(v);
              }}
              className={`relative z-10 px-4 sm:px-5 h-10 rounded-full text-xs font-bold uppercase tracking-widest cursor-pointer transition-colors duration-200 ${
                plan === v ? 'text-cream' : 'text-dark/60'
              }`}
            >
              {plan === v && (
                <motion.span
                  layoutId="m19-mesa"
                  className="absolute inset-0 -z-10 rounded-full bg-dark"
                  transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                />
              )}
              {v ? 'Encastradas' : 'Separadas'}
            </button>
          ))}
        </div>
      </div>

      <svg
        viewBox="0 0 420 170"
        fill="none"
        style={{ width: '100%', maxWidth: 520, height: 'auto', display: 'block', margin: '0 auto' }}
        role="img"
        aria-label={plan ? 'Cuatro árboles encastrados sobre la tela: se usa menos largo' : 'Cuatro árboles separados sobre la tela: se usa más largo'}
      >
        <Estampas p="m19-mesa" escala={0.6} />
        {/* Tela usada */}
        <motion.rect
          x="16"
          y="28"
          height="104"
          fill={CRUDO}
          stroke={INK}
          strokeWidth="1"
          initial={{ width: SUELTO[3] + 127 * MK + 6 - 16 }}
          animate={{ width: ancho }}
          transition={{ type: 'spring', stiffness: 90, damping: 18 }}
        />
        <line x1="16" y1="28" x2="410" y2="28" stroke={INK} strokeWidth="0.8" strokeDasharray="3 3" opacity="0.35" />
        <text x="20" y="20" fontSize="10" fontFamily="sans-serif" fill={INK} opacity="0.5">
          orillo · el sentido del hilo va a lo largo →
        </text>

        {xs.map((x, i) => (
          <motion.g
            key={i}
            initial={{ x: SUELTO[i] }}
            animate={{ x }}
            transition={{ type: 'spring', stiffness: 110, damping: 17, delay: i * 0.06 }}
          >
            <path
              d={i % 2 === 0 ? arbol(0, 120, MK) : arbol(0, 40, MK, true)}
              fill={fillEstampa('m19-mesa', 'grid')}
              stroke={INK}
              strokeWidth="1.1"
              strokeLinejoin="round"
            />
          </motion.g>
        ))}

        {/* Largo de tela */}
        <motion.line
          x1="16"
          y1="150"
          y2="150"
          stroke={ACCENT}
          strokeWidth="1.4"
          initial={{ x2: SUELTO[3] + 127 * MK + 6 }}
          animate={{ x2: fin }}
          transition={{ type: 'spring', stiffness: 90, damping: 18 }}
        />
        <line x1="16" y1="145" x2="16" y2="155" stroke={ACCENT} strokeWidth="1.4" />
        <motion.line
          y1="145"
          y2="155"
          stroke={ACCENT}
          strokeWidth="1.4"
          initial={{ x1: SUELTO[3] + 127 * MK + 6, x2: SUELTO[3] + 127 * MK + 6 }}
          animate={{ x1: fin, x2: fin }}
          transition={{ type: 'spring', stiffness: 90, damping: 18 }}
        />
        <text x="22" y="166" fontSize="10" fontFamily="serif" fill={ACCENT}>
          largo de tela que usás
        </text>
      </svg>

      <p className="mt-4 text-center text-sm text-dark/65 leading-relaxed max-w-md mx-auto" aria-live="polite">
        {plan
          ? 'Encastradas, una para arriba y otra para abajo: las mismas piezas ocupan bastante menos tela.'
          : 'Separadas, sin pensar el lugar de cada una: sobra tela entre pieza y pieza.'}
      </p>
    </div>
  );
}

/* ── En serie vs. hecho a mano ── */

const HECHOS: { e: Estampa; mono: string }[] = [
  { e: 'grid', mono: BOW },
  { e: 'rayas', mono: BROWN },
  { e: 'lunares', mono: BOW },
  { e: 'ondas', mono: BOW },
  { e: 'vichy', mono: PINE },
];

function SerieVsMano() {
  const [ref, revealed] = useRevealOnScroll<HTMLDivElement>();
  const filas = [
    { titulo: 'Producido en serie', nota: 'todos iguales', mano: false },
    { titulo: 'Hecho a mano', nota: 'cada uno, único', mano: true },
  ];

  return (
    <div ref={ref} className="grid gap-3 sm:grid-cols-2">
      {filas.map((f) => (
        <div key={f.titulo} className={`px-5 py-6 ${f.mano ? 'bg-dark text-cream' : 'bg-white'}`} style={f.mano ? undefined : OUTLINE}>
          <div className="flex items-baseline justify-between gap-3 mb-3">
            <p className={`text-xs tracking-[0.2em] uppercase font-bold ${f.mano ? 'text-cream/60' : 'text-dark/45'}`}>
              {f.titulo}
            </p>
            <p className={`font-display italic text-sm ${f.mano ? 'text-cream/70' : 'text-dark/50'}`}>{f.nota}</p>
          </div>
          <svg viewBox="0 0 300 92" fill="none" style={{ width: '100%', height: 'auto', display: 'block' }} aria-hidden="true">
            <Estampas p={`m19-sm-${f.mano ? 'a' : 'b'}`} escala={0.55} />
            {Array.from({ length: 5 }).map((_, i) => (
              <motion.g
                key={i}
                initial={{ opacity: 0 }}
                animate={{ opacity: revealed ? 1 : 0 }}
                transition={
                  f.mano
                    ? { duration: 0.5, delay: 0.4 + i * 0.16, ease }
                    : { duration: 0.2, delay: 0.25, ease: 'linear' }
                }
              >
                <path
                  d={arbol(32 + i * 59, 86, 0.3)}
                  fill={f.mano ? fillEstampa('m19-sm-a', HECHOS[i].e) : '#D9D4CB'}
                  stroke={f.mano ? '#00000055' : '#b9b2a6'}
                  strokeWidth="1"
                  strokeLinejoin="round"
                />
                {f.mano && <Mono x={32 + i * 59} y={27} s={0.55} color={HECHOS[i].mono} />}
              </motion.g>
            ))}
          </svg>
        </div>
      ))}
    </div>
  );
}

/* ── Identidad visual: el mismo árbol con otra personalidad ── */

function Identidad() {
  const [sel, setSel] = useState(IDENTIDADES[0].key);
  const actual = IDENTIDADES.find((x) => x.key === sel) ?? IDENTIDADES[0];

  return (
    <div className="grid gap-5 sm:grid-cols-2 sm:items-center">
      <div className="bg-white px-3 py-6 sm:px-5" style={OUTLINE}>
        <svg
          viewBox="0 0 300 250"
          fill="none"
          style={{ width: '100%', maxWidth: 320, height: 'auto', display: 'block', margin: '0 auto' }}
          role="img"
          aria-label={`Árbol de navidad con identidad ${actual.nombre.toLowerCase()}: ${actual.sensacion.toLowerCase()}`}
        >
          <Estampas p="m19-id" />
          <defs>
            <clipPath id="m19-id-izq">
              <rect x="0" y="0" width="150" height="250" />
            </clipPath>
            <clipPath id="m19-id-der">
              <rect x="150" y="0" width="150" height="250" />
            </clipPath>
          </defs>
          {IDENTIDADES.map((idt) => (
            <motion.g
              key={idt.key}
              initial={false}
              animate={{ opacity: idt.key === sel ? 1 : 0 }}
              transition={{ duration: 0.45, ease }}
            >
              <path d={arbol(150, 232, 0.88)} fill={fillEstampa('m19-id', idt.izq)} clipPath="url(#m19-id-izq)" />
              <path d={arbol(150, 232, 0.88)} fill={fillEstampa('m19-id', idt.der)} clipPath="url(#m19-id-der)" />
              <path d={arbol(150, 232, 0.88)} stroke={INK} strokeWidth="1.4" strokeLinejoin="round" />
              <line x1="150" y1="58" x2="150" y2="230" stroke={INK} strokeWidth="1" opacity="0.4" />
              <Mono x={150} y={58} s={1.7} color={idt.mono} />
            </motion.g>
          ))}
        </svg>
      </div>

      <div>
        <p className="text-xs tracking-[0.2em] uppercase font-bold text-dark/45 mb-3">Elegí una identidad</p>
        <div className="grid grid-cols-2 gap-2" role="group" aria-label="Identidades visuales">
          {IDENTIDADES.map((idt) => {
            const on = sel === idt.key;
            return (
              <motion.button
                key={idt.key}
                type="button"
                aria-pressed={on}
                onClick={() => setSel(idt.key)}
                whileTap={{ scale: 0.97 }}
                transition={{ type: 'spring', stiffness: 420, damping: 28 }}
                className={`px-4 py-3 min-h-[60px] text-left cursor-pointer transition-colors duration-200 ${
                  on ? 'bg-dark text-cream' : 'bg-white text-dark'
                }`}
                style={{ outline: on ? '1px solid hsl(var(--dark))' : '1px solid hsl(var(--border) / 0.7)' }}
              >
                <span className="flex gap-1 mb-1.5" aria-hidden="true">
                  {idt.paleta.map((c) => (
                    <span key={c} className="w-3.5 h-3.5 rounded-full" style={{ background: c, outline: '1px solid #00000022' }} />
                  ))}
                </span>
                <span className="block font-body text-sm leading-snug">{idt.nombre}</span>
              </motion.button>
            );
          })}
        </div>

        <div className="mt-5 min-h-[3.2rem]" aria-live="polite">
          <AnimatePresence mode="wait" initial={false}>
            <motion.p
              key={actual.key}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.22, ease }}
              className="flex items-start gap-2.5 text-sm text-dark/70 leading-relaxed"
            >
              <Sparkles size={16} strokeWidth={1.6} className="shrink-0 mt-0.5 text-dark/45" />
              <span>
                Mismo molde, otra sensación: <span className="font-display italic text-dark">{actual.sensacion.toLowerCase()}</span>.
              </span>
            </motion.p>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}

/* ── Moodboard: cada elemento suma una pieza al tablero ── */

const GRID_CSS = `linear-gradient(${RED_LINE} 1px, transparent 1px) 0 0 / 12px 12px, linear-gradient(90deg, ${RED_LINE} 1px, ${PINK} 1px) 0 0 / 12px 12px`;
const LUNARES_CSS = `radial-gradient(#1a1a1a 1.8px, ${CRUDO} 2.2px) 0 0 / 11px 11px`;
const RAYAS_CSS = `repeating-linear-gradient(90deg, ${BORDO} 0 6px, ${PINK} 6px 12px)`;

function Cinta() {
  return (
    <span
      aria-hidden="true"
      className="absolute left-1/2 -top-2 -translate-x-1/2 w-10 h-4"
      style={{ background: 'rgba(245, 240, 232, 0.85)', outline: '1px solid #00000010', transform: 'translateX(-50%) rotate(-3deg)' }}
    />
  );
}

function Pieza({
  on,
  style,
  rot,
  delay = 0,
  children,
}: {
  on: boolean;
  style: CSSProperties;
  rot: number;
  delay?: number;
  children: ReactNode;
}) {
  return (
    <motion.div
      className="absolute"
      style={style}
      initial={false}
      animate={on ? { opacity: 1, scale: 1, rotate: rot, y: 0 } : { opacity: 0, scale: 0.7, rotate: rot * 3, y: 14 }}
      transition={{ type: 'spring', stiffness: 260, damping: 20, delay }}
    >
      {children}
    </motion.div>
  );
}

function Moodboard() {
  const [ref, revealed] = useRevealOnScroll<HTMLDivElement>();
  const reduce = useReducedMotion();
  // Con "reducir movimiento" el tablero arranca completo, sin la demostración
  const [sel, setSel] = useState<Record<MoodKey, boolean>>(() => {
    const v = Boolean(reduce);
    return { imagen: v, paleta: v, telas: v, estampados: v, producto: v };
  });
  const tocado = useRef(false);
  const cantidad = Object.values(sel).filter(Boolean).length;

  // Demostración: el tablero se arma solo, pieza por pieza, hasta que la persona toca algo
  useEffect(() => {
    if (!revealed || reduce) return;
    const timers = MOOD.map((m, i) =>
      setTimeout(() => {
        if (!tocado.current) setSel((s) => ({ ...s, [m.key]: true }));
      }, 500 + i * 450),
    );
    return () => timers.forEach(clearTimeout);
  }, [revealed, reduce]);

  const toggle = (k: MoodKey) => {
    tocado.current = true;
    setSel((s) => ({ ...s, [k]: !s[k] }));
  };

  return (
    <div ref={ref} className="grid gap-5 sm:grid-cols-[1.1fr_1fr] sm:items-center">
      <div
        className="relative overflow-hidden"
        style={{ aspectRatio: '4 / 3.4', background: '#EDE6DA', outline: '1px solid hsl(var(--border) / 0.5)' }}
        aria-hidden="true"
      >
        <AnimatePresence>
          {cantidad === 0 && (
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 flex items-center justify-center font-display italic text-dark/35 text-lg"
            >
              Tu moodboard
            </motion.p>
          )}
        </AnimatePresence>

        <Pieza on={sel.imagen} rot={-4} style={{ left: '6%', top: '8%', width: '42%' }}>
          <div className="relative bg-white p-1.5 shadow-sm">
            <Cinta />
            <img src="/modulo19/portadapractica2.jpg" alt="" className="w-full aspect-square object-cover" />
          </div>
        </Pieza>

        <Pieza on={sel.paleta} rot={3} style={{ right: '7%', top: '9%', width: '34%' }}>
          <div className="relative bg-white p-2 shadow-sm">
            <Cinta />
            <div className="grid grid-cols-4 gap-1">
              {[PINK, BORDO, RED_LINE, CRUDO].map((c) => (
                <span key={c} className="block aspect-[1/1.6]" style={{ background: c, outline: '1px solid #00000014' }} />
              ))}
            </div>
            <p className="text-[9px] uppercase tracking-[0.14em] text-dark/50 mt-1.5">paleta</p>
          </div>
        </Pieza>

        <Pieza on={sel.telas} rot={-7} style={{ left: '10%', bottom: '8%', width: '26%' }}>
          <div className="relative">
            <span className="block aspect-square shadow-sm" style={{ background: GRID_CSS }} />
            <span
              className="absolute -right-5 -bottom-3 block w-3/4 aspect-square shadow-sm"
              style={{ background: RAYAS_CSS, transform: 'rotate(12deg)' }}
            />
          </div>
        </Pieza>

        <Pieza on={sel.estampados} rot={5} style={{ left: '46%', bottom: '10%', width: '18%' }}>
          <span className="block aspect-square rounded-full shadow-sm" style={{ background: LUNARES_CSS, outline: '1px solid #00000014' }} />
        </Pieza>

        <Pieza on={sel.producto} rot={-2} style={{ right: '6%', bottom: '7%', width: '30%' }}>
          <div className="relative bg-white p-1.5 shadow-sm">
            <Cinta />
            <img src="/modulo19/arboles-rosa-verde.jpg" alt="" className="w-full aspect-[4/5] object-cover" />
          </div>
        </Pieza>
      </div>

      <ul className="space-y-2" aria-label="Qué reunir para el moodboard">
        {MOOD.map((m) => {
          const on = sel[m.key];
          return (
            <li key={m.key}>
              <motion.button
                type="button"
                aria-pressed={on}
                onClick={() => toggle(m.key)}
                whileTap={{ scale: 0.98 }}
                transition={{ type: 'spring', stiffness: 420, damping: 28 }}
                className={`w-full flex items-center gap-3 px-4 py-3 min-h-[48px] text-left cursor-pointer transition-colors duration-200 ${
                  on ? 'bg-dark text-cream' : 'bg-white text-dark'
                }`}
                style={{ outline: on ? '1px solid hsl(var(--dark))' : '1px solid hsl(var(--border) / 0.7)' }}
              >
                <span
                  className={`w-5 h-5 rounded-full flex items-center justify-center shrink-0 transition-colors duration-200 ${
                    on ? 'bg-cream text-dark' : 'bg-cream'
                  }`}
                  style={{ outline: on ? 'none' : '1px solid hsl(var(--border))' }}
                >
                  <Heart size={10} strokeWidth={2} fill="currentColor" className={`transition-opacity duration-150 ${on ? 'opacity-100' : 'opacity-0'}`} style={{ color: ACCENT }} />
                </span>
                <span className="font-body text-sm leading-snug">{m.label}</span>
              </motion.button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

/* ── Pensar en el conjunto: productos distintos con un mismo lenguaje ── */

function Casita({ x, fill }: { x: number; fill: string }) {
  return (
    <g>
      <path d={`M${x - 28} 120 V62 L${x} 36 L${x + 28} 62 V120 Z`} fill={fill} stroke={INK} strokeWidth="1.2" strokeLinejoin="round" />
      <rect x={x - 8} y="94" width="16" height="26" fill="#ffffff" fillOpacity="0.55" stroke={INK} strokeWidth="0.8" />
    </g>
  );
}

function Conjunto() {
  const [unido, setUnido] = useState(true);
  const sueltos = ['#5B8BD9', '#F2C94C', '#3FA36B', '#A274D6'];

  return (
    <div className="bg-white px-4 py-7 sm:px-8" style={OUTLINE}>
      <svg
        viewBox="0 0 400 140"
        fill="none"
        style={{ width: '100%', maxWidth: 520, height: 'auto', display: 'block', margin: '0 auto' }}
        role="img"
        aria-label={unido ? 'Cuatro productos con la misma paleta y estampados que se repiten' : 'Cuatro productos sin relación entre sí'}
      >
        <Estampas p="m19-conj" escala={0.7} />
        {[true, false].map((modo) => {
          const f = (i: number, e: Estampa) => (modo ? fillEstampa('m19-conj', e) : sueltos[i]);
          const mono = (i: number) => (modo ? BOW : ['#E2504C', '#3B6FE0', '#F28C28', '#2E2E2E'][i]);
          return (
            <motion.g key={String(modo)} initial={false} animate={{ opacity: unido === modo ? 1 : 0 }} transition={{ duration: 0.45, ease }}>
              {/* Árbol */}
              <path d={arbol(55, 122, 0.36)} fill={f(0, 'grid')} stroke={INK} strokeWidth="1.1" strokeLinejoin="round" />
              <Mono x={55} y={52} s={0.7} color={mono(0)} />
              {/* Bolsita casita */}
              <Casita x={150} fill={f(1, 'rayas')} />
              <Mono x={150} y={44} s={0.6} color={mono(1)} />
              {/* Almohadón */}
              <rect x="210" y="56" width="66" height="64" rx="10" fill={f(2, 'lunares')} stroke={INK} strokeWidth="1.2" />
              <Mono x={243} y={60} s={0.6} color={mono(2)} />
              {/* Estrella colgante */}
              <line x1="345" y1="14" x2="345" y2="44" stroke={INK} strokeWidth="1" />
              <path
                d="M345 44 L355 70 L383 72 L361 89 L369 116 L345 100 L321 116 L329 89 L307 72 L335 70 Z"
                fill={f(3, 'ondas')}
                stroke={INK}
                strokeWidth="1.2"
                strokeLinejoin="round"
              />
              <Mono x={345} y={40} s={0.55} color={mono(3)} />
            </motion.g>
          );
        })}
      </svg>

      <div className="mt-5 flex justify-center">
        <div
          className="relative grid grid-cols-2 p-1 bg-cream rounded-full"
          style={{ outline: '1px solid hsl(var(--border) / 0.8)' }}
          role="group"
          aria-label="Ver los productos con o sin lenguaje común"
        >
          {[false, true].map((v) => (
            <button
              key={String(v)}
              type="button"
              aria-pressed={unido === v}
              onClick={() => setUnido(v)}
              className={`relative z-10 px-4 sm:px-5 h-10 rounded-full text-xs font-bold uppercase tracking-widest cursor-pointer transition-colors duration-200 ${
                unido === v ? 'text-cream' : 'text-dark/60'
              }`}
            >
              {unido === v && (
                <motion.span
                  layoutId="m19-conjunto"
                  className="absolute inset-0 -z-10 rounded-full bg-dark"
                  transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                />
              )}
              {v ? 'Colección' : 'Sueltos'}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ── Destellos suaves de fondo en el hero ── */

const DESTELLOS = Array.from({ length: 12 }).map((_, i) => ({
  left: (i * 41 + 7) % 96,
  top: (i * 29 + 11) % 88,
  size: 8 + (i % 3) * 4,
  delay: (i % 6) * 0.7,
}));

function Destellos() {
  return (
    <div aria-hidden="true" className="absolute inset-0 pointer-events-none">
      {DESTELLOS.map((d, i) => (
        <motion.svg
          key={i}
          viewBox="-8 -8 16 16"
          className="absolute"
          style={{ left: `${d.left}%`, top: `${d.top}%`, width: d.size, height: d.size }}
          initial={{ opacity: 0, scale: 0.6 }}
          animate={{ opacity: [0, 0.55, 0], scale: [0.6, 1, 0.6] }}
          transition={{ duration: 3.6, delay: d.delay, repeat: Infinity, ease: 'easeInOut' }}
        >
          <path d="M0 -7 L1.8 -1.8 L7 0 L1.8 1.8 L0 7 L-1.8 1.8 L-7 0 L-1.8 -1.8 Z" fill={ACCENT} />
        </motion.svg>
      ))}
    </div>
  );
}

export function Module19() {
  const { scrollY } = useScroll();
  const watermarkY = useTransform(scrollY, [0, 700], [0, 120]);
  const watermarkOpacity = useTransform(scrollY, [0, 520], [0.035, 0.012]);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="w-full font-body text-dark overflow-hidden bg-cream pb-32">

        {/* ── Hero ── */}
        <section className="relative z-10 bg-cream min-h-[85vh] flex flex-col justify-center items-center text-center space-y-12 py-20 px-6">
          <motion.div
            aria-hidden="true"
            className="absolute inset-0 flex items-center justify-center pointer-events-none select-none overflow-hidden"
            style={{ y: watermarkY, opacity: watermarkOpacity }}
          >
            <span
              className="font-display text-dark leading-none"
              style={{ fontSize: 'clamp(9rem, 28vw, 22rem)', fontWeight: 700 }}
            >
              XIX
            </span>
          </motion.div>
          <Destellos />

          <div className="relative space-y-4 max-w-3xl pt-16">
            <p className="text-xs tracking-[0.2em] uppercase font-bold text-dark">Módulo XIX</p>
            <h1
              className="font-display text-dark leading-tight pb-2"
              style={{ fontSize: 'clamp(2.1rem, 9vw, 4.5rem)' }}
            >
              La magia de crear<br />
              <span className="italic text-dark font-normal block mt-2">con nuestras propias manos</span>
            </h1>
            <p className="font-body text-sm text-dark/60 leading-relaxed max-w-sm mx-auto">
              De la teoría a la práctica: un árbol de navidad hecho por vos.
            </p>
          </div>

          <figure className="relative w-full max-w-md mx-auto">
            <motion.div
              className="relative w-full overflow-hidden"
              style={{ aspectRatio: '4/5' }}
              initial={{ clipPath: 'inset(0 100% 0 0)', opacity: 0.35 }}
              animate={{ clipPath: 'inset(0 0% 0 0)', opacity: 1 }}
              transition={{ duration: 1, delay: 0.15, ease }}
            >
              <motion.img
                src="/modulo19/portadateoria.jpg"
                alt="Árbol de navidad de tela vichy roja y blanca con un moño de terciopelo verde, sobre una mesa de madera"
                className="w-full h-full object-cover"
                initial={{ scale: 1.08 }}
                animate={{ scale: 1 }}
                transition={{ duration: 1.5, delay: 0.15, ease }}
              />
            </motion.div>
            <motion.figcaption
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.9, ease }}
              className="mt-3 text-xs text-dark/45 italic"
            >
              Un pedazo de tela, un molde y un moño: el árbol de la práctica.
            </motion.figcaption>
          </figure>

          <div className="grid grid-cols-3 gap-8 w-full max-w-2xl border-t border-border/40 pt-8 mt-12 text-sm uppercase tracking-widest text-dark">
            <div><span className="block text-dark font-bold mb-1">Modalidad</span>Presencial</div>
            <div><span className="block text-dark font-bold mb-1">Cupos</span>5 personas</div>
            <div><span className="block text-dark font-bold mb-1">Duración</span>3 horas</div>
          </div>
        </section>

        {/* ── Intro ── */}
        <section className="bg-cream px-6 py-10">
          <div className="max-w-2xl mx-auto space-y-5">
            <Rise>
              <p className="text-lg text-dark leading-relaxed">
                Hay algo especial en transformar un pedazo de tela en un objeto único. Elegir los colores, combinar
                texturas, imaginar una forma y ver cómo, puntada a puntada, una idea comienza a tomar vida.
              </p>
            </Rise>
            <Rise delay={0.12}>
              <p className="font-display italic text-dark text-xl leading-snug" style={{ fontWeight: 400 }}>
                Puntada a puntada, una idea toma vida.
              </p>
            </Rise>
          </div>
        </section>

        {/* ── 01 · Planificar ── */}
        <section className="bg-cream px-6 py-14">
          <div className="max-w-2xl mx-auto">
            <SectionHead eyebrow="Antes de cortar la primera tela" lines={['Antes de coser,', 'hay que planificar']} size="md" />
            <Rise>
              <Planificador />
            </Rise>

            <Rise className="mt-10">
              <p className="text-xs tracking-[0.2em] uppercase font-bold text-dark/40 text-center mb-2">Consumo de tela</p>
              <p className="text-center text-sm text-dark/65 leading-relaxed max-w-lg mx-auto mb-6">
                Las cuatro piezas del árbol, sobre la tela. Compará cuánto largo usás según cómo las acomodes.
              </p>
              <MesaDeCorte />
            </Rise>
          </div>
        </section>

        {/* ── 02 · Regalar algo hecho a mano ── */}
        <section className="bg-cream px-6 py-14">
          <div className="max-w-3xl mx-auto">
            <SectionHead eyebrow="Más allá de lo material" lines={['El valor de regalar', 'algo hecho a mano']} size="md" />
            <Rise>
              <p className="text-center text-sm text-dark/65 leading-relaxed max-w-lg mx-auto mb-8">
                Hay regalos que llevan tiempo, dedicación y una intención especial detrás de cada detalle. A
                diferencia de un objeto producido en serie, una pieza artesanal lleva las huellas de quien la creó.
              </p>
            </Rise>
            <Rise>
              <SerieVsMano />
            </Rise>
            <div className="mt-6 grid gap-3 sm:grid-cols-3">
              {DETALLES.map((d, i) => (
                <Rise key={d} delay={i * 0.08}>
                  <div className="h-full bg-white px-5 py-5 flex items-start gap-3" style={OUTLINE}>
                    <Heart size={16} strokeWidth={1.6} className="shrink-0 mt-0.5" style={{ color: ACCENT }} />
                    <p className="font-body text-sm text-dark/80 leading-relaxed">{d}</p>
                  </div>
                </Rise>
              ))}
            </div>
          </div>
        </section>

        <CintaDivider label="Identidad visual" />

        {/* ── 03 · Identidad visual ── */}
        <section className="bg-cream px-6 py-14">
          <div className="max-w-3xl mx-auto">
            <SectionHead
              eyebrow="Armonía entre colores, texturas y detalles"
              lines={['Una identidad', 'para cada proyecto']}
              size="md"
            />
            <div className="max-w-2xl mx-auto space-y-4 mb-8">
              <Rise>
                <p className="text-center text-sm text-dark/65 leading-relaxed">
                  La identidad visual es el conjunto de elementos que le dan personalidad a una creación: los colores,
                  las telas, las texturas, los estampados y los pequeños detalles decorativos trabajan juntos para
                  transmitir una idea y generar una sensación.
                </p>
              </Rise>
              <Rise delay={0.08}>
                <p className="text-center text-sm text-dark/65 leading-relaxed">
                  Dos personas pueden hacer el mismo producto y obtener resultados completamente distintos. Probalo:
                </p>
              </Rise>
            </div>
            <Rise>
              <Identidad />
            </Rise>
            <Rise className="mt-8 bg-dark text-cream px-7 py-7 text-center" delay={0.1}>
              <p className="text-xs tracking-[0.2em] uppercase font-bold text-cream/40 mb-3">Antes de cortar</p>
              <p
                className="font-display italic text-cream leading-snug"
                style={{ fontSize: 'clamp(1.15rem, 3.2vw, 1.7rem)', fontWeight: 400 }}
              >
                Pensá qué querés transmitir<br />con tu creación.
              </p>
            </Rise>
          </div>
        </section>

        {/* ── 04 · Moodboard ── */}
        <section className="bg-cream px-6 py-14">
          <div className="max-w-3xl mx-auto">
            <SectionHead eyebrow="Un tablero de inspiración" lines={['Crear un moodboard', 'antes de coser']} size="md" />
            <Rise>
              <p className="text-center text-sm text-dark/65 leading-relaxed max-w-lg mx-auto mb-8">
                Un moodboard reúne imágenes, colores, telas y referencias para definir la dirección estética de un
                proyecto. Podés armarlo con recortes de revistas, fotos, muestras de tela o imágenes digitales.
                Antes de empezar, reuní:
              </p>
            </Rise>
            <Rise>
              <Moodboard />
            </Rise>
            <Rise className="mt-8" delay={0.1}>
              <p
                className="font-display italic text-dark text-center leading-snug max-w-xl mx-auto"
                style={{ fontSize: 'clamp(1.1rem, 3vw, 1.5rem)', fontWeight: 400 }}
              >
                Ves las combinaciones antes de cortar, y decidir se vuelve mucho más fácil.
              </p>
            </Rise>
          </div>
        </section>

        {/* ── 05 · Pensar en el conjunto ── */}
        <section className="bg-cream px-6 py-14">
          <div className="max-w-2xl mx-auto">
            <SectionHead eyebrow="Una misma colección" lines={['Pensar en', 'el conjunto']} />
            <Rise>
              <p className="text-center text-sm text-dark/65 leading-relaxed max-w-lg mx-auto mb-8">
                Si vas a hacer varios productos para una misma colección, tiene que haber una conexión visual entre
                ellos. Aunque cada uno cumpla una función distinta, todos forman parte de una misma propuesta.
              </p>
            </Rise>
            <Rise>
              <Conjunto />
            </Rise>
            <div className="mt-4 grid gap-px sm:grid-cols-3" style={{ background: 'hsl(var(--border) / 0.3)' }}>
              {CONJUNTO_CLAVES.map((c, i) => (
                <motion.div
                  key={c}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-20px' }}
                  transition={{ duration: 0.5, delay: i * 0.08, ease }}
                  className="bg-cream px-5 py-5 text-center"
                >
                  <p className="font-body text-sm text-dark leading-snug">{c}</p>
                </motion.div>
              ))}
            </div>
            <Rise className="mt-6 bg-dark text-cream px-7 py-7 text-center" delay={0.1}>
              <p
                className="font-display italic text-cream leading-snug"
                style={{ fontSize: 'clamp(1.15rem, 3.2vw, 1.7rem)', fontWeight: 400 }}
              >
                No hace falta que sean idénticos.
              </p>
              <p className="text-cream/70 text-sm leading-relaxed mt-3 max-w-md mx-auto">
                La idea es que compartan un lenguaje visual que permita reconocerlos como parte de una colección.
              </p>
            </Rise>
          </div>
        </section>

        <CintaDivider label="Para cerrar" />

        {/* ── Cierre ── */}
        <section className="bg-cream px-6 pt-6 pb-6">
          <div className="max-w-2xl mx-auto text-center space-y-5">
            <Rise>
              <p className="text-base text-dark/70 leading-relaxed">
                Planificar el corte, elegir una identidad, armar el moodboard y pensar en el conjunto: así un
                árbol de tela se convierte en un regalo con historia.
              </p>
            </Rise>
            <Rise delay={0.12} className="flex items-center justify-center gap-3">
              <Heart size={19} strokeWidth={1.6} className="shrink-0" style={{ color: ACCENT }} />
              <p
                className="font-display italic text-dark leading-snug"
                style={{ fontSize: 'clamp(1.2rem, 3.5vw, 1.8rem)', fontWeight: 400 }}
              >
                Hecho a mano, hecho con intención.
              </p>
            </Rise>
            <Rise delay={0.2} className="pt-3">
              <Link
                to="/module19/practica"
                className="group inline-flex items-center gap-2 bg-dark text-cream px-6 py-3 rounded-full text-xs font-bold uppercase tracking-widest transition-transform duration-150 active:scale-[0.97]"
              >
                Ir a la práctica
                <ArrowRight
                  size={14}
                  strokeWidth={2}
                  className="transition-transform duration-200 [@media(hover:hover)]:group-hover:translate-x-0.5"
                />
              </Link>
            </Rise>
          </div>
        </section>

        <CarruselModulo19Teoria />

        {/* Floating back to top */}
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="fixed bottom-6 right-6 z-[100] group flex items-center gap-0 bg-dark text-cream rounded-full shadow-lg h-10 px-3 transition-all duration-300 cursor-pointer active:scale-95"
          aria-label="Volver al inicio"
        >
          <span className="text-xs font-bold uppercase tracking-widest text-cream whitespace-nowrap overflow-hidden max-w-0 opacity-0 group-hover:max-w-[160px] group-hover:opacity-100 group-hover:mr-2 transition-all duration-300">
            Volver al inicio
          </span>
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="shrink-0">
            <path
              d="M8 12V4M4 8l4-4 4 4"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>

      </div>
    </MotionConfig>
  );
}
