import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { graphExplorerSampleImage } from './graph-explorer-demo/graph-explorer-sample';

type ArtworkFit = 'contain' | 'cover';
type BackgroundMode = 'paper' | 'darkroom' | 'tone';

interface ArtworkFramePreset {
  fit: ArtworkFit;
  focalX: number;
  focalY: number;
  zoom: number;
  atmosphere: number;
  glow: number;
  vignette: number;
  glass: number;
  backgroundMode: BackgroundMode;
}

const STORAGE_KEY = '1710-ui-artwork-frame-lab';

const DEFAULT_PRESET: ArtworkFramePreset = {
  fit: 'contain',
  focalX: 50,
  focalY: 50,
  zoom: 100,
  atmosphere: 44,
  glow: 18,
  vignette: 34,
  glass: 22,
  backgroundMode: 'paper',
};

const PRESETS: Record<string, ArtworkFramePreset> = {
  Museum: DEFAULT_PRESET,
  Darkroom: { ...DEFAULT_PRESET, backgroundMode: 'darkroom', atmosphere: 58, glow: 28, vignette: 52, glass: 16 },
  Editorial: { ...DEFAULT_PRESET, fit: 'cover', zoom: 112, atmosphere: 50, glow: 34, vignette: 28, glass: 28 },
};

