import { Component, computed } from '@angular/core';
import { UiState } from '../core/ui-state';
import { CommonModule } from '@angular/common';

@Component({
  standalone: true,
  selector: 'app-user-details',
  imports: [CommonModule],
  templateUrl: './user-details.html',
  styleUrl: './user-details.scss',
})
export class UserDetails {
  user = computed(() => this.ui.selectedUser());

  constructor(private ui: UiState) {}
}
