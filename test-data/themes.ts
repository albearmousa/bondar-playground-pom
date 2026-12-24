export const themes = {
  Light: "nb-theme-default",
  Dark: "nb-theme-dark",
  Cosmic: "nb-theme-cosmic",
  Corporate: "nb-theme-corporate",
} as const;

export type Theme = keyof typeof themes;
