import type { GraphExplorerImage, GraphResponseDto } from '../core/graph.models';

export const graphExplorerMockImage: GraphExplorerImage = {
  src:
    'data:image/svg+xml;utf8,' +
    encodeURIComponent(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 900">
        <rect width="1200" height="900" fill="#081325"/>
        <circle cx="780" cy="360" r="280" fill="#4f78c6" opacity=".42"/>
        <circle cx="470" cy="520" r="220" fill="#ffb25f" opacity=".28"/>
        <path d="M120 690 C420 430 710 760 1080 210" fill="none" stroke="#ffd7ae" stroke-width="4" opacity=".5"/>
      </svg>
    `),
  alt: 'Cinematic graph explorer artwork',
  source: 'Local mock',
  license: 'Preview',
};

export const graphExplorerMockData: GraphResponseDto = {
  centerId: '1710-ui',
  nodes: [
    { id: '1710-ui', label: '1710 UI', type: 'PROJECT', metadata: { summary: 'Premium Angular-first interface system.' } },
    { id: 'graph-explorer', label: 'Graph Explorer', type: 'PROJECT' },
    { id: 'glass-panel', label: 'GlassPanel', type: 'CONCEPT' },
    { id: 'floating-card', label: 'FloatingCard', type: 'CONCEPT' },
    { id: 'aurora', label: 'AuroraBackground', type: 'CONCEPT' },
    { id: 'inspector', label: 'InspectorPanel', type: 'CONCEPT' },
    { id: 'tokens', label: 'Tokens', type: 'SKILL' },
    { id: 'motion', label: 'Motion', type: 'SKILL' },
    { id: 'angular', label: 'Angular', type: 'SKILL' },
  ],
  edges: [
    { id: 'e1', source: 'graph-explorer', target: '1710-ui', relationType: 'PART_OF', directed: true },
    { id: 'e2', source: 'graph-explorer', target: 'glass-panel', relationType: 'USES', directed: true },
    { id: 'e3', source: 'graph-explorer', target: 'inspector', relationType: 'USES', directed: true },
    { id: 'e4', source: '1710-ui', target: 'aurora', relationType: 'CONNECTED_TO' },
    { id: 'e5', source: '1710-ui', target: 'floating-card', relationType: 'CONNECTED_TO' },
    { id: 'e6', source: '1710-ui', target: 'tokens', relationType: 'USES', directed: true },
    { id: 'e7', source: '1710-ui', target: 'motion', relationType: 'USES', directed: true },
    { id: 'e8', source: '1710-ui', target: 'angular', relationType: 'INSPIRED_BY', directed: true },
  ],
};

export const denseGraphExplorerMockData: GraphResponseDto = {
  centerId: 'center',
  nodes: [
    { id: 'center', label: 'Dense System', type: 'PROJECT' },
    ...Array.from({ length: 22 }, (_, index) => ({
      id: `node-${index}`,
      label: `Node ${index + 1}`,
      type: ['CONCEPT', 'SKILL', 'ARTICLE', 'GROUP'][index % 4],
    })),
  ],
  edges: [
    ...Array.from({ length: 22 }, (_, index) => ({
      id: `edge-${index}`,
      source: 'center',
      target: `node-${index}`,
      relationType: ['RELATED_TO', 'USES', 'CONNECTED_TO'][index % 3],
    })),
    ...Array.from({ length: 18 }, (_, index) => ({
      id: `cross-${index}`,
      source: `node-${index}`,
      target: `node-${(index + 5) % 22}`,
      relationType: ['ASSOCIATED_WITH', 'INSPIRED_BY'][index % 2],
    })),
  ],
};
