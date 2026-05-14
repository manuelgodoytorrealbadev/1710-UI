import { ChangeDetectionStrategy, Component, input } from '@angular/core';

@Component({
  selector: 'ui-glass-panel',
  standalone: true,
  template: '<ng-content />',
  styleUrl: './glass-panel.component.scss',
  host: {
    '[class.ui-glass-panel--dense]': 'density() === "dense"',
    '[class.ui-glass-panel--elevated]': 'elevated()',
  },
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class GlassPanelComponent {
  readonly density = input<'default' | 'dense'>('default');
  readonly elevated = input(false);
}
