import { useEffect, useState } from 'react';
import type { ComponentType } from 'react';
import { motion, MotionConfig, useReducedMotion } from 'framer-motion';
import { Layers, Pencil, Ruler, Scissors, Spool } from 'lucide-react';
import { useRevealOnScroll } from '../hooks/useRevealOnScroll';
import { Draw, Fade, Paso } from '../components/PracticaUI';

const WORD = 'CARTERA';
const TYPE_SPEED = 130;
const ERASE_SPEED = 70;
const ease = [0.22, 1, 0.36, 1] as const;

const ACCENT = '#9B4B57';
const SEAM_COLOR = '#E0227C';
const SPOT_DARK = '#4A3020';
const SPOT_OCHRE = '#C8913F';
const ANIMAL_BASE = '#EFE3CC';
const LINING = '#EBDAD6';
const KRAFT = '#D9C3A0';
const FABRIC = '#F5F0E8';
const FABRIC_2 = '#EDE8DC';
const INK = '#1a1a1a';

type IconCmp = ComponentType<{ size?: number; strokeWidth?: number; className?: string }>;

const MATERIALES: { cat: string; detalle: string; Icon: IconCmp }[] = [
  { cat: 'Tela exterior', detalle: 'con cuerpo, por ejemplo gabardina de algodón', Icon: Layers },
  {
    cat: 'Tela interior',
    detalle: 'para forrar: tusor, algodón o la misma tela exterior para darle más cuerpo',
    Icon: Layers,
  },
  { cat: 'Hilo', detalle: 'al tono o en contraste', Icon: Spool },
];

const HERRAMIENTAS = ['Papel madera', 'Lápiz', 'Goma', 'Tijera', 'Regla, escuadra o centímetro'];

const CORTES = [
  { k: 'Medio molde', v: '× 1 doble' },
  { k: 'Tela exterior', v: '× 2' },
  { k: 'Forro', v: '× 2' },
];

const stepMeta = [
  {
    titulo: 'Cortar la tela exterior',
    texto: 'Colocar el molde sobre la tela exterior doblada (× 1 doble) y cortar dos veces.',
  },
  {
    titulo: 'Cortar el forro',
    texto: 'Colocar el molde sobre la tela interior doblada (× 1 doble) y cortar dos veces, para forrar la cartera.',
  },
  {
    titulo: 'Coser laterales y base',
    texto:
      'Enfrentar derechos y coser los laterales y la base, en la tela exterior y en la interior. En la tela interior, dejar unos centímetros sin coser en uno de los laterales: por ahí vas a dar vuelta la cartera.',
  },
  {
    titulo: 'Cerrar los fuelles',
    texto: 'Con las piezas ya cosidas, cerrar los fuelles enfrentando las costuras y coserlos con costura recta.',
  },
  {
    titulo: 'Unir exterior y forro',
    texto: 'Para unir las dos piezas de la cartera, enfrentar derechos y coser la parte superior.',
  },
  { titulo: 'Dar vuelta', texto: 'Ya unidas, dar vuelta la cartera por el lateral que quedó abierto.' },
  { titulo: 'Cerrar la abertura', texto: 'Cerrar esa abertura con costura recta para emprolijar.' },
  {
    titulo: 'Unir las manijas',
    texto: 'Para terminar, unir las manijas metiendo una adentro de la otra y coser recto.',
  },
];

/* ── Geometría de la cartera ──
   Medio molde en unidades propias: el doblez está en x = 0 y la base en y = 0.
   Base de 130 de ancho, cuadrado de fuelle de 18 en la esquina, manija que sube hasta y = -210
   y escote curvo que baja hasta y = -120 sobre el doblez. Esquemas sin escala. */

const r1 = (n: number) => Math.round(n * 10) / 10;

function pts(cx: number, y0: number, k: number) {
  return (dx: number, dy: number) => `${r1(cx + dx * k)} ${r1(y0 + dy * k)}`;
}

/* Medio molde, abierto sobre el doblez */
function medioMolde(fx: number, y0: number, k: number) {
  const p = pts(fx, y0, k);
  return `M${p(0, 0)} L${p(112, 0)} L${p(112, -18)} L${p(130, -18)} C${p(132, -80)} ${p(102, -150)} ${p(82, -210)} L${p(54, -210)} C${p(54, -155)} ${p(26, -120)} ${p(0, -120)}`;
}

