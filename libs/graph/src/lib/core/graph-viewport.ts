import { GRAPH_MAX_SCALE, GRAPH_MIN_SCALE } from './graph.config';
import { clamp } from './graph-geometry';
import type { GraphPoint, GraphRect, GraphViewport } from './graph.models';

export function graphViewportTransform(viewport: GraphViewport): string {
  return `translate(${viewport.x} ${viewport.y}) scale(${viewport.scale})`;
}

export function clientToGraphWorld(clientX: number, clientY: number, rect: DOMRect, viewport: GraphViewport): GraphPoint {
  return {
    x: (clientX - rect.left - viewport.x) / viewport.scale,
    y: (clientY - rect.top - viewport.y) / viewport.scale,
  };
}

export function zoomGraphViewport(viewport: GraphViewport, delta: number, origin: GraphPoint): GraphViewport {
  const nextScale = clamp(viewport.scale * delta, GRAPH_MIN_SCALE, GRAPH_MAX_SCALE);
  const ratio = nextScale / viewport.scale;
  return {
    x: origin.x - (origin.x - viewport.x) * ratio,
    y: origin.y - (origin.y - viewport.y) * ratio,
    scale: nextScale,
  };
}

export function panGraphViewport(viewport: GraphViewport, dx: number, dy: number): GraphViewport {
  return { ...viewport, x: viewport.x + dx, y: viewport.y + dy };
}

export function focusGraphPoint(point: GraphPoint, size: { width: number; height: number }, scale: number): GraphViewport {
  const nextScale = clamp(scale, GRAPH_MIN_SCALE, GRAPH_MAX_SCALE);
  return {
    x: size.width / 2 - point.x * nextScale,
    y: size.height / 2 - point.y * nextScale,
    scale: nextScale,
  };
}

export function fitGraphBounds(bounds: GraphRect, size: { width: number; height: number }): GraphViewport {
  const scale = clamp(Math.min(size.width / bounds.width, size.height / bounds.height) * 0.86, GRAPH_MIN_SCALE, GRAPH_MAX_SCALE);
  return focusGraphPoint({ x: bounds.x + bounds.width / 2, y: bounds.y + bounds.height / 2 }, size, scale);
}

export function interpolateViewport(from: GraphViewport, to: GraphViewport, t: number): GraphViewport {
  return {
    x: from.x + (to.x - from.x) * t,
    y: from.y + (to.y - from.y) * t,
    scale: from.scale + (to.scale - from.scale) * t,
  };
}
