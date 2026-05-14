import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import type { GraphEdge } from '../../models/graph.models';

@Component({
  selector: 'ui-graph-edge',
  standalone: true,
  template: '',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class GraphEdgeComponent {
  readonly edge = input<GraphEdge | null>(null);
}
