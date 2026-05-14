import { ChangeDetectionStrategy, Component, signal } from '@angular/core';

interface GraphNodeLabPreset {
  nodeScale: number;
  halo: number;
  edgeOpacity: number;
  labelDensity: number;
  centerEmphasis: number;
}

const STORAGE_KEY = '1710-ui-graph-node-lab';

const DEFAULT_PRESET: GraphNodeLabPreset = {
  nodeScale: 100,
  halo: 48,
  edgeOpacity: 62,
  labelDensity: 70,
  centerEmphasis: 62,
};

@Component({
  selector: 'app-graph-node-lab-preview',
  standalone: true,
  template: `
    <section class="node-lab">
      <div
        class="node-lab__stage"
        [style.--node-scale]="preset().nodeScale / 100"
        [style.--halo]="preset().halo / 100"
        [style.--edge-opacity]="preset().edgeOpacity / 100"
        [style.--label-density]="preset().labelDensity / 100"
        [style.--center-emphasis]="preset().centerEmphasis / 100"
      >
        <svg viewBox="0 0 980 620" role="img" aria-label="Graph node visual lab">
          <defs>
            <radialGradient id="centerGlow" cx="50%" cy="50%" r="50%">
              <stop offset="0" stop-color="#ffcf96" stop-opacity=".72" />
              <stop offset="1" stop-color="#ffb25f" stop-opacity="0" />
            </radialGradient>
          </defs>
          <g class="edges">
            <path d="M490 310 C 390 210, 330 180, 250 145" />
            <path d="M490 310 C 610 202, 640 132, 760 106" />
            <path d="M490 310 C 372 342, 292 410, 172 456" />
            <path d="M490 310 C 522 424, 604 460, 710 522" />
            <path d="M490 310 C 498 430, 454 500, 438 575" />
          </g>
          <g class="node node--center" transform="translate(490 310)">
            <circle class="node__halo" r="72" />
            <rect class="node__shape" x="-30" y="-30" width="60" height="60" rx="14" />
            <text y="5">PR</text>
            <text class="node__label" y="54">1710 UI</text>
          </g>
          <g class="node" transform="translate(250 145)">
            <circle class="node__halo" r="44" />
            <circle class="node__shape" r="20" />
            <text y="5">UI</text>
            <text class="node__label" y="42">Glass</text>
          </g>
          <g class="node" transform="translate(760 106)">
            <circle class="node__halo" r="44" />
            <path class="node__shape" d="M0 -24 24 0 0 24 -24 0Z" />
            <text y="5">M</text>
            <text class="node__label" y="46">Motion</text>
          </g>
          <g class="node" transform="translate(172 456)">
            <circle class="node__halo" r="44" />
            <rect class="node__shape" x="-20" y="-20" width="40" height="40" rx="8" />
            <text y="5">T</text>
            <text class="node__label" y="42">Tokens</text>
          </g>
          <g class="node" transform="translate(710 522)">
            <circle class="node__halo" r="44" />
            <circle class="node__shape" r="20" />
            <text y="5">G</text>
            <text class="node__label" y="42">Graph</text>
          </g>
          <g class="node" transform="translate(438 575)">
            <circle class="node__halo" r="44" />
            <path class="node__shape" d="M0 -24 22 14 -22 14Z" />
            <text y="7">A</text>
            <text class="node__label" y="42">Aurora</text>
          </g>
        </svg>
      </div>

      <aside class="node-lab__controls">
        <button type="button" (click)="reset()">Reset preset</button>
        @for (control of controls; track control.key) {
          <label>
            <span>{{ control.label }} <strong>{{ preset()[control.key] }}</strong></span>
            <input
              type="range"
              [min]="control.min"
              [max]="control.max"
              [value]="preset()[control.key]"
              (input)="setValue(control.key, numberValue($event))"
            />
          </label>
        }
      </aside>
    </section>
  `,
  styles: `
    :host {
      display: block;
      width: min(100%, 1320px);
    }

    .node-lab {
      display: grid;
      grid-template-columns: minmax(0, 1fr) 300px;
      gap: 1rem;
      min-height: 620px;
    }

    .node-lab__stage,
    .node-lab__controls {
      border: 1px solid rgba(255, 255, 255, 0.12);
      border-radius: 26px;
      background: rgba(4, 7, 12, 0.72);
      backdrop-filter: blur(18px);
      box-shadow: 0 34px 120px rgba(0, 0, 0, 0.38);
    }

    .node-lab__stage {
      display: grid;
      min-height: 620px;
      place-items: center;
      background:
        linear-gradient(rgba(255, 255, 255, 0.035) 1px, transparent 1px),
        linear-gradient(90deg, rgba(255, 255, 255, 0.035) 1px, transparent 1px),
        radial-gradient(circle at 45% 42%, rgba(157, 201, 228, 0.12), transparent 42%),
        rgba(3, 6, 10, 0.86);
      background-size: 58px 58px, 58px 58px, auto, auto;
    }

    svg {
      width: min(100%, 980px);
      height: auto;
      overflow: visible;
    }

    .edges path {
      fill: none;
      stroke: rgba(157, 201, 228, var(--edge-opacity));
      stroke-width: 2.2;
      stroke-dasharray: 6 8;
    }

    .node {
      transform-box: fill-box;
      transform-origin: center;
      scale: var(--node-scale);
    }

    .node__halo {
      fill: rgba(255, 178, 95, var(--halo));
      opacity: 0.46;
    }

    .node__shape {
      fill: #ffd7ae;
      stroke: #ffb25f;
      stroke-width: 4;
      filter: drop-shadow(0 12px 24px rgba(255, 178, 95, 0.22));
    }

    .node:not(.node--center) .node__shape {
      fill: #16376a;
      stroke: #9bb7e8;
    }

    text {
      fill: #07101f;
      font-size: 16px;
      font-weight: 850;
      text-anchor: middle;
    }

    .node:not(.node--center) text {
      fill: #f5f7fa;
      font-size: 12px;
    }

    .node__label {
      fill: #f5f7fa;
      paint-order: stroke;
      stroke: rgba(0, 0, 0, 0.72);
      stroke-width: 4px;
      opacity: var(--label-density);
    }

    .node--center {
      scale: calc(var(--node-scale) + var(--center-emphasis) * 0.18);
    }

    .node-lab__controls {
      display: grid;
      align-content: start;
      gap: 0.82rem;
      padding: 1rem;
    }

    button {
      min-height: 34px;
      color: var(--ui-text-primary);
      border: 1px solid rgba(255, 255, 255, 0.12);
      border-radius: 999px;
      background: rgba(255, 255, 255, 0.06);
      font: inherit;
      cursor: pointer;
    }

    label {
      display: grid;
      gap: 0.42rem;
      color: var(--ui-text-secondary);
      font-size: 0.82rem;
    }

    label span {
      display: flex;
      justify-content: space-between;
      gap: 1rem;
    }

    @media (max-width: 980px) {
      .node-lab {
        grid-template-columns: 1fr;
      }
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class GraphNodeLabPreviewComponent {
  protected readonly controls: Array<{ key: keyof GraphNodeLabPreset; label: string; min: number; max: number }> = [
    { key: 'nodeScale', label: 'Node scale', min: 60, max: 150 },
    { key: 'halo', label: 'Halo', min: 0, max: 100 },
    { key: 'edgeOpacity', label: 'Edge opacity', min: 10, max: 100 },
    { key: 'labelDensity', label: 'Labels', min: 0, max: 100 },
    { key: 'centerEmphasis', label: 'Center emphasis', min: 0, max: 100 },
  ];
  protected readonly preset = signal(readPreset());

  protected setValue(key: keyof GraphNodeLabPreset, value: number): void {
    this.preset.update((preset) => ({ ...preset, [key]: value }));
    this.persist();
  }

  protected reset(): void {
    this.preset.set(DEFAULT_PRESET);
    this.persist();
  }

  protected numberValue(event: Event): number {
    return Number((event.target as HTMLInputElement).value);
  }

  private persist(): void {
    if (typeof globalThis !== 'undefined' && 'localStorage' in globalThis) {
      globalThis.localStorage.setItem(STORAGE_KEY, JSON.stringify(this.preset()));
    }
  }
}

function readPreset(): GraphNodeLabPreset {
  if (typeof globalThis === 'undefined' || !('localStorage' in globalThis)) return DEFAULT_PRESET;
  try {
    const raw = globalThis.localStorage.getItem(STORAGE_KEY);
    return raw ? { ...DEFAULT_PRESET, ...(JSON.parse(raw) as Partial<GraphNodeLabPreset>) } : DEFAULT_PRESET;
  } catch {
    return DEFAULT_PRESET;
  }
}
