import { ChangeDetectionStrategy, Component, input } from '@angular/core';

@Component({
  selector: 'ui-floating-card',
  standalone: true,
  template: `
    <div class="ui-floating-card__meta">{{ eyebrow() }}</div>
    <h3>{{ title() }}</h3>
    <p><ng-content /></p>
  `,
  styleUrl: './floating-card.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class FloatingCardComponent {
  readonly eyebrow = input('Signal');
  readonly title = input('Untitled layer');
}
