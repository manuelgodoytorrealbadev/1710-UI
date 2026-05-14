import { ChangeDetectionStrategy, Component } from '@angular/core';
import { InspectorPanelComponent } from '@1710-ui/ui';

@Component({
  selector: 'app-inspector-panel-preview',
  standalone: true,
  imports: [InspectorPanelComponent],
  template: `
    <div class="inspector-frame">
      <ui-inspector-panel eyebrow="Selected layer" title="InspectorPanel">
        <p>Reserved for metadata, controls, relationships, and future graph-aware component state.</p>
      </ui-inspector-panel>
    </div>
  `,
  styles: `
    .inspector-frame {
      width: min(420px, 100%);
      min-height: 420px;
      overflow: hidden;
      border: 1px solid var(--ui-border-glass);
      border-radius: var(--ui-radius-xl);
      background: rgba(255, 255, 255, 0.035);
      box-shadow: var(--ui-shadow-lifted);
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class InspectorPanelPreviewComponent {}
