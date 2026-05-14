import { clamp } from './graph-geometry';
import type { GraphExplorerImage, ImageViewport } from './graph.models';

export function createImageViewport(
  container: { width: number; height: number },
  asset: { width: number; height: number },
  options?: GraphExplorerImage,
): ImageViewport {
  const fitScale = Math.min(container.width / asset.width, container.height / asset.height);
  const scale = fitScale * (options?.zoom ?? 1);
  return clampImageViewport(
    {
      x: container.width / 2 - (options?.focusX ?? 0.5) * asset.width * scale,
      y: container.height / 2 - (options?.focusY ?? 0.5) * asset.height * scale,
      scale,
      fitScale,
    },
    container,
    asset,
  );
}

export function zoomImageViewport(
  viewport: ImageViewport,
  delta: number,
  origin: { x: number; y: number },
  container: { width: number; height: number },
  asset: { width: number; height: number },
): ImageViewport {
  const nextScale = clamp(viewport.scale * delta, viewport.fitScale, viewport.fitScale * 3.5);
  const ratio = nextScale / viewport.scale;
  return clampImageViewport(
    {
      ...viewport,
      x: origin.x - (origin.x - viewport.x) * ratio,
      y: origin.y - (origin.y - viewport.y) * ratio,
      scale: nextScale,
    },
    container,
    asset,
  );
}

export function panImageViewport(
  viewport: ImageViewport,
  dx: number,
  dy: number,
  container: { width: number; height: number },
  asset: { width: number; height: number },
): ImageViewport {
  return clampImageViewport({ ...viewport, x: viewport.x + dx, y: viewport.y + dy }, container, asset);
}

export function clampImageViewport(
  viewport: ImageViewport,
  container: { width: number; height: number },
  asset: { width: number; height: number },
): ImageViewport {
  const width = asset.width * viewport.scale;
  const height = asset.height * viewport.scale;
  const minX = Math.min(0, container.width - width);
  const minY = Math.min(0, container.height - height);
  return {
    ...viewport,
    x: clamp(viewport.x, minX, Math.max(0, container.width - width)),
    y: clamp(viewport.y, minY, Math.max(0, container.height - height)),
  };
}

export function imageViewportTransform(viewport: ImageViewport): string {
  return `translate3d(${viewport.x}px, ${viewport.y}px, 0) scale(${viewport.scale})`;
}

export function interpolateImageViewport(from: ImageViewport, to: ImageViewport, t: number): ImageViewport {
  return {
    x: from.x + (to.x - from.x) * t,
    y: from.y + (to.y - from.y) * t,
    scale: from.scale + (to.scale - from.scale) * t,
    fitScale: from.fitScale + (to.fitScale - from.fitScale) * t,
  };
}
