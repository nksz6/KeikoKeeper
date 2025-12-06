import { Component, Output, EventEmitter, Input, OnChanges, SimpleChanges } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Asset } from '../../services/asset.service';

@Component({
  selector: 'app-asset-form',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './asset-form.component.html'
})
export class AssetFormComponent implements OnChanges {
  @Input() assetToEdit: Asset | null = null;
  @Output() save = new EventEmitter<Partial<Asset>>();
  @Output() cancel = new EventEmitter<void>();

  formData = {
    name: '',
    location: '',
    brand: '',
    modelNumber: '',
    notes: ''
  };

  saving = false;

  ngOnChanges(changes: SimpleChanges) {
    if (changes['assetToEdit'] && this.assetToEdit) {
      this.formData = {
        name: this.assetToEdit.name,
        location: this.assetToEdit.location || '',
        brand: this.assetToEdit.brand || '',
        modelNumber: this.assetToEdit.modelNumber || '',
        notes: this.assetToEdit.notes || ''
      };
    }
  }

  get isEditMode(): boolean {
    return this.assetToEdit !== null;
  }

  submitAsset() {
    if (!this.formData.name.trim()) {
      alert('Asset name is required');
      return;
    }
    this.saving = true;
    
    if (this.isEditMode) {
      this.save.emit({ ...this.formData, id: this.assetToEdit!.id });
    } else {
      this.save.emit(this.formData);
    }
  }

  onCancel() {
    this.cancel.emit();
  }

  reset() {
    this.formData = {
      name: '',
      location: '',
      brand: '',
      modelNumber: '',
      notes: ''
    };
    this.saving = false;
  }
}