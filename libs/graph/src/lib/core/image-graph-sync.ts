import { resolveEntityVisualConfig } from './graph.config';
import type { GraphNode, ImageSyncOverlay } from './graph.models';

export function createImageSyncOverlay(node: GraphNode | null, centerId: string): ImageSyncOverlay | null {
  if (!node || node.id === centerId) return null;
  const visual = resolveEntityVisualConfig(node.type);
  if (node.type === 'PERSON') {
    return { label: node.label, color: visual.accent, shape: 'rect', x: 10, y: 18, width: 34, height: 52 };
  }
  if (node.type === 'PROJECT') {
    return { label: node.label, color: visual.accent, shape: 'frame', x: 28, y: 20, width: 44, height: 58 };
  }
  if (node.type === 'CONCEPT') {
    return { label: node.label, color: visual.accent, shape: 'oval', x: 34, y: 30, width: 34, height: 34 };
  }
  return { label: node.label, color: visual.accent, shape: 'oval', x: 52, y: 34, width: 28, height: 28 };
}
