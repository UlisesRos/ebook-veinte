import { useEffect, useState } from 'react';
import type { ComponentType, SVGProps } from 'react';
import { motion, MotionConfig, useReducedMotion } from 'framer-motion';
import { Cloud, Cookie, Heart, Layers, MapPin, Ribbon, Ruler, Spool, TreePine, Zap } from 'lucide-react';
import { Draw, Fade, Paso } from '../components/PracticaUI';
import { Nieve } from '../components/Navidad20UI';
import { CarruselModulo20 } from '../components/CarruselModulo20';
import { GOLD, WINE } from '../lib/navidad20';

const WORD = 'NAVIDAD';
const TYPE_SPEED = 130;
const ERASE_SPEED = 75;
const ease = [0.22, 1, 0.36, 1] as const;

const ACCENT = '#9B4B57';
const SEAM_COLOR = '#E0227C';
const INK = '#1a1a1a';
const CREAM_WARM = '#fff2e6';

type IconCmp = ComponentType<{ size?: number; strokeWidth?: number; className?: string }>;

const MOLDES: { nombre: string; cantidad: string; Icon: IconCmp }[] = [
  { nombre: 'Árbol', cantidad: '× 2', Icon: TreePine },
  { nombre: 'Bota', cantidad: '× 2', Icon: BotaIcon },
  { nombre: 'Galleta', cantidad: '× 2', Icon: Cookie },
];

const MATERIALES: { cat: string; detalle: string; Icon: IconCmp }[] = [
  { cat: 'Tela', detalle: 'gabardina de algodón, lienzo o tusor', Icon: Layers },
  { cat: 'Relleno', detalle: 'vellón siliconado', Icon: Cloud },
  { cat: 'Cinta', detalle: 'para el moño', Icon: Ribbon },
  { cat: 'Pistola de silicona', detalle: 'para pegar el moño', Icon: Zap },
  { cat: 'Hilo', detalle: 'al tono o en contraste', Icon: Spool },
  { cat: 'Alfiler o gancho', detalle: 'para sostener las piezas', Icon: MapPin },
  { cat: 'Centímetro', detalle: 'para medir', Icon: Ruler },
];

const HERRAMIENTAS = ['Papel madera', 'Regla o escuadra', 'Lápiz', 'Goma', 'Tijera'];

const stepMeta = [
  { titulo: 'Recortar la moldería', texto: 'Recortar el molde base del árbol de navidad × 2.' },
  { titulo: 'Enfrentar derechos', texto: 'Enfrentar las dos piezas por sus derechos.' },
  {
    titulo: 'Costura recta por el contorno',
    texto:
      'Pasar costura recta por todo el contorno, dejando medio centímetro de costura y una pequeña abertura en la parte inferior para dar vuelta.',
  },
  {
    titulo: 'Piquetes en las esquinas',
    texto:
      'Tip importante: para que quede prolijo al dar vuelta, hacer pequeños cortes en todas las esquinas, sin cortar la costura.',
  },
  { titulo: 'Dar vuelta', texto: 'Dar vuelta el árbol por la abertura.' },
  { titulo: 'Rellenar', texto: 'Rellenar con vellón siliconado.' },
  { titulo: 'Cerrar a mano', texto: 'Cerrar la abertura a mano.' },
  {
    titulo: 'El moño',
    texto: 'Para terminar, hacer un moño a gusto y pegarlo en la parte superior del árbol.',
  },
];

/* Marco común de los esquemas */
const SVG_STYLE = { maxWidth: 380, margin: '0 auto', display: 'block', width: '100%' } as const;

/* ── Silueta de abeto: una sola pieza, reusada en todos los esquemas de pasos ── */

const FIR_D =
  'M0,-140 L18,-95 L8,-95 L30,-55 L16,-55 L42,-15 L20,-15 L20,0 L-20,0 L-20,-15 L-42,-15 L-16,-55 L-30,-55 L-8,-95 L-18,-95 Z';
const NOTCHES: [number, number][] = [
  [8, -95],
  [16, -55],
  [20, -15],
  [-20, -15],
  [-16, -55],
  [-8, -95],
];

