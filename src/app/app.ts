import { Component, signal } from '@angular/core';
import { SideNav } from './components/side-nav/side-nav';

@Component({
  selector: 'app-root',
  imports: [SideNav ],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('client');
}
