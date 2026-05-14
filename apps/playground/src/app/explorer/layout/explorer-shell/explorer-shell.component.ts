import { NgComponentOutlet } from '@angular/common';
import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { explorerCategories } from '../../models/explorer.models';
import { ExplorerStateService } from '../../services/explorer-state.service';

@Component({
  selector: 'app-explorer-shell',
  standalone: true,
  imports: [NgComponentOutlet],
  providers: [ExplorerStateService],
  templateUrl: './explorer-shell.component.html',
  styleUrl: './explorer-shell.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ExplorerShellComponent {
  protected readonly state = inject(ExplorerStateService);
  protected readonly categories = ['All', ...explorerCategories] as const;
  protected readonly sidebarCollapsed = signal(false);
  protected readonly isGraphWorkspace = computed(() => this.state.selectedComponent().id === 'graph-workspace');

  protected readonly visibleRelationships = computed(() => {
    const selected = this.state.selectedComponent();
    const registry = this.state.registry();

    return selected.relationships.map((relationship) => {
      const target = registry.find((item) => item.id === relationship.targetId);
      return {
        ...relationship,
        targetName: target?.name ?? relationship.targetId,
      };
    });
  });

  protected updateQuery(event: Event): void {
    const input = event.target as HTMLInputElement;
    this.state.query.set(input.value);
  }
}
