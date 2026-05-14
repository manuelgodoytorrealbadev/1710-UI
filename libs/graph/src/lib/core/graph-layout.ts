import type { GraphNode, GraphPoint, GraphResponseDto } from './graph.models';

export type GraphPositionMap = Record<string, GraphPoint>;
export type GraphVelocityMap = Record<string, GraphPoint>;

export interface ForceLayoutScratch {
  nodeIds: string[];
  edgePairs: Array<{ source: string; target: string; weight: number }>;
  centerId: string;
}

export function createInitialPositions(graph: GraphResponseDto): GraphPositionMap {
  const positions: GraphPositionMap = {};
  const others = graph.nodes.filter((node) => node.id !== graph.centerId);
  positions[graph.centerId] = { x: 0, y: 0 };

  others.forEach((node, index) => {
    const ring = Math.floor(index / 10);
    const radius = 190 + ring * 92;
    const angle = (index / Math.max(1, others.length)) * Math.PI * 2 - Math.PI / 2;
    positions[node.id] = {
      x: Math.cos(angle) * radius,
      y: Math.sin(angle) * radius,
    };
  });

  return positions;
}

export function createForceLayoutScratch(graph: GraphResponseDto): ForceLayoutScratch {
  return {
    centerId: graph.centerId,
    nodeIds: graph.nodes.map((node) => node.id),
    edgePairs: graph.edges.map((edge) => ({
      source: edge.source,
      target: edge.target,
      weight: edge.weight ?? 1,
    })),
  };
}

export function createVelocities(graph: GraphResponseDto): GraphVelocityMap {
  return Object.fromEntries(graph.nodes.map((node) => [node.id, { x: 0, y: 0 }]));
}

export function stepForceLayout(
  graph: GraphResponseDto,
  positions: GraphPositionMap,
  velocities: GraphVelocityMap,
  draggingNodeId: string | null,
  scratch = createForceLayoutScratch(graph),
): number {
  const alpha = 0.035;
  let motion = 0;

  for (let i = 0; i < scratch.nodeIds.length; i++) {
    const aId = scratch.nodeIds[i];
    const a = positions[aId];
    if (!a) continue;

    for (let j = i + 1; j < scratch.nodeIds.length; j++) {
      const bId = scratch.nodeIds[j];
      const b = positions[bId];
      if (!b) continue;
      const dx = a.x - b.x || 0.01;
      const dy = a.y - b.y || 0.01;
      const distanceSq = Math.max(900, dx * dx + dy * dy);
      const force = 4200 / distanceSq;
      const fx = dx * force;
      const fy = dy * force;
      velocities[aId].x += fx;
      velocities[aId].y += fy;
      velocities[bId].x -= fx;
      velocities[bId].y -= fy;
    }
  }

  for (const edge of scratch.edgePairs) {
    const source = positions[edge.source];
    const target = positions[edge.target];
    if (!source || !target) continue;
    const dx = target.x - source.x;
    const dy = target.y - source.y;
    const length = Math.hypot(dx, dy) || 1;
    const desired = 170 - Math.min(50, edge.weight * 12);
    const force = (length - desired) * 0.006;
    const fx = (dx / length) * force;
    const fy = (dy / length) * force;
    velocities[edge.source].x += fx;
    velocities[edge.source].y += fy;
    velocities[edge.target].x -= fx;
    velocities[edge.target].y -= fy;
  }

  for (const id of scratch.nodeIds) {
    if (id === scratch.centerId) {
      positions[id] = { x: 0, y: 0 };
      velocities[id] = { x: 0, y: 0 };
      continue;
    }

    const position = positions[id];
    const velocity = velocities[id];
    if (!position || !velocity) continue;
    velocity.x += -position.x * 0.0025;
    velocity.y += -position.y * 0.0025;
    velocity.x *= 0.82;
    velocity.y *= 0.82;

    if (id !== draggingNodeId) {
      position.x += velocity.x * alpha * 20;
      position.y += velocity.y * alpha * 20;
    }

    motion += Math.abs(velocity.x) + Math.abs(velocity.y);
  }

  return motion / Math.max(1, scratch.nodeIds.length);
}

export function toGraphNodes(graph: GraphResponseDto, positions: GraphPositionMap, velocities: GraphVelocityMap): GraphNode[] {
  return graph.nodes.map((node) => ({
    ...node,
    x: positions[node.id]?.x ?? 0,
    y: positions[node.id]?.y ?? 0,
    vx: velocities[node.id]?.x ?? 0,
    vy: velocities[node.id]?.y ?? 0,
    radius: node.id === graph.centerId ? 34 : 26,
  }));
}
