import { Injectable, signal } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class UiState {
  private _selectedUser = signal<string | null>(null);

  selectedUser = this._selectedUser.asReadonly();

  selectUser(user: string): void {
    this._selectedUser.set(user);
  }
}
