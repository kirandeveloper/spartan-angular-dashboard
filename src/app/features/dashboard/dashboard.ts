import { Component } from '@angular/core';
import { UserList } from '../../user-list/user-list';
import { UserDetails } from '../../user-details/user-details';

@Component({
  selector: 'app-dashboard',
  imports: [UserList,UserDetails],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.scss',
})
export class Dashboard {

}
