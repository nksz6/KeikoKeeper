import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface MaintenanceTask {
  id: number;
  name: string;
  frequencyInMonths: number;
  lastCompletedDate: string | null;
  assetId: number;
  nextDueDate: string;
  daysRemaining: number;
  status: 'Overdue' | 'DueSoon' | 'Good';
}

export interface Asset {
  id: number;
  name: string;
  location?: string;
  brand?: string;
  modelNumber?: string;
  purchaseDate?: string;
  notes?: string;
  maintenanceTasks: MaintenanceTask[];
}

@Injectable({
  providedIn: 'root'
})
export class AssetService {
  private apiUrl = 'http://localhost:5191/api';

  constructor(private http: HttpClient) {}

  getAssets(): Observable<Asset[]> {
    return this.http.get<Asset[]>(`${this.apiUrl}/assets`);
  }

  getAsset(id: number): Observable<Asset> {
    return this.http.get<Asset>(`${this.apiUrl}/assets/${id}`);
  }

  createAsset(asset: Partial<Asset>): Observable<Asset> {
    return this.http.post<Asset>(`${this.apiUrl}/assets`, asset);
  }

  updateAsset(id: number, asset: Asset): Observable<void> {
    return this.http.put<void>(`${this.apiUrl}/assets/${id}`, asset);
  }

  deleteAsset(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/assets/${id}`);
  }

  completeTask(taskId: number): Observable<void> {
    return this.http.put<void>(`${this.apiUrl}/maintenancetasks/${taskId}/complete`, {});
  }

  createTask(task: Partial<MaintenanceTask>): Observable<MaintenanceTask> {
  return this.http.post<MaintenanceTask>(`${this.apiUrl}/maintenancetasks`, task);
  }

  deleteTask(taskId: number): Observable<void> {
  return this.http.delete<void>(`${this.apiUrl}/maintenancetasks/${taskId}`);
}

}