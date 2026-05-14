import type { Meta, StoryObj } from '@storybook/angular';
import { AuroraBackgroundComponent } from '../aurora-background/aurora-background.component';
import { GlassPanelComponent } from '../glass-panel/glass-panel.component';

const meta: Meta<AuroraBackgroundComponent> = {
  title: 'Primitives/AuroraBackground',
  component: AuroraBackgroundComponent,
};

export default meta;
type Story = StoryObj<AuroraBackgroundComponent>;

export const Default: Story = {
  render: () => ({
    imports: [AuroraBackgroundComponent, GlassPanelComponent],
    template: `
      <ui-aurora-background style="min-height:100vh;font-family:var(--ui-font-sans);">
        <div style="padding:56px;max-width:760px">
          <ui-glass-panel>
            <p style="margin:0 0 8px;color:var(--ui-accent-cream);font-size:12px;font-weight:700;text-transform:uppercase">1710 UI</p>
            <h1 style="margin:0;color:var(--ui-text-primary);font-size:44px">Aurora workspace foundation</h1>
          </ui-glass-panel>
        </div>
      </ui-aurora-background>
    `,
  }),
};
