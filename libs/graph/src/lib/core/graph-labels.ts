import type { GraphLabelsMode } from './graph.models';

export function shouldRenderGraphLabel(input: {
  mode: GraphLabelsMode;
  scale: number;
  edgeCount: number;
  highlighted: boolean;
  connectedToSelection: boolean;
}): boolean {
  if (input.mode === 'hidden') return false;
  if (input.mode === 'always') return true;
  if (input.highlighted || input.connectedToSelection) return true;
  if (input.edgeCount > 36) return input.scale > 1.45;
  if (input.edgeCount > 18) return input.scale > 1.05;
  return input.scale > 0.72;
}

export function compactGraphLabel(label: string, maxLength = 24): string {
  if (label.length <= maxLength) return label;
  return `${label.slice(0, Math.max(0, maxLength - 1)).trim()}…`;
}
