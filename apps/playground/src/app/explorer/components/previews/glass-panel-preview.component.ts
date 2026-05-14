import { ChangeDetectionStrategy, Component } from '@angular/core';
import { GlassPanelComponent } from '@1710-ui/ui';

@Component({
  selector: 'app-glass-panel-preview',
  standalone: true,
  imports: [GlassPanelComponent],
  template: `
    <ui-glass-panel [elevated]="true" class="preview-panel">
      <p>Signal surface</p>
      <h3>GlassPanel</h3>
      <span>A depth-first panel for cinematic tools and graph inspectors.</span>
    </ui-glass-panel>
  `,
  styles: `
    .preview-panel {
      width: min(520px, 100%);
    }

    p {
      margin: 0 0 0.7rem;
      color: var(--ui-accent-cream);
      font-size: 0.75rem;
      font-weight: 750;
      text-transform: uppercase;
    }

    h3 {
      margin: 0;
      font-size: clamp(1.8rem, 4vw, 3rem);
      letter-spacing: 0;
    }

    span {
      display: block;
      margin-top: 0.9rem;
      max-width: 360px;
      color: var(--ui-text-secondary);
      line-height: 1.6;
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class GlassPanelPreviewComponent {}
