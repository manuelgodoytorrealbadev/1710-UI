import type { GraphExplorerConfig, GraphExplorerImage, GraphResponseDto } from '@1710-ui/graph';

export const graphExplorerSampleData: GraphResponseDto = {
  centerId: '1710-ui',
  nodes: [
    { id: '1710-ui', label: '1710 UI', type: 'PROJECT', metadata: { summary: 'Cinematic Angular-first design system foundation.' } },
    { id: 'graph-explorer', label: 'Graph Explorer', type: 'PROJECT', metadata: { summary: 'Reusable SVG graph workspace engine for spatial interfaces.' } },
    { id: 'glass-panel', label: 'GlassPanel', type: 'CONCEPT', metadata: { summary: 'Glassmorphism surface primitive.' } },
    { id: 'floating-card', label: 'FloatingCard', type: 'CONCEPT', metadata: { summary: 'Elevated compact content module.' } },
    { id: 'aurora-background', label: 'AuroraBackground', type: 'CONCEPT', metadata: { summary: 'Atmospheric scene shell.' } },
    { id: 'inspector-panel', label: 'InspectorPanel', type: 'CONCEPT', metadata: { summary: 'Metadata and control surface.' } },
    { id: 'tokens', label: 'Tokens', type: 'SKILL', metadata: { summary: 'CSS variable design language.' } },
    { id: 'motion', label: 'Motion', type: 'SKILL', metadata: { summary: 'Restrained cinematic transition layer.' } },
    { id: 'angular', label: 'Angular', type: 'SKILL', metadata: { summary: 'Standalone components and signals runtime.' } },
    { id: 'design-system', label: 'Design System', type: 'CONCEPT', metadata: { summary: 'Reusable foundation for premium product interfaces.' } },
  ],
  edges: [
    { id: 'e1', source: 'graph-explorer', target: '1710-ui', relationType: 'PART_OF', directed: true },
    { id: 'e2', source: 'graph-explorer', target: 'glass-panel', relationType: 'USES', directed: true },
    { id: 'e3', source: 'graph-explorer', target: 'inspector-panel', relationType: 'USES', directed: true },
    { id: 'e4', source: 'graph-explorer', target: 'tokens', relationType: 'USES', directed: true },
    { id: 'e5', source: 'graph-explorer', target: 'motion', relationType: 'USES', directed: true },
    { id: 'e6', source: '1710-ui', target: 'aurora-background', relationType: 'CONNECTED_TO' },
    { id: 'e7', source: '1710-ui', target: 'floating-card', relationType: 'CONNECTED_TO' },
    { id: 'e8', source: '1710-ui', target: 'angular', relationType: 'USES', directed: true },
    { id: 'e9', source: '1710-ui', target: 'design-system', relationType: 'PART_OF', directed: true },
    { id: 'e10', source: 'design-system', target: 'glass-panel', relationType: 'INSPIRED_BY', directed: true },
    { id: 'e11', source: 'design-system', target: 'aurora-background', relationType: 'INSPIRED_BY', directed: true },
  ],
};

export const graphExplorerSampleImage: GraphExplorerImage = {
  src:
    'data:image/svg+xml;utf8,' +
    encodeURIComponent(`
      <svg xmlns="http://www.w3.org/2000/svg" width="2160" height="3840" viewBox="0 0 2160 3840">
        <defs>
          <linearGradient id="paper" x1="0" x2="1" y1="0" y2="1">
            <stop offset="0" stop-color="#fbfaf6"/>
            <stop offset=".52" stop-color="#ebe6dc"/>
            <stop offset="1" stop-color="#d7d1c7"/>
          </linearGradient>
          <radialGradient id="vignette" cx="46%" cy="36%" r="76%">
            <stop offset="0" stop-color="#ffffff" stop-opacity=".9"/>
            <stop offset=".68" stop-color="#eee9df" stop-opacity=".32"/>
            <stop offset="1" stop-color="#bdb6aa" stop-opacity=".58"/>
          </radialGradient>
          <linearGradient id="ink" x1="0" x2="1" y1="0" y2="1">
            <stop offset="0" stop-color="#0b0c0c"/>
            <stop offset="1" stop-color="#343434"/>
          </linearGradient>
          <filter id="grain">
            <feTurbulence type="fractalNoise" baseFrequency=".55" numOctaves="3" stitchTiles="stitch"/>
            <feColorMatrix type="saturate" values="0"/>
            <feComponentTransfer><feFuncA type="table" tableValues="0 .045"/></feComponentTransfer>
          </filter>
          <filter id="softShadow" x="-20%" y="-20%" width="140%" height="140%">
            <feDropShadow dx="0" dy="64" stdDeviation="64" flood-color="#141414" flood-opacity=".18"/>
          </filter>
        </defs>
        <rect width="2160" height="3840" fill="url(#paper)"/>
        <rect width="2160" height="3840" fill="url(#vignette)"/>
        <g filter="url(#softShadow)">
          <path d="M-90 3040 C 448 1700, 908 1040, 2260 280" fill="none" stroke="#1f1f1f" stroke-width="42" stroke-linecap="round" opacity=".72"/>
          <path d="M232 3320 850 650 1140 3890Z" fill="url(#ink)"/>
          <path d="M884 620 1718 184 1308 3920Z" fill="#f4f1eb" stroke="#171717" stroke-width="30" stroke-linejoin="round"/>
          <path d="M1340 3920 1738 330 2090 3940Z" fill="#2d2d2d"/>
          <path d="M1740 820 2308 1280 1900 2140Z" fill="#faf8f1" stroke="#171717" stroke-width="30" stroke-linejoin="round"/>
          <path d="M-120 2380 744 3012 466 3840Z" fill="#faf8f1" stroke="#171717" stroke-width="30" stroke-linejoin="round"/>
          <path d="M300 2008 760 2600 524 3260Z" fill="#c4bfb6" opacity=".88"/>
          <path d="M1000 1340 1528 1910 1170 2660Z" fill="#d7d2c9" opacity=".88"/>
          <path d="M1544 2380 2090 3060 1660 3830Z" fill="#b9b3aa" opacity=".92"/>
          <path d="M640 1780 1150 2260 952 2880Z" fill="#f8f6f0" opacity=".72"/>
          <g fill="none" stroke="#202020" stroke-width="34" stroke-linecap="round" opacity=".78">
            <path d="M252 3040 C 580 2360, 862 1880, 1300 1580"/>
            <path d="M760 760 C 1080 1320, 1280 2040, 1370 3060"/>
            <path d="M1630 460 C 1460 1440, 1406 2440, 1490 3720"/>
          </g>
        </g>
        <rect width="2160" height="3840" filter="url(#grain)"/>
      </svg>
    `),
  alt: 'Abstract monochrome mural for graph workspace preview',
  source: 'Generated local SVG',
  license: 'Internal preview',
  focusX: 0.5,
  focusY: 0.5,
  zoom: 1,
};

export const graphExplorerSampleConfig: GraphExplorerConfig = {
  labelsMode: 'auto',
  enablePersistence: true,
  enableNodeDrag: true,
  enableImagePane: true,
  enableInspector: false,
  enablePhysics: true,
  initialScale: 0.9,
};
