import { Component, OnInit, signal, ViewChild } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { CommonModule } from '@angular/common';
import { AssetService, Asset, MaintenanceTask } from './services/asset.service';
import { AssetCardComponent } from './components/asset-card/asset-card.component';
import { AssetFormComponent } from './components/asset-form/asset-form.component';
import { DashboardComponent } from './components/dashboard/dashboard.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, CommonModule, AssetCardComponent, AssetFormComponent, DashboardComponent],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})

export class App implements OnInit {
  @ViewChild(AssetFormComponent) assetForm!: AssetFormComponent;

  protected readonly title = signal('Keiko Keeper');
  
  assets: Asset[] = [];
  loading = true;
  error = '';
  showForm = false;
  editingAsset: Asset | null = null;

  constructor(private assetService: AssetService) {}

  ngOnInit() {
    this.loadAssets();
  }

  loadAssets() {
    this.loading = true;
    this.assetService.getAssets().subscribe({
      next: (data) => {
        this.assets = data;
        this.loading = false;
      },
      error: (err) => {
        this.error = 'Failed to load assets. Make sure the backend is running.';
        this.loading = false;
        console.error(err);
      }
    });
  }

  toggleForm() {
    this.showForm = !this.showForm;
    if (!this.showForm) {
      this.editingAsset = null;
      if (this.assetForm) {
        this.assetForm.reset();
      }
    }
  }

  onEditAsset(asset: Asset) {
    this.editingAsset = asset;
    this.showForm = true;
  }

  onSaveAsset(asset: Partial<Asset>) {
    if (this.editingAsset) {
      // Update existing
      this.assetService.updateAsset(this.editingAsset.id, asset as Asset).subscribe({
        next: () => {
          this.loadAssets();
          this.toggleForm();
        },
        error: (err) => {
          console.error('Failed to update asset', err);
          alert('Failed to update asset');
          if (this.assetForm) {
            this.assetForm.saving = false;
          }
        }
      });
    } else {
      // Create new
      this.assetService.createAsset(asset).subscribe({
        next: () => {
          this.loadAssets();
          this.toggleForm();
        },
        error: (err) => {
          console.error('Failed to create asset', err);
          alert('Failed to create asset');
          if (this.assetForm) {
            this.assetForm.saving = false;
          }
        }
      });
    }
  }

  onDeleteAsset(id: number) {
    this.assetService.deleteAsset(id).subscribe({
      next: () => this.loadAssets(),
      error: (err) => console.error('Failed to delete asset', err)
    });
  }

  onCompleteTask(taskId: number) {
    this.assetService.completeTask(taskId).subscribe({
      next: () => this.loadAssets(),
      error: (err) => console.error('Failed to complete task', err)
    });
  }

  onCreateTask(task: Partial<MaintenanceTask>) {
    this.assetService.createTask(task).subscribe({
      next: () => this.loadAssets(),
      error: (err) => console.error('Failed to create task', err)
    });
  }
  
  onDeleteTask(taskId: number) {
    this.assetService.deleteTask(taskId).subscribe({
      next: () => this.loadAssets(),
      error: (err) => console.error('Failed to delete task', err)
    });
  }
}