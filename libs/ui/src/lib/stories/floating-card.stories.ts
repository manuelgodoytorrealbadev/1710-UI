import type { Meta, StoryObj } from '@storybook/angular';
import { FloatingCardComponent } from '../floating-card/floating-card.component';

const meta: Meta<FloatingCardComponent> = {
  title: 'Primitives/FloatingCard',
  component: FloatingCardComponent,
};

export default meta;
type Story = StoryObj<FloatingCardComponent>;

export const Default: Story = {
  args: {
    eyebrow: 'Node layer',
    title: 'Spatial context',
  },
  render: (args) => ({
    props: args,
    template: `
      <div style="min-height:100vh;padding:48px;background:#081325;font-family:var(--ui-font-sans);">
        <ui-floating-card [eyebrow]="eyebrow" [title]="title">
          Designed for floating dashboard modules with glass depth, restrained motion, and dense technical content.
        </ui-floating-card>
      </div>
    `,
  }),
};
