import { ChangeDetectionStrategy, Component } from '@angular/core';
import { FloatingCardComponent } from '@1710-ui/ui';

@Component({
  selector: 'app-floating-card-preview',
  standalone: true,
  imports: [FloatingCardComponent],
  template: `
    <div class="card-field">
      <ui-floating-card eyebrow="Telemetry" title="FloatingCard">
        A compact elevated module for dense technical moments, subtle hover motion, and premium system rhythm.
      </ui-floating-card>
      <ui-floating-card eyebrow="Composition" title="Layered depth">
        Built for repeatable spatial cards without turning the product into a generic dashboard grid.
      </ui-floating-card>
    </div>
  `,
  styles: `
    .card-field {
      display: grid;
      width: min(720px, 100%);
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 1rem;
      align-items: stretch;
    }

    ui-floating-card:first-child {
      transform: translateY(-16px);
    }

    ui-floating-card:last-child {
      transform: translateY(18px);
    }

    @media (max-width: 720px) {
      .card-field {
        grid-template-columns: 1fr;
      }

      ui-floating-card:first-child,
      ui-floating-card:last-child {
        transform: none;
      }
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class FloatingCardPreviewComponent {}
