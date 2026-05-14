import { Injectable, signal } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class GraphSelectionService {
  readonly selectedNodeIds = signal<ReadonlySet<string>>(new Set<string>());
  readonly selectedEdgeIds = signal<ReadonlySet<string>>(new Set<string>());
}
