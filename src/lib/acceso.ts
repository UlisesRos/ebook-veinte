/*
 * Control de acceso por email, sin contraseña.
 *
 * - La lista de alumnas vive en Supabase (tabla `alumnas`) y se administra desde el
 *   panel de Veinte. El ebook nunca la descarga: solo pregunta "¿este email está
 *   habilitado?" a la función `email_habilitado`, que responde true o false.
 * - Al ingresar un email habilitado se guarda en este dispositivo y no se vuelve a pedir.
 *   Cada tanto se revalida en segundo plano: si la quitan de la lista, pierde el acceso.
 * - Es un portero, no una caja fuerte: el contenido de los módulos sigue viajando al
 *   navegador. Evita que el link reenviado sea de libre acceso, nada más.
 */

const CLAVE = 'ebook_acceso';
const TIEMPO_MAXIMO_MS = 8000;
const REVISION_CADA_MS = 30 * 60 * 1000;

const SUPABASE_URL: string | undefined = import.meta.env.VITE_SUPABASE_URL?.replace(/\/+$/, '');
const SUPABASE_KEY: string | undefined = import.meta.env.VITE_SUPABASE_ANON_KEY;

// Atajo para trabajar en local: `.env.local` con VITE_ACCESO_ABIERTO=1. En producción no existe.
const MODO_ABIERTO = import.meta.env.DEV && import.meta.env.VITE_ACCESO_ABIERTO === '1';

export const WHATSAPP_VISIBLE = '+54 9 3416 05-3777';
const WHATSAPP_NUMERO = '5493416053777';

export function enlaceWhatsApp(email?: string): string {
  const saludo = 'Hola, quisiera sumarme al grupo de costura para acceder a los módulos del ebook.';
  const texto = email ? `${saludo} Mi email es ${email}.` : saludo;
  return `https://wa.me/${WHATSAPP_NUMERO}?text=${encodeURIComponent(texto)}`;
}

/* ── Emails ── */

/** Minúsculas y sin espacios en los bordes: "  María@Gmail.com " === "maría@gmail.com". */
export const normalizarEmail = (email: string) => email.trim().toLowerCase();

export const esEmailValido = (email: string) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(normalizarEmail(email));

/* ── Pregunta al servidor ── */

type Respuesta = 'si' | 'no' | 'error';

async function preguntar(email: string): Promise<Respuesta> {
  if (!SUPABASE_URL || !SUPABASE_KEY) {
    console.error('Acceso: faltan VITE_SUPABASE_URL y VITE_SUPABASE_ANON_KEY.');
    return 'error';
  }

  const control = new AbortController();
  const corte = window.setTimeout(() => control.abort(), TIEMPO_MAXIMO_MS);
  try {
    const respuesta = await fetch(`${SUPABASE_URL}/rest/v1/rpc/email_habilitado`, {
      method: 'POST',
      headers: {
        apikey: SUPABASE_KEY,
        Authorization: `Bearer ${SUPABASE_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ p_email: email }),
      signal: control.signal,
    });
    if (!respuesta.ok) return 'error';
    const habilitado: unknown = await respuesta.json();
    if (habilitado === true) return 'si';
    if (habilitado === false) return 'no';
    return 'error';
  } catch {
    return 'error';
  } finally {
    window.clearTimeout(corte);
  }
}

/* ── Sesión guardada ── */

// Respaldo por si localStorage no está disponible (navegación privada, datos bloqueados):
// el acceso dura mientras la pestaña siga abierta.
let enMemoria: string | null = null;
const oyentes = new Set<() => void>();

/** El email guardado en este dispositivo, o null. Si hay algo que no es un email (p. ej. la
 *  clave de la versión anterior) se ignora: esa persona vuelve a escribir su email una vez. */
function emailGuardado(): string | null {
  let guardado: string | null = enMemoria;
  try {
    guardado = localStorage.getItem(CLAVE) || guardado;
  } catch {
    // sin almacenamiento: se usa el respaldo en memoria
  }
  return guardado && esEmailValido(guardado) ? guardado : null;
}

function avisar() {
  oyentes.forEach((fn) => fn());
}

/** Con un email guardado se entra directo; la revalidación corre aparte, en segundo plano. */
export function estaAutorizada(): boolean {
  return MODO_ABIERTO || emailGuardado() !== null;
}

/** Para useSyncExternalStore. También escucha otras pestañas (login/logout se reflejan solos). */
export function suscribir(fn: () => void): () => void {
  oyentes.add(fn);
  const alCambiarStorage = (e: StorageEvent) => {
    if (e.key === CLAVE || e.key === null) fn();
  };
  window.addEventListener('storage', alCambiarStorage);
  return () => {
    oyentes.delete(fn);
    window.removeEventListener('storage', alCambiarStorage);
  };
}

/* ── Verificación ── */

export type Verificacion =
  | { estado: 'ok'; email: string }
  | { estado: 'invalido' | 'no-registrada' | 'error' };

/** Comprueba el email contra la lista, sin guardar nada todavía. */
export async function verificarEmail(email: string): Promise<Verificacion> {
  const limpio = normalizarEmail(email);
  if (!esEmailValido(limpio)) return { estado: 'invalido' };
  const respuesta = await preguntar(limpio);
  if (respuesta === 'si') return { estado: 'ok', email: limpio };
  return { estado: respuesta === 'no' ? 'no-registrada' : 'error' };
}

export function guardarAcceso(email: string) {
  const limpio = normalizarEmail(email);
  enMemoria = limpio;
  try {
    localStorage.setItem(CLAVE, limpio);
  } catch {
    // queda sólo en memoria
  }
  avisar();
}

export function salir() {
  enMemoria = null;
  try {
    localStorage.removeItem(CLAVE);
  } catch {
    // nada que borrar
  }
  avisar();
}

/* ── Revalidación en segundo plano ── */

let ultimaRevision = 0;

async function revalidar() {
  const email = emailGuardado();
  if (MODO_ABIERTO || !email) return;
  ultimaRevision = Date.now();
  // Solo se cierra el acceso si el servidor dice que NO; un corte de red no deja a nadie afuera.
  // Y solo si sigue siendo la misma persona (pudo cerrar sesión y entrar con otro email mientras tanto).
  if ((await preguntar(email)) === 'no' && emailGuardado() === email) salir();
}

/** Se llama una vez al arrancar: revisa al abrir el sitio y cada vez que la pestaña vuelve a estar a la vista. */
export function iniciarRevisionDeAcceso() {
  void revalidar();
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible' && Date.now() - ultimaRevision > REVISION_CADA_MS) {
      void revalidar();
    }
  });
}
