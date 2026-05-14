import { ChangeDetectionStrategy, Component, input } from '@angular/core';

@Component({
  selector: 'ui-inspector-panel',
  standalone: true,
  template: `
    <aside>
      <p class="ui-inspector-panel__eyebrow">{{ eyebrow() }}</p>
      <h2>{{ title() }}</h2>
      <ng-content />
    </aside>
  `,
  styleUrl: './inspector-panel.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class InspectorPanelComponent {
  readonly eyebrow = input('Inspector');
  readonly title = input('System layer');
}
