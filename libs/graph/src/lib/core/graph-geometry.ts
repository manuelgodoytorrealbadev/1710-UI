import type { GraphPoint, GraphRect } from './graph.models';

export function distance(a: GraphPoint, b: GraphPoint): number {
  return Math.hypot(a.x - b.x, a.y - b.y);
}

export function clamp(value: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, value));
}

export function boundsFromPoints(points: readonly GraphPoint[], padding = 80): GraphRect {
  if (!points.length) {
    return { x: -200, y: -160, width: 400, height: 320 };
  }
  const xs = points.map((point) => point.x);
  const ys = points.map((point) => point.y);
  const minX = Math.min(...xs) - padding;
  const maxX = Math.max(...xs) + padding;
  const minY = Math.min(...ys) - padding;
  const maxY = Math.max(...ys) + padding;
  return { x: minX, y: minY, width: maxX - minX, height: maxY - minY };
}

export function nodeShapePath(shape: string, radius: number): string | undefined {
  if (shape === 'circle') return undefined;
  if (shape === 'square') return `M ${-radius} ${-radius} H ${radius} V ${radius} H ${-radius} Z`;
  if (shape === 'diamond') return `M 0 ${-radius} L ${radius} 0 L 0 ${radius} L ${-radius} 0 Z`;
  if (shape === 'triangle') return `M 0 ${-radius} L ${radius} ${radius} L ${-radius} ${radius} Z`;
  if (shape === 'hexagon') {
    const w = radius * 0.92;
    return `M ${-w} ${-radius} H ${w} L ${radius} 0 L ${w} ${radius} H ${-w} L ${-radius} 0 Z`;
  }
  return undefined;
}
