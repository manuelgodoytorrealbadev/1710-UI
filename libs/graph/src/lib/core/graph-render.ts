import { resolveEntityVisualConfig, resolveRelationVisualConfig } from './graph.config';
import { compactGraphLabel, shouldRenderGraphLabel } from './graph-labels';
import { nodeShapePath } from './graph-geometry';
import type {
  GraphEdge,
  GraphLabelsMode,
  GraphNode,
  GraphRelationVisualConfig,
  RenderedGraphEdge,
  RenderedGraphNode,
} from './graph.models';

export function createRenderedNodes(input: {
  nodes: readonly GraphNode[];
  selectedNodeId: string | null;
  hoveredNodeId: string | null;
  selectedNeighborIds: ReadonlySet<string>;
}): RenderedGraphNode[] {
  const hasSelection = Boolean(input.selectedNodeId);
  return input.nodes.map((node) => {
    const selected = node.id === input.selectedNodeId;
    const connectedToSelection = input.selectedNeighborIds.has(node.id);
    const highlighted = selected || node.id === input.hoveredNodeId || connectedToSelection;
    const visual = resolveEntityVisualConfig(node.type);
    return {
      ...node,
      visual,
      selected,
      connectedToSelection,
      highlighted,
      dimmed: hasSelection && !highlighted,
      label: compactGraphLabel(node.label, 28),
      shapePath: nodeShapePath(visual.shape, node.radius),
    };
  });
}

export function createRenderedEdges(input: {
  edges: readonly GraphEdge[];
  selectedNodeId: string | null;
  hoveredEdgeId: string | null;
}): RenderedGraphEdge[] {
  const hasSelection = Boolean(input.selectedNodeId);
  return input.edges.map((edge) => {
    const visual = resolveRelationVisualConfig(edge.relationType);
    const highlighted =
      edge.id === input.hoveredEdgeId ||
      edge.source === input.selectedNodeId ||
      edge.target === input.selectedNodeId;
    return {
      ...edge,
      visual: edge.directed === undefined ? visual : { ...visual, directed: edge.directed },
      path: createEdgePath(edge.sourceNode, edge.targetNode),
      labelX: (edge.sourceNode.x + edge.targetNode.x) / 2,
      labelY: (edge.sourceNode.y + edge.targetNode.y) / 2,
      highlighted,
      dimmed: hasSelection && !highlighted,
      markerId: markerIdForRelation(visual, edge.relationType),
    };
  });
}

export function createEdgePath(source: GraphNode, target: GraphNode): string {
  const dx = target.x - source.x;
  const dy = target.y - source.y;
  const curve = Math.min(90, Math.hypot(dx, dy) * 0.16);
  const cx = (source.x + target.x) / 2 - dy / Math.max(1, Math.hypot(dx, dy)) * curve;
  const cy = (source.y + target.y) / 2 + dx / Math.max(1, Math.hypot(dx, dy)) * curve;
  return `M ${source.x} ${source.y} Q ${cx} ${cy} ${target.x} ${target.y}`;
}

export function dashArrayForStyle(style: string): string | null {
  if (style === 'dashed') return '8 8';
  if (style === 'dotted') return '2 8';
  return null;
}

export function markerIdForRelation(visual: GraphRelationVisualConfig, relationType: string): string {
  return `graph-arrow-${relationType.toLowerCase().replace(/[^a-z0-9]+/g, '-')}-${visual.color.replace('#', '')}`;
}

export function createLabelVisibility(input: {
  nodes: readonly RenderedGraphNode[];
  edges: readonly RenderedGraphEdge[];
  mode: GraphLabelsMode;
  scale: number;
}): { nodeLabelVisibility: Record<string, boolean>; edgeLabelVisibility: Record<string, boolean> } {
  const nodeLabelVisibility: Record<string, boolean> = {};
  const edgeLabelVisibility: Record<string, boolean> = {};
  for (const node of input.nodes) {
    nodeLabelVisibility[node.id] = shouldRenderGraphLabel({
      mode: input.mode,
      scale: input.scale,
      edgeCount: input.edges.length,
      highlighted: node.highlighted,
      connectedToSelection: node.connectedToSelection,
    });
  }
  for (const edge of input.edges) {
    edgeLabelVisibility[edge.id] =
      input.mode !== 'hidden' && (edge.highlighted || (input.mode === 'always' && input.scale > 0.72));
  }
  return { nodeLabelVisibility, edgeLabelVisibility };
}
