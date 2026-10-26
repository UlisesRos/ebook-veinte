import { useEffect, useState } from 'react';
import type { ComponentType } from 'react';
import { motion, MotionConfig, useReducedMotion } from 'framer-motion';
import { Cloud, Heart, Layers, MapPin, Pencil, Ribbon, Ruler, Scissors, Spool, Zap } from 'lucide-react';
import { Draw, Fade, Paso } from '../components/PracticaUI';
import { CarruselModulo19 } from '../components/CarruselModulo19';
import { Estampas, Mono } from '../components/ArbolNavidad';
import { CRUDO, ESQUINAS, arbol, costuraArbol, fillEstampa } from '../lib/arbolNavidad';

const WORD = 'ÁRBOL';
const TYPE_SPEED = 150;
const ERASE_SPEED = 80;
const ease = [0.22, 1, 0.36, 1] as const;

const ACCENT = '#9B4B57';
const SEAM_COLOR = '#E0227C';
const BOW = '#F7F1E6';
const INK = '#1a1a1a';

type IconCmp = ComponentType<{ size?: number; strokeWidth?: number; className?: string }>;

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

const CORTES = [
  { k: 'Medio molde', v: '× 1 doble' },
  { k: 'En tela', v: '× 4' },
];

const stepMeta = [
  {
    titulo: 'Recortar la moldería',
    texto:
      'Recortar el árbol de navidad × 4. Podés usar el mismo estampado para los 4 recortes o ir mezclando a gusto, pero siempre con la misma tela.',
  },
  { titulo: 'Separar en dos pares', texto: 'Separar 2 recortes por un lado y 2 recortes por el otro.' },
  { titulo: 'Enfrentar derechos', texto: 'En cada par, enfrentar los recortes por sus derechos.' },
  {
    titulo: 'Coser el contorno',
    texto:
      'En los dos pares, pasar costura recta por todo el contorno del árbol, dejando una abertura en la parte inferior para poder dar vuelta.',
  },
  {
    titulo: 'Piquetes en las esquinas',
    texto:
      'Tip importante: para que quede prolijo al dar vuelta, hacer pequeños cortes en todas las esquinas, sin cortar la costura. Así, al darlo vuelta, nada queda tirante.',
  },
  { titulo: 'Dar vuelta', texto: 'Dar vuelta las dos piezas por la abertura.' },
  {
    titulo: 'Unir por el medio',
    texto:
      'Enfrentar las dos piezas ya cosidas, una arriba de la otra, y pasar costura recta a máquina por el medio. Así quedan unidas.',
  },
  { titulo: 'Rellenar', texto: 'Rellenar con vellón siliconado.' },
  { titulo: 'Cerrar a mano', texto: 'Cerrar las aberturas a mano.' },
  {
    titulo: 'El moño',
    texto: 'Para terminar, hacer un moño a gusto y pegarlo en la parte superior del árbol.',
  },
];

/* Marco común de los esquemas */
const SVG_STYLE = { maxWidth: 380, margin: '0 auto', display: 'block', width: '100%' } as const;

/* Nieve suave en el fondo del hero (sin movimiento si se pide reducirlo) */
const COPOS = Array.from({ length: 18 }).map((_, i) => ({
  left: (i * 37) % 100,
  size: 3 + (i % 4) * 1.5,
  dur: 9 + (i % 5) * 2.2,
  delay: -((i * 1.7) % 9),
  rosa: i % 3 === 0,
}));

function Nieve() {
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
            background: c.rosa ? `${ACCENT}40` : 'hsl(var(--dark) / 0.12)',
          }}
          initial={{ y: '-5vh' }}
          animate={{ y: '105vh', x: [0, 14, -10, 0] }}
          transition={{
            y: { duration: c.dur, repeat: Infinity, ease: 'linear', delay: c.delay },
            x: { duration: c.dur / 2, repeat: Infinity, ease: 'easeInOut', delay: c.delay },
          }}
        />
      ))}
    </div>
  );
}

