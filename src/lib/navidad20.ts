/* Paleta y datos navideños compartidos entre Module20 y Module20Practica. */

export const WINE = '#4d0011';
export const CABERNET = '#3d0000';
export const CRANBERRY = '#7a3c3c';
export const PINE = '#0f2a1d';
export const ROSE = '#bd7880';
export const BLUSH = '#ffd9d9';
export const GOLD = '#c79a4b';
export const CREAM_WARM = '#fff2e6';
export const BROWN = '#6b4a3a';

/* Acento universal del proyecto (se mantiene en todos los módulos) + acentos navideños propios. */
export const ACCENT = '#9B4B57';
export const INK = '#1a1a1a';

export type Paleta = {
  key: string;
  nombre: string;
  sensacion: string;
  colores: string[];
};

export const PALETAS: Paleta[] = [
  { key: 'clasica', nombre: 'Navidad clásica', sensacion: 'Tradicional y festiva', colores: ['#8C1C2B', '#1F3D2B', '#FAF6EF'] },
  { key: 'elegante', nombre: 'Navidad elegante', sensacion: 'Sofisticada y cálida', colores: [WINE, CREAM_WARM, GOLD] },
  { key: 'natural', nombre: 'Navidad natural', sensacion: 'Serena y orgánica', colores: ['#6B6F4E', '#E4D9C4', '#8A6A4F'] },
  { key: 'delicada', nombre: 'Navidad delicada', sensacion: 'Suave y romántica', colores: [ROSE, CREAM_WARM, '#6B4A3A'] },
  { key: 'minimalista', nombre: 'Navidad minimalista', sensacion: 'Limpia y contemporánea', colores: ['#F4F1EC', '#9A9488', PINE] },
];

export type Estilo = {
  key: string;
  nombre: string;
  descripcion: string;
  colores: string[];
};

export const ESTILOS: Estilo[] = [
  { key: 'natural', nombre: 'Natural', descripcion: 'Telas de algodón, lino o lienzo, colores neutros y detalles sencillos.', colores: ['#E4D9C4', '#8A6A4F', '#6B6F4E'] },
  { key: 'clasico', nombre: 'Clásico', descripcion: 'Estampados tradicionales, rojos profundos, verdes y terminaciones cuidadas.', colores: ['#8C1C2B', '#1F3D2B', CREAM_WARM] },
  { key: 'romantico', nombre: 'Romántico', descripcion: 'Tonos suaves, moños, pequeños estampados florales y detalles delicados.', colores: [ROSE, BLUSH, '#FFFFFF'] },
  { key: 'moderno', nombre: 'Moderno', descripcion: 'Formas simples, contrastes equilibrados y pocos elementos decorativos.', colores: [PINE, CREAM_WARM, WINE] },
  { key: 'minimalista', nombre: 'Minimalista', descripcion: 'Colores neutros, líneas limpias y protagonismo en la textura de la tela.', colores: ['#F4F1EC', '#C8C2B6', '#9A9488'] },
];