@Component({
  selector: 'app-artwork-framing-lab-preview',
  standalone: true,
  template: `
    <section class="art-lab">
      <div
        class="art-lab__stage"
        [class.is-paper]="preset().backgroundMode === 'paper'"
        [class.is-darkroom]="preset().backgroundMode === 'darkroom'"
        [class.is-tone]="preset().backgroundMode === 'tone'"
        [style.--atmosphere]="preset().atmosphere"
        [style.--glow]="preset().glow"
        [style.--vignette]="preset().vignette"
        [style.--glass]="preset().glass"
      >
        <img class="art-lab__atmosphere" [src]="imageSrc()" alt="" />
        <div class="art-lab__light"></div>
        <img
          class="art-lab__artwork"
          [src]="imageSrc()"
          [alt]="imageAlt()"
          [style.object-fit]="preset().fit"
          [style.object-position]="objectPosition()"
          [style.transform]="artworkTransform()"
        />
        <div class="art-lab__glass"></div>
        <div class="art-lab__dock">
          <span>Artwork Frame Lab</span>
          <strong>{{ imageName() }}</strong>
          <small>{{ preset().fit }} / {{ preset().backgroundMode }}</small>
        </div>
      </div>

      <aside class="art-lab__controls">
        <label class="art-lab__upload" (dragover)="onDragOver($event)" (drop)="onDrop($event)">
          <span>Local artwork</span>
          <input type="file" accept="image/*" (change)="onImageSelected($event)" />
          <strong>{{ imageName() }}</strong>
          <small>Drop an image or choose a file from this machine.</small>
        </label>

        <div class="art-lab__preset-row">
          @for (item of presetNames; track item) {
            <button type="button" (click)="applyPreset(item)">{{ item }}</button>
          }
        </div>

        <label>
          <span>Fit</span>
          <select [value]="preset().fit" (change)="setValue('fit', selectValue($event) === 'cover' ? 'cover' : 'contain')">
            <option value="contain">contain</option>
            <option value="cover">cover</option>
          </select>
        </label>

        <label>
          <span>Background</span>
          <select [value]="preset().backgroundMode" (change)="setBackground(selectValue($event))">
            <option value="paper">paper</option>
            <option value="darkroom">darkroom</option>
            <option value="tone">tone</option>
          </select>
        </label>

        @for (control of numericControls; track control.key) {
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
      width: min(100%, 1420px);
    }

    .art-lab {
      display: grid;
      grid-template-columns: minmax(0, 1fr) 320px;
      gap: 1rem;
      min-height: 640px;
    }

    .art-lab__stage {
      position: relative;
      overflow: hidden;
      min-height: 640px;
      border: 1px solid rgba(255, 255, 255, 0.12);
      border-radius: 28px;
      background: #d8d2c7;
      box-shadow: 0 40px 140px rgba(0, 0, 0, 0.42);
      isolation: isolate;
    }

    .art-lab__stage.is-darkroom {
      background: #08080a;
    }

    .art-lab__stage.is-tone {
      background: #77736a;
    }

    .art-lab__atmosphere {
      position: absolute;
      inset: -24%;
      width: 148%;
      height: 148%;
      object-fit: cover;
      filter: blur(118px) saturate(145%);
      opacity: calc(var(--atmosphere, 44) / 100);
    }

    .art-lab__light,
    .art-lab__glass {
      position: absolute;
      inset: 0;
      pointer-events: none;
    }

    .art-lab__light {
      background:
        radial-gradient(circle at 48% 24%, rgba(255, 255, 255, calc(var(--glow, 18) / 100)), transparent 34%),
        radial-gradient(ellipse at center, transparent 54%, rgba(0, 0, 0, calc(var(--vignette, 34) / 100)) 100%);
      z-index: 2;
    }

    .art-lab__glass {
      z-index: 4;
      background: linear-gradient(112deg, rgba(255, 255, 255, calc(var(--glass, 22) / 100)), transparent 31%);
      mix-blend-mode: screen;
    }

    .art-lab__artwork {
      position: absolute;
      z-index: 1;
      inset: 0;
      width: 100%;
      height: 100%;
      filter: contrast(1.06) saturate(0.9);
      transform-origin: center;
      transition: transform 260ms cubic-bezier(0.22, 1, 0.36, 1);
    }

    .art-lab__dock,
    .art-lab__controls {
      border: 1px solid rgba(255, 255, 255, 0.12);
      background: rgba(255, 255, 255, 0.06);
      backdrop-filter: blur(18px);
    }

    .art-lab__dock {
      position: absolute;
      z-index: 5;
      left: 1rem;
      bottom: 1rem;
      display: grid;
      gap: 0.2rem;
      padding: 0.8rem 0.95rem;
      border-radius: 18px;
      color: #f7f3eb;
    }

    .art-lab__dock span,
    .art-lab__dock small {
      color: rgba(247, 243, 235, 0.66);
      font-size: 0.72rem;
      font-weight: 760;
      text-transform: uppercase;
    }

    .art-lab__controls {
      display: grid;
      align-content: start;
      gap: 0.82rem;
      padding: 1rem;
      border-radius: 24px;
    }

    .art-lab__preset-row {
      display: flex;
      gap: 0.45rem;
      flex-wrap: wrap;
    }

    button,
    select {
      color: var(--ui-text-primary);
      border: 1px solid rgba(255, 255, 255, 0.12);
      border-radius: 999px;
      background: rgba(255, 255, 255, 0.06);
      font: inherit;
    }

    button {
      min-height: 32px;
      padding: 0 0.7rem;
      cursor: pointer;
    }

    label {
      display: grid;
      gap: 0.42rem;
      color: var(--ui-text-secondary);
      font-size: 0.82rem;
    }

    .art-lab__upload {
      padding: 0.85rem;
      border: 1px dashed rgba(255, 255, 255, 0.2);
      border-radius: 18px;
      background: rgba(255, 255, 255, 0.045);
    }

    .art-lab__upload input {
      min-height: 38px;
      color: var(--ui-text-secondary);
      font: inherit;
    }

    .art-lab__upload strong,
    .art-lab__upload small {
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }

    .art-lab__upload small {
      color: var(--ui-text-secondary);
      font-size: 0.74rem;
    }

    label span {
      display: flex;
      justify-content: space-between;
      gap: 1rem;
    }

    input,
    select {
      width: 100%;
    }

    select {
      min-height: 36px;
      padding: 0 0.7rem;
    }

    @media (max-width: 980px) {
      .art-lab {
        grid-template-columns: 1fr;
      }
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ArtworkFramingLabPreviewComponent {
  protected readonly image = graphExplorerSampleImage;
  protected readonly uploadedImageSrc = signal<string | null>(null);
  protected readonly uploadedImageName = signal<string | null>(null);
  protected readonly imageSrc = computed(() => this.uploadedImageSrc() ?? this.image.src);
  protected readonly imageAlt = computed(() => this.uploadedImageName() ?? this.image.alt ?? 'Artwork preview');
  protected readonly imageName = computed(() => this.uploadedImageName() ?? 'Curated Image Vitrine');
  protected readonly presetNames = Object.keys(PRESETS);
  protected readonly numericControls: Array<{ key: keyof Pick<ArtworkFramePreset, 'focalX' | 'focalY' | 'zoom' | 'atmosphere' | 'glow' | 'vignette' | 'glass'>; label: string; min: number; max: number }> = [
    { key: 'focalX', label: 'Focal X', min: 0, max: 100 },
    { key: 'focalY', label: 'Focal Y', min: 0, max: 100 },
    { key: 'zoom', label: 'Zoom', min: 80, max: 160 },
    { key: 'atmosphere', label: 'Atmosphere', min: 0, max: 100 },
    { key: 'glow', label: 'Glow', min: 0, max: 80 },
    { key: 'vignette', label: 'Vignette', min: 0, max: 90 },
    { key: 'glass', label: 'Glass', min: 0, max: 70 },
  ];
  protected readonly preset = signal(readPreset());
  protected readonly objectPosition = computed(() => `${this.preset().focalX}% ${this.preset().focalY}%`);
  protected readonly artworkTransform = computed(() => `scale(${this.preset().zoom / 100})`);

  protected applyPreset(name: string): void {
    this.preset.set(PRESETS[name] ?? DEFAULT_PRESET);
    this.persist();
  }

  protected setBackground(value: string): void {
    this.setValue('backgroundMode', value === 'darkroom' || value === 'tone' ? value : 'paper');
  }

  protected setValue<K extends keyof ArtworkFramePreset>(key: K, value: ArtworkFramePreset[K]): void {
    this.preset.update((preset) => ({ ...preset, [key]: value }));
    this.persist();
  }

  protected numberValue(event: Event): number {
    return Number((event.target as HTMLInputElement).value);
  }

  protected selectValue(event: Event): string {
    return (event.target as HTMLSelectElement).value;
  }

  protected onImageSelected(event: Event): void {
    const file = (event.target as HTMLInputElement).files?.[0];
    if (file) this.loadLocalImage(file);
  }

  protected onDragOver(event: DragEvent): void {
    event.preventDefault();
  }

  protected onDrop(event: DragEvent): void {
    event.preventDefault();
    const file = Array.from(event.dataTransfer?.files ?? []).find((item) => item.type.startsWith('image/'));
    if (file) this.loadLocalImage(file);
  }

  private persist(): void {
    if (typeof globalThis !== 'undefined' && 'localStorage' in globalThis) {
      globalThis.localStorage.setItem(STORAGE_KEY, JSON.stringify(this.preset()));
    }
  }

  private loadLocalImage(file: File): void {
    if (!file.type.startsWith('image/')) return;
    const reader = new FileReader();
    reader.addEventListener('load', () => {
      if (typeof reader.result !== 'string') return;
      this.uploadedImageSrc.set(reader.result);
      this.uploadedImageName.set(file.name);
    });
    reader.readAsDataURL(file);
  }
}

function readPreset(): ArtworkFramePreset {
  if (typeof globalThis === 'undefined' || !('localStorage' in globalThis)) return DEFAULT_PRESET;
  try {
    const raw = globalThis.localStorage.getItem(STORAGE_KEY);
    return raw ? { ...DEFAULT_PRESET, ...(JSON.parse(raw) as Partial<ArtworkFramePreset>) } : DEFAULT_PRESET;
  } catch {
    return DEFAULT_PRESET;
  }
}
