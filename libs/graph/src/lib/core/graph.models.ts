import type { ElementRef } from '@angular/core';

export interface GraphResponseDto {
  centerId: string;
  nodes: GraphNodeDto[];
  edges: GraphEdgeDto[];
  filters?: {
    entityTypes: string[];
    relationTypes: string[];
  };
}

export interface GraphNodeDto {
  id: string;
  label: string;
  type: string;
  slug?: string;
  image?: string | null;
  metadata?: {
    summary?: string | null;
    startYear?: number | null;
    endYear?: number | null;
  } | null;
}

export interface GraphEdgeDto {
  id: string;
  source: string;
  target: string;
  relationType: string;
  label?: string;
  directed?: boolean;
  weight?: number;
  justification?: string | null;
}

export interface GraphNode extends GraphNodeDto {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
}

export interface GraphEdge extends GraphEdgeDto {
  sourceNode: GraphNode;
  targetNode: GraphNode;
}

export type GraphWorkspaceMode = 'split' | 'image' | 'graph';

export interface GraphExplorerImage {
  src: string;
  alt?: string;
  source?: string | null;
  photoBy?: string | null;
  license?: string | null;
  focusX?: number | null;
  focusY?: number | null;
  zoom?: number | null;
}

export interface GraphExplorerConfig {
  labelsMode?: GraphLabelsMode;
  enablePersistence?: boolean;
  enableNodeDrag?: boolean;
  enableImagePane?: boolean;
  enableInspector?: boolean;
  enablePhysics?: boolean;
  initialScale?: number;
}

export type GraphLabelsMode = 'auto' | 'always' | 'hidden';

export type GraphEntityShape = 'circle' | 'square' | 'diamond' | 'hexagon' | 'triangle';

export interface GraphEntityVisualConfig {
  label: string;
  color: string;
  accent: string;
  textColor: string;
  halo: string;
  icon: string;
  shape: GraphEntityShape;
}

export type GraphLineStyle = 'solid' | 'dashed' | 'dotted';

export interface GraphRelationVisualConfig {
  label: string;
  color: string;
  width: number;
  style: GraphLineStyle;
  directed: boolean;
}

export interface GraphViewport {
  x: number;
  y: number;
  scale: number;
}

export interface GraphPoint {
  x: number;
  y: number;
}

export interface GraphRect {
  x: number;
  y: number;
  width: number;
  height: number;
}

export interface RenderedGraphNode extends GraphNode {
  visual: GraphEntityVisualConfig;
  highlighted: boolean;
  connectedToSelection: boolean;
  selected: boolean;
  dimmed: boolean;
  label: string;
  shapePath?: string;
}

export interface RenderedGraphEdge extends GraphEdge {
  visual: GraphRelationVisualConfig;
  path: string;
  labelX: number;
  labelY: number;
  highlighted: boolean;
  dimmed: boolean;
  markerId: string;
}

export interface GraphTooltip {
  kind: 'node' | 'edge';
  title: string;
  subtitle: string;
  body?: string | null;
  x: number;
  y: number;
}

export interface ImageViewport {
  x: number;
  y: number;
  scale: number;
  fitScale: number;
}

export interface ImageSyncOverlay {
  label: string;
  color: string;
  shape: 'rect' | 'oval' | 'frame';
  x: number;
  y: number;
  width: number;
  height: number;
}

export type GraphPointerSession =
  | { type: 'graph-pan'; pointerId: number; startX: number; startY: number; viewport: GraphViewport; moved: boolean }
  | { type: 'node-drag'; pointerId: number; nodeId: string; startX: number; startY: number; moved: boolean }
  | { type: 'image-pan'; pointerId: number; startX: number; startY: number; viewport: ImageViewport; moved: boolean };

export interface GraphStageRefs {
  graphStage?: ElementRef<HTMLElement>;
  imageStage?: ElementRef<HTMLElement>;
}
