import { Injectable, signal } from '@angular/core';
import type { GraphViewport } from '../models/graph.models';

@Injectable({ providedIn: 'root' })
export class GraphViewportService {
  readonly viewport = signal<GraphViewport>({ x: 0, y: 0, scale: 1 });
}
