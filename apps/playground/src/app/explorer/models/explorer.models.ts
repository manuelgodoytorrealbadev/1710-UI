import type { Type } from '@angular/core';

export type ExplorerCategory = 'Surfaces' | 'Graph' | 'Motion' | 'Layouts' | 'Labs';

export interface ExplorerGraphRelationship {
  targetId: string;
  relationship: 'composes' | 'uses-token' | 'supports' | 'future-link';
}

export interface ExplorerRegistryItem {
  id: string;
  name: string;
  category: ExplorerCategory;
  description: string;
  previewComponent: Type<unknown>;
  tags: readonly string[];
  relationships: readonly ExplorerGraphRelationship[];
  status: 'ready' | 'foundation' | 'planned';
}

export const explorerCategories: readonly ExplorerCategory[] = [
  'Surfaces',
  'Graph',
  'Motion',
  'Layouts',
  'Labs',
] as const;
