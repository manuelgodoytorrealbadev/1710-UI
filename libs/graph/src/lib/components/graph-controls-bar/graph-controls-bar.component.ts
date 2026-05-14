import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';
import type { GraphLabelsMode } from '../../core/graph.models';

@Component({
  selector: 'ui-graph-controls-bar',
  standalone: true,
  templateUrl: './graph-controls-bar.component.html',
  styleUrl: './graph-controls-bar.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class GraphControlsBarComponent {
  readonly labelsMode = input<GraphLabelsMode>('auto');
  readonly nodeCount = input(0);
  readonly edgeCount = input(0);
  readonly scalePercent = input(100);
  readonly graphReady = input(false);
  readonly inspectorVisible = input(true);

  readonly labelsModeChange = output<GraphLabelsMode>();
  readonly centerSelection = output<void>();
  readonly graphZoom = output<1 | -1>();
  readonly resetGraphView = output<void>();
  readonly toggleInspector = output<void>();

  cycleLabels(): void {
    const next = this.labelsMode() === 'auto' ? 'always' : this.labelsMode() === 'always' ? 'hidden' : 'auto';
    this.labelsModeChange.emit(next);
  }
}
