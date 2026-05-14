import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import type { GraphNode } from '../../models/graph.models';

@Component({
  selector: 'ui-graph-node',
  standalone: true,
  template: '',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class GraphNodeComponent {
  readonly node = input<GraphNode | null>(null);
}
