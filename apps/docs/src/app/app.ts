import { Component } from '@angular/core';
import { AuroraBackgroundComponent, FloatingCardComponent, GlassPanelComponent } from '@1710-ui/ui';

@Component({
  imports: [AuroraBackgroundComponent, FloatingCardComponent, GlassPanelComponent],
  selector: 'app-root',
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  protected readonly sections = [
    ['Tokens', 'CSS variables define color, glass, radius, blur, shadow, and typography primitives.'],
    ['Primitives', 'GlassPanel, FloatingCard, AuroraBackground, and InspectorPanel are the first reusable surfaces.'],
    ['Graph', 'Contracts and shell components exist without rendering logic so Jano can integrate cleanly later.'],
  ];
}
