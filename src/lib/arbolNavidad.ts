/* Geometría y colores del árbol de navidad del módulo 19. */

export const PINK = '#EFB3C8';
export const BORDO = '#7A1F35';
export const RED_LINE = '#C8423B';
export const CRUDO = '#F3EBDD';
export const BROWN = '#6B4A3A';
export const PINE = '#2F5D46';
export const KRAFT = '#C9A57A';

const r1 = (n: number) => Math.round(n * 10) / 10;

/* Árbol entero, calcado del medio molde: base en y = 0, punta en y = -200, ancho total 254.
   Con `inv`, el árbol queda dado vuelta (la punta hacia abajo). */
export function arbol(cx: number, y0: number, k: number, inv = false) {
  const s = inv ? -1 : 1;
  const p = (dx: number, dy: number) => `${r1(cx + dx * k)} ${r1(y0 + s * dy * k)}`;
  return [
    `M${p(0, 0)} L${p(-95.9, 0)}`,
    `Q${p(-115, 0)} ${p(-127, -6.9)}`,
    `C${p(-105, -12)} ${p(-85, -40)} ${p(-64.9, -69)}`,
    `L${p(-95.9, -86.3)}`,
    `C${p(-75, -90)} ${p(-55, -110)} ${p(-35.5, -134.6)}`,
    `L${p(-66.6, -150)}`,
    `C${p(-45, -155)} ${p(-20, -175)} ${p(0, -200)}`,
    `C${p(20, -175)} ${p(45, -155)} ${p(66.6, -150)}`,
    `L${p(35.5, -134.6)}`,
    `C${p(55, -110)} ${p(75, -90)} ${p(95.9, -86.3)}`,
    `L${p(64.9, -69)}`,
    `C${p(85, -40)} ${p(105, -12)} ${p(127, -6.9)}`,
    `Q${p(115, 0)} ${p(95.9, 0)} Z`,
  ].join(' ');
}

/* Contorno de costura, un poco hacia adentro, con una abertura centrada en la base de `gap` de cada lado */
export function costuraArbol(cx: number, y0: number, k: number, gap = 0) {
  const ks = k * 0.9;
  const p = (dx: number, dy: number) => `${r1(cx + dx * ks)} ${r1(y0 - 3 + dy * ks)}`;
  return [
    `M${p(-gap, 0)} L${p(-95.9, 0)}`,
    `Q${p(-115, 0)} ${p(-127, -6.9)}`,
    `C${p(-105, -12)} ${p(-85, -40)} ${p(-64.9, -69)}`,
    `L${p(-95.9, -86.3)}`,
    `C${p(-75, -90)} ${p(-55, -110)} ${p(-35.5, -134.6)}`,
    `L${p(-66.6, -150)}`,
    `C${p(-45, -155)} ${p(-20, -175)} ${p(0, -200)}`,
    `C${p(20, -175)} ${p(45, -155)} ${p(66.6, -150)}`,
    `L${p(35.5, -134.6)}`,
    `C${p(55, -110)} ${p(75, -90)} ${p(95.9, -86.3)}`,
    `L${p(64.9, -69)}`,
    `C${p(85, -40)} ${p(105, -12)} ${p(127, -6.9)}`,
    `Q${p(115, 0)} ${p(95.9, 0)} L${p(gap, 0)}`,
  ].join(' ');
}

/* Esquinas del árbol (puntas y quiebres), para los piquetes */
export const ESQUINAS: [number, number][] = [
  [0, -200],
  [-66.6, -150],
  [66.6, -150],
  [-35.5, -134.6],
  [35.5, -134.6],
  [-95.9, -86.3],
  [95.9, -86.3],
  [-64.9, -69],
  [64.9, -69],
  [-127, -6.9],
  [127, -6.9],
];

export type Estampa = 'grid' | 'rayas' | 'lunares' | 'ondas' | 'vichy' | 'vichyMarron' | 'cuadrilleMarron' | 'lunaresBordo' | 'liso';

export const fillEstampa = (p: string, e: Estampa) => (e === 'liso' ? CRUDO : `url(#${p}-${e})`);
