import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'ui-aurora-background',
  standalone: true,
  template: `
    <div class="ui-aurora-background__grid"></div>
    <div class="ui-aurora-background__glow ui-aurora-background__glow--blue"></div>
    <div class="ui-aurora-background__glow ui-aurora-background__glow--gold"></div>
    <ng-content />
  `,
  styleUrl: './aurora-background.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AuroraBackgroundComponent {}
