import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { headerComponent } from './core/shared/header.component';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, headerComponent],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('notes-crud-app');
}
