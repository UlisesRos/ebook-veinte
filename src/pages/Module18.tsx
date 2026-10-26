import { useEffect, useRef, useState } from 'react';
import type { ComponentType, CSSProperties } from 'react';
import { Link } from 'react-router-dom';
import {
  AnimatePresence,
  animate,
  motion,
  MotionConfig,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'framer-motion';
import {
  ArrowRight,
  Check,
  Droplets,
  Flower2,
  Glasses,
  Grid3x3,
  Heart,
  Inbox,
  Layers,
  LayoutGrid,
  Scale,
  ShoppingBag,
  Sparkles,
  Sprout,
  Tag,
  UtensilsCrossed,
  WashingMachine,
  Wrench,
} from 'lucide-react';
import { useRevealOnScroll } from '../hooks/useRevealOnScroll';
import { CintaDivider, Rise, SectionHead } from '../components/ModuloUI';

const ease = [0.22, 1, 0.36, 1] as const;
const ACCENT = '#9B4B57';
const SEAM_COLOR = '#E0227C';
const FABRIC = '#F5F0E8';
const FABRIC_2 = '#EDE8DC';
const SAND = '#BFA98A';
const OCHRE = '#C8913F';
const ZIP_COLOR = '#6b7280';
const STAIN = '#A88A5A';
const INK = '#1a1a1a';

const OUTLINE: CSSProperties = { outline: '1px solid hsl(var(--border) / 0.5)' };

type IconCmp = ComponentType<{ size?: number; strokeWidth?: number; className?: string }>;

/* ── Datos ── */

const CRITERIOS: { label: string; texto: string; Icon: IconCmp }[] = [
  {
    label: 'Densidad del tejido',
    texto: 'Cuantos más hilos por centímetro, más firme es la tela y menos se deforma.',
    Icon: Grid3x3,
  },
  {
    label: 'Grosor',
    texto: 'Una tela con cuerpo sostiene la forma y aguanta mejor el uso diario.',
    Icon: Layers,
  },
  {
    label: 'Resistencia al lavado',
    texto: 'Fijate si destiñe, si encoge o si se deforma. Ante la duda, prelavala antes de cortar.',
    Icon: WashingMachine,
  },
  {
    label: 'Tipo de fibra',
    texto: 'Algodón, lino, sintéticas o mezclas: cada fibra se comporta distinto con el uso y el lavado.',
    Icon: Sprout,
  },
];

const USOS = [
  {
    key: 'mesa',
    pregunta: '¿Es para mesa diaria?',
    titulo: 'Uso intenso',
    Icon: UtensilsCrossed,
    tips: [
      'Telas resistentes y de trama cerrada.',
      'Que se laven fácil y sequen rápido.',
      'Colores y estampas que disimulen las manchas.',
    ],
  },
  {
    key: 'deco',
    pregunta: '¿Es decorativo?',
    titulo: 'Más libertad',
    Icon: Sparkles,
    tips: [
      'Podés priorizar textura, color y caída.',
      'Admite telas más delicadas.',
      'Si le va a dar el sol, ojo con los colores que se decoloran.',
    ],
  },
  {
    key: 'lavado',
    pregunta: '¿Va a lavarse seguido?',
    titulo: 'Que aguante el lavado',
    Icon: Droplets,
    tips: [
      'Fibras que no encojan ni se deformen.',
      'Prelavá la tela antes de cortar.',
      'Terminaciones firmes en las costuras internas.',
    ],
  },
] as const;
type UsoKey = (typeof USOS)[number]['key'];

const REPARACIONES = [
  {
    key: 'cierre',
    label: 'Cambiar el cierre',
    sub: 'en vez de tirar un neceser',
    antes: 'Se rompió el cierre.',
    despues: 'Cierre nuevo: el neceser sigue en uso.',
  },
  {
    key: 'costuras',
    label: 'Ajustar costuras',
    sub: '',
    antes: 'Se abrió una costura del lateral.',
    despues: 'Costura ajustada, como recién hecha.',
  },
  {
    key: 'manijas',
    label: 'Reforzar manijas',
    sub: '',
    antes: 'La manija se está soltando.',
    despues: 'Manija reforzada con una costura en cruz.',
  },
  {
    key: 'parche',
    label: 'Parche decorativo',
    sub: '',
    antes: 'Apareció un agujero.',
    despues: 'Un parche que encima suma diseño.',
  },
  {
    key: 'bordado',
    label: 'Bordado para cubrir una mancha',
    sub: '',
    antes: 'Una mancha que no sale.',
    despues: 'Una flor bordada justo encima.',
  },
] as const;
type ReparacionKey = (typeof REPARACIONES)[number]['key'];

const IDEAS: { label: string; texto: string; Icon: IconCmp }[] = [
  { label: 'Patchwork simple', texto: 'Cuadrados o tiras unidas: una tela nueva hecha de pedacitos.', Icon: LayoutGrid },
  { label: 'Bolsillos internos', texto: 'Un retazo lindo adentro de un bolso es una sorpresa.', Icon: Inbox },
  { label: 'Manijas combinadas', texto: 'Manijas de otra tela, para darle contraste.', Icon: ShoppingBag },
  { label: 'Apliques', texto: 'Formas recortadas y cosidas encima.', Icon: Flower2 },
  { label: 'Etiquetas textiles', texto: 'Tu marca en un pedacito de tela.', Icon: Tag },
  { label: 'Fundas pequeñas', texto: 'Para anteojos, celular o auriculares.', Icon: Glasses },
];

/* ── Lupa sobre la trama: de abierta a cerrada ── */

const LUPA = { cx: 150, cy: 100, r: 82 };

function TramaLupa() {
  const [ref, revealed] = useRevealOnScroll<HTMLDivElement>();
  const reduce = useReducedMotion();
  const [t, setT] = useState(0);
  const tocado = useRef(false);

  // Demostración única: la trama se cierra sola hasta que la persona toca el deslizador
  useEffect(() => {
    if (!revealed || reduce) return;
    const controls = animate(0, 1, {
      duration: 2,
      delay: 0.5,
      ease: [0.45, 0, 0.25, 1],
      onUpdate: (v) => {
        if (!tocado.current) setT(v);
      },
    });
    return () => controls.stop();
  }, [revealed, reduce]);

  const paso = 24 - t * 15;
  const hilo = paso * 0.62;
  const n = Math.ceil((LUPA.r * 2) / paso) + 2;
  const x0 = LUPA.cx - LUPA.r - paso;
  const y0 = LUPA.cy - LUPA.r - paso;
  const etiqueta = t < 0.34 ? 'Trama abierta' : t > 0.66 ? 'Trama cerrada' : 'Trama intermedia';
  const nota =
    t < 0.34
      ? 'Pocos hilos por centímetro: se deforma, se transparenta y se gasta antes.'
      : t > 0.66
        ? 'Muchos hilos por centímetro: más firme, más resistente y con más cuerpo.'
        : 'A medio camino: sirve para algunos usos, no para todos.';

  const cruces = [];
  for (let i = 0; i < n; i++) {
    for (let j = 0; j < n; j++) {
      if ((i + j) % 2 === 0) {
        cruces.push(
          <rect
            key={`${i}-${j}`}
            x={x0 + i * paso - hilo / 2}
            y={y0 + j * paso - hilo / 2 - 0.5}
            width={hilo}
            height={hilo + 1}
            fill={OCHRE}
          />,
        );
      }
    }
  }

  return (
    <div ref={ref} className="bg-white px-5 py-7 sm:px-8" style={OUTLINE}>
      <p className="text-center font-display italic text-dark text-lg mb-2" aria-live="polite">
        {etiqueta}
      </p>
      <svg
        viewBox="0 0 300 206"
        fill="none"
        style={{ width: '100%', maxWidth: 360, height: 'auto', display: 'block', margin: '0 auto' }}
        role="img"
        aria-label={`Tejido visto con lupa: ${etiqueta.toLowerCase()}`}
      >
        <defs>
          <clipPath id="m18-lupa">
            <circle cx={LUPA.cx} cy={LUPA.cy} r={LUPA.r} />
          </clipPath>
        </defs>
        <g clipPath="url(#m18-lupa)">
          <rect x="0" y="0" width="300" height="206" fill="#ffffff" />
          {/* Trama: hilos horizontales */}
          {Array.from({ length: n }).map((_, j) => (
            <rect key={`h${j}`} x="0" y={y0 + j * paso - hilo / 2} width="300" height={hilo} fill={SAND} />
          ))}
          {/* Urdimbre: hilos verticales, que pasan por arriba y por abajo */}
          {Array.from({ length: n }).map((_, i) => (
            <rect key={`v${i}`} x={x0 + i * paso - hilo / 2} y="0" width={hilo} height="206" fill={OCHRE} opacity="0.35" />
          ))}
          {cruces}
        </g>
        <circle cx={LUPA.cx} cy={LUPA.cy} r={LUPA.r} stroke={INK} strokeWidth="2.4" />
        <line x1="210" y1="160" x2="246" y2="196" stroke={INK} strokeWidth="7" strokeLinecap="round" />
      </svg>

      <div className="mt-4 max-w-sm mx-auto">
        <input
          type="range"
          min={0}
          max={100}
          step={1}
          value={Math.round(t * 100)}
          onChange={(e) => {
            tocado.current = true;
            setT(Number(e.target.value) / 100);
          }}
          aria-label="Densidad del tejido, de trama abierta a trama cerrada"
          aria-valuetext={etiqueta}
          className="w-full h-11 cursor-pointer accent-dark"
        />
        <div className="flex justify-between text-[11px] uppercase tracking-[0.14em] text-dark/40 -mt-1">
          <span>Abierta</span>
          <span>Cerrada</span>
        </div>
      </div>
      <p className="mt-4 text-center text-sm text-dark/65 leading-relaxed min-h-[2.8rem] max-w-sm mx-auto">{nota}</p>
    </div>
  );
}

/* ── Lo barato puede salir caro: cuánto dura cada tela ── */

function Duracion() {
  const [ref, revealed] = useRevealOnScroll<HTMLDivElement>();
  const filas = [
    { label: 'Tela barata', fin: 0.3, nota: 'se gasta pronto' },
    { label: 'Tela de calidad', fin: 1, nota: 'acompaña por años' },
  ];

  return (
    <div className="bg-dark text-cream px-6 py-10 sm:px-10">
      <p className="text-xs tracking-[0.2em] uppercase font-bold text-cream/40 mb-4">Calidad vs. precio</p>
      <p
        className="font-display italic text-cream leading-snug"
        style={{ fontSize: 'clamp(1.4rem, 4.4vw, 2.2rem)', fontWeight: 400 }}
      >
        “Lo barato puede salir caro si dura poco.”
      </p>

      <div ref={ref} className="mt-9 pt-8 border-t border-cream/15 space-y-6">
        {filas.map((f, i) => (
          <div key={f.label}>
            <div className="flex items-baseline justify-between gap-3 mb-2">
              <span className="font-body text-sm text-cream">{f.label}</span>
              <motion.span
                initial={{ opacity: 0 }}
                animate={{ opacity: revealed ? 1 : 0 }}
                transition={{ duration: 0.4, delay: 0.9 + i * 0.5, ease }}
                className="font-display italic text-cream/60 text-sm"
              >
                {f.nota}
              </motion.span>
            </div>
            <div className="h-2.5 bg-cream/10 overflow-hidden" aria-hidden="true">
              <motion.div
                className="h-full origin-left"
                style={{
                  background: `repeating-linear-gradient(90deg, hsl(var(--cream)) 0 10px, hsl(var(--cream) / 0.55) 10px 14px)`,
                }}
                initial={{ scaleX: 0 }}
                animate={{ scaleX: revealed ? f.fin : 0 }}
                transition={{ duration: 1.1 + i * 0.5, delay: 0.25 + i * 0.25, ease }}
              />
            </div>
          </div>
        ))}
        <p className="text-[11px] uppercase tracking-[0.14em] text-cream/35">Usos y lavados antes de gastarse</p>
      </div>
    </div>
  );
}

/* ── Pensar en el uso real: cada pregunta cambia la elección ── */

function UsoReal() {
  const [sel, setSel] = useState<UsoKey>('mesa');
  const actual = USOS.find((u) => u.key === sel) ?? USOS[0];

  return (
    <div>
      <div className="grid gap-2 sm:grid-cols-3" role="group" aria-label="Preguntas sobre el uso real">
        {USOS.map((u) => {
          const on = sel === u.key;
          return (
            <motion.button
              key={u.key}
              type="button"
              aria-pressed={on}
              onClick={() => setSel(u.key)}
              whileTap={{ scale: 0.98 }}
              transition={{ type: 'spring', stiffness: 420, damping: 28 }}
              className={`flex items-center gap-3 px-4 py-4 min-h-[56px] text-left cursor-pointer transition-colors duration-200 ${
                on ? 'bg-dark text-cream' : 'bg-white text-dark'
              }`}
              style={{ outline: on ? '1px solid hsl(var(--dark))' : '1px solid hsl(var(--border) / 0.7)' }}
            >
              <u.Icon size={18} strokeWidth={1.6} className={`shrink-0 ${on ? 'text-cream/70' : 'text-dark/45'}`} />
              <span className="font-display italic leading-snug" style={{ fontSize: '1.08rem', fontWeight: 400 }}>
                {u.pregunta}
              </span>
            </motion.button>
          );
        })}
      </div>

      <div className="mt-3 bg-white px-6 py-6 sm:px-8 min-h-[13rem]" style={OUTLINE} aria-live="polite">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={actual.key}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.25, ease }}
          >
            <p className="text-xs tracking-[0.2em] uppercase font-bold text-dark/40 mb-3">{actual.titulo}</p>
            <ul className="space-y-3">
              {actual.tips.map((tip, i) => (
                <motion.li
                  key={tip}
                  initial={{ opacity: 0, x: -8 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.35, delay: 0.06 + i * 0.07, ease }}
                  className="flex items-start gap-3"
                >
                  <Check size={16} strokeWidth={1.9} className="shrink-0 mt-0.5" style={{ color: ACCENT }} />
                  <span className="font-body text-base text-dark/80 leading-snug">{tip}</span>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}

/* ── Reparar en vez de descartar: antes y después sobre el mismo bolso ── */

function ArteReparacion({ k, reparado }: { k: ReparacionKey; reparado: boolean }) {
  const fade = { duration: 0.4, ease };
  const antes = { opacity: reparado ? 0 : 1 };
  const despues = { opacity: reparado ? 1 : 0 };

  switch (k) {
    case 'cierre':
      return (
        <g>
          <motion.g animate={antes} transition={fade}>
            <line x1="80" y1="78" x2="136" y2="78" stroke={ZIP_COLOR} strokeWidth="5" strokeDasharray="3 2" />
            <line x1="156" y1="78" x2="220" y2="78" stroke={ZIP_COLOR} strokeWidth="5" strokeDasharray="3 2" />
            <path d="M136 78 L142 86 M156 78 L150 87" stroke={ZIP_COLOR} strokeWidth="2.2" strokeLinecap="round" />
            <rect x="196" y="84" width="13" height="13" rx="3" fill={ZIP_COLOR} transform="rotate(24 202 90)" />
          </motion.g>
          <motion.g animate={despues} transition={fade}>
            <line x1="80" y1="78" x2="220" y2="78" stroke={ACCENT} strokeWidth="5" strokeDasharray="3 2" />
            <rect x="204" y="71" width="14" height="14" rx="3" fill={ACCENT} />
          </motion.g>
        </g>
      );
    case 'costuras':
      return (
        <g>
          <motion.g animate={antes} transition={fade}>
            <rect x="77" y="132" width="7" height="40" fill="#ffffff" />
            <path d="M80 132 C70 138 86 144 74 150" stroke={INK} strokeWidth="1.1" strokeLinecap="round" />
            <path d="M80 172 C70 166 84 162 72 157" stroke={INK} strokeWidth="1.1" strokeLinecap="round" />
          </motion.g>
          <motion.g animate={despues} transition={fade}>
            <line x1="86" y1="84" x2="86" y2="204" stroke={SEAM_COLOR} strokeWidth="1.8" strokeDasharray="4 3" />
          </motion.g>
        </g>
      );
    case 'manijas':
      return (
        <g>
          <motion.g animate={antes} transition={fade}>
            <rect x="99" y="72" width="11" height="10" fill={FABRIC} />
            <path d="M104 74 C99 66 112 64 106 58" stroke={INK} strokeWidth="1.1" strokeLinecap="round" />
          </motion.g>
          <motion.g animate={despues} transition={fade}>
            {[104, 176].map((x) => (
              <g key={x}>
                <rect x={x - 7} y="80" width="14" height="14" stroke={ACCENT} strokeWidth="1.4" />
                <path d={`M${x - 7} 80 L${x + 7} 94 M${x + 7} 80 L${x - 7} 94`} stroke={ACCENT} strokeWidth="1.4" />
              </g>
            ))}
          </motion.g>
        </g>
      );
    case 'parche':
      return (
        <g>
          <motion.g animate={antes} transition={fade}>
            <path
              d="M168 140 C176 134 190 136 192 146 C194 156 184 164 174 162 C164 160 160 146 168 140 Z"
              fill="#ffffff"
              stroke={INK}
              strokeWidth="1"
              strokeDasharray="2 2"
            />
          </motion.g>
          <motion.g animate={despues} transition={fade}>
            <rect x="158" y="128" width="46" height="46" rx="5" fill={ACCENT} fillOpacity="0.22" />
            <rect
              x="162"
              y="132"
              width="38"
              height="38"
              rx="3"
              stroke={ACCENT}
              strokeWidth="1.3"
              strokeDasharray="3 2.5"
            />
            <path
              d="M181 160 C172 153 168 148 171 143 C173 140 178 140 181 144 C184 140 189 140 191 143 C194 148 190 153 181 160 Z"
              fill={ACCENT}
            />
          </motion.g>
        </g>
      );
    case 'bordado':
      return (
        <g>
          <motion.g animate={antes} transition={fade}>
            <path
              d="M112 112 C122 104 138 108 140 118 C142 130 128 136 118 132 C108 129 104 118 112 112 Z"
              fill={STAIN}
              opacity="0.45"
            />
          </motion.g>
          <motion.g animate={despues} transition={fade}>
            {[0, 60, 120, 180, 240, 300].map((a) => (
              <ellipse
                key={a}
                cx="125"
                cy="108"
                rx="6"
                ry="11"
                fill={ACCENT}
                fillOpacity="0.85"
                transform={`rotate(${a} 125 120)`}
              />
            ))}
            <circle cx="125" cy="120" r="5.5" fill="#F2E3B8" stroke={ACCENT} strokeWidth="1.2" />
          </motion.g>
        </g>
      );
    default:
      return null;
  }
}

function Reparaciones() {
  const [sel, setSel] = useState<ReparacionKey>('cierre');
  const [reparado, setReparado] = useState(false);
  const actual = REPARACIONES.find((o) => o.key === sel) ?? REPARACIONES[0];

  return (
    <div className="grid gap-5 sm:grid-cols-2 sm:items-center">
      <div className="bg-white px-3 py-6 sm:px-5" style={OUTLINE}>
        <svg
          viewBox="0 0 300 240"
          fill="none"
          style={{ width: '100%', maxWidth: 340, height: 'auto', display: 'block', margin: '0 auto' }}
          role="img"
          aria-label={`${actual.label}: ${reparado ? actual.despues : actual.antes}`}
        >
          {/* Manijas */}
          <path d="M104 78 C104 36 128 36 128 78" stroke={INK} strokeWidth="3" strokeLinecap="round" />
          <path d="M152 78 C152 36 176 36 176 78" stroke={INK} strokeWidth="3" strokeLinecap="round" />
          {/* Cuerpo */}
          <rect x="80" y="78" width="140" height="128" fill={FABRIC} stroke={INK} strokeWidth="1.6" />
          {sel !== 'cierre' && (
            <g>
              <line x1="80" y1="78" x2="220" y2="78" stroke={ZIP_COLOR} strokeWidth="5" strokeDasharray="3 2" />
              <rect x="204" y="71" width="14" height="14" rx="3" fill={ZIP_COLOR} />
            </g>
          )}
          <AnimatePresence mode="wait" initial={false}>
            <motion.g
              key={sel}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.18, ease }}
            >
              <ArteReparacion k={sel} reparado={reparado} />
            </motion.g>
          </AnimatePresence>
          <text x="150" y="228" textAnchor="middle" fontSize="11" fontFamily="serif" fill={reparado ? ACCENT : INK}>
            {reparado ? 'después' : 'antes'}
          </text>
        </svg>
      </div>

      <div>
        <ul className="space-y-2">
          {REPARACIONES.map((o) => {
            const on = sel === o.key;
            return (
              <li key={o.key}>
                <motion.button
                  type="button"
                  aria-pressed={on}
                  onClick={() => {
                    setSel(o.key);
                    setReparado(false);
                  }}
                  whileTap={{ scale: 0.98 }}
                  transition={{ type: 'spring', stiffness: 420, damping: 28 }}
                  className={`w-full flex items-center gap-3 px-4 py-3 min-h-[44px] text-left cursor-pointer transition-colors duration-200 ${
                    on ? 'bg-dark text-cream' : 'bg-white text-dark'
                  }`}
                  style={{ outline: on ? '1px solid hsl(var(--dark))' : '1px solid hsl(var(--border) / 0.7)' }}
                >
                  <Wrench size={15} strokeWidth={1.6} className={`shrink-0 ${on ? 'text-cream/70' : 'text-dark/40'}`} />
                  <span className="font-body text-sm leading-snug">
                    {o.label}
                    {o.sub && <span className={on ? 'text-cream/55' : 'text-dark/45'}> {o.sub}</span>}
                  </span>
                </motion.button>
              </li>
            );
          })}
        </ul>

        <div className="mt-5 flex items-center gap-3">
          <div
            className="relative grid grid-cols-2 p-1 bg-white rounded-full"
            style={{ outline: '1px solid hsl(var(--border) / 0.8)' }}
            role="group"
            aria-label="Ver antes o después de la reparación"
          >
            {[false, true].map((v) => (
              <button
                key={String(v)}
                type="button"
                aria-pressed={reparado === v}
                onClick={() => setReparado(v)}
                className={`relative z-10 px-5 h-10 rounded-full text-xs font-bold uppercase tracking-widest cursor-pointer transition-colors duration-200 ${
                  reparado === v ? 'text-cream' : 'text-dark/60'
                }`}
              >
                {reparado === v && (
                  <motion.span
                    layoutId="m18-antes-despues"
                    className="absolute inset-0 -z-10 rounded-full bg-dark"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                  />
                )}
                {v ? 'Después' : 'Antes'}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-4 min-h-[3rem]" aria-live="polite">
          <AnimatePresence mode="wait" initial={false}>
            <motion.p
              key={`${sel}-${reparado}`}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.22, ease }}
              className="flex items-start gap-2.5 text-sm text-dark/70 leading-relaxed"
            >
              <Sparkles size={16} strokeWidth={1.6} className="shrink-0 mt-0.5 text-dark/45" />
              {reparado ? actual.despues : actual.antes}
            </motion.p>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}

/* ── Reutilizar retazos: los pedacitos sueltos se arman en un patchwork ── */

const RETAZOS: { bg: string; x: number; y: number; rot: number }[] = [
  { bg: FABRIC_2, x: -40, y: -60, rot: -18 },
  { bg: `repeating-linear-gradient(45deg, ${ACCENT}33 0 6px, ${FABRIC} 6px 12px)`, x: 30, y: -80, rot: 14 },
  { bg: '#D9B8BC', x: 60, y: -40, rot: -9 },
  { bg: `radial-gradient(${OCHRE} 1.6px, ${FABRIC} 1.8px) 0 0 / 10px 10px`, x: 90, y: -70, rot: 22 },
  { bg: SAND, x: -70, y: 10, rot: 11 },
  { bg: `repeating-linear-gradient(0deg, ${INK}1f 0 3px, ${FABRIC} 3px 9px)`, x: -20, y: 40, rot: -24 },
  { bg: `linear-gradient(90deg, ${ACCENT}26 50%, transparent 50%) 0 0 / 12px 12px, linear-gradient(${ACCENT}26 50%, ${FABRIC} 50%) 0 0 / 12px 12px`, x: 40, y: 30, rot: 8 },
  { bg: '#CFC7B4', x: 80, y: 20, rot: -15 },
  { bg: `radial-gradient(${ACCENT}66 2px, #F3E6E3 2.2px) 0 0 / 12px 12px`, x: -60, y: 70, rot: -6 },
  { bg: FABRIC, x: 10, y: 90, rot: 19 },
  { bg: `repeating-linear-gradient(-45deg, ${SAND} 0 5px, ${FABRIC_2} 5px 10px)`, x: 50, y: 80, rot: -21 },
  { bg: '#E7D3C2', x: 100, y: 60, rot: 12 },
];

function Patchwork() {
  const [ref, revealed] = useRevealOnScroll<HTMLDivElement>();

  return (
    <div ref={ref} className="bg-white px-6 py-8 sm:px-10" style={OUTLINE}>
      <div className="relative mx-auto" style={{ maxWidth: 340 }}>
        <div className="grid grid-cols-4" aria-hidden="true">
          {RETAZOS.map((p, i) => (
            <motion.span
              key={i}
              className="block aspect-square"
              style={{ background: p.bg, outline: '1px solid hsl(var(--border) / 0.6)' }}
              initial={{ x: p.x, y: p.y, rotate: p.rot, scale: 0.78, opacity: 0.85 }}
              animate={
                revealed
                  ? { x: 0, y: 0, rotate: 0, scale: 1, opacity: 1 }
                  : { x: p.x, y: p.y, rotate: p.rot, scale: 0.78, opacity: 0.85 }
              }
              transition={{ type: 'spring', stiffness: 120, damping: 16, delay: 0.25 + i * 0.06 }}
            />
          ))}
        </div>
        {/* Costuras del patchwork, cuando ya está armado */}
        <motion.div
          className="pointer-events-none absolute inset-0 grid grid-cols-4 grid-rows-3"
          initial={{ opacity: 0 }}
          animate={{ opacity: revealed ? 1 : 0 }}
          transition={{ duration: 0.5, delay: 1.5, ease }}
          aria-hidden="true"
        >
          {RETAZOS.map((_, i) => (
            <span key={i} className="block m-[3px]" style={{ border: `1.2px dashed ${SEAM_COLOR}80` }} />
          ))}
        </motion.div>
      </div>
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: revealed ? 1 : 0 }}
        transition={{ duration: 0.5, delay: 1.7, ease }}
        className="text-center font-display italic text-dark text-lg mt-6"
      >
        Doce pedacitos, una tela nueva.
      </motion.p>
    </div>
  );
}

export function Module18() {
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
              style={{ fontSize: 'clamp(8rem, 26vw, 21rem)', fontWeight: 700 }}
            >
              XVIII
            </span>
          </motion.div>

          <div className="relative space-y-4 max-w-3xl pt-16">
            <p className="text-xs tracking-[0.2em] uppercase font-bold text-dark">Módulo XVIII</p>
            <h1
              className="font-display text-dark leading-tight pb-2"
              style={{ fontSize: 'clamp(2.1rem, 9.5vw, 4.5rem)' }}
            >
              Costura<br />
              <span className="italic text-dark font-normal block mt-2">consciente</span>
            </h1>
            <p className="font-body text-sm text-dark/60 leading-relaxed max-w-sm mx-auto">
              Crear con intención, no solo producir.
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
                src="/modulo18/bolso2.jpg"
                alt="Cartera de tela con estampa animal colgada de un gancho sobre una pared de cemento"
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
              La cartera de la práctica: una tela con cuerpo, pensada para durar.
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
                Coser no es solo producir piezas. Cada decisión, desde la tela que elegís hasta qué hacés con un
                error o con los retazos que sobran, cambia cuánto dura lo que hacés.
              </p>
            </Rise>
            <Rise delay={0.08}>
              <p className="text-base text-dark/60 leading-relaxed">
                En este módulo vas a aprender a elegir, reparar y reutilizar con intención.
              </p>
            </Rise>
            <Rise delay={0.16}>
              <p className="font-display italic text-dark text-xl leading-snug" style={{ fontWeight: 400 }}>
                Coser bien también es coser para que dure.
              </p>
            </Rise>
          </div>
        </section>

        {/* ── 01 · Elegir telas duraderas ── */}
        <section className="bg-cream px-6 py-14">
          <div className="max-w-2xl mx-auto">
            <SectionHead eyebrow="No todo es estética" lines={['Elegir telas', 'duraderas']} />
            <Rise>
              <p className="text-center text-sm text-dark/65 leading-relaxed max-w-lg mx-auto mb-8">
                Una tela linda no siempre es una buena tela. Mirala de cerca: cuantos más hilos tiene por
                centímetro, más resiste. Mové el deslizador y miralo con lupa.
              </p>
            </Rise>

            <Rise>
              <TramaLupa />
            </Rise>

            <Rise className="mt-10">
              <div className="flex items-center justify-center gap-2.5 mb-4">
                <Scale size={17} strokeWidth={1.6} className="text-dark/45" />
                <p className="text-xs tracking-[0.2em] uppercase font-bold text-dark/45">Qué mirar antes de comprar</p>
              </div>
            </Rise>
            <div className="grid sm:grid-cols-2 gap-px" style={{ background: 'hsl(var(--border) / 0.3)' }}>
              {CRITERIOS.map(({ label, texto, Icon }, i) => (
                <motion.div
                  key={label}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-20px' }}
                  transition={{ duration: 0.5, delay: (i % 2) * 0.08, ease }}
                  className="group bg-cream px-5 py-6 flex items-start gap-4"
                >
                  <span
                    className="w-9 h-9 rounded-full bg-white flex items-center justify-center shrink-0 text-dark transition-colors duration-200 [@media(hover:hover)]:group-hover:bg-dark [@media(hover:hover)]:group-hover:text-cream"
                    style={{ outline: '1px solid hsl(var(--border) / 0.7)' }}
                  >
                    <Icon size={16} strokeWidth={1.6} />
                  </span>
                  <div>
                    <p className="font-display text-dark text-lg leading-snug">{label}</p>
                    <p className="font-body text-sm text-dark/65 leading-relaxed mt-1">{texto}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            <Rise className="mt-8">
              <Duracion />
            </Rise>
          </div>
        </section>

        {/* ── 02 · Pensar en el uso real ── */}
        <section className="bg-cream px-6 py-14">
          <div className="max-w-3xl mx-auto">
            <SectionHead eyebrow="Antes de elegir la tela" lines={['Pensar en', 'el uso real']} />
            <Rise>
              <p className="text-center text-sm text-dark/65 leading-relaxed max-w-lg mx-auto mb-8">
                La misma tela puede ser perfecta para una cosa y un error para otra. Tocá cada pregunta:
              </p>
            </Rise>
            <Rise>
              <UsoReal />
            </Rise>
          </div>
        </section>

        <CintaDivider label="Antes de tirar" />

        {/* ── 03 · Reparar en vez de descartar ── */}
        <section className="bg-cream px-6 py-14">
          <div className="max-w-3xl mx-auto">
            <SectionHead eyebrow="Lo que ya existe vale" lines={['Reparar en vez', 'de descartar']} size="md" />
            <Rise>
              <p className="text-center text-sm text-dark/65 leading-relaxed max-w-lg mx-auto mb-8">
                Muchas piezas no se tiran por viejas, sino por un detalle. Elegí una reparación y compará el
                antes y el después.
              </p>
            </Rise>
            <Rise>
              <Reparaciones />
            </Rise>
            <Rise className="mt-8 bg-dark text-cream px-7 py-7 text-center" delay={0.1}>
              <p className="text-xs tracking-[0.2em] uppercase font-bold text-cream/40 mb-3">Para recordar</p>
              <p
                className="font-display italic text-cream leading-snug"
                style={{ fontSize: 'clamp(1.15rem, 3.2vw, 1.7rem)', fontWeight: 400 }}
              >
                Un error se puede<br />transformar en diseño.
              </p>
            </Rise>
          </div>
        </section>

        {/* ── 04 · Reutilizar retazos ── */}
        <section className="bg-cream px-6 py-14">
          <div className="max-w-3xl mx-auto">
            <SectionHead eyebrow="Todas juntamos pedacitos" lines={['Reutilizar', 'retazos']} />
            <Rise>
              <p className="text-center text-sm text-dark/65 leading-relaxed max-w-lg mx-auto mb-8">
                Esa caja de retazos que vas guardando tiene más usos de los que parece.
              </p>
            </Rise>

            <div className="max-w-2xl mx-auto">
              <Rise>
                <Patchwork />
              </Rise>
            </div>

            <Rise className="mt-10">
              <p className="text-xs tracking-[0.2em] uppercase font-bold text-dark/40 text-center mb-4">
                Ideas para trabajar
              </p>
            </Rise>
            <ul className="grid grid-cols-2 sm:grid-cols-3 gap-px" style={{ background: 'hsl(var(--border) / 0.3)' }}>
              {IDEAS.map(({ label, texto, Icon }, i) => (
                <motion.li
                  key={label}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-20px' }}
                  transition={{ duration: 0.5, delay: (i % 3) * 0.07, ease }}
                  className="group bg-cream px-4 py-6 sm:px-5"
                >
                  <motion.span
                    className="inline-flex text-dark/50"
                    whileHover={{ rotate: -8, scale: 1.08 }}
                    transition={{ type: 'spring', stiffness: 400, damping: 18 }}
                  >
                    <Icon size={20} strokeWidth={1.5} />
                  </motion.span>
                  <p className="font-display text-dark text-lg leading-snug mt-3">{label}</p>
                  <p className="font-body text-sm text-dark/60 leading-relaxed mt-1">{texto}</p>
                </motion.li>
              ))}
            </ul>
          </div>
        </section>

        <CintaDivider label="Para cerrar" />

        {/* ── Cierre ── */}
        <section className="bg-cream px-6 pt-6 pb-6">
          <div className="max-w-2xl mx-auto text-center space-y-5">
            <Rise>
              <p className="text-base text-dark/70 leading-relaxed">
                Elegir telas que duren, pensar en cómo se va a usar cada pieza, reparar antes de tirar y darle una
                segunda vida a los retazos: eso es coser con conciencia.
              </p>
            </Rise>
            <Rise delay={0.12} className="flex items-center justify-center gap-3">
              <Heart size={19} strokeWidth={1.6} className="shrink-0" style={{ color: ACCENT }} />
              <p
                className="font-display italic text-dark leading-snug"
                style={{ fontSize: 'clamp(1.2rem, 3.5vw, 1.8rem)', fontWeight: 400 }}
              >
                Crear con intención, no solo producir.
              </p>
            </Rise>
            <Rise delay={0.2} className="pt-3">
              <Link
                to="/module18/practica"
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
