import type { Preview } from '@storybook/angular';

const style = document.createElement('style');
style.textContent = `
  :root {
    --ui-bg-primary: #081325;
    --ui-bg-secondary: #16376a;
    --ui-accent-blue: #4f78c6;
    --ui-accent-light: #9bb7e8;
    --ui-accent-gold: #ffb25f;
    --ui-accent-cream: #ffd7ae;
    --ui-surface-glass: rgba(255, 255, 255, 0.06);
    --ui-border-glass: rgba(255, 255, 255, 0.12);
    --ui-text-primary: #f5f7fa;
    --ui-text-secondary: #94a3b8;
    --ui-radius-xl: 24px;
    --ui-blur-lg: 24px;
    --ui-shadow-glass: 0 24px 80px rgba(0, 0, 0, 0.42);
    --ui-shadow-lifted: 0 36px 120px rgba(8, 19, 37, 0.6);
    --ui-space-panel: clamp(1rem, 2vw, 1.5rem);
    --ui-font-sans: Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
  }

  body {
    margin: 0;
    font-family: var(--ui-font-sans);
    background: var(--ui-bg-primary);
  }
`;
document.head.appendChild(style);

const preview: Preview = {
  parameters: {
    backgrounds: {
      default: '1710 dark',
      values: [{ name: '1710 dark', value: '#081325' }],
    },
    layout: 'fullscreen',
  },
};

export default preview;
