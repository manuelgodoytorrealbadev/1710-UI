import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  EventEmitter,
  HostListener,
  Input,
  OnChanges,
  OnDestroy,
  Output,
  SimpleChanges,
  ViewChild,
  computed,
  signal,
} from '@angular/core';
import { GraphControlsBarComponent } from '../graph-controls-bar/graph-controls-bar.component';
import { GraphInspectorPanelComponent } from '../graph-inspector-panel/graph-inspector-panel.component';
import { GraphSceneComponent } from '../graph-scene/graph-scene.component';
import { LocalStorageGraphPersistenceStrategy } from '../../adapters/graph-persistence';
import type { ExplorerPersistedState, GraphPersistenceStrategy } from '../../adapters/graph-persistence';
import { defaultGraphExplorerConfig, resolveEntityVisualConfig, resolveRelationVisualConfig } from '../../core/graph.config';
import { buildGraphDerivedState } from '../../core/graph-derived';
import { boundsFromPoints } from '../../core/graph-geometry';
import {
  createForceLayoutScratch,
  createInitialPositions,
  createVelocities,
  stepForceLayout,
  toGraphNodes,
  type ForceLayoutScratch,
  type GraphPositionMap,
  type GraphVelocityMap,
} from '../../core/graph-layout';
import { createImageSyncOverlay } from '../../core/image-graph-sync';
import { imageViewportTransform, panImageViewport, zoomImageViewport } from '../../core/image-viewport';
import {
  clientToGraphWorld,
  fitGraphBounds,
  focusGraphPoint,
  graphViewportTransform,
  panGraphViewport,
  zoomGraphViewport,
} from '../../core/graph-viewport';
import type {
  GraphEdge,
  GraphExplorerConfig,
  GraphExplorerImage,
  GraphLabelsMode,
  GraphNode,
  GraphPointerSession,
  GraphResponseDto,
  GraphTooltip,
  GraphViewport,
  GraphWorkspaceMode,
  ImageViewport,
  RenderedGraphEdge,
  RenderedGraphNode,
} from '../../core/graph.models';

const emptyGraph: GraphResponseDto = { centerId: '', nodes: [], edges: [] };
type SelectedNodeSource = 'center' | 'explicit' | 'restored';