/* Pieza entera (molde abierto). Con `cerrado`, las esquinas del fuelle ya cosidas. */
function pieza(cx: number, y0: number, k: number, cerrado = false) {
  const p = pts(cx, y0, k);
  const derecha = cerrado ? `L${p(112, 0)} L${p(130, -18)}` : `L${p(112, 0)} L${p(112, -18)} L${p(130, -18)}`;
  const izquierda = cerrado ? `L${p(-130, -18)} L${p(-112, 0)}` : `L${p(-130, -18)} L${p(-112, -18)} L${p(-112, 0)}`;
  return [
    `M${p(-112, 0)}`,
    derecha,
    `C${p(132, -80)} ${p(102, -150)} ${p(82, -210)}`,
    `L${p(54, -210)}`,
    `C${p(54, -155)} ${p(26, -120)} ${p(0, -120)}`,
    `C${p(-26, -120)} ${p(-54, -155)} ${p(-54, -210)}`,
    `L${p(-82, -210)}`,
    `C${p(-102, -150)} ${p(-132, -80)} ${p(-130, -18)}`,
    izquierda,
    'Z',
  ].join(' ');
}

/* Costuras de laterales y base, un poco hacia adentro del borde.
   Con `abertura`, el lateral derecho queda con un tramo sin coser (curva partida por De Casteljau). */
function costuras(cx: number, y0: number, k: number, abertura = false) {
  const ks = k * 0.92;
  const p = pts(cx, y0 - 3, ks);
  const izquierda = `M${p(-82, -210)} C${p(-102, -150)} ${p(-132, -80)} ${p(-130, -18)}`;
  const base = `M${p(-112, 0)} L${p(112, 0)}`;
  const derecha = abertura
    ? `M${p(130, -18)} C${p(130.5, -33.5)} ${p(129, -49.5)} ${p(126.1, -65.7)} M${p(114.25, -114.75)} C${p(104.5, -147.5)} ${p(92, -180)} ${p(82, -210)}`
    : `M${p(130, -18)} C${p(132, -80)} ${p(102, -150)} ${p(82, -210)}`;
  return `${izquierda} ${base} ${derecha}`;
}

/* Tramo del lateral que queda abierto en el forro */
function tramoAbierto(cx: number, y0: number, k: number) {
  const p = pts(cx, y0 - 3, k * 0.92);
  return `M${p(126.1, -65.7)} C${p(123.3, -81.9)} ${p(119.1, -98.4)} ${p(114.25, -114.75)}`;
}

/* Costura de la parte superior: el escote curvo de lado a lado */
function costuraSuperior(cx: number, y0: number, k: number) {
  const p = pts(cx, y0 + 4, k);
  return `M${p(-58, -210)} C${p(-58, -151)} ${p(-28, -116)} ${p(0, -116)} C${p(28, -116)} ${p(58, -151)} ${p(58, -210)}`;
}

/* Estampa animal de la tela exterior, igual a la de las fotos */
function Animal({ id }: { id: string }) {
  return (
    <defs>
      <pattern id={id} width="26" height="24" patternUnits="userSpaceOnUse" patternTransform="rotate(-14) scale(1.4)">
        <rect width="26" height="24" fill={ANIMAL_BASE} />
        <ellipse cx="7.5" cy="7.5" rx="3.4" ry="2.7" fill={SPOT_OCHRE} opacity="0.65" />
        <path d="M3.6 7 C4.2 3.8 9.6 3.2 11.2 6" stroke={SPOT_DARK} strokeWidth="1.7" strokeLinecap="round" fill="none" />
        <path d="M11.3 9.2 C10.2 11.6 6.4 12.1 4.5 10.4" stroke={SPOT_DARK} strokeWidth="1.7" strokeLinecap="round" fill="none" />
        <ellipse cx="19.5" cy="17.5" rx="2.3" ry="1.8" fill={SPOT_DARK} />
        <ellipse cx="20.5" cy="5" rx="1.4" ry="1.15" fill={SPOT_DARK} opacity="0.85" />
        <path d="M13 20 C14.2 17.4 16 16.6 16.6 15" stroke={SPOT_DARK} strokeWidth="1.5" strokeLinecap="round" fill="none" />
      </pattern>
    </defs>
  );
}

/* Marco común de los esquemas */
const SVG_STYLE = { maxWidth: 380, margin: '0 auto', display: 'block', width: '100%' } as const;

