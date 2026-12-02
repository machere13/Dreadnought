import { useId, type ReactNode } from 'react';

type ScreenPanelProps = {
  title: string;
  children: ReactNode;
};

export function ScreenPanel({ title, children }: ScreenPanelProps) {
  const heading = useId();
  return (
    <main aria-labelledby={heading} style={{
      boxSizing: 'border-box',
      minHeight: '100dvh',
      padding: 'clamp(16px, 4vw, 48px) 16px',
      background: '#171717',
      color: '#ededed',
      colorScheme: 'dark',
      font: '400 16px/1.5 system-ui, sans-serif',
    }}>
      <div style={{
        boxSizing: 'border-box',
        width: '100%',
        maxWidth: 720,
        marginInline: 'auto',
        padding: 'clamp(16px, 3vw, 32px)',
        border: '1px solid #444',
        borderRadius: 12,
        background: '#202020',
      }}>
        <h1 id={heading} style={{ margin: '0 0 24px', fontSize: 28, lineHeight: 1.25 }}>
          {title}
        </h1>
        {children}
      </div>
    </main>
  );
}
