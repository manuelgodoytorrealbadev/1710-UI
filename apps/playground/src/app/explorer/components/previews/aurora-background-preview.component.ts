import { ChangeDetectionStrategy, Component } from '@angular/core';
import { AuroraBackgroundComponent, GlassPanelComponent } from '@1710-ui/ui';

@Component({
  selector: 'app-aurora-background-preview',
  standalone: true,
  imports: [AuroraBackgroundComponent, GlassPanelComponent],
  template: `
    <ui-aurora-background class="aurora-preview">
      <ui-glass-panel density="dense" class="aurora-preview__panel">
        <span>Ambient shell</span>
        <strong>AuroraBackground</strong>
      </ui-glass-panel>
    </ui-aurora-background>
  `,
  styles: `
    .aurora-preview {
      display: grid;
      width: min(760px, 100%);
      min-height: 420px;
      border: 1px solid var(--ui-border-glass);
      border-radius: var(--ui-radius-xl);
      place-items: center;
      box-shadow: var(--ui-shadow-lifted);
    }

    .aurora-preview__panel {
      width: min(340px, calc(100% - 48px));
      text-align: center;
    }

    span,
    strong {
      display: block;
    }

    span {
      color: var(--ui-accent-cream);
      font-size: 0.75rem;
      font-weight: 750;
      text-transform: uppercase;
    }

    strong {
      margin-top: 0.6rem;
      font-size: 1.45rem;
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AuroraBackgroundPreviewComponent {}