/* Pasos 1 y 2: el molde sobre la tela doblada */
function CorteEnDoblez({ revealed, id, forro }: { revealed: boolean; id: string; forro?: boolean }) {
  const fx = 110;
  const y0 = 166;
  const k = 0.6;
  return (
    <svg width="100%" viewBox="0 0 330 200" fill="none" style={SVG_STYLE}>
      {!forro && <Animal id={id} />}
      <rect x={fx} y="20" width="122" height="162" fill={forro ? LINING : `url(#${id})`} stroke={INK} strokeWidth="1.2" />
      <line x1={fx} y1="20" x2={fx} y2="182" stroke={INK} strokeWidth="2.4" />
      <text
        x={fx - 10}
        y="101"
        textAnchor="middle"
        fontSize="9.5"
        fontFamily="sans-serif"
        fill={INK}
        opacity="0.6"
        transform={`rotate(-90 ${fx - 10} 101)`}
      >
        doblez de la tela
      </text>

      <path d={`${medioMolde(fx, y0, k)} Z`} fill={KRAFT} fillOpacity="0.92" />
      <Draw d={medioMolde(fx, y0, k)} revealed={revealed} delay={0.25} duration={1.2} stroke={INK} strokeWidth={1.8} />

      <Fade revealed={revealed} delay={1.1}>
        <Scissors x={fx + 94} y={26} size={16} strokeWidth={1.7} color={INK} />
        <text x="276" y="96" textAnchor="middle" fontSize="24" fontFamily="serif" fill={INK}>× 2</text>
        <text x="276" y="114" textAnchor="middle" fontSize="9.5" fontFamily="sans-serif" fill={forro ? ACCENT : INK} opacity={forro ? 1 : 0.6}>
          {forro ? 'tela interior' : 'tela exterior'}
        </text>
        <text x="276" y="127" textAnchor="middle" fontSize="9.5" fontFamily="sans-serif" fill={INK} opacity="0.45">
          cortar dos veces
        </text>
      </Fade>
    </svg>
  );
}

