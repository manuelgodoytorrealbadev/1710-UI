import type { GraphEntityVisualConfig, GraphRelationVisualConfig } from './graph.models';

export const GRAPH_MIN_SCALE = 0.18;
export const GRAPH_MAX_SCALE = 2.4;

export const defaultGraphExplorerConfig = {
  labelsMode: 'auto',
  enablePersistence: true,
  enableNodeDrag: true,
  enableImagePane: true,
  enableInspector: true,
  enablePhysics: true,
  initialScale: 1,
} as const;

export const graphEntityVisualConfigs: Record<string, GraphEntityVisualConfig> = {
  PERSON: {
    label: 'Person',
    color: '#d7f0ff',
    accent: '#79c7ff',
    textColor: '#06121f',
    halo: 'rgba(121, 199, 255, 0.28)',
    icon: 'P',
    shape: 'circle',
  },
  PROJECT: {
    label: 'Project',
    color: '#ffe1b8',
    accent: '#ffb25f',
    textColor: '#1d1004',
    halo: 'rgba(255, 178, 95, 0.24)',
    icon: 'PR',
    shape: 'hexagon',
  },
  EXPERIENCE: {
    label: 'Experience',
    color: '#e3ddff',
    accent: '#a99cff',
    textColor: '#100d22',
    halo: 'rgba(169, 156, 255, 0.24)',
    icon: 'E',
    shape: 'diamond',
  },
  SKILL: {
    label: 'Skill',
    color: '#d8ffe9',
    accent: '#7cf0ae',
    textColor: '#071d12',
    halo: 'rgba(124, 240, 174, 0.22)',
    icon: 'S',
    shape: 'square',
  },
  ARTICLE: {
    label: 'Article',
    color: '#fff4c7',
    accent: '#ffe174',
    textColor: '#1e1805',
    halo: 'rgba(255, 225, 116, 0.22)',
    icon: 'A',
    shape: 'triangle',
  },
  CONCEPT: {
    label: 'Concept',
    color: '#c8f2ff',
    accent: '#73d9ff',
    textColor: '#06171f',
    halo: 'rgba(115, 217, 255, 0.22)',
    icon: 'C',
    shape: 'circle',
  },
  PLACE: {
    label: 'Place',
    color: '#ffd9e8',
    accent: '#ff8fbd',
    textColor: '#210817',
    halo: 'rgba(255, 143, 189, 0.22)',
    icon: 'PL',
    shape: 'diamond',
  },
  GROUP: {
    label: 'Group',
    color: '#d8e7ff',
    accent: '#9bb7e8',
    textColor: '#081325',
    halo: 'rgba(155, 183, 232, 0.24)',
    icon: 'G',
    shape: 'hexagon',
  },
};

export const unknownEntityVisualConfig: GraphEntityVisualConfig = {
  label: 'Entity',
  color: '#eef7ff',
  accent: '#9dc9e4',
  textColor: '#05070c',
  halo: 'rgba(157, 201, 228, 0.2)',
  icon: '?',
  shape: 'circle',
};

export const graphRelationVisualConfigs: Record<string, GraphRelationVisualConfig> = {
  RELATED_TO: { label: 'Related To', color: '#9dc9e4', width: 1.4, style: 'solid', directed: false },
  PART_OF: { label: 'Part Of', color: '#ffb25f', width: 1.8, style: 'solid', directed: true },
  CREATED_BY: { label: 'Created By', color: '#79c7ff', width: 1.6, style: 'dashed', directed: true },
  USES: { label: 'Uses', color: '#7cf0ae', width: 1.5, style: 'solid', directed: true },
  CONNECTED_TO: { label: 'Connected To', color: '#c7d2fe', width: 1.2, style: 'dotted', directed: false },
  INSPIRED_BY: { label: 'Inspired By', color: '#ffe174', width: 1.4, style: 'dashed', directed: true },
  ASSOCIATED_WITH: { label: 'Associated With', color: '#ff8fbd', width: 1.3, style: 'solid', directed: false },
};

export function humanizeGraphType(value: string): string {
  return value
    .toLowerCase()
    .split(/[_\s-]+/)
    .filter(Boolean)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(' ');
}

export function resolveEntityVisualConfig(type: string): GraphEntityVisualConfig {
  return graphEntityVisualConfigs[type] ?? { ...unknownEntityVisualConfig, label: humanizeGraphType(type), icon: type.slice(0, 2).toUpperCase() };
}

export function resolveRelationVisualConfig(type: string): GraphRelationVisualConfig {
  return graphRelationVisualConfigs[type] ?? {
    label: humanizeGraphType(type),
    color: '#9dc9e4',
    width: 1.2,
    style: 'solid',
    directed: false,
  };
}