export function Module19Practica() {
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
        <div
          className="relative flex flex-col items-center justify-center px-6"
          style={{ minHeight: '100svh', paddingTop: '8vh', paddingBottom: '8vh' }}
        >
          <Nieve />

          <p
            className="relative font-body uppercase text-dark font-bold text-center"
            style={{ fontSize: '11px', letterSpacing: '0.3em', marginBottom: '1.2rem' }}
          >
            Práctica · Módulo XIX
          </p>

          <div
            className="relative font-display text-dark text-center leading-none select-none"
            style={{
              fontSize: 'clamp(2rem, 9vw, 5.8rem)',
              fontWeight: 700,
              letterSpacing: '-0.02em',
              minHeight: '1.1em',
            }}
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
            de navidad
          </motion.p>

          {/* Dos fotos polaroid lado a lado */}
          <div
            style={{
              position: 'relative',
              width: 'min(88vw, 580px)',
              height: 'clamp(280px, 56vw, 460px)',
              flexShrink: 0,
              marginTop: '-1vh',
            }}
          >
            <motion.div
              initial={{ opacity: 0, y: 26, rotate: 5 }}
              animate={{ opacity: 1, y: 0, rotate: 2.5 }}
              transition={{ type: 'spring', stiffness: 210, damping: 23, delay: 0.15 }}
              style={{
                position: 'absolute',
                left: 0,
                top: '50%',
                translateY: '-50%',
                width: '52%',
                height: '90%',
                background: 'white',
                borderRadius: '10px',
                padding: '7px',
                outline: '1px solid hsl(var(--border))',
                zIndex: 2,
                overflow: 'hidden',
                boxShadow: '0 4px 24px rgba(0,0,0,0.09)',
              }}
            >
              <img
                src="/modulo19/portadapractica.jpg"
                alt="Grupo de árboles de navidad de tela con estampas rosas, bordó y lunares, cada uno con un moño crudo o marrón"
                style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block', borderRadius: '5px' }}
              />
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 26, rotate: -5 }}
              animate={{ opacity: 1, y: 0, rotate: -2.5 }}
              transition={{ type: 'spring', stiffness: 210, damping: 23, delay: 0.26 }}
              style={{
                position: 'absolute',
                right: 0,
                top: '50%',
                translateY: '-50%',
                width: '52%',
                height: '90%',
                background: 'white',
                borderRadius: '10px',
                padding: '7px',
                outline: '1px solid hsl(var(--border))',
                zIndex: 1,
                overflow: 'hidden',
                boxShadow: '0 4px 24px rgba(0,0,0,0.07)',
              }}
            >
              <img
                src="/modulo19/portadapractica2.jpg"
                alt="Cuatro árboles de navidad de tela en fila: cuadrillé rosa, rayas bordó, lunares negros y ondas rosas, con moños"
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
              Un solo molde base: el medio árbol. Se usa sobre la tela doblada (× 1 doble) y se corta 4 veces en tela.
            </p>

            {/* Molde del árbol */}
            <div
              className="bg-white px-6 py-8 sm:px-10 grid gap-8 sm:grid-cols-[1fr_auto] sm:items-center"
              style={{ outline: '1px solid hsl(var(--border) / 0.5)' }}
            >
              <motion.figure
                className="mx-auto w-full"
                style={{ maxWidth: 300 }}
                initial={{ clipPath: 'inset(0 0 100% 0)', opacity: 0.4 }}
                whileInView={{ clipPath: 'inset(0 0 0% 0)', opacity: 1 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 1.1, ease }}
              >
                <img
                  src="/modulo19/molde-arbol.png"
                  alt="Molde del árbol de navidad: medio molde con tres niveles de ramas, el lado recto a la derecha y flechas que marcan el alto y los anchos. Indica medio molde por uno doble y cuatro en tela"
                  className="w-full h-auto block"
                />
              </motion.figure>

              <div className="space-y-5 sm:max-w-[15rem]">
                {CORTES.map((m, i) => (
                  <motion.div
                    key={m.k}
                    initial={{ opacity: 0, x: 14 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: '-20px' }}
                    transition={{ duration: 0.5, delay: 0.3 + i * 0.12, ease }}
                    className="border-b border-border/40 pb-4 text-center sm:text-left"
                  >
                    <p
                      className="font-display text-dark leading-none"
                      style={{ fontSize: 'clamp(1.5rem, 5vw, 2.1rem)', fontWeight: 400 }}
                    >
                      {m.v}
                    </p>
                    <p className="text-xs text-dark/45 mt-2 uppercase tracking-widest">{m.k}</p>
                  </motion.div>
                ))}
                <motion.p
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.6, ease }}
                  className="text-xs text-dark/50 italic leading-relaxed text-center sm:text-left"
                >
                  El lado recto del molde va sobre el doblez de la tela: al cortar, se abre y queda el árbol entero.
                </motion.p>
              </div>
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
                  <Pencil size={14} strokeWidth={1.6} className="text-dark/35 ml-auto" />
                  <Scissors size={14} strokeWidth={1.6} className="text-dark/35" />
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

                {/* Paso 1: recortar × 4 */}
                <Paso n={1} titulo={stepMeta[0].titulo} texto={stepMeta[0].texto}>
                  {(r) => (
                    <svg width="100%" viewBox="0 0 330 200" fill="none" style={SVG_STYLE}>
                      <Estampas p="m19-p1" escala={0.7} />
                      {(['grid', 'rayas', 'lunares', 'ondas'] as const).map((e, i) => (
                        <Fade key={e} revealed={r} delay={0.15 + i * 0.15}>
                          <path d={arbol(48 + i * 78, 128, 0.3)} fill={fillEstampa('m19-p1', e)} stroke={INK} strokeWidth="1.1" strokeLinejoin="round" />
                        </Fade>
                      ))}
                      <Fade revealed={r} delay={0.9}>
                        <text x="165" y="42" textAnchor="middle" fontSize="24" fontFamily="serif" fill={INK}>× 4</text>
                        <text x="165" y="156" textAnchor="middle" fontSize="9.5" fontFamily="sans-serif" fill={ACCENT}>
                          mismo estampado o mezclados a gusto
                        </text>
                        <text x="165" y="172" textAnchor="middle" fontSize="9.5" fontFamily="sans-serif" fill={INK} opacity="0.5">
                          siempre con la misma tela
                        </text>
                      </Fade>
                    </svg>
                  )}
                </Paso>

                {/* Paso 2: dos pares */}
                <Paso n={2} titulo={stepMeta[1].titulo} texto={stepMeta[1].texto}>
                  {(r) => (
                    <svg width="100%" viewBox="0 0 330 200" fill="none" style={SVG_STYLE}>
                      <Estampas p="m19-p2" escala={0.8} />
                      <motion.g
                        initial={{ x: 44 }}
                        animate={r ? { x: 0 } : { x: 44 }}
                        transition={{ type: 'spring', stiffness: 110, damping: 18, delay: 0.25 }}
                      >
                        <path d={arbol(78, 150, 0.4)} fill={fillEstampa('m19-p2', 'rayas')} stroke={INK} strokeWidth="1.1" strokeLinejoin="round" />
                        <path d={arbol(86, 157, 0.4)} fill={fillEstampa('m19-p2', 'grid')} stroke={INK} strokeWidth="1.1" strokeLinejoin="round" />
                      </motion.g>
                      <motion.g
                        initial={{ x: -44 }}
                        animate={r ? { x: 0 } : { x: -44 }}
                        transition={{ type: 'spring', stiffness: 110, damping: 18, delay: 0.25 }}
                      >
                        <path d={arbol(244, 150, 0.4)} fill={fillEstampa('m19-p2', 'ondas')} stroke={INK} strokeWidth="1.1" strokeLinejoin="round" />
                        <path d={arbol(252, 157, 0.4)} fill={fillEstampa('m19-p2', 'lunares')} stroke={INK} strokeWidth="1.1" strokeLinejoin="round" />
                      </motion.g>
                      <Fade revealed={r} delay={0.9}>
                        <text x="82" y="182" textAnchor="middle" fontSize="10" fontFamily="serif" fill={INK}>2 recortes</text>
                        <text x="248" y="182" textAnchor="middle" fontSize="10" fontFamily="serif" fill={INK}>2 recortes</text>
                      </Fade>
                    </svg>
                  )}
                </Paso>

                {/* Paso 3: enfrentar derechos */}
                <Paso n={3} titulo={stepMeta[2].titulo} texto={stepMeta[2].texto}>
                  {(r) => (
                    <svg width="100%" viewBox="0 0 330 200" fill="none" style={SVG_STYLE}>
                      <Estampas p="m19-p3" />
                      <path d={arbol(160, 178, 0.6)} fill={fillEstampa('m19-p3', 'grid')} stroke={INK} strokeWidth="1.2" strokeLinejoin="round" />
                      <motion.g
                        initial={{ y: -26, opacity: 0 }}
                        animate={r ? { y: 0, opacity: 1 } : { y: -26, opacity: 0 }}
                        transition={{ type: 'spring', stiffness: 120, damping: 18, delay: 0.35 }}
                      >
                        <path
                          d={arbol(170, 172, 0.6)}
                          fill={CRUDO}
                          fillOpacity="0.92"
                          stroke={INK}
                          strokeWidth="1.2"
                          strokeDasharray="4 3"
                          strokeLinejoin="round"
                        />
                      </motion.g>
                      <Fade revealed={r} delay={0.9}>
                        <text x="165" y="22" textAnchor="middle" fontSize="10" fontFamily="sans-serif" fill={INK} opacity="0.6">
                          derecho con derecho
                        </text>
                        <text x="268" y="98" fontSize="10" fontFamily="serif" fill={ACCENT}>revés</text>
                        <text x="30" y="160" fontSize="10" fontFamily="serif" fill={INK} opacity="0.6">derecho</text>
                      </Fade>
                    </svg>
                  )}
                </Paso>

                {/* Paso 4: costura por el contorno, con abertura abajo */}
                <Paso n={4} titulo={stepMeta[3].titulo} texto={stepMeta[3].texto}>
                  {(r) => (
                    <svg width="100%" viewBox="0 0 330 200" fill="none" style={SVG_STYLE}>
                      {[85, 245].map((cx, i) => (
                        <g key={cx}>
                          <path d={arbol(cx, 158, 0.5)} fill={CRUDO} stroke={INK} strokeWidth="1.2" strokeLinejoin="round" />
                          <Fade revealed={r} delay={0.3 + i * 0.35}>
                            <path d={costuraArbol(cx, 158, 0.5, 24)} stroke={SEAM_COLOR} strokeWidth="1.7" strokeDasharray="4 3" />
                            <circle cx={cx - 10.8} cy="155" r="2.2" fill={ACCENT} />
                            <circle cx={cx + 10.8} cy="155" r="2.2" fill={ACCENT} />
                          </Fade>
                        </g>
                      ))}
                      <Fade revealed={r} delay={1.1}>
                        <text x="165" y="26" textAnchor="middle" fontSize="9.5" fontFamily="sans-serif" fill={SEAM_COLOR}>
                          costura recta por todo el contorno
                        </text>
                        <text x="85" y="176" textAnchor="middle" fontSize="9.5" fontFamily="sans-serif" fill={ACCENT}>abertura</text>
                        <text x="245" y="176" textAnchor="middle" fontSize="9.5" fontFamily="sans-serif" fill={ACCENT}>abertura</text>
                      </Fade>
                    </svg>
                  )}
                </Paso>

                {/* Paso 5: piquetes en las esquinas */}
                <Paso n={5} titulo={stepMeta[4].titulo} texto={stepMeta[4].texto}>
                  {(r) => {
                    const cx = 165;
                    const y0 = 184;
                    const k = 0.72;
                    const ccy = y0 - 90 * k;
                    return (
                      <svg width="100%" viewBox="0 0 330 200" fill="none" style={SVG_STYLE}>
                        <path d={arbol(cx, y0, k)} fill={CRUDO} stroke={INK} strokeWidth="1.3" strokeLinejoin="round" />
                        <path d={costuraArbol(cx, y0, k, 22)} stroke={SEAM_COLOR} strokeWidth="1.5" strokeDasharray="4 3" opacity="0.75" />
                        {ESQUINAS.map(([dx, dy], i) => {
                          const x = cx + dx * k;
                          const y = y0 + dy * k;
                          const vx = cx - x;
                          const vy = ccy - y;
                          const len = Math.hypot(vx, vy) || 1;
                          return (
                            <Fade key={i} revealed={r} delay={0.3 + i * 0.07}>
                              <line
                                x1={x}
                                y1={y}
                                x2={x + (vx / len) * 6}
                                y2={y + (vy / len) * 6}
                                stroke={ACCENT}
                                strokeWidth="1.8"
                                strokeLinecap="round"
                              />
                            </Fade>
                          );
                        })}
                        <Fade revealed={r} delay={1.2}>
                          <text x="22" y="40" fontSize="10" fontFamily="serif" fill={ACCENT}>piquetes</text>
                          <text x="22" y="53" fontSize="9" fontFamily="sans-serif" fill={INK} opacity="0.55">
                            sin cortar la costura
                          </text>
                        </Fade>
                      </svg>
                    );
                  }}
                </Paso>

                {/* Paso 6: dar vuelta */}
                <Paso n={6} titulo={stepMeta[5].titulo} texto={stepMeta[5].texto}>
                  {(r) => (
                    <svg width="100%" viewBox="0 0 330 200" fill="none" style={SVG_STYLE}>
                      <Estampas p="m19-p6" escala={0.8} />
                      {[
                        { cx: 85, e: 'grid' as const, arrow: 'M85 160 C108 190 150 170 152 126' },
                        { cx: 245, e: 'rayas' as const, arrow: 'M245 160 C268 190 310 170 312 126' },
                      ].map(({ cx, e, arrow }, i) => (
                        <g key={cx}>
                          <path d={arbol(cx, 158, 0.5)} fill={CRUDO} stroke={INK} strokeWidth="1.2" strokeLinejoin="round" />
                          <Fade revealed={r} delay={1.1 + i * 0.2}>
                            <path d={arbol(cx, 158, 0.5)} fill={fillEstampa('m19-p6', e)} stroke={INK} strokeWidth="1.2" strokeLinejoin="round" />
                          </Fade>
                          <Draw d={arrow} revealed={r} delay={0.3 + i * 0.2} duration={0.8} stroke={ACCENT} strokeWidth={1.6} />
                          <Fade revealed={r} delay={0.9 + i * 0.2}>
                            <path
                              d={`M${cx + 62} 132 L${cx + 67} 125 L${cx + 72} 133`}
                              stroke={ACCENT}
                              strokeWidth="1.6"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                          </Fade>
                        </g>
                      ))}
                      <Fade revealed={r} delay={1.4}>
                        <text x="165" y="26" textAnchor="middle" fontSize="9.5" fontFamily="sans-serif" fill={INK} opacity="0.6">
                          por la abertura de abajo, quedan del derecho
                        </text>
                      </Fade>
                    </svg>
                  )}
                </Paso>

                {/* Paso 7: unir por el medio */}
                <Paso n={7} titulo={stepMeta[6].titulo} texto={stepMeta[6].texto}>
                  {(r) => (
                    <svg width="100%" viewBox="0 0 330 200" fill="none" style={SVG_STYLE}>
                      <Estampas p="m19-p7" />
                      <path d={arbol(172, 172, 0.65)} fill={fillEstampa('m19-p7', 'rayas')} stroke={INK} strokeWidth="1.2" strokeLinejoin="round" />
                      <motion.g
                        initial={{ x: 18, opacity: 0.6 }}
                        animate={r ? { x: 0, opacity: 1 } : { x: 18, opacity: 0.6 }}
                        transition={{ type: 'spring', stiffness: 120, damping: 18, delay: 0.2 }}
                      >
                        <path d={arbol(165, 176, 0.65)} fill={fillEstampa('m19-p7', 'grid')} stroke={INK} strokeWidth="1.3" strokeLinejoin="round" />
                      </motion.g>
                      <Draw d="M165 50 V173" revealed={r} delay={0.8} duration={0.9} stroke={SEAM_COLOR} strokeWidth={2.4} />
                      <Fade revealed={r} delay={1.5}>
                        <text x="165" y="26" textAnchor="middle" fontSize="9.5" fontFamily="sans-serif" fill={INK} opacity="0.6">
                          una arriba de la otra
                        </text>
                        <text x="165" y="194" textAnchor="middle" fontSize="9.5" fontFamily="sans-serif" fill={SEAM_COLOR}>
                          costura recta por el medio
                        </text>
                      </Fade>
                    </svg>
                  )}
                </Paso>

                {/* Paso 8: rellenar */}
                <Paso n={8} titulo={stepMeta[7].titulo} texto={stepMeta[7].texto}>
                  {(r) => (
                    <svg width="100%" viewBox="0 0 330 200" fill="none" style={SVG_STYLE}>
                      <Estampas p="m19-p8" />
                      <path d={arbol(150, 176, 0.65)} fill={fillEstampa('m19-p8', 'lunares')} stroke={INK} strokeWidth="1.3" strokeLinejoin="round" />
                      <line x1="150" y1="52" x2="150" y2="174" stroke={SEAM_COLOR} strokeWidth="1.6" strokeDasharray="4 3" />
                      {[
                        [140, 160],
                        [162, 150],
                        [146, 132],
                        [160, 112],
                        [148, 92],
                        [154, 74],
                      ].map(([x, y], i) => (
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

                {/* Paso 9: cerrar a mano */}
                <Paso n={9} titulo={stepMeta[8].titulo} texto={stepMeta[8].texto}>
                  {(r) => (
                    <svg width="100%" viewBox="0 0 330 200" fill="none" style={SVG_STYLE}>
                      <Estampas p="m19-p9" />
                      <path d={arbol(165, 168, 0.78)} fill={fillEstampa('m19-p9', 'grid')} stroke={INK} strokeWidth="1.4" strokeLinejoin="round" />
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Fade key={i} revealed={r} delay={0.3 + i * 0.12}>
                          <line
                            x1={150 + i * 7}
                            y1="160"
                            x2={155 + i * 7}
                            y2="172"
                            stroke={SEAM_COLOR}
                            strokeWidth="1.8"
                            strokeLinecap="round"
                          />
                        </Fade>
                      ))}
                      <Fade revealed={r} delay={1.2}>
                        {/* Aguja con hilo */}
                        <line x1="188" y1="170" x2="224" y2="146" stroke={INK} strokeWidth="1.8" strokeLinecap="round" />
                        <ellipse cx="221" cy="148" rx="2.2" ry="1" fill="#ffffff" stroke={INK} strokeWidth="0.8" transform="rotate(-34 221 148)" />
                        <path d="M221 148 C238 138 252 160 272 150" stroke={SEAM_COLOR} strokeWidth="1.2" strokeLinecap="round" />
                        <text x="165" y="192" textAnchor="middle" fontSize="10" fontFamily="serif" fill={INK}>cerrar la abertura a mano</text>
                      </Fade>
                    </svg>
                  )}
                </Paso>

                {/* Paso 10: el moño */}
                <Paso n={10} titulo={stepMeta[9].titulo} texto={stepMeta[9].texto}>
                  {(r) => (
                    <svg width="100%" viewBox="0 0 330 200" fill="none" style={SVG_STYLE}>
                      <Estampas p="m19-p10" />
                      <path d={arbol(165, 178, 0.62)} fill={fillEstampa('m19-p10', 'rayas')} stroke={INK} strokeWidth="1.3" strokeLinejoin="round" />
                      <line x1="165" y1="56" x2="165" y2="176" stroke={INK} strokeWidth="1" opacity="0.35" />
                      <motion.g
                        initial={{ y: -28, opacity: 0 }}
                        animate={r ? { y: 0, opacity: 1 } : { y: -28, opacity: 0 }}
                        transition={{ type: 'spring', stiffness: 260, damping: 14, delay: 0.4 }}
                      >
                        <Mono x={165} y={56} s={1.3} color={BOW} />
                      </motion.g>
                      <Fade revealed={r} delay={1.0}>
                        <line x1="196" y1="54" x2="232" y2="44" stroke={ACCENT} strokeWidth="1" />
                        <text x="236" y="42" fontSize="9.5" fontFamily="sans-serif" fill={ACCENT}>pegado con</text>
                        <text x="236" y="54" fontSize="9.5" fontFamily="sans-serif" fill={ACCENT}>silicona</text>
                      </Fade>
                      <Fade revealed={r} delay={1.4}>
                        {[
                          [70, 70],
                          [262, 120],
                          [92, 150],
                        ].map(([x, y]) => (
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

            {/* Feliz Navidad */}
            <motion.div
              initial={{ opacity: 0, y: 18, scale: 0.98 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ type: 'spring', stiffness: 160, damping: 20 }}
              className="text-center py-6"
            >
              <p
                className="font-display italic text-dark leading-none"
                style={{ fontSize: 'clamp(2.2rem, 8vw, 4rem)', fontWeight: 400 }}
              >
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

            {/* Tip final */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.6, ease }}
              className="bg-dark text-cream px-8 py-8 flex gap-5 items-start"
            >
              <span className="font-display text-cream text-3xl leading-none mt-1 shrink-0">★</span>
              <div>
                <p className="text-xs tracking-[0.2em] uppercase font-bold text-cream mb-2">Aplicá la teoría</p>
                <p className="text-cream text-base leading-relaxed">
                  Antes de cortar, armá tu moodboard: elegí una paleta de dos a cuatro colores y combiná estampados
                  dentro de ella. Si hacés varios árboles, van a verse como una colección, aunque ninguno sea igual a
                  otro.
                </p>
              </div>
            </motion.div>

          </div>
        </section>

        <CarruselModulo19 />

      </div>
    </MotionConfig>
  );
}
