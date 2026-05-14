import { computed, Injectable, signal } from '@angular/core';
import { explorerComponentRegistry } from '../registry/component-registry';
import type { ExplorerCategory, ExplorerRegistryItem } from '../models/explorer.models';

const EXPLORER_STATE_KEY = '1710-ui-explorer-state';

interface PersistedExplorerState {
  selectedId?: string;
  selectedCategory?: ExplorerCategory | 'All';
}

@Injectable()
export class ExplorerStateService {
  private readonly persistedState = readPersistedExplorerState();
  readonly registry = signal<readonly ExplorerRegistryItem[]>(explorerComponentRegistry);
  readonly query = signal('');
  readonly selectedCategory = signal<ExplorerCategory | 'All'>(this.persistedState.selectedCategory ?? 'All');
  readonly selectedId = signal(resolveInitialSelectedId(this.persistedState.selectedId));

  readonly filteredComponents = computed(() => {
    const query = this.query().trim().toLowerCase();
    const category = this.selectedCategory();

    return this.registry().filter((item) => {
      const matchesCategory = category === 'All' || item.category === category;
      const searchable = [item.name, item.description, item.category, ...item.tags].join(' ').toLowerCase();
      return matchesCategory && (!query || searchable.includes(query));
    });
  });

  readonly selectedComponent = computed(() => {
    const selectedId = this.selectedId();
    const filtered = this.filteredComponents();
    return (
      filtered.find((item) => item.id === selectedId) ??
      this.registry().find((item) => item.id === selectedId) ??
      this.registry()[0]
    );
  });

  readonly graphRelationshipCount = computed(() =>
    this.registry().reduce((total, item) => total + item.relationships.length, 0),
  );

  selectCategory(category: ExplorerCategory | 'All'): void {
    this.selectedCategory.set(category);
    const firstMatch = this.filteredComponents()[0];
    if (firstMatch) {
      this.selectedId.set(firstMatch.id);
    }
    this.persist();
  }

  selectComponent(id: string): void {
    this.selectedId.set(id);
    this.persist();
  }

  private persist(): void {
    const storage = getStorage();
    if (!storage) return;
    storage.setItem(
      EXPLORER_STATE_KEY,
      JSON.stringify({
        selectedId: this.selectedId(),
        selectedCategory: this.selectedCategory(),
      } satisfies PersistedExplorerState),
    );
  }
}

function resolveInitialSelectedId(id: string | undefined): string {
  return explorerComponentRegistry.some((item) => item.id === id) ? id! : explorerComponentRegistry[0].id;
}

function readPersistedExplorerState(): PersistedExplorerState {
  const storage = getStorage();
  if (!storage) return {};
  try {
    const raw = storage.getItem(EXPLORER_STATE_KEY);
    return raw ? (JSON.parse(raw) as PersistedExplorerState) : {};
  } catch {
    return {};
  }
}

function getStorage(): Storage | null {
  return typeof globalThis !== 'undefined' && 'localStorage' in globalThis ? globalThis.localStorage : null;
}
