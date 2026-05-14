import type { GraphPositionMap } from '../core/graph-layout';
import type { GraphLabelsMode, GraphViewport, ImageViewport } from '../core/graph.models';

export interface ExplorerPersistedState {
  graphViewport?: GraphViewport;
  nodePositions?: GraphPositionMap;
  selectedNodeId?: string | null;
  labelsMode?: GraphLabelsMode;
  entityTypeFilters?: string[];
  relationTypeFilters?: string[];
  imageViewport?: Pick<ImageViewport, 'x' | 'y' | 'scale'>;
}

export interface GraphPersistenceStrategy {
  load(key: string): ExplorerPersistedState | null;
  save(key: string, state: ExplorerPersistedState): void;
}

export class LocalStorageGraphPersistenceStrategy implements GraphPersistenceStrategy {
  load(key: string): ExplorerPersistedState | null {
    if (typeof localStorage === 'undefined') return null;
    const raw = localStorage.getItem(key);
    if (!raw) return null;
    try {
      return JSON.parse(raw) as ExplorerPersistedState;
    } catch {
      return null;
    }
  }

  save(key: string, state: ExplorerPersistedState): void {
    if (typeof localStorage === 'undefined') return;
    localStorage.setItem(key, JSON.stringify(state));
  }
}