function Pino({ cx, y, k = 1, ...rest }: { cx: number; y: number; k?: number } & SVGProps<SVGPathElement>) {
  return <path d={FIR_D} transform={`translate(${cx} ${y}) scale(${k})`} {...rest} />;
}

function Lazo({ x, y, s = 1, color = WINE }: { x: number; y: number; s?: number; color?: string }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M0,0 C-18,-14 -24,8 -2,4 Z" fill={color} stroke={INK} strokeWidth="1" strokeLinejoin="round" />
      <path d="M0,0 C18,-14 24,8 2,4 Z" fill={color} stroke={INK} strokeWidth="1" strokeLinejoin="round" />
      <circle cx="0" cy="0" r="4.2" fill={color} stroke={INK} strokeWidth="1" />
    </g>
  );
}

function BotaIcon({ size = 18, strokeWidth = 1.6, className }: { size?: number; strokeWidth?: number; className?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M8 2h4v9c0 1 .5 1.8 1.5 2.2l4 1.6c1 .4 1.5 1.3 1.5 2.2v2a1 1 0 0 1-1 1H8a1 1 0 0 1-1-1V3a1 1 0 0 1 1-1z" />
      <path d="M8 15h5" />
    </svg>
  );
}

export function Module20Practica() {
  const reduce = useReducedMotion();
  const [displayed, setDisplayed] = useState(reduce ? WORD : '');
  const [erasing, setErasing] = useState(false);
  const [cursorVisible, setCursorVisible] = useState(true);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    if (reduce) return;
    let timeout: ReturnType<typeof setTimeout>;
    if (!erasing) {
      if (displayed.length < WORD.length) {
        timeout = setTimeout(() => setDisplayed(WORD.slice(0, displayed.length + 1)), TYPE_SPEED);
      } else {
        timeout = setTimeout(() => setErasing(true), 5000);
      }
    } else {
      if (displayed.length > 0) {
        timeout = setTimeout(() => setDisplayed(displayed.slice(0, -1)), ERASE_SPEED);
      } else {
        timeout = setTimeout(() => setErasing(false), 400);
      }
    }
    return () => clearTimeout(timeout);
  }, [displayed, erasing, reduce]);

  useEffect(() => {
    if (reduce) return;
    const interval = setInterval(() => setCursorVisible((v) => !v), 530);
    return () => clearInterval(interval);
  }, [reduce]);

  return (
    <MotionConfig reducedMotion="user">
      <div className="w-full font-body text-dark overflow-hidden bg-cream pb-32">

        {/* ── HERO ── */}
        <div className="relative flex flex-col items-center justify-center px-6" style={{ minHeight: '100svh', paddingTop: '8vh', paddingBottom: '8vh' }}>
          <Nieve />

          <p className="relative font-body uppercase text-dark font-bold text-center" style={{ fontSize: '11px', letterSpacing: '0.3em', marginBottom: '1.2rem' }}>
            Práctica · Módulo XX
          </p>

          <div
            className="relative font-display text-dark text-center leading-none select-none"
            style={{ fontSize: 'clamp(1.7rem, 8vw, 5rem)', fontWeight: 700, letterSpacing: '-0.02em', minHeight: '1.1em' }}
            aria-label={WORD}
          >
            <span aria-hidden="true">{displayed}</span>
            <span
              aria-hidden="true"
              style={{
                display: 'inline-block',
                width: '3px',
                height: '0.85em',
                background: 'hsl(var(--dark))',
                marginLeft: '4px',
                verticalAlign: 'middle',
                borderRadius: '1px',
                opacity: cursorVisible ? 1 : 0,
                transition: 'opacity 0.1s',
              }}
            />
          </div>
          <motion.p
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.5, ease }}
            className="relative font-display italic text-dark text-center leading-none"
            style={{ fontSize: 'clamp(1.3rem, 4vw, 2.2rem)', fontWeight: 400, marginTop: '0.6rem', marginBottom: '3vh' }}
          >
            en tres formas: árbol, bota y galleta
          </motion.p>

          {/* Dos fotos polaroid lado a lado */}
          <div style={{ position: 'relative', width: 'min(88vw, 580px)', height: 'clamp(280px, 56vw, 460px)', flexShrink: 0, marginTop: '-1vh' }}>
            <motion.div
              initial={{ opacity: 0, y: 26, rotate: 5 }}
              animate={{ opacity: 1, y: 0, rotate: 2.5 }}
              transition={{ type: 'spring', stiffness: 210, damping: 23, delay: 0.15 }}
              style={{
                position: 'absolute', left: 0, top: '50%', translateY: '-50%', width: '52%', height: '90%',
                background: 'white', borderRadius: '10px', padding: '7px', outline: '1px solid hsl(var(--border))',
                zIndex: 2, overflow: 'hidden', boxShadow: '0 4px 24px rgba(0,0,0,0.09)',
              }}
            >
              <img
                src="/modulo20/estrellas-navidad.png"
                alt="Dos almohadones de tela con forma de estrella: uno liso color crudo y otro a rayas beige y blancas"
                style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block', borderRadius: '5px' }}
              />
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 26, rotate: -5 }}
              animate={{ opacity: 1, y: 0, rotate: -2.5 }}
              transition={{ type: 'spring', stiffness: 210, damping: 23, delay: 0.26 }}
              style={{
                position: 'absolute', right: 0, top: '50%', translateY: '-50%', width: '52%', height: '90%',
                background: 'white', borderRadius: '10px', padding: '7px', outline: '1px solid hsl(var(--border))',
                zIndex: 1, overflow: 'hidden', boxShadow: '0 4px 24px rgba(0,0,0,0.07)',
              }}
            >
              <img
                src="/modulo20/angeles-navidad.png"
                alt="Dos almohadones de tela con forma de ángel y lazo al cuello: uno liso color crudo y otro a rayas verdes y blancas"
                style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block', borderRadius: '5px' }}
              />
            </motion.div>
          </div>
        </div>

        {/* ── CONTENIDO ── */}
        <section className="bg-cream px-6">
          <div className="max-w-3xl mx-auto space-y-10">

            {/* Moldería */}
            <div className="space-y-2 text-center">
              <p className="text-xs tracking-[0.2em] uppercase font-bold text-dark font-body">01. Estructura</p>
              <h2 className="text-4xl md:text-5xl font-display text-dark leading-tight">Moldería</h2>
            </div>

            <p className="text-center text-sm text-dark/65 leading-relaxed max-w-xl mx-auto">
              Tres moldes base, mismo procedimiento: árbol, bota y galleta de navidad.
            </p>

            <div className="grid grid-cols-3 gap-3 sm:gap-5">
              {MOLDES.map(({ nombre, cantidad, Icon }, i) => (
                <motion.div
                  key={nombre}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-20px' }}
                  transition={{ duration: 0.5, delay: i * 0.1, ease }}
                  className="bg-white px-3 py-6 sm:px-5 flex flex-col items-center gap-3 text-center"
                  style={{ outline: '1px solid hsl(var(--border) / 0.5)' }}
                >
                  <span className="w-11 h-11 rounded-full bg-cream flex items-center justify-center" style={{ outline: '1px solid hsl(var(--border) / 0.7)' }}>
                    <Icon size={20} strokeWidth={1.6} className="text-dark" />
                  </span>
                  <span className="font-display text-dark text-lg leading-none">{nombre}</span>
                  <span className="text-xs uppercase tracking-widest text-dark/45">{cantidad}</span>
                </motion.div>
              ))}
            </div>

            {/* Materiales */}
            <div className="space-y-6 pt-4">
              <div className="space-y-1 text-center">
                <p className="text-xs tracking-[0.2em] uppercase font-bold text-dark font-body">02. Lo que necesitás</p>
                <h2 className="text-4xl md:text-5xl font-display text-dark leading-tight">Materiales</h2>
              </div>

              <ul className="grid sm:grid-cols-2 sm:gap-x-10">
                {MATERIALES.map(({ cat, detalle, Icon }, i) => (
                  <motion.li
                    key={cat}
                    initial={{ opacity: 0, y: 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-20px' }}
                    transition={{ duration: 0.45, delay: (i % 2) * 0.07, ease }}
                    className="group flex items-center gap-4 py-4 border-b border-border/30"
                  >
                    <span
                      className="w-9 h-9 rounded-full bg-white flex items-center justify-center shrink-0 text-dark transition-colors duration-200 [@media(hover:hover)]:group-hover:bg-dark [@media(hover:hover)]:group-hover:text-cream"
                      style={{ outline: '1px solid hsl(var(--border) / 0.7)' }}
                    >
                      <Icon size={16} strokeWidth={1.6} />
                    </span>
                    <span className="font-body text-base text-dark leading-snug">
                      <span className="font-medium">{cat}</span>
                      <span className="text-dark/45"> · </span>
                      <span className="text-dark/70">{detalle}</span>
                    </span>
                  </motion.li>
                ))}
              </ul>

              <motion.div
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-20px' }}
                transition={{ duration: 0.5, ease }}
                className="bg-white px-6 py-5"
                style={{ outline: '1px solid hsl(var(--border) / 0.5)' }}
              >
                <div className="flex items-center gap-2.5 mb-3">
                  <Ruler size={16} strokeWidth={1.6} className="text-dark/55" />
                  <p className="text-xs tracking-[0.2em] uppercase font-bold text-dark">Para la moldería</p>
                </div>
                <ul className="flex flex-wrap gap-2">
                  {HERRAMIENTAS.map((h, i) => (
                    <motion.li
                      key={h}
                      initial={{ opacity: 0, scale: 0.92 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ type: 'spring', stiffness: 300, damping: 24, delay: i * 0.06 }}
                      className="font-body text-sm text-dark px-4 py-2 rounded-full bg-cream"
                      style={{ outline: '1px solid hsl(var(--border) / 0.7)' }}
                    >
                      {h}
                    </motion.li>
                  ))}
                </ul>
              </motion.div>
            </div>

            {/* Pasos */}
            <div className="space-y-0 pt-4">
              <div className="space-y-1 text-center">
                <p className="text-xs tracking-[0.2em] uppercase font-bold text-dark font-body">03. Proceso</p>
                <h2 className="text-4xl md:text-5xl font-display text-dark leading-tight">Pasos</h2>
              </div>

              <div className="pt-8">

                {/* Paso 1: recortar × 2 */}
                <Paso n={1} titulo={stepMeta[0].titulo} texto={stepMeta[0].texto}>
                  {(r) => (
                    <svg width="100%" viewBox="0 0 330 200" fill="none" style={SVG_STYLE}>
                      {[115, 215].map((cx, i) => (
                        <Fade key={cx} revealed={r} delay={0.15 + i * 0.2}>
                          <Pino cx={cx} y={178} k={0.85} fill={i === 0 ? WINE : '#6B1F2B'} stroke={INK} strokeWidth="1.2" strokeLinejoin="round" />
                        </Fade>
                      ))}
                      <Fade revealed={r} delay={0.9}>
                        <text x="165" y="40" textAnchor="middle" fontSize="22" fontFamily="serif" fill={INK}>× 2</text>
                        <text x="165" y="186" textAnchor="middle" fontSize="9.5" fontFamily="sans-serif" fill={ACCENT}>molde base del árbol</text>
                      </Fade>
                    </svg>
                  )}
                </Paso>

                {/* Paso 2: enfrentar derechos */}
                <Paso n={2} titulo={stepMeta[1].titulo} texto={stepMeta[1].texto}>
                  {(r) => (
                    <svg width="100%" viewBox="0 0 330 200" fill="none" style={SVG_STYLE}>
                      <Pino cx={165} y={178} k={1} fill={WINE} stroke={INK} strokeWidth="1.2" strokeLinejoin="round" />
                      <motion.g initial={{ y: -22, opacity: 0 }} animate={r ? { y: 0, opacity: 1 } : { y: -22, opacity: 0 }} transition={{ type: 'spring', stiffness: 120, damping: 18, delay: 0.35 }}>
                        <Pino cx={175} y={172} k={1} fill={CREAM_WARM} fillOpacity={0.92} stroke={INK} strokeWidth="1.2" strokeDasharray="4 3" strokeLinejoin="round" />
                      </motion.g>
                      <Fade revealed={r} delay={0.9}>
                        <text x="165" y="20" textAnchor="middle" fontSize="10" fontFamily="sans-serif" fill={INK} opacity="0.6">derecho con derecho</text>
                        <text x="270" y="96" fontSize="10" fontFamily="serif" fill={ACCENT}>revés</text>
                        <text x="30" y="160" fontSize="10" fontFamily="serif" fill={INK} opacity="0.6">derecho</text>
                      </Fade>
                    </svg>
                  )}
                </Paso>

                {/* Paso 3: costura con abertura */}
                <Paso n={3} titulo={stepMeta[2].titulo} texto={stepMeta[2].texto}>
                  {(r) => (
                    <svg width="100%" viewBox="0 0 330 200" fill="none" style={SVG_STYLE}>
                      <Pino cx={165} y={178} k={1.05} fill={CREAM_WARM} stroke={INK} strokeWidth="1.3" strokeLinejoin="round" />
                      <Fade revealed={r} delay={0.3}>
                        <path
                          d="M145.5 0 L123 -40 L134 -40 L111 -79 L123 -79 L98 -119 L119 -119 L140 -159 L141 -159 L162 -119 L183 -119 L158 -79 L170 -79 L147 -40 L158 -40 L136 0"
                          transform="translate(25 178)"
                          fill="none"
                          stroke={SEAM_COLOR}
                          strokeWidth="1.7"
                          strokeDasharray="4 3"
                        />
                        <circle cx="146" cy="178" r="2.2" fill={ACCENT} />
                        <circle cx="184" cy="178" r="2.2" fill={ACCENT} />
                      </Fade>
                      <Fade revealed={r} delay={1.0}>
                        <text x="165" y="24" textAnchor="middle" fontSize="9.5" fontFamily="sans-serif" fill={SEAM_COLOR}>costura recta · 0,5 cm</text>
                        <text x="165" y="194" textAnchor="middle" fontSize="9.5" fontFamily="sans-serif" fill={ACCENT}>abertura para dar vuelta</text>
                      </Fade>
                    </svg>
                  )}
                </Paso>

                {/* Paso 4: piquetes en las esquinas */}
                <Paso n={4} titulo={stepMeta[3].titulo} texto={stepMeta[3].texto}>
                  {(r) => (
                    <svg width="100%" viewBox="0 0 330 200" fill="none" style={SVG_STYLE}>
                      <Pino cx={165} y={184} k={0.95} fill={CREAM_WARM} stroke={INK} strokeWidth="1.3" strokeLinejoin="round" />
                      {NOTCHES.map(([dx, dy], i) => {
                        const x = 165 + dx * 0.95;
                        const y = 184 + dy * 0.95;
                        const nx = dx >= 0 ? 1 : -1;
                        return (
                          <Fade key={i} revealed={r} delay={0.3 + i * 0.08}>
                            <line x1={x} y1={y} x2={x + nx * 6} y2={y} stroke={ACCENT} strokeWidth="1.8" strokeLinecap="round" />
                          </Fade>
                        );
                      })}
                      <Fade revealed={r} delay={1.1}>
                        <text x="22" y="34" fontSize="10" fontFamily="serif" fill={ACCENT}>piquetes</text>
                        <text x="22" y="47" fontSize="9" fontFamily="sans-serif" fill={INK} opacity="0.55">sin cortar la costura</text>
                      </Fade>
                    </svg>
                  )}
                </Paso>

                {/* Paso 5: dar vuelta */}
                <Paso n={5} titulo={stepMeta[4].titulo} texto={stepMeta[4].texto}>
                  {(r) => (
                    <svg width="100%" viewBox="0 0 330 200" fill="none" style={SVG_STYLE}>
                      <Pino cx={90} y={158} k={0.6} fill={CREAM_WARM} stroke={INK} strokeWidth="1.1" strokeLinejoin="round" strokeDasharray="3 2" />
                      <Fade revealed={r} delay={1.0}>
                        <Pino cx={245} y={158} k={0.6} fill={WINE} stroke={INK} strokeWidth="1.2" strokeLinejoin="round" />
                      </Fade>
                      <Draw d="M115 130 C150 110 175 110 205 130" revealed={r} delay={0.3} duration={0.8} stroke={ACCENT} strokeWidth={1.6} />
                      <Fade revealed={r} delay={0.9}>
                        <path d="M198 123 L207 128 L200 136" stroke={ACCENT} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" fill="none" />
                      </Fade>
                      <Fade revealed={r} delay={1.3}>
                        <text x="165" y="26" textAnchor="middle" fontSize="9.5" fontFamily="sans-serif" fill={INK} opacity="0.6">por la abertura, queda del derecho</text>
                      </Fade>
                    </svg>
                  )}
                </Paso>

                {/* Paso 6: rellenar */}
                <Paso n={6} titulo={stepMeta[5].titulo} texto={stepMeta[5].texto}>
                  {(r) => (
                    <svg width="100%" viewBox="0 0 330 200" fill="none" style={SVG_STYLE}>
                      <Pino cx={150} y={182} k={1.05} fill={WINE} stroke={INK} strokeWidth="1.3" strokeLinejoin="round" />
                      <line x1="150" y1="55" x2="150" y2="180" stroke={SEAM_COLOR} strokeWidth="1.6" strokeDasharray="4 3" opacity="0.7" />
                      {[[140, 165], [162, 155], [146, 134], [160, 112], [148, 90], [154, 70]].map(([x, y], i) => (
                        <Fade key={i} revealed={r} delay={0.3 + i * 0.16}>
                          <g>
                            <circle cx={x} cy={y} r="8" fill="#ffffff" stroke="#c9c2b6" strokeWidth="1" />
                            <circle cx={x + 7} cy={y + 3} r="6" fill="#ffffff" stroke="#c9c2b6" strokeWidth="1" />
                            <circle cx={x - 6} cy={y + 4} r="5.5" fill="#ffffff" stroke="#c9c2b6" strokeWidth="1" />
                          </g>
                        </Fade>
                      ))}
                      <Fade revealed={r} delay={1.4}>
                        <line x1="232" y1="112" x2="252" y2="112" stroke={ACCENT} strokeWidth="1" />
                        <text x="258" y="108" fontSize="10" fontFamily="serif" fill={ACCENT}>vellón</text>
                        <text x="258" y="121" fontSize="10" fontFamily="serif" fill={ACCENT}>siliconado</text>
                      </Fade>
                    </svg>
                  )}
                </Paso>

                {/* Paso 7: cerrar a mano */}
                <Paso n={7} titulo={stepMeta[6].titulo} texto={stepMeta[6].texto}>
                  {(r) => (
                    <svg width="100%" viewBox="0 0 330 200" fill="none" style={SVG_STYLE}>
                      <Pino cx={165} y={178} k={1.15} fill={WINE} stroke={INK} strokeWidth="1.4" strokeLinejoin="round" />
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Fade key={i} revealed={r} delay={0.3 + i * 0.12}>
                          <line x1={150 + i * 7} y1="170" x2={155 + i * 7} y2="182" stroke={SEAM_COLOR} strokeWidth="1.8" strokeLinecap="round" />
                        </Fade>
                      ))}
                      <Fade revealed={r} delay={1.2}>
                        <line x1="188" y1="180" x2="224" y2="156" stroke={INK} strokeWidth="1.8" strokeLinecap="round" />
                        <ellipse cx="221" cy="158" rx="2.2" ry="1" fill="#ffffff" stroke={INK} strokeWidth="0.8" transform="rotate(-34 221 158)" />
                        <path d="M221 158 C238 148 252 170 272 160" stroke={SEAM_COLOR} strokeWidth="1.2" strokeLinecap="round" fill="none" />
                        <text x="165" y="24" textAnchor="middle" fontSize="10" fontFamily="serif" fill={INK}>cerrar la abertura a mano</text>
                      </Fade>
                    </svg>
                  )}
                </Paso>

                {/* Paso 8: el moño */}
                <Paso n={8} titulo={stepMeta[7].titulo} texto={stepMeta[7].texto}>
                  {(r) => (
                    <svg width="100%" viewBox="0 0 330 200" fill="none" style={SVG_STYLE}>
                      <Pino cx={165} y={186} k={1} fill={WINE} stroke={INK} strokeWidth="1.3" strokeLinejoin="round" />
                      <line x1="165" y1="60" x2="165" y2="184" stroke={INK} strokeWidth="1" opacity="0.3" />
                      <motion.g initial={{ y: -26, opacity: 0 }} animate={r ? { y: 0, opacity: 1 } : { y: -26, opacity: 0 }} transition={{ type: 'spring', stiffness: 260, damping: 14, delay: 0.4 }}>
                        <Lazo x={165} y={46} s={1.3} color={GOLD} />
                      </motion.g>
                      <Fade revealed={r} delay={1.0}>
                        <line x1="196" y1="44" x2="232" y2="34" stroke={ACCENT} strokeWidth="1" />
                        <text x="236" y="32" fontSize="9.5" fontFamily="sans-serif" fill={ACCENT}>pegado con</text>
                        <text x="236" y="44" fontSize="9.5" fontFamily="sans-serif" fill={ACCENT}>silicona</text>
                      </Fade>
                      <Fade revealed={r} delay={1.4}>
                        {[[60, 70], [270, 110], [86, 150]].map(([x, y]) => (
                          <path
                            key={`${x}-${y}`}
                            d={`M${x} ${y - 7} L${x + 2} ${y - 2} L${x + 7} ${y} L${x + 2} ${y + 2} L${x} ${y + 7} L${x - 2} ${y + 2} L${x - 7} ${y} L${x - 2} ${y - 2} Z`}
                            fill={ACCENT}
                            opacity="0.7"
                          />
                        ))}
                        <text x="165" y="196" textAnchor="middle" fontSize="11.5" fontFamily="serif" fill={INK}>
                          ¡Árbol terminado! <tspan fill={ACCENT}>♥</tspan>
                        </text>
                      </Fade>
                    </svg>
                  )}
                </Paso>

              </div>
            </div>

            {/* Mismo procedimiento para bota y galleta */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.6, ease }}
              className="bg-white px-7 py-7 text-center"
              style={{ outline: '1px solid hsl(var(--border) / 0.5)' }}
            >
              <p className="text-xs tracking-[0.2em] uppercase font-bold text-dark/40 mb-4">El mismo molde, otras formas</p>
              <div className="flex items-center justify-center gap-5 mb-4" aria-hidden="true">
                {MOLDES.map(({ nombre, Icon }) => (
                  <span key={nombre} className="flex flex-col items-center gap-1.5">
                    <span className="w-10 h-10 rounded-full bg-cream flex items-center justify-center" style={{ outline: '1px solid hsl(var(--border) / 0.7)' }}>
                      <Icon size={17} strokeWidth={1.6} className="text-dark" />
                    </span>
                    <span className="text-[10px] uppercase tracking-widest text-dark/50">{nombre}</span>
                  </span>
                ))}
              </div>
              <p className="text-sm text-dark/70 leading-relaxed max-w-md mx-auto">
                Hacemos el mismo procedimiento para realizar la moldería de la galleta y la bota, con sus
                respectivos moldes.
              </p>
            </motion.div>

            {/* Feliz Navidad */}
            <motion.div
              initial={{ opacity: 0, y: 18, scale: 0.98 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ type: 'spring', stiffness: 160, damping: 20 }}
              className="text-center py-6"
            >
              <p className="font-display italic text-dark leading-none" style={{ fontSize: 'clamp(2.2rem, 8vw, 4rem)', fontWeight: 400 }}>
                ¡Feliz Navidad!
              </p>
              <motion.span
                className="inline-flex mt-4"
                animate={{ scale: [1, 1.15, 1] }}
                transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
                style={{ color: ACCENT }}
                aria-hidden="true"
              >
                <Heart size={22} strokeWidth={1.6} fill="currentColor" />
              </motion.span>
            </motion.div>

          </div>
        </section>

        <CarruselModulo20 />

      </div>
    </MotionConfig>
  );
}
