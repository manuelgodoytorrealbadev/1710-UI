import { ArtworkFramingLabPreviewComponent } from '../components/previews/artwork-framing-lab-preview.component';
import { AuroraBackgroundPreviewComponent } from '../components/previews/aurora-background-preview.component';
import { FloatingCardPreviewComponent } from '../components/previews/floating-card-preview.component';
import { GlassPanelPreviewComponent } from '../components/previews/glass-panel-preview.component';
import { GraphNodeLabPreviewComponent } from '../components/previews/graph-node-lab-preview.component';
import { GraphWorkspacePreviewComponent } from '../components/previews/graph-workspace-preview.component';
import { InspectorPanelPreviewComponent } from '../components/previews/inspector-panel-preview.component';
import type { ExplorerRegistryItem } from '../models/explorer.models';

export const explorerComponentRegistry: readonly ExplorerRegistryItem[] = [
  {
    id: 'glass-panel',
    name: 'GlassPanel',
    category: 'Surfaces',
    description: 'Primary glassmorphism surface for cinematic dashboards, inspectors, and focused system modules.',
    previewComponent: GlassPanelPreviewComponent,
    tags: ['glass', 'panel', 'surface', 'blur', 'dashboard'],
    relationships: [
      { targetId: 'aurora-background', relationship: 'composes' },
      { targetId: 'inspector-panel', relationship: 'supports' },
    ],
    status: 'ready',
  },
  {
    id: 'floating-card',
    name: 'FloatingCard',
    category: 'Surfaces',
    description: 'Elevated compact card for layered technical content with restrained hover motion.',
    previewComponent: FloatingCardPreviewComponent,
    tags: ['floating', 'card', 'surface', 'motion', 'module'],
    relationships: [
      { targetId: 'glass-panel', relationship: 'uses-token' },
      { targetId: 'motion-presets', relationship: 'supports' },
    ],
    status: 'ready',
  },
  {
    id: 'aurora-background',
    name: 'AuroraBackground',
    category: 'Layouts',
    description: 'Atmospheric scene container with ambient gradients, subtle grid depth, and cinematic lighting.',
    previewComponent: AuroraBackgroundPreviewComponent,
    tags: ['aurora', 'background', 'layout', 'scene', 'ambient'],
    relationships: [
      { targetId: 'glass-panel', relationship: 'composes' },
      { targetId: 'graph-workspace', relationship: 'future-link' },
    ],
    status: 'ready',
  },
  {
    id: 'inspector-panel',
    name: 'InspectorPanel',
    category: 'Surfaces',
    description: 'Metadata and controls surface for selected layers, future graph nodes, and component state.',
    previewComponent: InspectorPanelPreviewComponent,
    tags: ['inspector', 'panel', 'metadata', 'controls', 'glass'],
    relationships: [
      { targetId: 'graph-workspace', relationship: 'supports' },
      { targetId: 'glass-panel', relationship: 'uses-token' },
    ],
    status: 'foundation',
  },
  {
    id: 'graph-workspace',
    name: 'GraphWorkspace',
    category: 'Graph',
    description: 'Architecture placeholder for future graph-driven navigation, dependencies, and relationship maps.',
    previewComponent: GraphWorkspacePreviewComponent,
    tags: ['graph', 'workspace', 'nodes', 'relationships', 'jano'],
    relationships: [
      { targetId: 'inspector-panel', relationship: 'supports' },
      { targetId: 'aurora-background', relationship: 'composes' },
    ],
    status: 'planned',
  },
  {
    id: 'artwork-framing-lab',
    name: 'ArtworkFrameLab',
    category: 'Labs',
    description: 'Experimental control surface for incubating curated artwork framing, atmospheric depth, and image presentation modes.',
    previewComponent: ArtworkFramingLabPreviewComponent,
    tags: ['artwork', 'image', 'framing', 'admin', 'curated', 'lab'],
    relationships: [
      { targetId: 'graph-workspace', relationship: 'supports' },
      { targetId: 'aurora-background', relationship: 'uses-token' },
    ],
    status: 'foundation',
  },
  {
    id: 'graph-node-lab',
    name: 'GraphNodeLab',
    category: 'Labs',
    description: 'Experimental sandbox for testing graph node scale, halo, edge opacity, labels, and center-node emphasis.',
    previewComponent: GraphNodeLabPreviewComponent,
    tags: ['graph', 'nodes', 'edges', 'visuals', 'lab'],
    relationships: [
      { targetId: 'graph-workspace', relationship: 'supports' },
      { targetId: 'inspector-panel', relationship: 'future-link' },
    ],
    status: 'foundation',
  },
] as const;