@Component({
  selector: 'ui-graph-explorer',
  standalone: true,
  imports: [GraphControlsBarComponent, GraphInspectorPanelComponent, GraphSceneComponent],
  templateUrl: './graph-explorer.component.html',
  styleUrl: './graph-explorer.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class GraphExplorerComponent implements OnChanges, OnDestroy {
  @Input() graphData: GraphResponseDto | null = null;
  @Input() workspaceMode: GraphWorkspaceMode = 'split';
  @Input() image?: GraphExplorerImage | null;
  @Input() config?: GraphExplorerConfig | null;
  @Input() persistenceKey?: string | null;
  @Input() persistenceStrategy: GraphPersistenceStrategy = new LocalStorageGraphPersistenceStrategy();

  @Output() readonly nodeSelected = new EventEmitter<GraphNode>();
  @Output() readonly edgeHovered = new EventEmitter<GraphEdge>();
  @Output() readonly openNode = new EventEmitter<GraphNode>();
  @Output() readonly viewportChanged = new EventEmitter<GraphViewport>();

  @ViewChild('graphStage') private readonly graphStage?: ElementRef<HTMLElement>;
  @ViewChild('imageStage') private readonly imageStage?: ElementRef<HTMLElement>;

  protected readonly graph = signal<GraphResponseDto>(emptyGraph);
  protected readonly labelsMode = signal<GraphLabelsMode>('auto');
  protected readonly graphViewport = signal<GraphViewport>({ x: 0, y: 0, scale: 1 });
  protected readonly imageViewport = signal<ImageViewport>({ x: 0, y: 0, scale: 1, fitScale: 1 });
  protected readonly positions = signal<GraphPositionMap>({});
  protected readonly velocities = signal<GraphVelocityMap>({});
  protected readonly entityTypeFilters = signal<ReadonlySet<string>>(new Set<string>());
  protected readonly relationTypeFilters = signal<ReadonlySet<string>>(new Set<string>());
  protected readonly selectedNodeId = signal<string | null>(null);
  protected readonly hoveredNodeId = signal<string | null>(null);
  protected readonly hoveredEdgeId = signal<string | null>(null);
  protected readonly tooltip = signal<GraphTooltip | null>(null);
  protected readonly inspectorVisible = signal(true);
  protected readonly imageAssetSize = signal({ width: 1200, height: 800 });
  protected readonly pointerSessionActive = signal(false);
  protected readonly selectedNodeSource = signal<SelectedNodeSource>('center');

  private pointerSession: GraphPointerSession | null = null;
  private forceScratch: ForceLayoutScratch | null = null;
  private frame: number | null = null;
  private imageResetTimer: number | null = null;
  private graphFitTimer: number | null = null;
  private draggingNodeId: string | null = null;
  private persistedState: ExplorerPersistedState | null = null;

  protected readonly mergedConfig = computed(() => ({ ...defaultGraphExplorerConfig, ...(this.config ?? {}) }));
  protected readonly graphNodes = computed(() => toGraphNodes(this.graph(), this.positions(), this.velocities()));
  protected readonly labelContextSelectedNodeId = computed(() =>
    this.selectedNodeSource() === 'explicit' ? this.selectedNodeId() : null
  );
  protected readonly derived = computed(() =>
    buildGraphDerivedState({
      graph: this.graph(),
      nodes: this.graphNodes(),
      entityTypeFilters: this.entityTypeFilters(),
      relationTypeFilters: this.relationTypeFilters(),
      selectedNodeId: this.labelContextSelectedNodeId(),
      hoveredNodeId: this.hoveredNodeId(),
      hoveredEdgeId: this.hoveredEdgeId(),
      labelsMode: this.labelsMode(),
      viewport: this.graphViewport(),
    }),
  );
  protected readonly viewportTransform = computed(() => graphViewportTransform(this.graphViewport()));
  protected readonly tooltipStyle = computed<Record<string, string>>(() => {
    const tip = this.tooltip();
    return tip ? { left: `${tip.x + 14}px`, top: `${tip.y + 14}px` } : ({} as Record<string, string>);
  });
  protected readonly scalePercent = computed(() => Math.round(this.graphViewport().scale * 100));
  protected readonly imageTransform = computed(() => imageViewportTransform(this.imageViewport()));
  protected readonly imageOverlay = computed(() => {
    const selectedNode = this.derived().selectedNode;
    const centerNode = this.derived().centerNode;
    const shouldShowSyncOverlay =
      Boolean(this.image) &&
      this.selectedNodeSource() === 'explicit' &&
      Boolean(selectedNode) &&
      Boolean(centerNode) &&
      selectedNode?.id !== centerNode?.id &&
      !this.pointerSessionActive();

    return shouldShowSyncOverlay ? createImageSyncOverlay(selectedNode, centerNode?.id ?? this.graph().centerId) : null;
  });
  protected readonly imagePaneEnabled = computed(() => Boolean(this.image && this.mergedConfig().enableImagePane));
  protected readonly imagePaneCollapsed = computed(() => !this.imagePaneEnabled() || this.workspaceMode === 'graph');
  protected readonly graphPaneCollapsed = computed(() => this.workspaceMode === 'image');
  protected readonly showInspector = computed(() => this.mergedConfig().enableInspector && this.inspectorVisible() && this.showGraphPane());
  protected readonly showGraphPane = computed(() => !this.graphPaneCollapsed());
  protected readonly graphReady = computed(() => this.graph().nodes.length > 0);
  protected readonly entityVisualMeta = computed(() =>
    Object.fromEntries(this.derived().entityTypeMeta.map((meta) => [meta.type, resolveEntityVisualConfig(meta.type)])),
  );
  protected readonly relationVisualMeta = computed(() =>
    Object.fromEntries(this.derived().relationTypeMeta.map((meta) => [meta.type, resolveRelationVisualConfig(meta.type)])),
  );

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['graphData'] || changes['config'] || changes['persistenceKey']) {
      this.setupGraph();
    }
    if (changes['image']) {
      this.resetImageView();
    }
    if (changes['workspaceMode'] && this.workspaceMode === 'image' && this.selectedNodeSource() !== 'explicit') {
      this.selectedNodeSource.set('center');
    }
    if (changes['workspaceMode']) {
      this.queueImageViewportReset();
      this.queueGraphViewportFit();
    }
  }

  ngOnDestroy(): void {
    this.stopLoop();
    this.clearModeTimers();
  }

  protected onStagePointerDown(event: PointerEvent): void {
    if (event.button !== 0) return;
    this.pointerSession = {
      type: 'graph-pan',
      pointerId: event.pointerId,
      startX: event.clientX,
      startY: event.clientY,
      viewport: this.graphViewport(),
      moved: false,
    };
    this.pointerSessionActive.set(true);
  }

  protected onGraphWheel(event: WheelEvent): void {
    event.preventDefault();
    const rect = this.graphStage?.nativeElement.getBoundingClientRect();
    if (!rect) return;
    const origin = { x: event.clientX - rect.left, y: event.clientY - rect.top };
    const delta = event.deltaY < 0 ? 1.12 : 0.88;
    this.graphViewport.set(zoomGraphViewport(this.graphViewport(), delta, origin));
    this.emitViewport();
  }

  protected onNodePointerDown(input: { event: PointerEvent; node: RenderedGraphNode }): void {
    input.event.stopPropagation();
    if (!this.mergedConfig().enableNodeDrag || input.event.button !== 0) return;
    this.pointerSession = {
      type: 'node-drag',
      pointerId: input.event.pointerId,
      nodeId: input.node.id,
      startX: input.event.clientX,
      startY: input.event.clientY,
      moved: false,
    };
    this.draggingNodeId = input.node.id;
    this.pointerSessionActive.set(true);
  }

  protected onNodeHover(input: { event: PointerEvent; node: RenderedGraphNode }): void {
    this.hoveredNodeId.set(input.node.id);
    this.tooltip.set({
      kind: 'node',
      title: input.node.label,
      subtitle: input.node.visual.label,
      body: input.node.metadata?.summary,
      x: input.event.offsetX,
      y: input.event.offsetY,
    });
  }

  protected onEdgeHover(input: { event: PointerEvent; edge: RenderedGraphEdge }): void {
    this.hoveredEdgeId.set(input.edge.id);
    this.edgeHovered.emit(input.edge);
    this.tooltip.set({
      kind: 'edge',
      title: input.edge.label || input.edge.visual.label,
      subtitle: `${input.edge.sourceNode.label} → ${input.edge.targetNode.label}`,
      body: input.edge.justification,
      x: input.event.offsetX,
      y: input.event.offsetY,
    });
  }

  protected clearHover(): void {
    this.hoveredNodeId.set(null);
    this.hoveredEdgeId.set(null);
    this.tooltip.set(null);
  }

  protected selectNode(node: GraphNode): void {
    this.selectedNodeId.set(node.id);
    this.selectedNodeSource.set(node.id === this.graph().centerId ? 'center' : 'explicit');
    this.nodeSelected.emit(node);
    this.focusNode(node.id);
    this.persist();
  }

  protected openSelectedNode(): void {
    const selectedId = this.selectedNodeId();
    const node = selectedId ? this.derived().nodeMap.get(selectedId) : this.derived().selectedNode;
    if (node) this.openNode.emit(node);
  }

  protected openRenderedNode(node: RenderedGraphNode): void {
    this.openNode.emit(node);
  }

  protected setLabelsMode(mode: GraphLabelsMode): void {
    this.labelsMode.set(mode);
    this.reconcileSelectionVisibility();
    this.persist();
  }

  protected zoomGraph(direction: 1 | -1): void {
    const rect = this.graphStage?.nativeElement.getBoundingClientRect();
    const origin = rect ? { x: rect.width / 2, y: rect.height / 2 } : { x: 400, y: 300 };
    this.graphViewport.set(zoomGraphViewport(this.graphViewport(), direction > 0 ? 1.16 : 0.86, origin));
    this.emitViewport();
  }

  protected resetGraphView(): void {
    const rect = this.graphStage?.nativeElement.getBoundingClientRect();
    const nodes = this.derived().filteredNodes;
    if (!rect || !nodes.length) {
      this.graphViewport.set({ x: 0, y: 0, scale: this.mergedConfig().initialScale ?? 1 });
      this.selectCenterNode(false);
      return;
    }
    this.selectCenterNode(false);
    this.graphViewport.set(fitGraphBounds(boundsFromPoints(nodes), { width: rect.width, height: rect.height }));
    this.emitViewport();
  }

  protected centerSelection(): void {
    this.selectCenterNode(true);
  }

  protected toggleEntityType(type: string): void {
    this.entityTypeFilters.update((filters) => toggleSet(filters, type));
    this.reconcileSelectionVisibility();
    this.persist();
  }

  protected setAllEntityTypes(enabled: boolean): void {
    this.entityTypeFilters.set(enabled ? new Set(this.derived().entityTypeMeta.map((meta) => meta.type)) : new Set([this.graph().nodes.find((node) => node.id === this.graph().centerId)?.type ?? '']));
    this.reconcileSelectionVisibility();
    this.persist();
  }

  protected toggleRelationType(type: string): void {
    this.relationTypeFilters.update((filters) => toggleSet(filters, type));
    this.reconcileSelectionVisibility();
    this.persist();
  }

  protected setAllRelationTypes(enabled: boolean): void {
    this.relationTypeFilters.set(enabled ? new Set(this.derived().relationTypeMeta.map((meta) => meta.type)) : new Set<string>());
    this.reconcileSelectionVisibility();
    this.persist();
  }

  protected onImagePointerDown(event: PointerEvent): void {
    if (event.button !== 0) return;
    this.pointerSession = {
      type: 'image-pan',
      pointerId: event.pointerId,
      startX: event.clientX,
      startY: event.clientY,
      viewport: this.imageViewport(),
      moved: false,
    };
    this.pointerSessionActive.set(true);
  }

  protected onImageWheel(event: WheelEvent): void {
    event.preventDefault();
    const rect = this.imageStage?.nativeElement.getBoundingClientRect();
    if (!rect) return;
    const origin = { x: event.clientX - rect.left, y: event.clientY - rect.top };
    this.imageViewport.set(zoomImageViewport(this.imageViewport(), event.deltaY < 0 ? 1.12 : 0.88, origin, rect, this.imageAssetSize()));
    this.persist();
  }

  protected zoomImage(factor: number): void {
    const rect = this.imageStage?.nativeElement.getBoundingClientRect();
    if (!rect) return;
    this.imageViewport.set(
      zoomImageViewport(
        this.imageViewport(),
        factor,
        { x: rect.width / 2, y: rect.height / 2 },
        rect,
        this.imageAssetSize()
      )
    );
    this.persist();
  }

  protected resetImageView(): void {
    const rect = this.imageStage?.nativeElement.getBoundingClientRect();
    if (!rect) {
      this.imageViewport.set({ x: 0, y: 0, scale: 1, fitScale: 1 });
      return;
    }
    const asset = this.imageAssetSize();
    const fitScale = Math.min(rect.width / asset.width, rect.height / asset.height);
    this.imageViewport.set({
      x: rect.width / 2 - (this.image?.focusX ?? 0.5) * asset.width * fitScale,
      y: rect.height / 2 - (this.image?.focusY ?? 0.5) * asset.height * fitScale,
      scale: fitScale * (this.image?.zoom ?? 1),
      fitScale,
    });
  }

  protected onImageLoad(event: Event): void {
    const img = event.target as HTMLImageElement;
    this.imageAssetSize.set({ width: img.naturalWidth || 1200, height: img.naturalHeight || 800 });
    this.resetImageView();
  }

  @HostListener('window:pointermove', ['$event'])
  protected onWindowPointerMove(event: PointerEvent): void {
    const session = this.pointerSession;
    if (!session) return;
    const dx = event.clientX - session.startX;
    const dy = event.clientY - session.startY;
    if (Math.hypot(dx, dy) > 6) session.moved = true;

    if (session.type === 'graph-pan') {
      this.graphViewport.set(panGraphViewport(session.viewport, dx, dy));
      this.emitViewport();
    }
    if (session.type === 'node-drag') {
      const rect = this.graphStage?.nativeElement.getBoundingClientRect();
      if (!rect) return;
      const world = clientToGraphWorld(event.clientX, event.clientY, rect, this.graphViewport());
      this.positions.update((positions) => ({ ...positions, [session.nodeId]: world }));
    }
    if (session.type === 'image-pan') {
      const rect = this.imageStage?.nativeElement.getBoundingClientRect();
      if (!rect) return;
      this.imageViewport.set(panImageViewport(session.viewport, dx, dy, rect, this.imageAssetSize()));
    }
  }

  @HostListener('window:pointerup', ['$event'])
  protected onWindowPointerUp(event: PointerEvent): void {
    const session = this.pointerSession;
    if (!session || session.pointerId !== event.pointerId) return;
    if (session.type === 'node-drag') {
      this.draggingNodeId = null;
      const node = this.derived().nodeMap.get(session.nodeId);
      if (node && !session.moved) this.selectNode(node);
    }
    this.pointerSession = null;
    this.pointerSessionActive.set(false);
    this.persist();
  }

  @HostListener('window:resize')
  protected onWindowResize(): void {
    this.queueImageViewportReset();
    this.queueGraphViewportFit();
  }

  private setupGraph(): void {
    const graph = this.graphData ?? emptyGraph;
    this.graph.set(graph);
    this.persistedState = this.loadPersisted();
    const positions = { ...createInitialPositions(graph), ...(this.persistedState?.nodePositions ?? {}) };
    const velocities = createVelocities(graph);
    this.positions.set(positions);
    this.velocities.set(velocities);
    this.forceScratch = createForceLayoutScratch(graph);
    this.labelsMode.set(this.persistedState?.labelsMode ?? this.mergedConfig().labelsMode);
    this.graphViewport.set(this.persistedState?.graphViewport ?? { x: 0, y: 0, scale: this.mergedConfig().initialScale });
    this.inspectorVisible.set(this.mergedConfig().enableInspector);
    const restoredNodeId = this.persistedState?.selectedNodeId ?? graph.centerId;
    this.selectedNodeId.set(restoredNodeId);
    this.selectedNodeSource.set(restoredNodeId === graph.centerId ? 'center' : 'restored');
    this.entityTypeFilters.set(new Set(this.persistedState?.entityTypeFilters ?? graph.filters?.entityTypes ?? graph.nodes.map((node) => node.type)));
    this.relationTypeFilters.set(new Set(this.persistedState?.relationTypeFilters ?? graph.filters?.relationTypes ?? graph.edges.map((edge) => edge.relationType)));
    this.startLoop();
    queueMicrotask(() => this.resetGraphView());
  }

  private focusNode(nodeId: string): void {
    const rect = this.graphStage?.nativeElement.getBoundingClientRect();
    const node = this.derived().nodeMap.get(nodeId);
    if (!rect || !node) return;
    this.graphViewport.set(focusGraphPoint(node, { width: rect.width, height: rect.height }, Math.max(this.graphViewport().scale, 0.9)));
    this.emitViewport();
  }

  private selectCenterNode(focus: boolean): void {
    const center = this.derived().centerNode;
    if (!center) return;
    this.selectedNodeId.set(center.id);
    this.selectedNodeSource.set('center');
    this.nodeSelected.emit(center);
    if (focus) this.focusNode(center.id);
    this.persist();
  }

  private queueImageViewportReset(): void {
    if (this.imageResetTimer !== null) {
      window.clearTimeout(this.imageResetTimer);
    }
    this.imageResetTimer = window.setTimeout(() => {
      this.imageResetTimer = null;
      if (this.imagePaneCollapsed()) return;
      this.resetImageView();
    }, 380);
  }

  private queueGraphViewportFit(): void {
    if (this.graphFitTimer !== null) {
      window.clearTimeout(this.graphFitTimer);
    }
    this.graphFitTimer = window.setTimeout(() => {
      this.graphFitTimer = null;
      if (this.graphPaneCollapsed()) return;
      const rect = this.graphStage?.nativeElement.getBoundingClientRect();
      const nodes = this.derived().filteredNodes;
      if (!rect || !nodes.length) return;
      this.graphViewport.set(fitGraphBounds(boundsFromPoints(nodes), { width: rect.width, height: rect.height }));
      this.emitViewport();
    }, 380);
  }

  private clearModeTimers(): void {
    if (this.imageResetTimer !== null) {
      window.clearTimeout(this.imageResetTimer);
      this.imageResetTimer = null;
    }
    if (this.graphFitTimer !== null) {
      window.clearTimeout(this.graphFitTimer);
      this.graphFitTimer = null;
    }
  }

  private reconcileSelectionVisibility(): void {
    const selectedId = this.selectedNodeId();
    if (!selectedId) return;
    if (!this.derived().visibleNodeIds.has(selectedId)) {
      this.selectCenterNode(false);
    }
  }

  private startLoop(): void {
    this.stopLoop();
    if (!this.mergedConfig().enablePhysics) return;
    const tick = (): void => {
      const scratch = this.forceScratch;
      if (!scratch) return;
      const positions = { ...this.positions() };
      const velocities = { ...this.velocities() };
      const motion = stepForceLayout(this.graph(), positions, velocities, this.draggingNodeId, scratch);
      this.positions.set(positions);
      this.velocities.set(velocities);
      if (motion > 0.018 || this.draggingNodeId) {
        this.frame = requestAnimationFrame(tick);
      } else {
        this.frame = null;
        this.persist();
      }
    };
    this.frame = requestAnimationFrame(tick);
  }

  private stopLoop(): void {
    if (this.frame !== null) cancelAnimationFrame(this.frame);
    this.frame = null;
  }

  private emitViewport(): void {
    this.viewportChanged.emit(this.graphViewport());
    this.persist();
  }

  private loadPersisted(): ExplorerPersistedState | null {
    if (this.mergedConfig().enablePersistence === false || !this.persistenceKey) return null;
    return this.persistenceStrategy.load(this.persistenceKey);
  }

  private persist(): void {
    if (this.mergedConfig().enablePersistence === false || !this.persistenceKey) return;
    this.persistenceStrategy.save(this.persistenceKey, {
      graphViewport: this.graphViewport(),
      nodePositions: this.positions(),
      selectedNodeId: this.selectedNodeId(),
      labelsMode: this.labelsMode(),
      entityTypeFilters: Array.from(this.entityTypeFilters()),
      relationTypeFilters: Array.from(this.relationTypeFilters()),
      imageViewport: this.imageViewport(),
    });
  }
}

function toggleSet(source: ReadonlySet<string>, value: string): Set<string> {
  const next = new Set(source);
  if (next.has(value)) next.delete(value);
  else next.add(value);
  return next;
}
