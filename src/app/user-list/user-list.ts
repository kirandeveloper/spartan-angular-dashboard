import { Component, } from '@angular/core';
import { UiState } from '../core/ui-state';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-user-list',
  imports: [CommonModule],
  templateUrl: './user-list.html',
  styleUrl: './user-list.scss',
})
export class UserList {
  users = ['Alice', 'Bob', 'Charlie'];

  constructor(private ui: UiState) {}

  select(user: string) {
    this.ui.selectUser(user);
  }
}
