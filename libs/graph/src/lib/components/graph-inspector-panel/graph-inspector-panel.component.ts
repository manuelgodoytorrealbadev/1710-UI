import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';
import type { GraphEntityVisualConfig, GraphNode, GraphRelationVisualConfig } from '../../core/graph.models';

@Component({
  selector: 'ui-graph-inspector-panel',
  standalone: true,
  templateUrl: './graph-inspector-panel.component.html',
  styleUrl: './graph-inspector-panel.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class GraphInspectorPanelComponent {
  readonly selectedNode = input<GraphNode | null>(null);
  readonly selectedNodeMeta = input<readonly { label: string; value: string }[]>([]);
  readonly imageSyncActive = input(false);
  readonly entityTypes = input<readonly { type: string; label: string; count: number; color: string }[]>([]);
  readonly relationTypes = input<readonly { type: string; label: string; count: number; color: string }[]>([]);
  readonly entityTypeFilters = input<ReadonlySet<string>>(new Set<string>());
  readonly relationTypeFilters = input<ReadonlySet<string>>(new Set<string>());
  readonly entityTypeMeta = input<Record<string, GraphEntityVisualConfig>>({});
  readonly relationTypeMeta = input<Record<string, GraphRelationVisualConfig>>({});

  readonly openSelectedNode = output<void>();
  readonly setAllEntityTypes = output<boolean>();
  readonly toggleEntityType = output<string>();
  readonly setAllRelationTypes = output<boolean>();
  readonly toggleRelationType = output<string>();
}
