export interface Theme {
  version: 1;
  tokens: Record<string, string>;
  sources: Record<string, string>;
}
export function parseTheme(data: unknown): Theme;
export function generateTheme(options: { accent: string; radius: number; padding: number }): Theme;
export function themeStyle(data: Theme): Record<string, string>;
export function themeCss(data: Theme): string;
