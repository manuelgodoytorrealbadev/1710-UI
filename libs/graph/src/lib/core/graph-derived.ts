import { resolveEntityVisualConfig, resolveRelationVisualConfig } from './graph.config';
import { createLabelVisibility, createRenderedEdges, createRenderedNodes } from './graph-render';
import type {
  GraphEdge,
  GraphLabelsMode,
  GraphNode,
  GraphResponseDto,
  GraphViewport,
  RenderedGraphEdge,
  RenderedGraphNode,
} from './graph.models';

export interface GraphDerivedState {
  filteredNodes: GraphNode[];
  filteredEdges: GraphEdge[];
  visibleNodeIds: Set<string>;
  nodeMap: Map<string, GraphNode>;
  selectedNode: GraphNode | null;
  centerNode: GraphNode | null;
  contextualNode: GraphNode | null;
  selectedNeighbors: Set<string>;
  edgeLabelVisibility: Record<string, boolean>;
  nodeLabelVisibility: Record<string, boolean>;
  entityTypeMeta: Array<{ type: string; label: string; count: number; color: string }>;
  relationTypeMeta: Array<{ type: string; label: string; count: number; color: string }>;
  contextualNodeMeta: Array<{ label: string; value: string }>;
  relationMarkerDefs: Array<{ id: string; color: string }>;
  isDenseGraph: boolean;
  hasVisibleSelection: boolean;
  renderedNodes: RenderedGraphNode[];
  renderedEdges: RenderedGraphEdge[];
}

export function buildGraphDerivedState(input: {
  graph: GraphResponseDto;
  nodes: readonly GraphNode[];
  entityTypeFilters: ReadonlySet<string>;
  relationTypeFilters: ReadonlySet<string>;
  selectedNodeId: string | null;
  hoveredNodeId: string | null;
  hoveredEdgeId: string | null;
  labelsMode: GraphLabelsMode;
  viewport: GraphViewport;
}): GraphDerivedState {
  const centerId = input.graph.centerId;
  const nodeMap = new Map(input.nodes.map((node) => [node.id, node]));
  const filteredNodeIds = new Set(
    input.nodes.filter((node) => node.id === centerId || input.entityTypeFilters.has(node.type)).map((node) => node.id),
  );
  const filteredEdges = input.graph.edges
    .filter((edge) => input.relationTypeFilters.has(edge.relationType))
    .filter((edge) => filteredNodeIds.has(edge.source) && filteredNodeIds.has(edge.target))
    .map((edge) => {
      const sourceNode = nodeMap.get(edge.source);
      const targetNode = nodeMap.get(edge.target);
      return sourceNode && targetNode ? ({ ...edge, sourceNode, targetNode } satisfies GraphEdge) : null;
    })
    .filter((edge): edge is GraphEdge => edge !== null);

  const visibleNodeIds = new Set<string>([centerId]);
  for (const edge of filteredEdges) {
    visibleNodeIds.add(edge.source);
    visibleNodeIds.add(edge.target);
  }
  for (const node of input.nodes) {
    if (filteredNodeIds.has(node.id) && input.graph.edges.length === 0) visibleNodeIds.add(node.id);
  }

  const filteredNodes = input.nodes.filter((node) => visibleNodeIds.has(node.id));
  const selectedNode = input.selectedNodeId ? nodeMap.get(input.selectedNodeId) ?? null : null;
  const centerNode = nodeMap.get(centerId) ?? null;
  const contextualNode = selectedNode ?? centerNode;
  const selectedNeighbors = new Set<string>();
  if (selectedNode) {
    for (const edge of filteredEdges) {
      if (edge.source === selectedNode.id) selectedNeighbors.add(edge.target);
      if (edge.target === selectedNode.id) selectedNeighbors.add(edge.source);
    }
  }

  const renderedNodes = createRenderedNodes({
    nodes: filteredNodes,
    selectedNodeId: selectedNode?.id ?? null,
    hoveredNodeId: input.hoveredNodeId,
    selectedNeighborIds: selectedNeighbors,
  });
  const renderedEdges = createRenderedEdges({
    edges: filteredEdges,
    selectedNodeId: selectedNode?.id ?? null,
    hoveredEdgeId: input.hoveredEdgeId,
  });
  const labelVisibility = createLabelVisibility({
    nodes: renderedNodes,
    edges: renderedEdges,
    mode: input.labelsMode,
    scale: input.viewport.scale,
  });

  return {
    filteredNodes,
    filteredEdges,
    visibleNodeIds,
    nodeMap,
    selectedNode,
    centerNode,
    contextualNode,
    selectedNeighbors,
    ...labelVisibility,
    entityTypeMeta: buildEntityTypeMeta(input.graph),
    relationTypeMeta: buildRelationTypeMeta(input.graph),
    contextualNodeMeta: buildNodeMeta(contextualNode),
    relationMarkerDefs: Array.from(
      new Map(
        renderedEdges
          .filter((edge) => edge.visual.directed)
          .map((edge) => [edge.markerId, { id: edge.markerId, color: edge.visual.color }]),
      ).values(),
    ),
    isDenseGraph: filteredEdges.length > 28 || filteredNodes.length > 18,
    hasVisibleSelection: Boolean(selectedNode && visibleNodeIds.has(selectedNode.id)),
    renderedNodes,
    renderedEdges,
  };
}

function buildEntityTypeMeta(graph: GraphResponseDto): Array<{ type: string; label: string; count: number; color: string }> {
  const counts = new Map<string, number>();
  for (const node of graph.nodes) counts.set(node.type, (counts.get(node.type) ?? 0) + 1);
  return Array.from(counts.entries()).map(([type, count]) => {
    const visual = resolveEntityVisualConfig(type);
    return { type, label: visual.label, count, color: visual.accent };
  });
}

function buildRelationTypeMeta(graph: GraphResponseDto): Array<{ type: string; label: string; count: number; color: string }> {
  const counts = new Map<string, number>();
  for (const edge of graph.edges) counts.set(edge.relationType, (counts.get(edge.relationType) ?? 0) + 1);
  return Array.from(counts.entries()).map(([type, count]) => {
    const visual = resolveRelationVisualConfig(type);
    return { type, label: visual.label, count, color: visual.color };
  });
}

function buildNodeMeta(node: GraphNode | null): Array<{ label: string; value: string }> {
  if (!node) return [];
  const meta = node.metadata;
  return [
    { label: 'Type', value: resolveEntityVisualConfig(node.type).label },
    ...(meta?.startYear ? [{ label: 'Start', value: String(meta.startYear) }] : []),
    ...(meta?.endYear ? [{ label: 'End', value: String(meta.endYear) }] : []),
  ];
}
