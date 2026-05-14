import type { Meta, StoryObj } from '@storybook/angular';
import { GlassPanelComponent } from '../glass-panel/glass-panel.component';

const meta: Meta<GlassPanelComponent> = {
  title: 'Primitives/GlassPanel',
  component: GlassPanelComponent,
};

export default meta;
type Story = StoryObj<GlassPanelComponent>;

export const Default: Story = {
  args: { elevated: true },
  render: (args) => ({
    props: args,
    template: `
      <div style="min-height:100vh;padding:48px;background:radial-gradient(circle at top,#16376a,#081325 62%);font-family:var(--ui-font-sans);">
        <ui-glass-panel [elevated]="elevated" style="max-width:560px">
          <p style="margin:0 0 8px;color:var(--ui-accent-cream);font-size:12px;font-weight:700;text-transform:uppercase">Telemetry glass</p>
          <h2 style="margin:0;color:var(--ui-text-primary);font-size:28px">Cinematic system panel</h2>
          <p style="margin:14px 0 0;color:var(--ui-text-secondary);line-height:1.6">A reusable glass surface for dashboards, graph inspectors, and premium SaaS command surfaces.</p>
        </ui-glass-panel>
      </div>
    `,
  }),
};