export function Module18Practica() {
  const reduce = useReducedMotion();
  const [displayed, setDisplayed] = useState(reduce ? WORD : '');
  const [erasing, setErasing] = useState(false);
  const [cursorVisible, setCursorVisible] = useState(true);

  // Reveal de la moldería sin IntersectionObserver (falla sobre SVG en Safari)
  const [moldeRef, showMolde] = useRevealOnScroll<HTMLDivElement>();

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

  /* Medio molde grande de la sección de moldería */
  const MFX = 120;
  const MY0 = 250;

  return (
    <MotionConfig reducedMotion="user">
      <div className="w-full font-body text-dark overflow-hidden bg-cream pb-32">

        {/* ── HERO ── */}
        <div
          className="flex flex-col items-center justify-center px-6"
          style={{ minHeight: '100svh', paddingTop: '8vh', paddingBottom: '8vh' }}
        >
          <p
            className="font-body uppercase text-dark font-bold text-center"
            style={{ fontSize: '11px', letterSpacing: '0.3em', marginBottom: '1.2rem' }}
          >
            Práctica · Módulo XVIII
          </p>

          <div
            className="font-display text-dark text-center leading-none select-none"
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
            className="font-display italic text-dark text-center leading-none"
            style={{ fontSize: 'clamp(1.3rem, 4vw, 2.2rem)', fontWeight: 400, marginTop: '0.6rem', marginBottom: '3vh' }}
          >
            con fuelle y forro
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
                src="/modulo18/bolso1.jpg"
                alt="Cartera de tela con estampa animal apoyada sobre un sillón color crema, con las manijas cruzadas"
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
                src="/modulo18/bolso2.jpg"
                alt="Cartera de tela con estampa animal colgada de un gancho sobre una pared de cemento, con las manijas unidas arriba"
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
              Partimos de un medio molde que se usa sobre la tela doblada (× 1 doble), con el fuelle recortado en
              sus laterales inferiores. El mismo molde sirve para la tela exterior y para el forro.
            </p>

            {/* SVG moldería: medio molde sobre el doblez */}
            <div
              ref={moldeRef}
              className="w-full overflow-hidden bg-white"
              style={{ padding: '28px 16px', outline: '1px solid hsl(var(--border) / 0.5)' }}
            >
              <svg
                viewBox="0 0 360 290"
                style={{ width: '100%', maxWidth: 480, height: 'auto', display: 'block', margin: '0 auto' }}
                fill="none"
                role="img"
                aria-label="Medio molde de la cartera: base con un cuadrado de fuelle en la esquina, lateral curvo que sube hasta la manija y escote curvo que baja hasta el doblez"
              >
                {/* Relleno del molde */}
                <motion.path
                  d={`${medioMolde(MFX, MY0, 1)} Z`}
                  stroke="none"
                  initial={{ fill: FABRIC }}
                  animate={showMolde ? { fill: FABRIC_2 } : { fill: FABRIC }}
                  transition={{ duration: 0.6, delay: 1.1, ease }}
                />
                <Draw d={medioMolde(MFX, MY0, 1)} revealed={showMolde} delay={0.2} duration={1.4} stroke={INK} strokeWidth={1.8} />

                {/* Doblez */}
                <Fade revealed={showMolde} delay={0.05}>
                  <line
                    x1={MFX}
                    y1={MY0 - 120}
                    x2={MFX}
                    y2={MY0}
                    stroke={INK}
                    strokeWidth="1.2"
                    strokeDasharray="6 4"
                  />
                  <text
                    x={MFX - 12}
                    y={MY0 - 60}
                    textAnchor="middle"
                    fontSize="10.5"
                    fontFamily="sans-serif"
                    fill={INK}
                    opacity="0.6"
                    transform={`rotate(-90 ${MFX - 12} ${MY0 - 60})`}
                  >
                    doblez de la tela
                  </text>
                </Fade>

                {/* Fuelle: cuadrado que se recorta en la esquina */}
                <Fade revealed={showMolde} delay={1.3}>
                  <rect x={MFX + 112} y={MY0 - 18} width="18" height="18" fill={SEAM_COLOR} opacity="0.14" />
                  <rect
                    x={MFX + 112}
                    y={MY0 - 18}
                    width="18"
                    height="18"
                    stroke={SEAM_COLOR}
                    strokeWidth="1"
                    strokeDasharray="3 2"
                  />
                  <line x1={MFX + 134} y1={MY0 - 9} x2={MFX + 158} y2={MY0 - 9} stroke={ACCENT} strokeWidth="1" />
                  <text x={MFX + 162} y={MY0 - 5} fontSize="11" fontFamily="serif" fill={ACCENT}>fuelle</text>
                </Fade>

                {/* Manija */}
                <Fade revealed={showMolde} delay={1.45}>
                  <line x1={MFX + 68} y1={MY0 - 214} x2={MFX + 68} y2={MY0 - 224} stroke={INK} strokeWidth="0.9" opacity="0.5" />
                  <text x={MFX + 68} y={MY0 - 229} textAnchor="middle" fontSize="11" fontFamily="serif" fill={INK}>manija</text>
                  <text x={MFX + 4} y={MY0 - 178} fontSize="10" fontFamily="sans-serif" fill={INK} opacity="0.5">escote</text>
                </Fade>

                {/* Etiqueta central */}
                <Fade revealed={showMolde} delay={1.6}>
                  <text x={MFX + 58} y={MY0 - 52} textAnchor="middle" fontSize="13" fontFamily="serif" fill={INK}>
                    Medio molde
                  </text>
                  <text x={MFX + 58} y={MY0 - 36} textAnchor="middle" fontSize="10" fontFamily="sans-serif" fill={INK} opacity="0.5">
                    × 1 doble
                  </text>
                </Fade>
              </svg>
              <p className="text-center text-xs text-dark/45 italic mt-4 max-w-md mx-auto leading-relaxed">
                El borde punteado va sobre el doblez de la tela: al cortar, el molde se abre y queda la pieza entera.
                Lo rosado, en la esquina inferior, es el fuelle que se recorta.
              </p>
            </div>

            {/* Cortes */}
            <div className="grid grid-cols-3 gap-px" style={{ background: 'hsl(var(--border) / 0.3)' }}>
              {CORTES.map((m, i) => (
                <motion.div
                  key={m.k}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-20px' }}
                  transition={{ duration: 0.5, delay: i * 0.09, ease }}
                  className="bg-cream px-3 py-7 text-center"
                >
                  <p
                    className="font-display text-dark leading-none"
                    style={{ fontSize: 'clamp(1.2rem, 4.2vw, 1.9rem)', fontWeight: 400 }}
                  >
                    {m.v}
                  </p>
                  <p className="text-xs text-dark/45 mt-2 uppercase tracking-widest">{m.k}</p>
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

                {/* Paso 1: cortar la tela exterior */}
                <Paso n={1} titulo={stepMeta[0].titulo} texto={stepMeta[0].texto}>
                  {(r) => <CorteEnDoblez revealed={r} id="m18-animal-p1" />}
                </Paso>

                {/* Paso 2: cortar el forro */}
                <Paso n={2} titulo={stepMeta[1].titulo} texto={stepMeta[1].texto}>
                  {(r) => <CorteEnDoblez revealed={r} id="m18-forro-p2" forro />}
                </Paso>

                {/* Paso 3: coser laterales y base */}
                <Paso n={3} titulo={stepMeta[2].titulo} texto={stepMeta[2].texto}>
                  {(r) => (
                    <svg width="100%" viewBox="0 0 330 200" fill="none" style={SVG_STYLE}>
                      <Animal id="m18-animal-p3" />
                      <path d={pieza(75, 148, 0.5)} fill="url(#m18-animal-p3)" stroke={INK} strokeWidth="1.3" strokeLinejoin="round" />
                      <path d={pieza(210, 148, 0.5)} fill={LINING} stroke={INK} strokeWidth="1.3" strokeLinejoin="round" />
                      <Fade revealed={r} delay={0.3}>
                        <path d={costuras(75, 148, 0.5)} stroke={SEAM_COLOR} strokeWidth="1.8" strokeDasharray="4 3" />
                      </Fade>
                      <Fade revealed={r} delay={0.6}>
                        <path d={costuras(210, 148, 0.5, true)} stroke={SEAM_COLOR} strokeWidth="1.8" strokeDasharray="4 3" />
                      </Fade>
                      <Fade revealed={r} delay={0.95}>
                        <circle cx="268" cy="114.8" r="2.4" fill={ACCENT} />
                        <circle cx="262.6" cy="92.2" r="2.4" fill={ACCENT} />
                        <text x="276" y="106" fontSize="9.5" fontFamily="sans-serif" fill={ACCENT}>abertura</text>
                        <text x="75" y="172" textAnchor="middle" fontSize="10" fontFamily="serif" fill={INK}>exterior</text>
                        <text x="210" y="172" textAnchor="middle" fontSize="10" fontFamily="serif" fill={INK}>forro</text>
                        <text x="142" y="194" textAnchor="middle" fontSize="9.5" fontFamily="sans-serif" fill={SEAM_COLOR}>
                          laterales y base, derecho con derecho
                        </text>
                      </Fade>
                    </svg>
                  )}
                </Paso>

                {/* Paso 4: cerrar los fuelles */}
                <Paso n={4} titulo={stepMeta[3].titulo} texto={stepMeta[3].texto}>
                  {(r) => (
                    <svg width="100%" viewBox="0 0 330 200" fill="none" style={SVG_STYLE}>
                      {/* Esquina con el fuelle abierto */}
                      <path d="M30 40 H125 V128 H105 V150 H30 Z" fill={FABRIC_2} stroke={INK} strokeWidth="1.3" strokeLinejoin="round" />
                      <line x1="119" y1="40" x2="119" y2="128" stroke={SEAM_COLOR} strokeWidth="1.8" strokeDasharray="4 3" />
                      <line x1="30" y1="144" x2="105" y2="144" stroke={SEAM_COLOR} strokeWidth="1.8" strokeDasharray="4 3" />
                      <text x="78" y="170" textAnchor="middle" fontSize="10" fontFamily="serif" fill={INK}>fuelle abierto</text>

                      <Draw d="M146 95 H180" revealed={r} delay={0.3} duration={0.5} stroke={ACCENT} strokeWidth={1.6} />
                      <Fade revealed={r} delay={0.7}>
                        <path d="M175 90 L181 95 L175 100" stroke={ACCENT} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                      </Fade>

                      {/* Fuelle cerrado: las dos costuras se encuentran y se cose recto */}
                      <Fade revealed={r} delay={0.6}>
                        <path d="M200 40 H292 V120 L272 150 H200 Z" fill={FABRIC_2} stroke={INK} strokeWidth="1.3" strokeLinejoin="round" />
                        <line x1="286" y1="40" x2="282" y2="134" stroke={SEAM_COLOR} strokeWidth="1.8" strokeDasharray="4 3" />
                        <line x1="200" y1="144" x2="276" y2="144" stroke={SEAM_COLOR} strokeWidth="1.8" strokeDasharray="4 3" />
                      </Fade>
                      <Draw d="M287 122 L268 149" revealed={r} delay={1.1} duration={0.6} stroke={SEAM_COLOR} strokeWidth={2.4} />
                      <Fade revealed={r} delay={1.4}>
                        <circle cx="282" cy="135" r="2.6" fill={ACCENT} />
                        <text x="246" y="170" textAnchor="middle" fontSize="10" fontFamily="serif" fill={INK}>fuelle cerrado</text>
                        <text x="246" y="186" textAnchor="middle" fontSize="9.5" fontFamily="sans-serif" fill={SEAM_COLOR}>costura recta</text>
                        <text x="165" y="24" textAnchor="middle" fontSize="9.5" fontFamily="sans-serif" fill={INK} opacity="0.55">
                          enfrentar las costuras
                        </text>
                      </Fade>
                    </svg>
                  )}
                </Paso>

                {/* Paso 5: unir exterior y forro por la parte superior */}
                <Paso n={5} titulo={stepMeta[4].titulo} texto={stepMeta[4].texto}>
                  {(r) => (
                    <svg width="100%" viewBox="0 0 330 200" fill="none" style={SVG_STYLE}>
                      <Animal id="m18-animal-p5" />
                      <path d={pieza(171, 170, 0.6, true)} fill={LINING} stroke={INK} strokeWidth="1.2" strokeLinejoin="round" />
                      <path d={pieza(165, 165, 0.6, true)} fill="url(#m18-animal-p5)" stroke={INK} strokeWidth="1.3" strokeLinejoin="round" />
                      <Fade revealed={r} delay={0.4}>
                        <path d={costuraSuperior(165, 165, 0.6)} stroke={SEAM_COLOR} strokeWidth="2" strokeDasharray="4 3" />
                      </Fade>
                      <Fade revealed={r} delay={0.8}>
                        <text x="165" y="22" textAnchor="middle" fontSize="10" fontFamily="sans-serif" fill={INK} opacity="0.6">
                          derecho con derecho
                        </text>
                        <text x="262" y="160" fontSize="9.5" fontFamily="sans-serif" fill={ACCENT}>forro</text>
                        <text x="165" y="194" textAnchor="middle" fontSize="9.5" fontFamily="sans-serif" fill={SEAM_COLOR}>
                          costura en la parte superior
                        </text>
                      </Fade>
                    </svg>
                  )}
                </Paso>

                {/* Paso 6: dar vuelta por el lateral abierto */}
                <Paso n={6} titulo={stepMeta[5].titulo} texto={stepMeta[5].texto}>
                  {(r) => (
                    <svg width="100%" viewBox="0 0 330 200" fill="none" style={SVG_STYLE}>
                      <Animal id="m18-animal-p6" />
                      <path d={pieza(150, 168, 0.6, true)} fill={LINING} stroke={INK} strokeWidth="1.3" strokeLinejoin="round" />
                      <path d={costuras(150, 168, 0.6, true)} stroke={SEAM_COLOR} strokeWidth="1.6" strokeDasharray="4 3" opacity="0.8" />
                      <Fade revealed={r} delay={1.3}>
                        <path d={pieza(150, 168, 0.6, true)} fill="url(#m18-animal-p6)" stroke={INK} strokeWidth="1.3" strokeLinejoin="round" />
                      </Fade>
                      <Draw d="M168 122 C196 116 222 108 270 92" revealed={r} delay={0.3} duration={0.9} stroke={ACCENT} strokeWidth={1.8} />
                      <Fade revealed={r} delay={1.0}>
                        <path d="M262 88 L271 92 L264 99" stroke={ACCENT} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                        <text x="322" y="62" textAnchor="end" fontSize="9.5" fontFamily="sans-serif" fill={ACCENT}>dar vuelta</text>
                        <text x="322" y="75" textAnchor="end" fontSize="9.5" fontFamily="sans-serif" fill={ACCENT}>por la abertura</text>
                      </Fade>
                      <Fade revealed={r} delay={1.4}>
                        <text x="150" y="192" textAnchor="middle" fontSize="9.5" fontFamily="sans-serif" fill={INK} opacity="0.55">
                          la cartera queda del derecho
                        </text>
                      </Fade>
                    </svg>
                  )}
                </Paso>

                {/* Paso 7: cerrar la abertura */}
                <Paso n={7} titulo={stepMeta[6].titulo} texto={stepMeta[6].texto}>
                  {(r) => (
                    <svg width="100%" viewBox="0 0 330 200" fill="none" style={SVG_STYLE}>
                      <path d={pieza(165, 168, 0.6, true)} fill={LINING} stroke={INK} strokeWidth="1.3" strokeLinejoin="round" />
                      <path d={costuras(165, 168, 0.6, true)} stroke={SEAM_COLOR} strokeWidth="1.6" strokeDasharray="4 3" opacity="0.8" />
                      <Draw d={tramoAbierto(165, 168, 0.6)} revealed={r} delay={0.35} duration={0.8} stroke={SEAM_COLOR} strokeWidth={2.6} />
                      <Fade revealed={r} delay={1.0}>
                        <text x="165" y="22" textAnchor="middle" fontSize="10" fontFamily="sans-serif" fill={ACCENT}>
                          abertura del forro
                        </text>
                        <text x="165" y="192" textAnchor="middle" fontSize="9.5" fontFamily="sans-serif" fill={SEAM_COLOR}>
                          costura recta para cerrar y emprolijar
                        </text>
                      </Fade>
                    </svg>
                  )}
                </Paso>

                {/* Paso 8: unir las manijas una dentro de otra */}
                <Paso n={8} titulo={stepMeta[7].titulo} texto={stepMeta[7].texto}>
                  {(r) => (
                    <svg width="100%" viewBox="0 0 330 200" fill="none" style={SVG_STYLE}>
                      <Animal id="m18-animal-p8" />
                      {/* Manija que entra desde abajo */}
                      <motion.g
                        initial={{ y: 26 }}
                        animate={r ? { y: 0 } : { y: 26 }}
                        transition={{ type: 'spring', stiffness: 120, damping: 18, delay: 0.3 }}
                      >
                        <rect x="147" y="88" width="36" height="92" fill="url(#m18-animal-p8)" stroke={INK} strokeWidth="1.3" />
                      </motion.g>
                      {/* Manija de arriba: recibe a la otra */}
                      <rect x="143" y="16" width="44" height="108" fill="url(#m18-animal-p8)" stroke={INK} strokeWidth="1.3" />
                      <Fade revealed={r} delay={0.9}>
                        <rect x="147" y="88" width="36" height="36" stroke={INK} strokeWidth="1" strokeDasharray="3 2" opacity="0.6" />
                      </Fade>
                      <Fade revealed={r} delay={1.2}>
                        <line x1="143" y1="100" x2="187" y2="100" stroke={SEAM_COLOR} strokeWidth="2" strokeDasharray="4 3" />
                        <line x1="143" y1="114" x2="187" y2="114" stroke={SEAM_COLOR} strokeWidth="2" strokeDasharray="4 3" />
                        <text x="134" y="56" textAnchor="end" fontSize="10" fontFamily="serif" fill={INK}>manija</text>
                        <text x="134" y="160" textAnchor="end" fontSize="10" fontFamily="serif" fill={INK}>manija</text>
                        <text x="198" y="93" fontSize="9.5" fontFamily="sans-serif" fill={INK} opacity="0.6">una dentro de otra</text>
                        <text x="198" y="111" fontSize="9.5" fontFamily="sans-serif" fill={SEAM_COLOR}>costura recta</text>
                      </Fade>
                      <Fade revealed={r} delay={1.6}>
                        <text x="165" y="196" textAnchor="middle" fontSize="11" fontFamily="serif" fill={INK}>
                          ¡Cartera terminada! <tspan fill={ACCENT}>♥</tspan>
                        </text>
                      </Fade>
                    </svg>
                  )}
                </Paso>

              </div>
            </div>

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
                  Antes de comprar la tela, mirala con ojos de costura consciente: densidad, grosor y cómo aguanta el
                  lavado. Una cartera se usa todos los días. Y si te sobran retazos, guardalos: sirven para un
                  bolsillo interno o para combinar las manijas.
                </p>
              </div>
            </motion.div>

          </div>
        </section>

      </div>
    </MotionConfig>
  );
}
