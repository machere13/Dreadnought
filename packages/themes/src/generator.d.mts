export interface Theme {
  version: 1;
  tokens: Record<string, string>;
  sources: Record<string, string>;
  figma?: Record<
    string,
    {
      id: string;
      name: string;
      original: string;
      ref?: string;
      color?: { r: number; g: number; b: number; a?: number };
      number?: number;
    }
  >;
}
export function figmaTokens(
  theme: Theme,
  options?: { linkedOnly?: boolean },
): Record<string, unknown>;
export function parseTheme(data: unknown): Theme;
export function generateTheme(options: { accent: string; radius: number; padding: number }): Theme;
export function themeStyle(data: Theme): Record<string, string>;
export function themeCss(data: Theme): string;
export interface ThemePair {
  format: 'dreadnought-themes-v1';
  dark: Theme;
  light: Theme;
}
export function parseThemePair(data: unknown): ThemePair;
export function themePairCss(data: ThemePair): string;
export function editableTokens(): string[];
export function palette(accent: string): Theme['tokens'];
export function density(scale: number): Theme['tokens'];
export function typography(size: number): Theme['tokens'];
export function rounding(radius: number): Theme['tokens'];
export interface VariableMatch {
  index: number;
  name: string;
  key: string;
  value?: string;
  reason: 'exact' | 'saved' | 'inferred' | 'manual' | 'unknown';
  issue: '' | 'invalid' | 'conflict';
}
export function reviewVariables(
  data: unknown,
  previousSources?: Theme['sources'],
  overrides?: Record<number, string>,
): VariableMatch[];
export function importVariables(
  data: unknown,
  previousSources?: Theme['sources'],
  overrides?: Record<number, string>,
): { theme: Theme; skipped: string[] };
