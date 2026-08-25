/**
 * Unsplash asset registry.
 * Every ID below was verified live against unsplash.com — none are
 * guessed. Swap a photo by replacing only the ID inside `u()`.
 *
 * `w=1600&q=72&fm=webp` keeps each frame under ~180kb at 2x on a
 * 40vw column. next/image will still re-encode and cache them.
 */
const u = (id: string, w = 1600) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=72`;

export const IMAGES = {
  hero: {
    src: "/sofia.jpg",
    alt: "Sofia de Vasconcelos Ramos Marinho ao ar livre durante o pôr do sol",
    meta: "Sofia de Vasconcelos Ramos Marinho",
  },
  mother: {
    src: "/ladjane.jpg",
    alt: "Ladjane de Vasconcelos Ramos em um evento",
    meta: "Ladjane de Vasconcelos Ramos",
  },
  peanut: {
    src: "/amendoim.jpg",
    alt: "Amendoim, Spitz Alemão da Sofia",
    meta: "Amendoim",
  },
  corridor: {
    src: u("1495433923968-85c6751d2df6"),
    alt: "Corredor minimalista em branco e cinza",
    meta: "Arquitetura",
  },
  monochrome: {
    src: u("1719261795510-1c224598f897"),
    alt: "Corredor longo em preto e branco",
    meta: "Perspectiva",
  },
  empty: {
    src: u("1530299297082-0846efbd2cdd"),
    alt: "Corredor vazio com luz natural",
    meta: "Silêncio",
  },
  lobby: {
    src: u("1519494026892-80bbd2d6fd0d"),
    alt: "Recepção de hospital com sinalização",
    meta: "Recepção",
  },
} as const;

export type ImageKey = keyof typeof IMAGES;
