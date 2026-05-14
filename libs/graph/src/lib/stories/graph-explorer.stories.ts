import type { Meta, StoryObj } from '@storybook/angular';
import { GraphExplorerComponent } from '../components/graph-explorer/graph-explorer.component';
import { denseGraphExplorerMockData, graphExplorerMockData, graphExplorerMockImage } from './graph-explorer.mock';

const meta: Meta<GraphExplorerComponent> = {
  title: 'Graph/GraphExplorer',
  component: GraphExplorerComponent,
};

export default meta;
type Story = StoryObj<GraphExplorerComponent>;

export const SplitMode: Story = {
  args: {
    graphData: graphExplorerMockData,
    workspaceMode: 'split',
    image: graphExplorerMockImage,
    persistenceKey: 'storybook-graph-split',
  },
  render: (args) => ({
    props: args,
    template: `<div style="min-height:100vh;padding:24px;background:#081325"><ui-graph-explorer [graphData]="graphData" [workspaceMode]="workspaceMode" [image]="image" [persistenceKey]="persistenceKey" /></div>`,
  }),
};

export const GraphOnly: Story = {
  args: {
    graphData: graphExplorerMockData,
    workspaceMode: 'graph',
    image: graphExplorerMockImage,
    persistenceKey: 'storybook-graph-only',
  },
};

export const ImageOnly: Story = {
  args: {
    graphData: graphExplorerMockData,
    workspaceMode: 'image',
    image: graphExplorerMockImage,
    persistenceKey: 'storybook-image-only',
  },
};

export const DenseGraph: Story = {
  args: {
    graphData: denseGraphExplorerMockData,
    workspaceMode: 'graph',
    config: { labelsMode: 'auto', initialScale: 0.7 },
    persistenceKey: 'storybook-dense-graph',
  },
};
