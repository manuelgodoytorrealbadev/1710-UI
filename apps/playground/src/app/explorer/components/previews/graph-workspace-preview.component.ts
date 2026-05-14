import { ChangeDetectionStrategy, Component, HostListener } from '@angular/core';
import { GraphExplorerComponent, type GraphWorkspaceMode } from '@1710-ui/graph';
import { graphExplorerSampleConfig, graphExplorerSampleData, graphExplorerSampleImage } from './graph-explorer-demo/graph-explorer-sample';

@Component({
  selector: 'app-graph-workspace-preview',
  standalone: true,
  imports: [GraphExplorerComponent],
  template: `
    <div class="graph-demo">
      <div class="graph-demo__modes">
        @for (mode of modes; track mode) {
          <button type="button" [class.is-active]="workspaceMode === mode" (click)="setWorkspaceMode(mode)">
            {{ modeLabels[mode] }}
          </button>
        }
      </div>

      <section class="graph-demo__workspace-frame">
        <ui-graph-explorer
          [graphData]="graphData"
          [workspaceMode]="workspaceMode"
          [image]="image"
          [config]="config"
          persistenceKey="playground-graph-explorer-curated-frame"
        />
      </section>
    </div>
  `,
  styles: `
    :host {
      display: block;
      width: 100%;
      min-height: 100vh;
      box-sizing: border-box;
    }

    :host *,
    :host *::before,
    :host *::after {
      box-sizing: border-box;
    }

    .graph-demo {
      display: grid;
      width: 100%;
      min-height: 100vh;
      padding: 1.2rem clamp(1rem, 2.1vw, 2.5rem) 2.25rem;
      grid-template-rows: auto auto;
      align-content: start;
      background:
        radial-gradient(circle at 53% 5%, rgba(151, 72, 110, 0.28), transparent 20rem),
        radial-gradient(circle at 83% 42%, rgba(105, 92, 177, 0.22), transparent 22rem),
        radial-gradient(circle at 7% 73%, rgba(83, 74, 126, 0.18), transparent 20rem),
        linear-gradient(180deg, rgba(255, 255, 255, 0.04), transparent 15rem),
        #11100f;
      overflow: hidden;
    }

    .graph-demo__nav {
      display: grid;
      align-items: center;
      width: min(100%, 1900px);
      min-height: 64px;
      margin: 0 auto 3.15rem;
      padding: 0.48rem 0.62rem;
      grid-template-columns: 150px minmax(420px, 1fr) minmax(460px, 520px);
      gap: 1rem;
      border: 1px solid rgba(255, 255, 255, 0.24);
      border-radius: 32px;
      background:
        linear-gradient(180deg, rgba(255, 255, 255, 0.28), rgba(255, 255, 255, 0.08)),
        rgba(30, 29, 27, 0.54);
      box-shadow:
        inset 0 1px 0 rgba(255, 255, 255, 0.36),
        0 26px 90px rgba(0, 0, 0, 0.42);
      backdrop-filter: blur(28px) saturate(132%);
    }

    .graph-demo__brand {
      display: flex;
      align-items: center;
      gap: 0.72rem;
      min-width: 0;
    }

    .graph-demo__brand > span {
      display: grid;
      width: 40px;
      aspect-ratio: 1;
      border-radius: 14px;
      place-items: center;
      color: #f5f2eb;
      background: rgba(12, 12, 11, 0.82);
      font-weight: 850;
      line-height: 1;
    }

    .graph-demo__brand strong,
    .graph-demo__brand small {
      display: block;
      white-space: nowrap;
    }

    .graph-demo__brand strong {
      color: rgba(248, 246, 240, 0.92);
      font-size: 0.9rem;
      font-weight: 850;
      letter-spacing: 0.16em;
      text-transform: uppercase;
    }

    .graph-demo__brand small {
      margin-top: 0.12rem;
      color: rgba(248, 246, 240, 0.38);
      font-size: 0.72rem;
    }

    .graph-demo__search {
      display: flex;
      align-items: center;
      gap: 0.65rem;
      min-height: 42px;
      padding: 0 1rem;
      border: 1px solid rgba(255, 255, 255, 0.22);
      border-radius: 18px;
      color: rgba(255, 255, 255, 0.52);
      background:
        linear-gradient(180deg, rgba(255, 255, 255, 0.23), rgba(255, 255, 255, 0.08)),
        rgba(255, 255, 255, 0.08);
      box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.32);
    }

    .graph-demo__search span {
      width: 12px;
      aspect-ratio: 1;
      border: 2px solid currentColor;
      border-radius: 999px;
      opacity: 0.62;
    }

    .graph-demo__search p {
      margin: 0;
      overflow: hidden;
      font-size: 0.9rem;
      font-weight: 620;
      text-overflow: ellipsis;
      white-space: nowrap;
    }

    .graph-demo__nav-links {
      display: grid;
      align-items: center;
      grid-template-columns: repeat(6, minmax(0, 1fr));
      gap: 0.25rem;
      min-height: 42px;
      padding-left: 0.5rem;
      border-left: 1px solid rgba(255, 255, 255, 0.16);
    }

    .graph-demo__nav-links button {
      min-height: 36px;
      padding: 0 0.45rem;
      color: rgba(248, 246, 240, 0.74);
      border: 0;
      border-radius: 999px;
      background: transparent;
      font-size: 0.78rem;
      font-weight: 760;
      text-align: center;
    }

    .graph-demo__nav-links button:hover {
      color: rgba(248, 246, 240, 0.96);
      background: rgba(255, 255, 255, 0.1);
    }

    .graph-demo__modes {
      display: flex;
      width: max-content;
      min-height: 34px;
      gap: 0.18rem;
      margin: 0 auto 0.72rem;
      padding: 0.28rem;
      justify-content: center;
      border: 1px solid rgba(148, 163, 184, 0.22);
      border-radius: 999px;
      background: rgba(7, 9, 16, 0.76);
      box-shadow:
        inset 0 1px 0 rgba(255, 255, 255, 0.12),
        0 18px 52px rgba(0, 0, 0, 0.46);
      backdrop-filter: blur(18px);
    }

    .graph-demo__workspace-frame {
      width: min(100%, 1780px);
      margin-inline: auto;
      padding: 0.28rem;
      border: 1px solid rgba(255, 255, 255, 0.34);
      border-radius: 28px;
      background:
        linear-gradient(180deg, rgba(255, 255, 255, 0.18), rgba(255, 255, 255, 0.06)),
        rgba(8, 8, 10, 0.74);
      box-shadow:
        inset 0 1px 0 rgba(255, 255, 255, 0.22),
        0 30px 120px rgba(0, 0, 0, 0.56);
      backdrop-filter: blur(18px);
    }

    ui-graph-explorer {
      width: 100%;
      min-height: clamp(650px, calc(100dvh - 6.4rem), 790px);
      --graph-workspace-max-width: 1780px;
      --graph-workspace-height: clamp(650px, calc(100dvh - 6.4rem), 790px);
      --graph-split-image-width: 0.78fr;
      --graph-split-graph-width: 1.22fr;
      --graph-canvas-gap: 0.34rem;
      --graph-image-pane-padding: 0.16rem;
      --graph-graph-pane-padding: 0.26rem;
      --graph-graph-pane-gap: 0.3rem;
    }

    .graph-demo__modes button {
      min-height: 28px;
      padding: 0 0.75rem;
      color: var(--ui-text-secondary);
      border: 1px solid transparent;
      border-radius: 999px;
      background: transparent;
      font: inherit;
      font-size: 0.78rem;
      font-weight: 720;
      cursor: pointer;
      transition:
        color 180ms ease,
        border-color 180ms ease,
        background 180ms ease,
        box-shadow 180ms ease;
    }

    .graph-demo__modes button.is-active {
      color: var(--ui-text-primary);
      border-color: rgba(155, 183, 232, 0.36);
      background: rgba(155, 183, 232, 0.14);
      box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.12);
    }

    @media (max-width: 1180px) {
      .graph-demo {
        padding-inline: 1rem;
      }

      .graph-demo__nav {
        grid-template-columns: minmax(0, 1fr);
        margin-bottom: 1.5rem;
        border-radius: 24px;
      }

      .graph-demo__nav-links {
        grid-template-columns: repeat(3, minmax(0, 1fr));
        padding-left: 0;
        border-left: 0;
      }
    }

    @media (max-width: 720px) {
      :host {
        width: 100%;
        max-width: 100vw;
        min-height: 100svh;
        overflow: hidden;
      }

      .graph-demo {
        width: 100%;
        max-width: 100vw;
        min-height: 100svh;
        height: 100svh;
        padding:
          max(0.72rem, env(safe-area-inset-top))
          max(0.9rem, env(safe-area-inset-right))
          max(1rem, env(safe-area-inset-bottom))
          max(0.9rem, env(safe-area-inset-left));
        align-content: stretch;
        grid-template-rows: auto minmax(0, 1fr);
        overflow: hidden;
      }

      .graph-demo__modes {
        position: relative;
        z-index: 4;
        margin-bottom: 0.58rem;
      }

      .graph-demo__modes button:first-child {
        display: none;
      }

      .graph-demo__workspace-frame {
        width: 100%;
        max-width: 100%;
        min-width: 0;
        min-height: 0;
        height: 100%;
        padding: 0.18rem;
        border-radius: 24px;
        overflow: hidden;
      }

      ui-graph-explorer {
        display: block;
        width: 100%;
        max-width: 100%;
        height: 100%;
        min-height: 0;
        --graph-workspace-max-width: 100%;
        --graph-workspace-height: 100%;
        --graph-canvas-gap: 0;
        --graph-image-pane-padding: 0;
        --graph-graph-pane-padding: 0.22rem;
        --graph-graph-pane-gap: 0.22rem;
      }
    }

    @media (max-width: 720px) and (min-height: 760px) {
      ui-graph-explorer {
        --graph-workspace-height: 100%;
      }
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class GraphWorkspacePreviewComponent {
  private readonly workspaceModeKey = '1710-ui-graph-workspace-mode';
  protected readonly modes: GraphWorkspaceMode[] = ['split', 'image', 'graph'];
  protected readonly modeLabels: Record<GraphWorkspaceMode, string> = {
    split: 'Split View',
    graph: 'Graph Focus',
    image: 'Image Focus',
  };
  protected readonly graphData = graphExplorerSampleData;
  protected readonly image = graphExplorerSampleImage;
  protected readonly config = graphExplorerSampleConfig;
  protected workspaceMode: GraphWorkspaceMode = normalizeMobileMode(readWorkspaceMode(this.workspaceModeKey));

  @HostListener('window:resize')
  protected syncMobileWorkspaceMode(): void {
    if (isMobileWorkspace() && this.workspaceMode === 'split') {
      this.setWorkspaceMode('image');
    }
  }

  protected setWorkspaceMode(mode: GraphWorkspaceMode): void {
    this.workspaceMode = normalizeMobileMode(mode);
    if (typeof globalThis !== 'undefined' && 'localStorage' in globalThis) {
      globalThis.localStorage.setItem(this.workspaceModeKey, this.workspaceMode);
    }
  }
}

function readWorkspaceMode(key: string): GraphWorkspaceMode {
  if (typeof globalThis === 'undefined' || !('localStorage' in globalThis)) return 'split';
  const value = globalThis.localStorage.getItem(key);
  return value === 'image' || value === 'graph' || value === 'split' ? value : 'split';
}

function normalizeMobileMode(mode: GraphWorkspaceMode): GraphWorkspaceMode {
  return isMobileWorkspace() && mode === 'split' ? 'image' : mode;
}

function isMobileWorkspace(): boolean {
  return typeof globalThis !== 'undefined' && 'matchMedia' in globalThis && globalThis.matchMedia('(max-width: 720px)').matches;
}
