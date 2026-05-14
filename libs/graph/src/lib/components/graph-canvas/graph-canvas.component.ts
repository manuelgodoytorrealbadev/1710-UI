import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'ui-graph-canvas',
  standalone: true,
  template: '<ng-content />',
  styleUrl: './graph-canvas.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class GraphCanvasComponent {}
