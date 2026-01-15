import { Component } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';

@Component({
  standalone: true,
  selector: 'app-shell',
  imports: [
    RouterLink,
    RouterOutlet
  ],
  templateUrl: './shell.html',
  styleUrl: './shell.scss',
})
export class Shell {

}
