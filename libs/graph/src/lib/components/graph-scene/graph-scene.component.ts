import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';
import { dashArrayForStyle } from '../../core/graph-render';
import type { GraphTooltip, RenderedGraphEdge, RenderedGraphNode } from '../../core/graph.models';

@Component({
  selector: 'ui-graph-scene',
  standalone: true,
  templateUrl: './graph-scene.component.html',
  styleUrl: './graph-scene.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class GraphSceneComponent {
  readonly markerDefs = input<readonly { id: string; color: string }[]>([]);
  readonly viewportTransform = input('');
  readonly renderedEdges = input<readonly RenderedGraphEdge[]>([]);
  readonly renderedNodes = input<readonly RenderedGraphNode[]>([]);
  readonly edgeLabelVisibility = input<Record<string, boolean>>({});
  readonly nodeLabelVisibility = input<Record<string, boolean>>({});
  readonly tooltip = input<GraphTooltip | null>(null);
  readonly tooltipStyle = input<Record<string, string>>({});

  readonly stagePointerDown = output<PointerEvent>();
  readonly stageWheel = output<WheelEvent>();
  readonly nodePointerDown = output<{ event: PointerEvent; node: RenderedGraphNode }>();
  readonly nodePointerMove = output<{ event: PointerEvent; node: RenderedGraphNode }>();
  readonly nodePointerUp = output<{ event: PointerEvent; node: RenderedGraphNode }>();
  readonly nodePointerCancel = output<{ event: PointerEvent; node: RenderedGraphNode }>();
  readonly nodeHover = output<{ event: PointerEvent; node: RenderedGraphNode }>();
  readonly edgeHover = output<{ event: PointerEvent; edge: RenderedGraphEdge }>();
  readonly tooltipMove = output<PointerEvent>();
  readonly clearHover = output<void>();
  readonly nodeOpen = output<RenderedGraphNode>();

  protected dashArray(style: string): string | null {
    return dashArrayForStyle(style);
  }

  protected pointsForTriangle(node: RenderedGraphNode): string {
    const r = node.radius;
    return `0,${-r} ${r},${r} ${-r},${r}`;
  }
}
