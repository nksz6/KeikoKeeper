import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Asset, MaintenanceTask } from '../../services/asset.service';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './dashboard.component.html'
})
export class DashboardComponent {
  @Input() assets: Asset[] = [];

  get allTasks(): MaintenanceTask[] {
    return this.assets.flatMap(a => a.maintenanceTasks);
  }

  get overdueTasks(): MaintenanceTask[] {
    return this.allTasks.filter(t => t.status === 'Overdue');
  }

  get dueSoonTasks(): MaintenanceTask[] {
    return this.allTasks.filter(t => t.status === 'DueSoon');
  }

  get goodTasks(): MaintenanceTask[] {
    return this.allTasks.filter(t => t.status === 'Good');
  }

  get totalAssets(): number {
    return this.assets.length;
  }

  get totalTasks(): number {
    return this.allTasks.length;
  }

  // Helper to get asset name for a task
  getAssetName(task: MaintenanceTask): string {
    const asset = this.assets.find(a => a.id === task.assetId);
    return asset?.name ?? 'Unknown';
  }
}