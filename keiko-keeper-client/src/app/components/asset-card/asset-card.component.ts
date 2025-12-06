import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Asset, MaintenanceTask } from '../../services/asset.service';

@Component({
  selector: 'app-asset-card',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './asset-card.component.html'
})
export class AssetCardComponent {
  @Input() asset!: Asset;
  @Output() delete = new EventEmitter<number>();
  @Output() completeTask = new EventEmitter<number>();
  @Output() createTask = new EventEmitter<Partial<MaintenanceTask>>();
  @Output() deleteTask = new EventEmitter<number>();
  @Output() edit = new EventEmitter<Asset>();

  showTaskForm = false;
  newTask = {
    name: '',
    frequencyInMonths: 3
  };

  openTaskForm() {
    this.showTaskForm = true;
    this.newTask = { name: '', frequencyInMonths: 3 };
  }

  cancelTaskForm() {
    this.showTaskForm = false;
  }

  submitTask() {
    if (!this.newTask.name.trim()) return;
    
    this.createTask.emit({
      name: this.newTask.name,
      frequencyInMonths: this.newTask.frequencyInMonths,
      assetId: this.asset.id
    });
    this.showTaskForm = false;
  }

  onDelete() {
    if (confirm('Are you sure you want to delete this asset?')) {
      this.delete.emit(this.asset.id);
    }
  }

  onCompleteTask(taskId: number) {
    this.completeTask.emit(taskId);
  }

  onDeleteTask(taskId: number) {
    if (confirm('Are you sure you want to delete this task?')) {
      this.deleteTask.emit(taskId);
    }
  }

  onEdit() {
    this.edit.emit(this.asset);
  }
}