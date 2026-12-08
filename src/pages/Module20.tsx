import { useEffect, useState } from 'react';
import type { CSSProperties } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion, MotionConfig, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, Heart, Ribbon, Scissors, Sparkles, Tag, Layers } from 'lucide-react';
import { Rise, SectionHead } from '../components/ModuloUI';
import { Acebo, Baston, Bolita, Campana, GuirnaldaDivider, LazoGrande, Lucecitas, Nieve, Pina, Regalito, Sticker } from '../components/Navidad20UI';
import { CarruselModulo20Teoria } from '../components/CarruselModulo20Teoria';
import { ESTILOS, GOLD, PALETAS, PINE, WINE } from '../lib/navidad20';

const ease = [0.22, 1, 0.36, 1] as const;
const ACCENT = '#9B4B57';
const CREAM_WARM = '#fff2e6';

const OUTLINE: CSSProperties = { outline: '1px solid hsl(var(--border) / 0.5)' };

/* ── Datos ── */

const RECOMENDACIONES_TELAS = [
  'Elegir una tela protagonista y acompañarla con otras más discretas.',
  'Repetir algún color del estampado en las telas lisas para lograr continuidad.',
  'Evitar combinar demasiados estampados diferentes si buscamos un resultado delicado.',
  'Tener en cuenta el grosor, la caída y la estructura de cada tela.',
  'Considerar el uso final del producto al elegir los materiales.',
];

const DETALLES = ['Una cinta', 'Un botón', 'Un vivo', 'Una etiqueta', 'Un pequeño aplique'];

const GALERIA_PALETAS = [
  { src: '/modulo20/paleta-rose-pine-wine-pink.png', alt: 'Paleta de colores Rose, Pine, Wine y Pink: rosa viejo, verde pino, bordó y rosa pálido' },
  { src: '/modulo20/paleta-tierra-navidad.png', alt: 'Paleta de colores mashed potatoes, artichoke, green bean, cranberry, cabernet y mulled wine: cremas, verdes y bordós profundos' },
  { src: '/modulo20/paleta-olive-sand-rose-plum.png', alt: 'Paleta de colores Olive, Sand, Rose, Plum y Taupe: verde oliva, arena, rosa viejo, ciruela y topo' },
];

/* ── Paleta: elegí una combinación navideña y mirá cómo se siente ── */

