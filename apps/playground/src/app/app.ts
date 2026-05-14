import { Component } from '@angular/core';
import { AuroraBackgroundComponent } from '@1710-ui/ui';
import { ExplorerShellComponent } from './explorer/layout/explorer-shell/explorer-shell.component';

@Component({
  imports: [AuroraBackgroundComponent, ExplorerShellComponent],
  selector: 'app-root',
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {}
