export type Portfolio2DTheme = 'dark' | 'light';

export interface Portfolio2DThemeTokens {
  shell: string;
  headerBg: string;
  heading: string;
  text: string;
  muted: string;
  subtle: string;
  line: string;
  lineStrong: string;
  link: string;
  accentText: string;
  accentBorder: string;
  hoverRow: string;
}

export const PORTFOLIO_2D_THEMES: Record<Portfolio2DTheme, Portfolio2DThemeTokens> = {
  dark: {
    shell: 'bg-[#0a0a0a] text-[#ededed]',
    headerBg: 'bg-[#0a0a0a]/90',
    heading: 'text-[#fafafa]',
    text: 'text-[#d4d4d4]',
    muted: 'text-[#9a9a9a]',
    subtle: 'text-[#737373]',
    line: 'border-[#1f1f1f]',
    lineStrong: 'border-[#333333]',
    link: 'text-[#ededed] hover:text-amber-400',
    accentText: 'text-amber-400',
    accentBorder: 'border-amber-400',
    hoverRow: 'hover:bg-[#111111]',
  },
  light: {
    shell: 'bg-[#fafafa] text-[#111111]',
    headerBg: 'bg-[#fafafa]/90',
    heading: 'text-[#0a0a0a]',
    text: 'text-[#2e2e2e]',
    muted: 'text-[#5c5c5c]',
    subtle: 'text-[#7a7a7a]',
    line: 'border-[#e5e5e5]',
    lineStrong: 'border-[#cfcfcf]',
    link: 'text-[#111111] hover:text-amber-700',
    accentText: 'text-amber-700',
    accentBorder: 'border-amber-600',
    hoverRow: 'hover:bg-[#f2f2f2]',
  },
};