function PaletaSelector() {
  const [sel, setSel] = useState(PALETAS[0].key);
  const actual = PALETAS.find((p) => p.key === sel) ?? PALETAS[0];

  return (
    <div className="grid gap-5 sm:grid-cols-[1.1fr_1fr] sm:items-center">
      <div className="bg-white px-6 py-8 sm:px-8" style={OUTLINE}>
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={actual.key}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.3, ease }}
          >
            <div className="flex justify-center gap-2 mb-5" aria-hidden="true">
              {actual.colores.map((c, i) => (
                <span
                  key={c + i}
                  className="block"
                  style={{ width: 54, height: 78, background: c, outline: '1px solid #00000014', borderRadius: 3 }}
                />
              ))}
            </div>
            <p className="text-center font-display italic text-dark leading-snug" style={{ fontSize: 'clamp(1.2rem, 3.4vw, 1.6rem)' }}>
              {actual.nombre}
            </p>
            <p className="text-center text-sm text-dark/55 mt-1">{actual.sensacion.toLowerCase()}</p>
          </motion.div>
        </AnimatePresence>
      </div>

      <div>
        <p className="text-xs tracking-[0.2em] uppercase font-bold text-dark/45 mb-3">Elegí una paleta</p>
        <div className="grid gap-2" role="group" aria-label="Paletas navideñas">
          {PALETAS.map((p) => {
            const on = sel === p.key;
            return (
              <motion.button
                key={p.key}
                type="button"
                aria-pressed={on}
                onClick={() => setSel(p.key)}
                whileTap={{ scale: 0.98 }}
                transition={{ type: 'spring', stiffness: 420, damping: 28 }}
                className={`flex items-center gap-3 px-4 py-3 min-h-[48px] text-left cursor-pointer transition-colors duration-200 ${
                  on ? 'bg-dark text-cream' : 'bg-white text-dark'
                }`}
                style={{ outline: on ? '1px solid hsl(var(--dark))' : '1px solid hsl(var(--border) / 0.7)' }}
              >
                <span className="flex gap-1 shrink-0" aria-hidden="true">
                  {p.colores.map((c, i) => (
                    <span key={c + i} className="w-3.5 h-3.5 rounded-full" style={{ background: c, outline: '1px solid #00000022' }} />
                  ))}
                </span>
                <span className="font-body text-sm leading-snug">{p.nombre}</span>
              </motion.button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

/* ── Componer telas: con armonía vs. saturado de estampados ── */

const PROTAGONISTA = `repeating-linear-gradient(90deg, ${WINE} 0 7px, ${CREAM_WARM} 7px 14px)`;
const DISCRETA_1 = CREAM_WARM;
const DISCRETA_2 = PINE;
const SAT_1 = `radial-gradient(#1a1a1a 1.8px, ${CREAM_WARM} 2.2px) 0 0 / 10px 10px`;
const SAT_2 = `repeating-linear-gradient(45deg, ${GOLD} 0 5px, #ffffff 5px 10px)`;
const SAT_3 = `linear-gradient(${PINE} 1px, transparent 1px) 0 0 / 9px 9px, linear-gradient(90deg, ${PINE} 1px, ${WINE} 1px) 0 0 / 9px 9px`;
const SAT_4 = `repeating-linear-gradient(90deg, ${WINE} 0 6px, ${GOLD} 6px 12px)`;

function ComponerTelas() {
  const [armonia, setArmonia] = useState(true);

  return (
    <div className="bg-white px-5 py-7 sm:px-8" style={OUTLINE}>
      <div className="flex justify-center mb-6">
        <div className="relative grid grid-cols-2 p-1 bg-cream rounded-full" style={{ outline: '1px solid hsl(var(--border) / 0.8)' }} role="group" aria-label="Comparar combinación de telas">
          {[true, false].map((v) => (
            <button
              key={String(v)}
              type="button"
              aria-pressed={armonia === v}
              onClick={() => setArmonia(v)}
              className={`relative z-10 px-4 sm:px-5 h-10 rounded-full text-xs font-bold uppercase tracking-widest cursor-pointer transition-colors duration-200 ${
                armonia === v ? 'text-cream' : 'text-dark/60'
              }`}
            >
              {armonia === v && (
                <motion.span layoutId="m20-telas" className="absolute inset-0 -z-10 rounded-full bg-dark" transition={{ type: 'spring', stiffness: 380, damping: 32 }} />
              )}
              {v ? 'Con armonía' : 'Saturado'}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-4 gap-2.5 max-w-xs mx-auto" aria-hidden="true">
        <AnimatePresence mode="wait">
          {armonia ? (
            <motion.div key="a" className="contents" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.3 }}>
              <span className="col-span-2 row-span-2 block aspect-square rounded-sm shadow-sm" style={{ background: PROTAGONISTA, outline: '1px solid #00000014' }} />
              <span className="block aspect-square rounded-sm shadow-sm" style={{ background: DISCRETA_1, outline: '1px solid #00000014' }} />
              <span className="block aspect-square rounded-sm shadow-sm" style={{ background: DISCRETA_2, outline: '1px solid #00000014' }} />
              <span className="block aspect-square rounded-sm shadow-sm" style={{ background: DISCRETA_2, outline: '1px solid #00000014' }} />
              <span className="block aspect-square rounded-sm shadow-sm" style={{ background: DISCRETA_1, outline: '1px solid #00000014' }} />
            </motion.div>
          ) : (
            <motion.div key="b" className="contents" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.3 }}>
              <span className="block aspect-square rounded-sm shadow-sm" style={{ background: SAT_1, outline: '1px solid #00000014' }} />
              <span className="block aspect-square rounded-sm shadow-sm" style={{ background: SAT_2, outline: '1px solid #00000014' }} />
              <span className="block aspect-square rounded-sm shadow-sm" style={{ background: SAT_3, outline: '1px solid #00000014' }} />
              <span className="block aspect-square rounded-sm shadow-sm" style={{ background: SAT_4, outline: '1px solid #00000014' }} />
              <span className="block aspect-square rounded-sm shadow-sm" style={{ background: SAT_2, outline: '1px solid #00000014' }} />
              <span className="block aspect-square rounded-sm shadow-sm" style={{ background: SAT_1, outline: '1px solid #00000014' }} />
              <span className="block aspect-square rounded-sm shadow-sm" style={{ background: SAT_4, outline: '1px solid #00000014' }} />
              <span className="block aspect-square rounded-sm shadow-sm" style={{ background: SAT_3, outline: '1px solid #00000014' }} />
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <p className="mt-5 text-center text-sm text-dark/65 leading-relaxed max-w-sm mx-auto" aria-live="polite">
        {armonia
          ? 'Una tela protagonista, acompañada por otras más discretas: el resultado se siente equilibrado.'
          : 'Demasiados estampados compitiendo entre sí: el resultado se vuelve recargado y pierde delicadeza.'}
      </p>
    </div>
  );
}

/* ── Estilo del proyecto: elegí uno y mirá su descripción y paleta ── */

function EstiloSelector() {
  const [sel, setSel] = useState(ESTILOS[0].key);
  const actual = ESTILOS.find((e) => e.key === sel) ?? ESTILOS[0];

  return (
    <div className="bg-white px-5 py-7 sm:px-8" style={OUTLINE}>
      <div className="grid grid-cols-2 sm:grid-cols-5 gap-2" role="group" aria-label="Estilos del proyecto">
        {ESTILOS.map((e) => {
          const on = sel === e.key;
          return (
            <motion.button
              key={e.key}
              type="button"
              aria-pressed={on}
              onClick={() => setSel(e.key)}
              whileTap={{ scale: 0.97 }}
              transition={{ type: 'spring', stiffness: 420, damping: 28 }}
              className={`px-3 py-4 min-h-[56px] text-center cursor-pointer transition-colors duration-200 ${
                on ? 'bg-dark text-cream' : 'bg-cream text-dark'
              }`}
              style={{ outline: on ? '1px solid hsl(var(--dark))' : '1px solid hsl(var(--border) / 0.7)' }}
            >
              <span className="font-display italic text-sm leading-snug block">{e.nombre}</span>
            </motion.button>
          );
        })}
      </div>

      <div className="mt-6 grid gap-5 sm:grid-cols-[auto_1fr] sm:items-center">
        <div className="flex sm:flex-col gap-1.5 justify-center" aria-hidden="true">
          {actual.colores.map((c, i) => (
            <span key={c + i} className="block rounded-sm" style={{ width: 44, height: 28, background: c, outline: '1px solid #00000014' }} />
          ))}
        </div>
        <AnimatePresence mode="wait" initial={false}>
          <motion.p
            key={actual.key}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25, ease }}
            className="text-sm text-dark/70 leading-relaxed text-center sm:text-left"
          >
            {actual.descripcion}
          </motion.p>
        </AnimatePresence>
      </div>
    </div>
  );
}

export function Module20() {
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
            <span className="font-display text-dark leading-none" style={{ fontSize: 'clamp(9rem, 28vw, 22rem)', fontWeight: 700 }}>
              XX
            </span>
          </motion.div>
          <Nieve />

          <div className="relative space-y-4 max-w-3xl pt-16">
            <p className="flex items-center justify-center gap-2.5 text-xs tracking-[0.2em] uppercase font-bold text-dark">
              <Acebo size={16} />
              Módulo XX
              <Acebo size={16} />
            </p>
            <h1 className="font-display text-dark leading-tight pb-2" style={{ fontSize: 'clamp(2.1rem, 9vw, 4.5rem)' }}>
              Identidad navideña<br />
              <span className="italic text-dark font-normal block mt-2">en cada creación</span>
            </h1>
            <p className="font-body text-sm text-dark/60 leading-relaxed max-w-sm mx-auto">
              El último módulo del año: color, tela y detalle en armonía, con espíritu de fiesta.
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
                src="/modulo20/munecos-navidad.png"
                alt="Dos almohadones de tela con forma de muñeco de jengibre, uno liso en tono bordó y otro a rayas bordó y crudas"
                className="w-full h-full object-cover"
                initial={{ scale: 1.08 }}
                animate={{ scale: 1 }}
                transition={{ duration: 1.5, delay: 0.15, ease }}
              />
            </motion.div>
            <Sticker className="absolute -top-5 -right-3 sm:-top-6 sm:-right-6 z-10" rotate={14} delay={1.1}>
              <LazoGrande size={52} />
            </Sticker>
            <motion.figcaption
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.9, ease }}
              className="mt-3 text-xs text-dark/45 italic"
            >
              Mismo molde, dos telas, dos sensaciones distintas.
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
                El color es uno de los primeros elementos que percibimos y tiene un papel fundamental en la estética
                de un producto. En este último módulo del año, llevamos esa idea a la Navidad: elegir una paleta,
                combinar telas y pensar cada detalle hasta que la pieza tenga una identidad propia.
              </p>
            </Rise>
            <Rise delay={0.12}>
              <p className="font-display italic text-dark text-xl leading-snug" style={{ fontWeight: 400 }}>
                Color, tela y detalle: tres decisiones, una misma identidad.
              </p>
            </Rise>
          </div>
        </section>

        {/* ── 01 · Paleta de colores ── */}
        <section className="bg-cream px-6 py-14">
          <div className="max-w-3xl mx-auto">
            <SectionHead eyebrow="Antes de empezar a coser" lines={['Elegir una', 'paleta de colores']} size="md" />
            <div className="max-w-2xl mx-auto space-y-4 mb-8">
              <Rise>
                <p className="text-center text-sm text-dark/65 leading-relaxed">
                  En Navidad, el rojo y el verde son clásicos que nos conectan con la tradición. Sin embargo, también
                  podemos explorar combinaciones diferentes para crear una propuesta más moderna, delicada o
                  minimalista.
                </p>
              </Rise>
              <Rise delay={0.08}>
                <p className="text-center text-sm text-dark/65 leading-relaxed">
                  No es necesario utilizar muchos colores. Elegir dos o tres tonos principales y mantenerlos a lo
                  largo del proyecto puede generar una composición más equilibrada y armoniosa.
                </p>
              </Rise>
            </div>

            <Rise>
              <PaletaSelector />
            </Rise>

            <Rise className="mt-10" delay={0.1}>
              <p className="text-xs tracking-[0.2em] uppercase font-bold text-dark/40 text-center mb-6">Inspiración de paletas</p>
              <div className="grid gap-3 sm:grid-cols-3">
                {GALERIA_PALETAS.map((img, i) => (
                  <motion.div
                    key={img.src}
                    initial={{ opacity: 0, y: 14 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-20px' }}
                    transition={{ duration: 0.5, delay: i * 0.08, ease }}
                    className="overflow-hidden rounded-lg"
                    style={{ boxShadow: '0 2px 14px rgba(0,0,0,0.06)' }}
                  >
                    <img src={img.src} alt={img.alt} className="w-full h-full object-cover aspect-[3/4]" loading="lazy" />
                  </motion.div>
                ))}
              </div>
            </Rise>
          </div>
        </section>

        <GuirnaldaDivider label="Telas y estampados" />

        {/* ── 02 · Combinar telas y estampados ── */}
        <section className="bg-cream px-6 py-14">
          <div className="max-w-3xl mx-auto">
            <SectionHead eyebrow="Textura y carácter" lines={['Combinar telas', 'y estampados']} size="md" />
            <Rise>
              <p className="text-center text-sm text-dark/65 leading-relaxed max-w-lg mx-auto mb-8">
                Las telas no solo aportan color: también aportan textura, cuerpo y carácter. Una tela lisa puede
                equilibrar un estampado llamativo, mientras que la combinación de diferentes texturas puede darle
                profundidad e interés visual a una pieza.
              </p>
            </Rise>

            <div className="relative">
              <Rise>
                <ComponerTelas />
              </Rise>
              <Sticker className="hidden sm:block absolute -top-4 -right-4 z-10" rotate={-10} delay={0.3}>
                <Baston size={32} />
              </Sticker>
            </div>

            <div className="mt-6 space-y-0">
              {RECOMENDACIONES_TELAS.map((r, i) => (
                <Rise key={r} delay={i * 0.06}>
                  <div className="flex items-start gap-3 py-3.5 border-b border-border/30">
                    <Bolita color={i % 2 === 0 ? WINE : PINE} size={18} />
                    <p className="font-body text-sm text-dark/80 leading-relaxed">{r}</p>
                  </div>
                </Rise>
              ))}
            </div>

            <Rise className="mt-8" delay={0.08}>
              <Lucecitas count={7} />
            </Rise>
            <Rise className="mt-3 bg-dark text-cream px-7 py-7 text-center" delay={0.1}>
              <p className="font-display italic text-cream leading-snug" style={{ fontSize: 'clamp(1.15rem, 3.2vw, 1.7rem)', fontWeight: 400 }}>
                La armonía no significa que todo deba ser igual.
              </p>
              <p className="text-cream/70 text-sm leading-relaxed mt-3 max-w-md mx-auto">
                Significa que cada elemento debe tener una relación con los demás.
              </p>
            </Rise>
          </div>
        </section>

        <GuirnaldaDivider label="Estilo del proyecto" />

        {/* ── 03 · Definir el estilo del proyecto ── */}
        <section className="bg-cream px-6 py-14">
          <div className="max-w-3xl mx-auto">
            <SectionHead eyebrow="Antes de elegir los detalles" lines={['Definir el estilo', 'del proyecto']} size="md" />
            <Rise>
              <p className="text-center text-sm text-dark/65 leading-relaxed max-w-lg mx-auto mb-8">
                Antes de elegir los detalles, podemos preguntarnos qué estilo queremos lograr. Tocá cada uno para ver
                su paleta y su sensación.
              </p>
            </Rise>

            <Rise>
              <EstiloSelector />
            </Rise>

            <Rise className="mt-6" delay={0.1}>
              <p className="text-center text-sm text-dark/65 leading-relaxed max-w-lg mx-auto">
                Definir un estilo nos ayuda a tomar decisiones coherentes durante todo el proceso y evita agregar
                elementos que no acompañen la idea original.
              </p>
            </Rise>
          </div>
        </section>

        <GuirnaldaDivider label="El toque final" />

        {/* ── 04 · Los detalles también comunican ── */}
        <section className="bg-cream px-6 py-14">
          <div className="max-w-2xl mx-auto">
            <SectionHead eyebrow="El toque final" lines={['Los detalles', 'también comunican']} />
            <Rise>
              <p className="text-center text-sm text-dark/65 leading-relaxed max-w-lg mx-auto mb-8">
                Una cinta, un botón, un vivo, una etiqueta o un pequeño aplique pueden cambiar por completo la
                apariencia de un producto. Antes de incorporarlos, conviene probar diferentes opciones sobre la pieza
                y observar cómo funcionan en conjunto.
              </p>
            </Rise>

            <Rise>
              <ul className="flex flex-wrap justify-center gap-2.5" aria-label="Detalles decorativos">
                {DETALLES.map((d, i) => {
                  const Icon = [Ribbon, Tag, Scissors, Tag, Layers][i % 5];
                  return (
                    <motion.li
                      key={d}
                      initial={{ opacity: 0, scale: 0.92 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ type: 'spring', stiffness: 300, damping: 24, delay: i * 0.07 }}
                      className="flex items-center gap-2 font-body text-sm text-dark px-4 py-2.5 rounded-full bg-white"
                      style={{ outline: '1px solid hsl(var(--border) / 0.7)' }}
                    >
                      <Icon size={14} strokeWidth={1.7} style={{ color: ACCENT }} />
                      {d}
                    </motion.li>
                  );
                })}
              </ul>
            </Rise>

            <div className="relative mt-8">
              <Rise className="bg-white px-7 py-7 text-center" delay={0.1} style={OUTLINE}>
                <Sparkles size={18} strokeWidth={1.6} className="mx-auto mb-3" style={{ color: ACCENT }} />
                <p className="font-display italic text-dark leading-snug" style={{ fontSize: 'clamp(1.1rem, 3vw, 1.5rem)', fontWeight: 400 }}>
                  A veces, un único detalle bien elegido<br />tiene más fuerza que muchos adornos juntos.
                </p>
              </Rise>
              <Sticker className="hidden sm:block absolute -top-4 -left-4 z-10" rotate={11} delay={0.3}>
                <Regalito size={32} />
              </Sticker>
            </div>

            <Rise className="mt-4 bg-dark text-cream px-7 py-7 text-center" delay={0.15}>
              <p className="text-xs tracking-[0.2em] uppercase font-bold text-cream/40 mb-3">Las terminaciones también cuentan</p>
              <p className="text-cream/80 text-sm leading-relaxed max-w-md mx-auto">
                Una costura prolija, una esquina bien formada y un planchado cuidadoso forman parte de la identidad
                visual y transmiten dedicación y calidad.
              </p>
            </Rise>
          </div>
        </section>

        <GuirnaldaDivider label="Para cerrar" />

        {/* ── Cierre ── */}
        <section className="bg-cream px-6 pt-6 pb-6">
          <div className="max-w-2xl mx-auto text-center space-y-5">
            <Rise>
              <p className="text-base text-dark/70 leading-relaxed">
                Una paleta pensada, telas que dialogan entre sí, un estilo definido y detalles elegidos con
                intención: así cada creación navideña tiene una identidad propia. Con esto cerramos la teoría del
                año — ahora, a la práctica.
              </p>
            </Rise>
            <Rise delay={0.08}>
              <Lucecitas count={9} />
            </Rise>
            <Rise delay={0.12} className="flex items-center justify-center gap-3">
              <Pina size={20} className="hidden sm:block shrink-0" />
              <Heart size={19} strokeWidth={1.6} className="shrink-0" style={{ color: ACCENT }} />
              <p className="font-display italic text-dark leading-snug" style={{ fontSize: 'clamp(1.2rem, 3.5vw, 1.8rem)', fontWeight: 400 }}>
                Feliz cierre de año, con mucha costura.
              </p>
              <Campana size={22} className="hidden sm:block shrink-0" />
            </Rise>
            <Rise delay={0.2} className="pt-3">
              <Link
                to="/module20/practica"
                className="group inline-flex items-center gap-2 bg-dark text-cream px-6 py-3 rounded-full text-xs font-bold uppercase tracking-widest transition-transform duration-150 active:scale-[0.97]"
              >
                Ir a la práctica
                <ArrowRight size={14} strokeWidth={2} className="transition-transform duration-200 [@media(hover:hover)]:group-hover:translate-x-0.5" />
              </Link>
            </Rise>
          </div>
        </section>

        <CarruselModulo20Teoria />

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
            <path d="M8 12V4M4 8l4-4 4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>

      </div>
    </MotionConfig>
  );
}
